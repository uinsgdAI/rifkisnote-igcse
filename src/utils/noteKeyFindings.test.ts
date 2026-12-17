import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { ALL_SUBTOPICS_0580 } from '../data/syllabus0580';
import { ALL_SUBTOPICS_0606 } from '../data/syllabus0606';
import { FORMULA_LEGENDS_0580, FORMULA_LEGENDS_0606 } from '../data/formulaLegends';
import { tokenizeMathText } from './mathTextParser';
import { getKeyFindingsForNote, highlightImportantText } from './noteKeyFindings';

test('tokenizeMathText parses <u>...</u> underline segments without corrupting LaTeX or bold spans', () => {
  const tokens = tokenizeMathText(
    'State **Rotation** + <u>angle</u> + <u>direction</u> + $90^\\circ$ CW.'
  );
  assert.ok(tokens.some((t) => t.type === 'bold' && t.content === 'Rotation'));
  assert.ok(tokens.some((t) => t.type === 'underline' && t.content === 'angle'));
  assert.ok(tokens.some((t) => t.type === 'underline' && t.content === 'direction'));
  assert.ok(tokens.some((t) => t.type === 'inline' && t.content === '90^\\circ'));
});

test('highlightImportantText underlines key exam terms outside LaTeX and avoids double-wrapping', () => {
  const input = 'ALWAYS check <u>mirror line</u> and perpendicular bisector, never $\\text{ALWAYS} + x^2$ inside math.';
  const highlighted = highlightImportantText(input);
  assert.match(highlighted, /<u>ALWAYS<\/u>/);
  assert.match(highlighted, /<u>mirror line<\/u>/);
  assert.match(highlighted, /<u>perpendicular bisector<\/u>/);
  assert.equal(highlighted.includes('<u><u>'), false);
  // Math expression stays untouched
  assert.ok(highlighted.includes('$\\text{ALWAYS} + x^2$'));
});

test('All 72 subtopics produce structured Key Findings and 7.1 Transformations covers Translation through Rotation', () => {
  assert.equal(ALL_SUBTOPICS_0580.length, 72);

  for (const topic of ALL_SUBTOPICS_0580) {
    const findings = getKeyFindingsForNote(topic);
    assert.ok(findings.length >= 1, `Expected >=1 key finding for ${topic.id}`);
    assert.ok(
      findings.some((f) => Boolean(f.noteBox)),
      `Expected at least one boxed Note callout for ${topic.id}`
    );
  }

  const t71 = ALL_SUBTOPICS_0580.find((t) => t.id === '7.1');
  assert.ok(t71);
  assert.ok(t71.aims && t71.aims.length === 2);
  assert.ok(t71.keyFindings && t71.keyFindings.length === 4);
  const joined = t71.keyFindings.map((k) => `${k.title} ${k.finding} ${k.noteBox || ''}`).join(' ');
  assert.match(joined, /Translation/i);
  assert.match(joined, /Reflection/i);
  assert.match(joined, /Enlargement/i);
  assert.match(joined, /Rotation/i);
  assert.match(joined, /perpendicular bisector/i);
  assert.match(joined, /<u>.*<\/u>/);
});

test('Geometry 4.2 Example 1 title and all 72 subtopic text fields tokenize math cleanly without raw $ LaTeX', () => {
  const t42 = ALL_SUBTOPICS_0580.find((t) => t.id === '4.2');
  assert.ok(t42);
  assert.ok(t42.workedExamples.length >= 1);
  const ex1Tokens = tokenizeMathText(t42.workedExamples[0].title);
  assert.ok(
    ex1Tokens.some((seg) => seg.type === 'inline' && seg.content.includes('\\text{ cm}')),
    'Expected Geometry 4.2 Example 1 title to parse measurements into inline math'
  );
  for (const seg of ex1Tokens) {
    if (seg.type !== 'inline' && seg.type !== 'display') {
      assert.equal(seg.content.includes('$'), false, `Unexpected raw $ in segment: ${seg.content}`);
    }
  }

  const assertCleanField = (loc: string, val?: string) => {
    if (!val || !val.includes('$')) return;
    const segs = tokenizeMathText(val);
    for (const seg of segs) {
      if (seg.type === 'inline' || seg.type === 'display') {
        assert.doesNotThrow(
          () =>
            katex.renderToString(seg.content, {
              displayMode: seg.type === 'display',
              throwOnError: true,
              strict: false,
            }),
          `KaTeX parse error in 0580 ${loc}: $${seg.content}$`
        );
      } else if (seg.type === 'underline' || seg.type === 'bold' || seg.type === 'italic') {
        assertCleanField(`${loc}[${seg.type}]`, seg.content);
      } else if (seg.type === 'code') {
        assert.equal(
          seg.content.includes('$'),
          false,
          `Backtick code span contains raw LaTeX $ at ${loc}: ${seg.content}`
        );
      } else if (seg.type === 'text') {
        const withoutCurrency = seg.content.replace(/\\\$/g, '').replace(/\$\d[\d,.]*/g, '');
        assert.equal(
          withoutCurrency.includes('$'),
          false,
          `Unpaired or unparsed $ in text segment at ${loc}: ${seg.content}`
        );
      }
    }
  };

  for (const note of ALL_SUBTOPICS_0580) {
    assertCleanField(`${note.id}.title`, note.title);
    assertCleanField(`${note.id}.summary`, note.summary);
    assertCleanField(`${note.id}.bigIdea`, note.bigIdea);
    assertCleanField(`${note.id}.coursebookTip`, note.coursebookTip);
    assertCleanField(`${note.id}.fastForward`, note.fastForward);
    note.aims?.forEach((a, i) => assertCleanField(`${note.id}.aim[${i}]`, a));
    note.keyFindings?.forEach((k, i) => {
      assertCleanField(`${note.id}.keyFinding[${i}].title`, k.title);
      assertCleanField(`${note.id}.keyFinding[${i}].finding`, k.finding);
      assertCleanField(`${note.id}.keyFinding[${i}].noteBox`, k.noteBox);
    });
    note.keyFormulas.forEach((f, i) => {
      assertCleanField(`${note.id}.keyFormula[${i}].label`, f.label);
      assertCleanField(`${note.id}.keyFormula[${i}].note`, f.note);
    });
    if (note.comparisonTable) {
      assertCleanField(`${note.id}.table.title`, note.comparisonTable.title);
      note.comparisonTable.headers.forEach((h, i) => assertCleanField(`${note.id}.table.h[${i}]`, h));
      note.comparisonTable.rows.forEach((row, ri) =>
        row.forEach((cell, ci) => assertCleanField(`${note.id}.table.r[${ri}][${ci}]`, cell))
      );
    }
    note.studyNotes.forEach((sec, i) => {
      assertCleanField(`${note.id}.studyNote[${i}].heading`, sec.heading);
      assertCleanField(`${note.id}.studyNote[${i}].body`, sec.body);
      sec.bullets?.forEach((b, bi) => assertCleanField(`${note.id}.studyNote[${i}].b[${bi}]`, b));
      assertCleanField(`${note.id}.studyNote[${i}].noteBox`, sec.noteBox);
    });
    note.workedExamples.forEach((ex, i) => {
      assertCleanField(`${note.id}.workedExample[${i}].title`, ex.title);
      assertCleanField(`${note.id}.workedExample[${i}].question`, ex.question);
      ex.steps.forEach((st, si) => assertCleanField(`${note.id}.workedExample[${i}].step[${si}]`, st));
      assertCleanField(`${note.id}.workedExample[${i}].answer`, ex.answer);
      assertCleanField(`${note.id}.workedExample[${i}].ms`, ex.markSchemeNotes);
    });
    note.rapidSummary?.forEach((r, i) => {
      assertCleanField(`${note.id}.rapid[${i}].rule`, r.rule);
      assertCleanField(`${note.id}.rapid[${i}].detail`, r.detail);
    });
    note.commonMistakes.forEach((m, i) => assertCleanField(`${note.id}.mistake[${i}]`, m));
  }
});

test('Vector Geometry (7.4) and Chapter 1 (1.1–1.18) cover topical-paper proof and exam archetypes', () => {
  const t74 = ALL_SUBTOPICS_0580.find((t) => t.id === '7.4');
  assert.ok(t74);
  const v74Text = [
    t74.bigIdea,
    ...t74.studyNotes.map((s) => `${s.heading} ${s.body} ${(s.bullets || []).join(' ')}`),
    ...t74.workedExamples.map((e) => `${e.title} ${e.question} ${e.steps.join(' ')}`),
  ].join(' ');
  assert.match(v74Text, /collinear/i);
  assert.match(v74Text, /parallel/i);
  assert.match(v74Text, /trapezium/i);
  assert.match(v74Text, /parallelogram/i);

  const t110 = ALL_SUBTOPICS_0580.find((t) => t.id === '1.10');
  const t112 = ALL_SUBTOPICS_0580.find((t) => t.id === '1.12');
  const t118 = ALL_SUBTOPICS_0580.find((t) => t.id === '1.18');
  assert.ok(t110 && t112 && t118);
  assert.match(t110.studyNotes.map((s) => s.heading + s.body + (s.bullets || []).join(' ')).join(' '), /floor|pieces/i);
  assert.match(t112.studyNotes.map((s) => s.heading + s.body + (s.bullets || []).join(' ')).join(' '), /bridge|platform|station/i);
  assert.match(t118.studyNotes.map((s) => s.heading + s.body + (s.bullets || []).join(' ')).join(' '), /telescoping|conjugate/i);

  const collectText = (id: string) => {
    const t = ALL_SUBTOPICS_0580.find((n) => n.id === id);
    assert.ok(t, `Missing subtopic ${id}`);
    return [
      t.summary,
      t.bigIdea || '',
      ...t.studyNotes.map((s) => `${s.heading} ${s.body} ${(s.bullets || []).join(' ')}`),
      ...t.workedExamples.map((e) => `${e.title} ${e.question} ${e.steps.join(' ')}`),
    ].join(' ');
  };

  assert.match(collectText('2.1'), /multiple of \$4\$/i);
  assert.match(collectText('2.2'), /5\.37\^2.*4\.63\^2|four-term grouping|reordering/i);
  assert.match(collectText('2.3'), /7x - x\^2|a - x = -\(x - a\)|grouping/i);
  assert.match(collectText('2.4'), /5\^n \+ 5\^n|flip/i);
  assert.match(collectText('2.5'), /18 - 3x - x\^2|2\\text\{ h \} 48\\text\{ min\}|chord/i);
  assert.match(collectText('2.6'), /unwanted|interior point|positive integers/i);
  assert.match(collectText('2.7'), /S_n|p\/q/i);
  assert.match(collectText('2.8'), /\(x \+ 3\)\^2|\(x \+ 2\)\^2|30\\%|factor of \$4\$/i);
  assert.match(collectText('2.9'), /1944\\text\{ km\/h\}\^2|45\\text\{ km\}|impossible/i);
  assert.match(collectText('2.10'), /asymptote|0\.5\^x/i);
  assert.match(collectText('2.11'), /x\(x - 2\)\^2|touches|2\^\{-x\}/i);
  assert.match(collectText('2.12'), /x\^4 - 8x\^2|two tangents|42x\^6/i);
  assert.match(collectText('2.13'), /\\mathrm\{h\}\^\{-1\}\(x\)|discrete domain/i);
});

test('Chapter 3 (3.1–3.7) and handwritten-PDF subtopics cover complete topical-paper and conceptual depth', () => {
  const collect0580 = (id: string) => {
    const t = ALL_SUBTOPICS_0580.find((n) => n.id === id);
    assert.ok(t, `Missing 0580 subtopic ${id}`);
    return [
      t.summary,
      t.bigIdea || '',
      ...(t.stepByStepMethod || []),
      ...t.keyFormulas.map((f) => `${f.label} ${f.latex}`),
      ...t.studyNotes.map((s) => `${s.heading} ${s.body} ${(s.bullets || []).join(' ')}`),
      ...t.workedExamples.map((e) => `${e.title} ${e.question} ${e.steps.join(' ')}`),
      ...(t.rapidSummary || []).map((r) => `${r.rule} ${r.detail}`),
      ...t.commonMistakes,
    ].join(' ');
  };

  // Chapter 3 topical audit
  assert.match(collect0580('3.1'), /congruent rectangles/i);
  assert.match(collect0580('3.2'), /x-intercept|intersects.*y = 3/i);
  assert.match(collect0580('3.3'), /3x - 8y \+ 20 = 0|a = b - 5/i);
  assert.match(collect0580('3.4'), /3\\sqrt\{5\}|GH = 13|isosceles/i);
  assert.match(collect0580('3.5'), /px \+ qy = r/i);
  assert.match(collect0580('3.6'), /8y \+ 4x = 5|2y = 5 - x/i);
  assert.match(collect0580('3.7'), /2y \+ 5x = 74|foot of|kite|origin/i);

  // Handwritten-PDF additions across 0580
  assert.match(collect0580('2.5'), /discriminant/i);
  assert.match(collect0580('2.11'), /axis of symmetry|vertex form/i);
  assert.match(collect0580('6.2'), /\\sin\^n\\theta|\\frac\{y\}\{r\}/i);
  assert.match(collect0580('6.3'), /1\\text\{-\}|1-\\sqrt\{3\}-2|\\sqrt\{0\}/i);
  assert.match(collect0580('6.4'), /ASTC|Principal Axis|\\tan\\varepsilon = \\frac\{3\}\{7\}/i);
  assert.match(collect0580('6.5'), /Pair.*No-Pair/i);
  assert.match(collect0580('7.2'), /Line Segment|Ray|\\mathbf\{i\}|\\mathbf\{j\}/i);
  assert.match(collect0580('7.4'), /hexagon|collinear/i);
  assert.match(collect0580('8.1'), /sample space/i);
  assert.match(collect0580('8.3'), /Addition Law|mutually exclusive|With Replacement/i);
  assert.match(collect0580('8.4'), /4-sided dice|Prime.*Total/i);
  assert.match(collect0580('9.1'), /Qualitative|Quantitative|Continuous/i);
  assert.match(collect0580('9.3'), /\\mu|\\bar\{x\}|ogive/i);
  assert.match(collect0580('9.4'), /stem-and-leaf/i);
  assert.match(collect0580('9.7'), /39\.5|boundary gap|scaled height/i);

  // Handwritten-PDF additions across 0606
  const collect0606 = (id: string) => {
    const t = ALL_SUBTOPICS_0606.find((n) => n.id === id);
    assert.ok(t, `Missing 0606 subtopic ${id}`);
    return [
      t.summary,
      t.bigIdea || '',
      ...t.studyNotes.map((s) => `${s.heading} ${s.body} ${(s.bullets || []).join(' ')}`),
      ...t.workedExamples.map((e) => `${e.title} ${e.question} ${e.steps.join(' ')}`),
      ...(t.rapidSummary || []).map((r) => `${r.rule} ${r.detail}`),
    ].join(' ');
  };
  assert.match(collect0606('2.1'), /Three Forms of a Quadratic|Vertex Form/i);
  assert.match(collect0606('2.3'), /completing the square|b\^2 - 4ac/i);
  assert.match(collect0606('10.1'), /Unit Circle|Principal Axis/i);
  assert.match(collect0606('13.2'), /k > 0.*same direction/i);

  // Cubic graph clarity, shape-first priority & IGCSE vs Add Math separation audit
  const c0580 = collect0580('2.11');
  assert.match(c0580, /local maximum|local max/i);
  assert.match(c0580, /local minimum|local min/i);
  assert.match(c0580, /y-intercept/i);
  assert.match(c0580, /not in factored form|unfactored/i);
  assert.match(c0580, /already factored|factored coefficients/i);
  assert.match(c0580, /shape.*come FIRST/i);
  assert.match(c0580, /\[IGCSE 0580\]/i);
  assert.match(c0580, /\[Add Math 0606\]/i);

  const c0606 = collect0606('4.3');
  assert.match(c0606, /local maximum|local max/i);
  assert.match(c0606, /local minimum|local min/i);
  assert.match(c0606, /y-intercept/i);
  assert.match(c0606, /not in factored form|unfactored/i);
  assert.match(c0606, /stretch coefficient|find coeff/i);
  assert.match(c0606, /shape.*come FIRST/i);
  assert.match(c0606, /\[IGCSE 0580\]/i);
  assert.match(c0606, /\[Add Math 0606\]/i);

  // Functions & Quadratics PDF 1 & 2 + IGCSE vs Add Math separation
  assert.match(collect0580('2.13'), /Vertical Line Test|Nature of numbers/i);
  assert.match(collect0580('2.13'), /\[IGCSE 0580\].*\[Add Math 0606\]/is);
  assert.match(collect0580('2.5'), /\[IGCSE 0580\].*\[Add Math 0606\]/is);
  assert.match(collect0606('1.1'), /Nature of Numbers/i);
  assert.match(collect0606('1.2'), /Horizontal Line Test/i);
  assert.match(collect0606('2.1'), /Unified Vertex/i);
  assert.match(collect0606('2.2'), /All About Range/i);
});

test('100% of 0580 and 0606 keyFormulas have non-empty variable legends and parse cleanly in KaTeX', () => {
  const validateSubtopics = (
    subjectLabel: string,
    subtopics: typeof ALL_SUBTOPICS_0580,
    legends: Record<string, string>
  ) => {
    const matchedKeys = new Set<string>();
    for (const st of subtopics) {
      for (const f of st.keyFormulas) {
        const key = `${st.id}::${f.label}`;
        matchedKeys.add(key);
        assert.ok(
          f.note && f.note.trim().length > 10,
          `Missing or too-short formula legend for ${subjectLabel} ${key}`
        );

        assert.doesNotThrow(
          () =>
            katex.renderToString(f.latex, {
              displayMode: true,
              throwOnError: true,
              strict: false,
            }),
          `Formula latex error at ${subjectLabel} ${key}: ${f.latex}`
        );

        for (const variant of [f.note, highlightImportantText(f.note)]) {
          const segs = tokenizeMathText(variant);
          const checkSegs = (list: typeof segs) => {
            for (const seg of list) {
              if (seg.type === 'inline' || seg.type === 'display') {
                assert.doesNotThrow(
                  () =>
                    katex.renderToString(seg.content, {
                      displayMode: seg.type === 'display',
                      throwOnError: true,
                      strict: false,
                    }),
                  `Legend KaTeX error in ${subjectLabel} ${key}: $${seg.content}$`
                );
              } else if (seg.type === 'underline' || seg.type === 'bold' || seg.type === 'italic') {
                checkSegs(tokenizeMathText(seg.content));
              } else if (seg.type === 'text') {
                const withoutCurrency = seg.content.replace(/\\\$/g, '').replace(/\$\d[\d,.]*/g, '');
                assert.equal(
                  withoutCurrency.includes('$'),
                  false,
                  `Unpaired $ in ${subjectLabel} ${key} legend: ${seg.content}`
                );
              }
            }
          };
          checkSegs(segs);
        }
      }
    }

    for (const key of Object.keys(legends)) {
      assert.ok(matchedKeys.has(key), `Orphan legend key in ${subjectLabel}: ${key}`);
    }
  };

  validateSubtopics('0580', ALL_SUBTOPICS_0580, FORMULA_LEGENDS_0580);
  validateSubtopics('0606', ALL_SUBTOPICS_0606, FORMULA_LEGENDS_0606);
});


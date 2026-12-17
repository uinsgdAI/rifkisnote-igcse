import type { SubtopicNote } from '../../types/syllabus';

export const CHAPTER_2_NOTES: SubtopicNote[] = [
  {
    id: '2.1',
    chapterId: 2,
    code: '2.1',
    title: 'Introduction to algebra',
    tier: 'Core & Extended',
    summary: 'Write algebraic expressions from word descriptions, collect like terms, substitute values, and rearrange simple formulae.',
    coreObjectives: [
      'Use letters to express generalised numbers and express basic arithmetic processes algebraically.',
      'Substitute numbers for words and letters in formulae and rearrange simple formulae.',
    ],
    extendedObjectives: [
      'Rearrange complicated formulae where the subject appears twice or inside roots/fractions.',
    ],
    keyFormulas: [
      { label: 'Substitution discipline', latex: '\\text{Always wrap negative substitutions in brackets: } x = -3 \\implies x^2 = (-3)^2 = 9' },
      { label: 'Unit-consistent expression', latex: 'n \\text{ items at } p \\text{ cents paid with } \\$y \\implies (100y - np)\\text{ cents}' },
    ],
    studyNotes: [
      {
        heading: 'Changing the subject when the variable appears twice or inside roots/cubes (Extended)',
        body: 'Clear any denominators or roots first (square both sides for $\\sqrt{\\dots}$, cube both sides for $\\sqrt[3]{\\dots}$), collect all terms containing the target subject on one side of the equals sign, factorise the subject out into a single bracket, and then divide by the remaining bracket.',
      },
      {
        heading: 'Proving algebraic multiples & symmetric roots (Paper 2 & Paper 4)',
        body: 'To show an expression such as $(2n - 5)^2 - 13$ is ALWAYS a multiple of $4$ for every integer $n$, expand and simplify completely ($4n^2 - 20n + 12$), then factor out the required divisor explicitly: $4(n^2 - 5n + 3)$. Notice also symmetric equations like $ax^2 + b = 181$: since $(-8)^2 = (+8)^2$, knowing $x = 8$ is a solution immediately forces the second solution $x = -8$!',
      },
    ],
    workedExamples: [
      {
        title: 'Rearranging when subject appears twice (Extended)',
        question: 'Make $x$ the subject of $y = \\frac{3x + 1}{x - 2}$.',
        marks: 4,
        steps: [
          'Multiply both sides by $(x - 2)$: $y(x - 2) = 3x + 1$.',
          'Expand: $xy - 2y = 3x + 1$.',
          'Collect $x$-terms on left: $xy - 3x = 2y + 1$.',
          'Factorise $x$: $x(y - 3) = 2y + 1 \\implies x = \\frac{2y + 1}{y - 3}$.',
        ],
        answer: '$x = \\frac{2y + 1}{y - 3}$',
        markSchemeNotes: 'M1 for clearing denominator, M1 for expanding & collecting $x$ terms, M1 for factorising $x$, A1 final.',
      },
      {
        title: 'Proving an expression is a multiple of $4$',
        question: 'Show that $(2n - 5)^2 - 13$ is a multiple of $4$ for all integer values of $n$.',
        marks: 3,
        steps: [
          'Expand carefully: $(2n - 5)^2 - 13 = (4n^2 - 20n + 25) - 13 = 4n^2 - 20n + 12$.',
          'Factor out $4$: $4(n^2 - 5n + 3)$.',
          'Since $n$ is an integer, $n^2 - 5n + 3$ is an integer, so the expression is a multiple of $4$.',
        ],
        answer: '$4(n^2 - 5n + 3)$',
        markSchemeNotes: 'M1 for $4n^2 - 20n + 25$, A1 for $4n^2 - 20n + 12$, A1 for $4(n^2 - 5n + 3)$ conclusion.',
      },
    ],
    commonMistakes: [
      'Writing $-3^2 = -9$ instead of $(-3)^2 = +9$ when substituting negative numbers.',
      'Leaving the target variable on both sides when changing the subject, or forgetting to convert dollars to cents ($\\$y = 100y\\text{ cents}$) in money expressions.',
    ],
    quickCheck: {
      id: 'qc-2.1',
      prompt: 'Evaluate $2x^2 - 5x$ when $x = -3$.',
      answer: '33',
      numericAnswer: 33,
      tolerance: 0,
      hint: '$2(-3)^2 - 5(-3) = 2(9) + 15$.',
      solution: '$18 + 15 = 33$.',
    },
  },
  {
    id: '2.2',
    chapterId: 2,
    code: '2.2',
    title: 'Algebraic manipulation',
    tier: 'Core & Extended',
    summary: 'Expand single, double, and triple brackets; factorise by common factors, reordered 4-term grouping, two-variable quadratics, and difference of two squares (including non-calculator decimal DOTS tricks).',
    coreObjectives: [
      'Manipulate directed numbers, use brackets and extract common factors.',
      'Expand products of algebraic expressions like $3x(2x - 5)$ and $(x + 4)(x - 7)$.',
      'Factorise expressions of the form $ax + bx$, $x^2 + bx + c$, and $a^2 - b^2$.',
    ],
    extendedObjectives: [
      'Expand products of three binomials such as $(x + 2)(x - 3)(2x + 1)$ and match cubic coefficients.',
      'Factorise quadratics $ax^2 + bx + c$ ($a > 1$), two-variable trinomials ($5x^2 - xy - 4y^2$), and four-term expressions requiring term reordering or factorising $-1$.',
    ],
    keyFormulas: [
      { label: 'Difference of two squares', latex: 'a^2 - b^2 = (a - b)(a + b)' },
      { label: 'Perfect square trinomial', latex: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2' },
    ],
    studyNotes: [
      {
        heading: 'Four-step Factorisation Checklist (Non-Calc & Extended)',
        body: 'When asked to "factorise completely", always check in this exact order:',
        bullets: [
          '1. Highest Common Factor (HCF) first — including shared binomial brackets such as $7(a + 2b)^2 + 4a(a + 2b) = (a + 2b)[7(a + 2b) + 4a] = (a + 2b)(11a + 14b)$.',
          '2. Difference of two squares (DOTS) — works both algebraically ($2x^3 - 18xy^2 = 2x(x - 3y)(x + 3y)$) AND numerically in Non-Calc Paper 1/2 ($5.37^2 - 4.63^2 = (5.37 - 4.63)(5.37 + 4.63) = 0.74 \\times 10 = 7.4$).',
          '3. Quadratic trinomial $ax^2 + bx + c$ (or two-variable $5x^2 - xy - 4y^2$) — split the middle term into two numbers multiplying to $ac$ and adding to $b$.',
          '4. Four-term grouping — reorder terms if adjacent pairs share nothing, and factorise $-1$ cleanly when signs are flipped (e.g. $1 + 4xy - 2x - 2y = (1 - 2x) - 2y(1 - 2x) = (1 - 2x)(1 - 2y)$).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Factorising completely with HCF + DOTS (Extended)',
        question: 'Factorise completely $2x^3 - 18xy^2$.',
        marks: 2,
        steps: [
          'Extract common factor $2x$ first: $2x(x^2 - 9y^2)$.',
          'Apply difference of two squares: $2x(x - 3y)(x + 3y)$.',
        ],
        answer: '$2x(x - 3y)(x + 3y)$',
        markSchemeNotes: 'M1 for $2x(x^2 - 9y^2)$, A1 for $2x(x - 3y)(x + 3y)$.',
      },
      {
        title: 'Four-term grouping & integer-factor puzzle (Paper 2)',
        question: 'Factorise $3y - xy + 15 - 5x$. Hence find the positive integer solutions $(x, y)$ if $3y - xy + 15 - 5x = 18$.',
        marks: 4,
        steps: [
          'Group pairs: $y(3 - x) + 5(3 - x) = (3 - x)(y + 5)$.',
          'Since $x, y$ are positive integers, $y + 5 \\ge 6$ and divides $18$. Factors of $18$ that are $\\ge 6$ are $6, 9, 18$.',
          'Test each factor pair: $(3 - x)(y + 5) = 18$: $y + 5 = 6 \\implies y = 1, 3 - x = 3$ ($x = 0$, not positive); $y + 5 = 9 \\implies y = 4, 3 - x = 2 \\implies x = 1$; $y + 5 = 18 \\implies y = 13, 3 - x = 1 \\implies x = 2$.',
        ],
        answer: '$(3 - x)(y + 5)$; $(x, y) = (1, 4)$ or $(2, 13)$',
        markSchemeNotes: 'M1 grouping, A1 $(3 - x)(y + 5)$, M1 testing factor pairs of $18$, A1 rejecting $x = 0$ and stating $(1,4), (2,13)$.',
      },
    ],
    commonMistakes: [
      'Expanding $(x + 5)^2$ as $x^2 + 25$ and forgetting the middle $+10x$ term.',
      'Stopping after extracting a numerical factor without finishing the difference of two squares, or losing the $-1$ factor in $1 - q - a + aq = (1 - q)(1 - a)$.',
    ],
    quickCheck: {
      id: 'qc-2.2',
      prompt: 'When $2x^2 + 7x + 3$ is factorised as $(2x + a)(x + b)$, what is the value of $a + b$?',
      answer: '4',
      numericAnswer: 4,
      tolerance: 0,
      hint: '$2x^2 + 7x + 3 = (2x + 1)(x + 3)$.',
      solution: '$a = 1$ and $b = 3$, so $a + b = 4$.',
    },
  },
  {
    id: '2.3',
    chapterId: 2,
    code: '2.3',
    title: 'Algebraic fractions',
    tier: 'Extended',
    summary: 'Simplify, add, subtract, multiply, and divide algebraic fractions by factorising numerators and denominators (including opposite-sign factors and 4-term grouping).',
    coreObjectives: [
      'Recall arithmetic rules for numerical fractions.',
    ],
    extendedObjectives: [
      'Manipulate algebraic fractions and factorise and simplify rational expressions such as $\\frac{x^2 - 2x}{x^2 - 5x + 6}$, $\\frac{2x - 1 - 4ax + 2a}{2x^2 - x}$, and $\\frac{4}{2x - 3} \\div \\frac{2x^2 + 14x}{2x^2 + 11x - 21}$.',
    ],
    keyFormulas: [
      { label: 'Adding fractions', latex: '\\frac{A}{B} \\pm \\frac{C}{D} = \\frac{AD \\pm BC}{BD}' },
      { label: 'Opposite-sign identity', latex: 'a - x = -(x - a) \\implies \\frac{a - x}{x - a} = -1' },
    ],
    studyNotes: [
      {
        heading: 'Never cancel individual terms across $+$ or $-$ signs',
        body: 'In $\\frac{x^2 - 9}{x^2 + 5x + 6}$, you CANNOT cancel $x^2$. You MUST factorise top and bottom completely first: $\\frac{(x - 3)(x + 3)}{(x + 2)(x + 3)} = \\frac{x - 3}{x + 2}$. Watch out for reversed binomial brackets such as $\\frac{7x - x^2}{49 - x^2} = \\frac{x(7 - x)}{(7 - x)(7 + x)} = \\frac{x}{7 + x}$!',
      },
      {
        heading: 'Integers minus fractions & identity coefficient matching',
        body: 'When combining a whole number with an algebraic fraction, e.g. $2 - \\frac{4 - 3x}{x - 2}$, put brackets around the subtracted numerator: $\\frac{2(x - 2) - (4 - 3x)}{x - 2} = \\frac{2x - 4 - 4 + 3x}{x - 2} = \\frac{5x - 8}{x - 2}$. For identity questions like $\\frac{2x - 3}{2x + 3} - \\frac{2x + 3}{2x - 3} \\equiv \\frac{ax}{bx^2 - c}$, combine into one fraction and match $a, b, c$ directly.',
      },
    ],
    workedExamples: [
      {
        title: 'Subtracting algebraic fractions (Extended)',
        question: 'Write as a single fraction in its simplest form: $\\frac{3}{x - 1} - \\frac{2}{x + 4}$.',
        marks: 3,
        steps: [
          'Common denominator is $(x - 1)(x + 4)$.',
          'Numerator: $3(x + 4) - 2(x - 1) = 3x + 12 - 2x + 2 = x + 14$.',
          'Final single fraction: $\\frac{x + 14}{(x - 1)(x + 4)}$.',
        ],
        answer: '$\\frac{x + 14}{(x - 1)(x + 4)}$',
        markSchemeNotes: 'M1 for common denominator, M1 for $3(x+4) - 2(x-1)$, A1 for $\\frac{x+14}{(x-1)(x+4)}$.',
      },
      {
        title: 'Simplifying via 4-term grouping & rational division',
        question: 'Simplify fully (a) $\\frac{3 - a}{3p - 6t - ap + 2at}$ and (b) $\\frac{4}{2x - 3} \\div \\frac{2x^2 + 14x}{2x^2 + 11x - 21}$.',
        marks: 5,
        steps: [
          '(a) Factor denominator by grouping: $3(p - 2t) - a(p - 2t) = (3 - a)(p - 2t)$, so $\\frac{3 - a}{(3 - a)(p - 2t)} = \\frac{1}{p - 2t}$.',
          '(b) Flip second fraction and multiply: $\\frac{4}{2x - 3} \\times \\frac{2x^2 + 11x - 21}{2x^2 + 14x}$.',
          'Factorise completely: $\\frac{4}{2x - 3} \\times \\frac{(2x - 3)(x + 7)}{2x(x + 7)} = \\frac{4}{2x} = \\frac{2}{x}$.',
        ],
        answer: '(a) $\\frac{1}{p - 2t}$; (b) $\\frac{2}{x}$',
        markSchemeNotes: 'B1 grouping $(3-a)(p-2t)$, A1 $\\frac{1}{p-2t}$; M1 invert, B1 $(2x-3)(x+7)$, A1 $\\frac{2}{x}$.',
      },
    ],
    commonMistakes: [
      'Writing $-2(x - 1) = -2x - 2$ instead of $-2x + 2$, or cancelling $\\frac{x - 3}{3 - x}$ as $+1$ instead of $-1$.',
      'Cancelling terms inside sums instead of common factors, or forgetting to divide $4$ by $2$ at the end.',
    ],
    quickCheck: {
      id: 'qc-2.3',
      prompt: 'Simplify $\\frac{x^2 - 16}{x^2 + 4x}$. Evaluate the simplified expression when $x = 6$ (as a decimal or a/b).',
      answer: '1/3',
      acceptedAnswers: ['1/3', '0.333'],
      numericAnswer: 1 / 3,
      tolerance: 0.01,
      hint: '$\\frac{(x-4)(x+4)}{x(x+4)} = \\frac{x-4}{x}$.',
      solution: 'At $x = 6$, $\\frac{6 - 4}{6} = \\frac{2}{6} = \\frac{1}{3}$.',
    },
  },
  {
    id: '2.4',
    chapterId: 2,
    code: '2.4',
    title: 'Indices II',
    tier: 'Core & Extended',
    summary: 'Apply the laws of indices (including fractional and negative powers) to algebraic terms, convert roots into fractional exponents, and solve exponential equations.',
    coreObjectives: [
      'Understand and use indices (positive, zero, negative) with algebraic expressions.',
    ],
    extendedObjectives: [
      'Simplify algebraic expressions with fractional and negative indices such as $\\left(\\frac{27x^9 y^{27}}{64}\\right)^{-\\frac{1}{3}}$ and solve equations such as $2^{3x-1} = 32$ or $m^{-\\frac{1}{4}} = 27m^{-1}$.',
    ],
    keyFormulas: [
      { label: 'Power of a product/power', latex: '(ax^m)^n = a^n x^{mn}' },
      { label: 'Fractional & negative indices', latex: 'x^{-\\frac{p}{q}} = \\frac{1}{(\\sqrt[q]{x})^p}, \\qquad \\left(\\frac{A}{B}\\right)^{-n} = \\left(\\frac{B}{A}\\right)^n' },
      { label: 'Equating bases', latex: 'a^{f(x)} = a^{g(x)} \\implies f(x) = g(x) \\quad (a > 0, a \\neq 1)' },
    ],
    studyNotes: [
      {
        heading: 'Raising coefficients & flipping negative fraction powers',
        body: 'In $(3x^4)^2$, remember the exponent $2$ applies to BOTH the coefficient $3$ AND $x^4$: $3^2 x^{4 \\times 2} = 9x^8$, NOT $3x^8$. When a whole fraction has a negative exponent such as $\\left(\\frac{27x^9 y^{27}}{64}\\right)^{-\\frac{1}{3}}$, flip the fraction upside-down FIRST to clear the minus sign: $\\left(\\frac{64}{27x^9 y^{27}}\\right)^{\\frac{1}{3}} = \\frac{4}{3x^3 y^9}$.',
      },
      {
        heading: 'Non-Calc traps: sums of identical powers & root equations',
        body: 'Be alert for the Paper 2 non-calculator trap $5^n + 5^n + 5^n + 5^n + 5^n = 5^m$: adding five copies of $5^n$ equals $5 \\times 5^n = 5^1 \\times 5^n = 5^{n+1}$, so $m = n + 1$ (NOT $5n$!). For root/fractional-power equations like $m^{-\\frac{1}{4}} = 27m^{-1}$, multiply by $m^1$ to gather $m$ onto one side: $m^{\\frac{3}{4}} = 27 \\implies m = 27^{\\frac{4}{3}} = (\\sqrt[3]{27})^4 = 81$.',
      },
    ],
    workedExamples: [
      {
        title: 'Solving an exponential equation with mixed bases (Extended)',
        question: 'Solve $3^{3x} \\times \\left(\\frac{1}{9}\\right)^{4 - 3x} = 3$.',
        marks: 3,
        steps: [
          'Rewrite $\\frac{1}{9}$ as $3^{-2}$ and $3$ as $3^1$: $3^{3x} \\times (3^{-2})^{4 - 3x} = 3^1$.',
          'Combine indices on left: $3^{3x - 8 + 6x} = 3^1 \\implies 3^{9x - 8} = 3^1$.',
          'Equate exponents: $9x - 8 = 1 \\implies 9x = 9 \\implies x = 1$.',
        ],
        answer: '$x = 1$',
        markSchemeNotes: 'M1 for base $3$ conversion, M1 for $9x - 8 = 1$, A1 for $x = 1$.',
      },
      {
        title: 'Negative fractional power of an algebraic fraction',
        question: 'Simplify fully $\\left(\\frac{16}{x^{16} y^8}\\right)^{-\\frac{3}{2}}$.',
        marks: 3,
        steps: [
          'Flip fraction inside brackets to remove negative exponent: $\\left(\\frac{x^{16} y^8}{16}\\right)^{\\frac{3}{2}}$.',
          'Take square root ($\\frac{1}{2}$ power) of numerator and denominator: $\\left(\\frac{x^8 y^4}{4}\\right)^3$.',
          'Cube every factor: $\\frac{x^{24} y^{12}}{64}$.',
        ],
        answer: '$\\frac{x^{24} y^{12}}{64}$',
        markSchemeNotes: 'M1 flipping fraction or raising to $-3/2$, B1 for denominator $64$, A1 for $x^{24} y^{12}$.',
      },
    ],
    commonMistakes: [
      'Forgetting to raise numerical coefficients inside parentheses to the outer power, or treating $5^n + 5^n$ as $5^{2n}$ instead of $2 \\times 5^n$.',
      'Applying a negative exponent only to the variable $x$ and leaving the numerical fraction unflipped.',
    ],
    quickCheck: {
      id: 'qc-2.4',
      prompt: 'Solve $3^{2x - 1} = 27$.',
      answer: '2',
      numericAnswer: 2,
      tolerance: 0,
      hint: 'Write $27 = 3^3$, so $2x - 1 = 3$.',
      solution: '$2x - 1 = 3 \\implies 2x = 4 \\implies x = 2$.',
    },
  },
  {
    id: '2.5',
    chapterId: 2,
    code: '2.5',
    title: 'Equations',
    tier: 'Core & Extended',
    summary: 'Solve linear, fractional, simultaneous (linear & non-linear), and quadratic equations by factorising, quadratic formula, or completing the square (including $a > 1$ and $-x^2$).',
    coreObjectives: [
      'Solve simple linear equations and simultaneous linear equations in two unknowns (including fractional coefficients like $\\frac{1}{2}x - \\frac{1}{3}y = 7$).',
      'Construct and solve linear equations from word problems.',
    ],
    extendedObjectives: [
      'Solve quadratic equations by factorisation, completing the square ($a(x+p)^2 + q$ and $q - a(x+p)^2$), and the quadratic formula, plus exact surd forms $a \\pm \\sqrt{b}$.',
      'Solve simultaneous equations with one linear and one quadratic equation (including curve-line intersections and finding chord length $AB$), plus Paper 4 geometry/journey quadratics.',
    ],
    keyFormulas: [
      { label: 'Quadratic Formula (Provided in 2025+)', latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}' },
      { label: 'Completing the Square', latex: 'x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 - \\left(\\frac{b}{2}\\right)^2 + c' },
      { label: 'Chord length between intersections', latex: 'AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}' },
    ],
    studyNotes: [
      {
        heading: 'When to use which quadratic method & exact surd form',
        body: 'If the question says "give your answers correct to $2$ decimal places" or "$3$ significant figures", it will NOT factorise cleanly — go straight to the quadratic formula and show the substitution line cleanly to guarantee method marks. If Paper 2 asks for exact solutions in the form $a \\pm \\sqrt{b}$ (no calculator), complete the square: e.g. $x^2 - 2x - 6 = 0 \\implies (x - 1)^2 = 7 \\implies x = 1 \\pm \\sqrt{7}$. Conversely, given roots $\\frac{-7 \\pm \\sqrt{61}}{2}$ for $x^2 + bx + c = 0$, match $-b = -7$ (WAIT: check denominator $2a = 2 \\implies b = 7$) and $b^2 - 4c = 61 \\implies 49 - 4c = 61 \\implies c = -3$!',
      },
      {
        heading: 'Completing the square with negative $x^2$ ($q - a(x + p)^2$)',
        body: 'When $x^2$ is negative, factor $-1$ (or $-2$) out of the $x^2$ and $x$ terms FIRST: e.g. $5 + 12x - 2x^2 = 5 - 2(x^2 - 6x) = 5 - 2[(x - 3)^2 - 9] = 5 + 18 - 2(x - 3)^2 = 23 - 2(x - 3)^2$. Notice how $-2(-9) = +18$ adds to $5$ and gives a **maximum** turning point at $(3, 23)$!',
      },
      {
        heading: 'Completing the Square General Formula, Vertex & Scope Split ([IGCSE 0580] vs [Add Math 0606])',
        body: '**General Completing the Square:** for $ax^2 + bx + c = 0$, factor $a$ from $(ax^2 + bx)$ first: $a\\!\\left(x + \\frac{b}{2a}\\right)^2 + \\left(c - \\frac{b^2}{4a}\\right) = a(x + p)^2 + q$ where $p = \\frac{b}{2a}$ and $q = c - \\frac{b^2}{4a}$ (if $a = 1$: $p = \\frac{b}{2}$ and $q = c - p^2$). Setting $= 0$ derives the Quadratic Formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$, and the **Discriminant** $D = b^2 - 4ac$ inside the root governs real solutions ($D > 0$: $2$ real roots; $D = 0$: $1$ repeated root touching the $x$-axis; $D < 0$: no real roots, curve floats completely above/below $x$-axis). **[IGCSE 0580 Scope]:** solving quadratics, completing the square ($a(x+p)^2+q$ / $q - a(x+p)^2$), exact surds $a \\pm \\sqrt{b}$, and line-curve intersections. **[Add Math 0606 Scope]:** using $D = b^2 - 4ac$ for unknown constant $k$ ranges, checking solvability via **Range** ($f(x) = k$ has real roots iff $k \\in R_f$), unified vertex $\\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right)$, and quadratic inequalities $ax^2 + bx + c \\ge 0$.',
      },
    ],
    workedExamples: [
      {
        title: 'Linear & quadratic simultaneous equations (Extended)',
        question: 'Solve simultaneously: $y = 2x + 1$ and $x^2 + y^2 = 13$.',
        marks: 5,
        steps: [
          'Substitute $y = 2x + 1$ into $x^2 + y^2 = 13$: $x^2 + (2x + 1)^2 = 13$.',
          'Expand: $x^2 + 4x^2 + 4x + 1 = 13 \\implies 5x^2 + 4x - 12 = 0$.',
          'Factorise: $(5x - 6)(x + 2) = 0 \\implies x = 1.2$ or $x = -2$.',
          'Find matching $y$ values: when $x = 1.2, y = 3.4$; when $x = -2, y = -3$.',
        ],
        answer: '$(1.2, 3.4)$ and $(-2, -3)$',
        markSchemeNotes: 'M1 substitution, M1 $5x^2 + 4x - 12 = 0$, M1 factorising/formula, A1 $x$-values, A1 $y$-values.',
      },
      {
        title: 'Completing the square with negative $x^2$ & unit-cost Paper 4 quadratic',
        question: '(a) Write $18 - 3x - x^2$ in the form $b - (x + a)^2$. (b) A runner runs $12\\text{ km}$ at $x\\text{ km/h}$ and cycles $26\\text{ km}$ at $(x + 10)\\text{ km/h}$. Total time is $2\\text{ hours } 48\\text{ minutes}$. Form and simplify the quadratic equation in $x$.',
        marks: 7,
        steps: [
          '(a) Factor $-1$ from $x$ terms: $18 - (x^2 + 3x) = 18 - \\left[(x + 1.5)^2 - 2.25\\right] = 20.25 - (x + 1.5)^2$.',
          '(b) Convert mixed time cleanly: $2\\text{ h } 48\\text{ min} = 2 + \\frac{48}{60} = 2.8 = \\frac{14}{5}\\text{ h}$ (NEVER write $2.48$!).',
          'Time equation: $\\frac{12}{x} + \\frac{26}{x + 10} = \\frac{14}{5}$. Multiply by $5x(x + 10)$: $60(x + 10) + 130x = 14x(x + 10)$.',
          'Simplify: $190x + 600 = 14x^2 + 140x \\implies 14x^2 - 50x - 600 = 0 \\implies 7x^2 - 25x - 300 = 0$.',
        ],
        answer: '(a) $20.25 - (x + 1.5)^2$; (b) $7x^2 - 25x - 300 = 0$',
        markSchemeNotes: 'M1 factoring $-1$, A1 $20.25 - (x+1.5)^2$; B1 $\\frac{14}{5}\\text{ h}$, M1 clearing denominators, A1 $7x^2 - 25x - 300 = 0$.',
      },
    ],
    commonMistakes: [
      'Writing $-b$ wrong when $b$ itself is negative, or converting $2\\text{ h } 48\\text{ min}$ into $2.48\\text{ h}$ instead of $2.8\\text{ h}$.',
      'Forgetting to pair each $x$ solution with its corresponding $y$ value, or making sign errors when subtracting a square inside $c - (x^2 + bx) = c - [(x+b/2)^2 - (b/2)^2]$.',
    ],
    quickCheck: {
      id: 'qc-2.5',
      prompt: 'What is the positive root of $x^2 - 5x - 14 = 0$?',
      answer: '7',
      numericAnswer: 7,
      tolerance: 0,
      hint: 'Factorise into $(x - 7)(x + 2) = 0$.',
      solution: '$x = 7$ or $x = -2$, so the positive root is $7$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '2.6',
    chapterId: 2,
    code: '2.6',
    title: 'Inequalities',
    tier: 'Core & Extended',
    summary: 'Solve linear and fractional inequalities, list positive/all integer sets on number lines, draw and read graphical inequality regions (shading unwanted regions), and apply rectangle symmetry.',
    coreObjectives: [
      'Solve linear inequalities (including fractions like $4 - 3x \\ge \\frac{6 - x}{5}$) and represent them on a number line (open circle `o` for $</>$, filled dot `•` for $\\le/\\ge$).',
    ],
    extendedObjectives: [
      'Represent and interpret linear inequalities in two variables graphically, shade unwanted regions, and write down the three or four inequalities that define a given shaded/unshaded region $R$.',
    ],
    keyFormulas: [
      { label: 'Sign reversal rule', latex: 'ax < b \\ (a < 0) \\implies x > \\frac{b}{a}', note: 'Flip the inequality sign when multiplying or dividing by a negative number.' },
    ],
    studyNotes: [
      {
        heading: 'Graphical inequalities conventions (drawing & reading regions)',
        body: 'Solid line for $\\le$ or $\\ge$; dashed line for $<$ or $>$. Always read whether Cambridge asks you to label the UNSHADED region $R$ after shading unwanted regions. When given a diagram and asked to WRITE DOWN the inequalities defining region $R$: (1) find the exact equation of every boundary line ($x = a$, $y = b$, $y = mx + c$, or $ax + by = c$), (2) check solid vs dashed to choose $\\le/\\ge$ vs $</>$, and (3) test a clear point INSIDE region $R$ (never on a boundary!) to verify the inequality direction.',
      },
      {
        heading: 'Strict integer filters & line-of-symmetry rectangle regions',
        body: 'Watch wording in Paper 1/2: "positive integers satisfying $n < 3.5$" excludes $0$ and negatives, leaving ONLY $1, 2, 3$. In graphical rectangle questions with a vertical line of symmetry $x = 2$ and left corner $(-1, 1)$, reflect $-1$ across $x = 2$ ($2 + (2 - (-1)) = 5$) to find the right bound $x \\le 5$!',
      },
    ],
    workedExamples: [
      {
        title: 'Double inequality integer solutions',
        question: 'Find all integer values of $n$ that satisfy $-3 < 2n + 1 \\le 9$.',
        marks: 3,
        steps: [
          'Subtract $1$ across all parts: $-4 < 2n \\le 8$.',
          'Divide by $2$: $-2 < n \\le 4$.',
          'List integers strictly greater than $-2$ up to $4$: $-1, 0, 1, 2, 3, 4$.',
        ],
        answer: '$-1, 0, 1, 2, 3, 4$',
        markSchemeNotes: 'M1 for $-4 < 2n \\le 8$, A1 for $-2 < n \\le 4$, A1 for complete integer list.',
      },
      {
        title: 'Fractional linear inequality & reading a graph region',
        question: '(a) Solve $4 - 3x \\ge \\frac{6 - x}{5}$. (b) Region $R$ is bounded BELOW a dashed line $y = x + 3$, ABOVE or ON the solid line $y = 1$, and LEFT or ON the solid line $x = 2$. Write the three inequalities defining $R$.',
        marks: 5,
        steps: [
          '(a) Multiply by $+5$: $20 - 15x \\ge 6 - x \\implies 14 \\ge 14x \\implies x \\le 1$.',
          '(b) Below dashed $y = x + 3 \\implies y < x + 3$. Above/on solid $y = 1 \\implies y \\ge 1$. Left/on solid $x = 2 \\implies x \\le 2$.',
        ],
        answer: '(a) $x \\le 1$; (b) $y < x + 3$, $y \\ge 1$, $x \\le 2$',
        markSchemeNotes: 'M1 multiplying by $5$, A1 $x \\le 1$; B1 each inequality with strict/inclusive sign matched.',
      },
    ],
    commonMistakes: [
      'Forgetting to flip the inequality sign when dividing by a negative coefficient, or putting a filled dot `•` instead of an open circle `o` for $<$ / $>$.',
      'Including the boundary integer on a strict $<$ or $>$ inequality, or forgetting $0$ is NOT a positive integer.',
    ],
    quickCheck: {
      id: 'qc-2.6',
      prompt: 'Solve $11 - 2x \\le 3$. Enter the minimum integer value of $x$.',
      answer: '4',
      numericAnswer: 4,
      tolerance: 0,
      hint: '$-2x \\le -8 \\implies x \\ge 4$.',
      solution: '$11 - 3 \\le 2x \\implies 8 \\le 2x \\implies x \\ge 4$, so minimum integer is $4$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '2.7',
    chapterId: 2,
    code: '2.7',
    title: 'Sequences',
    tier: 'Core & Extended',
    summary: 'Master linear, quadratic ($an^2 + bn + c$), cubic ($an^3 + bn^2 + cn + d$), geometric ($ar^{n-1}$), fraction, and recurrence sequences using both difference-table subtraction and fast leading-column formulas ($2a, 3a+b, a+b+c$ and $6a, 12a+2b, 7a+3b+c, a+b+c+d$).',
    aims: [
      'Find general $n\\text{th}$ term formulas $u_n$ for linear, quadratic, cubic, geometric, and fraction sequences in Paper 2 & Paper 4.',
      'Apply the fast leading-column equations ($a+b+c$ for quadratic, $a+b+c+d$ for cubic) and 0th-term verification under exam time pressure.',
    ],
    coreObjectives: [
      'Continue a given number sequence or pattern and recognise patterns in sequences.',
      'Find and use the $n\\text{th}$ term of linear sequences and test whether a given number belongs to a sequence.',
    ],
    extendedObjectives: [
      'Find the $n\\text{th}$ term of quadratic ($an^2 + bn + c$), cubic ($an^3 + bn^2 + cn + d$), geometric ($a \\cdot r^{n-1}$), and combined fraction sequences.',
      'Use first, second, and third differences (including fast coefficient equations from $u_1$) and solve equations like $u_n = K$ for term position $n$.',
    ],
    keyFormulas: [
      {
        label: 'Linear $n\\text{th}$ term',
        latex: 'u_n = dn + c \\quad (d = u_2 - u_1,\\ c = u_1 - d = u_0)',
        note: 'Constant 1st difference $d$; step back once to $n=0$ for $c$.',
      },
      {
        label: 'Quadratic Fast Method ($a+b+c$)',
        latex: '2a = D_2,\\qquad 3a + b = d_1,\\qquad a + b + c = u_1',
        note: '<u>Fastest Paper 2/4 method</u>: solve $a$, then $b$, then $c$ top-down from $D_2$ (constant 2nd difference), $d_1 = u_2 - u_1$, and $u_1$!',
      },
      {
        label: 'Cubic Fast Method ($a+b+c+d$)',
        latex: '6a = D_3,\\quad 12a + 2b = d_2(1),\\quad 7a + 3b + c = d_1(1),\\quad a + b + c + d = u_1',
        note: '<u>Extended Cubic shortcut</u>: $D_3$ is constant 3rd difference; $d_2(1)$ is first 2nd-difference; $d_1(1) = u_2 - u_1$; $u_1$ is Term 1.',
      },
      {
        label: 'Geometric & 0th-Term Check',
        latex: 'u_n = a r^{n-1},\\qquad u_0 = \\begin{cases} c & \\text{(quadratic)} \\\\ d & \\text{(cubic)} \\end{cases}',
        note: 'For geometric sequences given non-consecutive terms $u_p, u_q$, divide: $\\frac{u_q}{u_p} = r^{q - p}$.',
      },
    ],
    keyFindings: [
      {
        title: '1. Fast Quadratic Method — Leading Column Equations ($2a, 3a+b, a+b+c$)',
        finding: 'Write the first $4$ terms, the 1st differences, and the constant 2nd difference $D_2$. Circle the **leading diagonal** under $u_1$ (`Term 1`) and match top-to-bottom: $2a = D_2 \\implies a$; then $3a + b = d_1 \\implies b$; then $a + b + c = u_1 \\implies c$.',
        noteBox: '<u>Why this always works</u>: substituting $n = 1, 2, 3$ into $an^2 + bn + c$ gives $u_1 = a+b+c$, $u_2 = 4a+2b+c$, $u_3 = 9a+3b+c$, so $d_1 = u_2 - u_1 = 3a + b$ and $D_2 = (5a+b) - (3a+b) = 2a$! <u>ALWAYS check $u_4$</u> (or step backwards once to $u_0 = c$) before moving on.',
      },
      {
        title: '2. Fast Cubic Method — Leading Column Equations ($6a, 12a+2b, 7a+3b+c, a+b+c+d$)',
        finding: 'When 2nd differences are NOT constant, take a **3rd difference row**. If $D_3$ is constant, the sequence is **cubic** $u_n = an^3 + bn^2 + cn + d$. Solve the four leading-column equations from bottom to top: $6a = D_3$, $12a + 2b = d_2(1)$, $7a + 3b + c = d_1(1)$, and $a + b + c + d = u_1$.',
        noteBox: '<u>Alternative safety check</u>: once you get $a = \\frac{D_3}{6}$, you can also subtract $an^3$ from every term ($n^3 = 1, 8, 27, 64, 125$) to reduce the sequence to a simpler quadratic $bn^2 + cn + d$ and confirm $b, c, d$!',
      },
      {
        title: '3. Geometric, Fraction, Symbolic $p/q$, & Sum-to-Term ($S_n$) Sequences',
        finding: 'If consecutive ratios $\\frac{u_2}{u_1} = \\frac{u_3}{u_2} = r$ are constant, use $u_n = u_1 r^{n-1}$ (watch for negative alternating ratios like $r = -2$). For **fraction sequences**, solve numerator and denominator **independently** (and for symbolic next-term questions like "one term is $\\frac{p}{q}$", apply the term-to-term rule separately to top and bottom, e.g. $\\frac{p+1}{2q}$). If given the sum $S_n$ of the first $n$ terms, remember $u_n = S_n - S_{n-1}$. To test if $K$ is in a sequence, solve $u_n = K$: $n$ <u>MUST be a positive integer</u> ($n \\in \\mathbb{Z}^+$).',
        noteBox: 'Never confuse geometric growth ($r^n$, constant ratio) with polynomial growth ($n^2$ or $n^3$, constant 2nd/3rd difference). Also watch missing-parameter questions like "the $4$th term of $\\frac{n}{2n + k}$ is $\\frac{12}{25}$, find $k$".',
      },
    ],
    studyNotes: [
      {
        heading: 'Quadratic Sequences: Fast $a+b+c$ Method vs Subtracting $an^2$',
        body: 'In Paper 2 and Paper 4, the **Fast Leading-Column Method** finds $a, b, c$ in under $30$ seconds without building an extra subtraction table, while subtracting $an^2$ acts as a foolproof backup when coefficients are fractions like $\\frac{1}{2}n^2$ or $\\frac{1}{4}n^3 + an^2 + bn$.',
        bullets: [
          'Step 1 (2nd difference): $2a = D_2 \\implies a = \\frac{D_2}{2}$. (Example: $D_2 = 4 \\implies a = 2$.)',
          'Step 2 (First 1st-difference): $3a + b = d_1 = u_2 - u_1 \\implies b = d_1 - 3a$.',
          'Step 3 (First term): $a + b + c = u_1 \\implies c = u_1 - a - b$.',
          '0th-term cross-check: continue the difference pattern backward one step to $n = 0$: $d_0 = d_1 - D_2$, then $u_0 = u_1 - d_0$. That $u_0$ MUST equal $c$!',
        ],
        noteBox: 'Always substitute $n = 4$ into your final $an^2 + bn + c$ formula to verify it reproduces $u_4$ identically.',
      },
      {
        heading: 'Cubic Sequences: Fast $6a, 12a+2b, 7a+3b+c, a+b+c+d$ Method',
        body: 'For any cubic $u_n = an^3 + bn^2 + cn + d$, substituting $n = 1, 2, 3, 4$ creates the universal leading-column coefficients down the left edge of the difference pyramid:',
        bullets: [
          'Row 3 (Constant 3rd difference): $6a = D_3 \\implies a = \\frac{D_3}{6}$. (If $D_3 = 6$, $a = 1$; if $D_3 = 12$, $a = 2$.)',
          'Row 2 (First 2nd difference $d_2(1) = u_3 - 2u_2 + u_1$): $12a + 2b = d_2(1) \\implies b = \\frac{d_2(1) - 12a}{2}$.',
          'Row 1 (First 1st difference $d_1(1) = u_2 - u_1$): $7a + 3b + c = d_1(1) \\implies c = d_1(1) - 7a - 3b$.',
          'Row 0 (First term $u_1$): $a + b + c + d = u_1 \\implies d = u_1 - a - b - c$. Finally check $u_5$!',
        ],
        noteBox: 'Shortcut for simple shifted cubes: always keep $n^3 = 1, 8, 27, 64, 125$ in mind! If your terms are $0, 7, 26, 63, 124$, you can spot $u_n = n^3 - 1$ immediately without writing a full pyramid.',
      },
    ],
    workedExamples: [
      {
        title: 'Quadratic sequence using the Fast $a+b+c$ Method (Extended)',
        question: 'Find the $n\\text{th}$ term of the quadratic sequence $3, 8, 17, 30, 47, \\dots$ using the $2a, 3a+b, a+b+c$ method, and find which term equals $278$.',
        marks: 5,
        steps: [
          'First differences: $5, 9, 13, 17$. Second differences: constant $D_2 = 4$.',
          'Solve the leading-column equations: $2a = 4 \\implies a = 2$; $3a + b = d_1 = 5 \\implies 6 + b = 5 \\implies b = -1$; $a + b + c = u_1 = 3 \\implies 2 - 1 + c = 3 \\implies c = 2$.',
          'Formula: $u_n = 2n^2 - n + 2$. (Cross-check $n = 4$: $2(16) - 4 + 2 = 30$; 0th-term check: $d_0 = 5 - 4 = 1$, $u_0 = 3 - 1 = 2 = c$.)',
          'Set $2n^2 - n + 2 = 278 \\implies 2n^2 - n - 276 = 0 \\implies (n - 12)(2n + 23) = 0$. Since $n$ is a positive integer, $n = 12$.',
        ],
        answer: '$u_n = 2n^2 - n + 2$; $278$ is the $12$th term',
        markSchemeNotes: 'M1 for $D_2 = 4 \\implies a = 2$, M1 for $3a + b = 5$ and $a + b + c = 3$, A1 for $2n^2 - n + 2$, M1 setting $= 278$, A1 for $n = 12$.',
      },
      {
        title: 'Cubic sequence using the Fast $6a, 12a+2b, 7a+3b+c, a+b+c+d$ Method (Extended)',
        question: 'Find the $n\\text{th}$ term of the cubic sequence $2, 11, 38, 95, 194, \\dots$.',
        marks: 4,
        steps: [
          '1st differences: $9, 27, 57, 99$ (so $d_1(1) = 9$).',
          '2nd differences: $18, 30, 42$ (so $d_2(1) = 18$).',
          '3rd differences: constant $D_3 = 12$.',
          'Solve leading column: $6a = 12 \\implies a = 2$; $12(2) + 2b = 18 \\implies 2b = -6 \\implies b = -3$; $7(2) + 3(-3) + c = 9 \\implies 14 - 9 + c = 9 \\implies c = 4$; $2 + (-3) + 4 + d = 2 \\implies d = -1$.',
          'Check $n = 5$: $2(125) - 3(25) + 4(5) - 1 = 250 - 75 + 20 - 1 = 194$ ✓.',
        ],
        answer: '$u_n = 2n^3 - 3n^2 + 4n - 1$',
        markSchemeNotes: 'B1 for 3rd difference $12$, M1 for $a = 2$ and $b = -3$, M1 for $c = 4, d = -1$, A1 for $2n^3 - 3n^2 + 4n - 1$.',
      },
    ],
    commonMistakes: [
      'Using $a = D_2$ instead of $a = \\frac{D_2}{2}$ for quadratic sequences, or $a = D_3$ instead of $a = \\frac{D_3}{6}$ for cubic sequences.',
      'In $3a + b = d_1$ and $7a + 3b + c = d_1$, using the 2nd difference instead of the 1st difference $u_2 - u_1$.',
      'Forgetting that $n$ must be a positive whole number ($n \\ge 1$) when testing whether a value is in the sequence.',
    ],
    quickCheck: {
      id: 'qc-2.7',
      prompt: 'A quadratic sequence begins $4, 11, 22, 37, \\dots$. Using $2a = D_2,\\ 3a+b = d_1,\\ a+b+c = u_1$, find the $10$th term.',
      answer: '211',
      numericAnswer: 211,
      tolerance: 0,
      hint: '$D_2 = 4 \\implies a = 2$; $3(2)+b = 7 \\implies b = 1$; $2+1+c = 4 \\implies c = 1$. So $u_n = 2n^2 + n + 1$.',
      solution: '$u_n = 2n^2 + n + 1 \\implies u_{10} = 2(100) + 10 + 1 = 211$.',
    },
    sandbox: 'sequence-explorer',
  },
  {
    id: '2.8',
    chapterId: 2,
    code: '2.8',
    title: 'Proportion',
    tier: 'Extended',
    summary: 'Express direct and inverse variation algebraically ($y \\propto x^n$, $y \\propto \\frac{1}{x^n}$) and calculate unknown values.',
    coreObjectives: [
      'Understand basic direct proportion in ratio tables.',
    ],
    extendedObjectives: [
      'Express direct and inverse proportion in algebraic terms and use this form of expression to find unknown quantities.',
    ],
    keyFormulas: [
      { label: 'Direct proportion', latex: 'y \\propto x^n \\implies y = k x^n' },
      { label: 'Inverse proportion', latex: 'y \\propto \\frac{1}{x^n} \\implies y = \\frac{k}{x^n}' },
      { label: 'Shifted binomial variation', latex: 'y \\propto (x + 3)^2 \\implies y = k(x + 3)^2 \\quad \\text{(NEVER replace by } kx^2\\text{)}' },
    ],
    studyNotes: [
      {
        heading: 'Three-step proportionality method & shifted expressions',
        body: '1. Write the proportional equation with constant $k$ — keeping shifted expressions intact (e.g. $y = k\\sqrt{x - 3}$ or $y = \\frac{k}{(x - 3)^2}$). 2. Substitute the given pair $(x, y)$ to solve for $k$. 3. Write the full formula with your numeric $k$ and evaluate or rearrange for $x$.',
      },
      {
        heading: 'Factor & percentage change effects without solving for $k$',
        body: 'If $y \\propto \\frac{1}{\\sqrt{x}}$ and $x$ increases by a factor of $4$ ($x \\to 4x$), then $y_{\\text{new}} = \\frac{k}{\\sqrt{4x}} = \\frac{1}{2}y$, so $y$ changes by factor $p = \\frac{1}{2}$. If energy $E \\propto v^2$ and speed $v$ increases by $30\\%$ ($v \\to 1.3v$), then $E_{\\text{new}} = (1.3)^2 E = 1.69E$, which is a $69\\%$ increase!',
      },
    ],
    workedExamples: [
      {
        title: 'Shifted inverse-square proportion & factor change (Extended)',
        question: '(a) $y$ is inversely proportional to $(x + 2)^2$. When $x = 1$, $y = 4$. Find $x$ ($x > 0$) when $y = \\frac{9}{4}$. (b) $F$ is inversely proportional to $d^2$. When $d$ is halved, by what factor does $F$ increase?',
        marks: 5,
        steps: [
          '(a) Write $y = \\frac{k}{(x + 2)^2}$. Substitute $(1, 4)$: $4 = \\frac{k}{3^2} \\implies k = 36$.',
          'Set $y = \\frac{9}{4}$: $\\frac{9}{4} = \\frac{36}{(x + 2)^2} \\implies (x + 2)^2 = 16 \\implies x + 2 = 4$ ($x > 0$), so $x = 2$.',
          '(b) Replace $d$ with $\\frac{d}{2}$: $F_{\\text{new}} = \\frac{k}{(d/2)^2} = \\frac{4k}{d^2} = 4F$, so $F$ increases by a factor of $4$.',
        ],
        answer: '(a) $x = 2$; (b) factor of $4$',
        markSchemeNotes: 'M1 for $y = \\frac{k}{(x+2)^2}$, A1 $k=36$, M1A1 $x=2$; B1 factor $4$.',
      },
    ],
    commonMistakes: [
      'Forgetting to square or take the square root of shifted brackets like $(x - 3)^2$ or $\\sqrt{x + 4}$, or answering "$1.69\\%$" instead of "$69\\%$" increase.',
    ],
    quickCheck: {
      id: 'qc-2.8',
      prompt: '$P$ is directly proportional to $t^2$. When $t = 2$, $P = 20$. Find $P$ when $t = 5$.',
      answer: '125',
      numericAnswer: 125,
      tolerance: 0,
      hint: '$P = kt^2 \\implies 20 = 4k \\implies k = 5$.',
      solution: '$P = 5t^2 \\implies P = 5(5^2) = 125$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '2.9',
    chapterId: 2,
    code: '2.9',
    title: 'Graphs in practical situations',
    tier: 'Core & Extended',
    summary: 'Interpret and draw conversion graphs, distance–time graphs, and speed–time graphs (calculating acceleration, deceleration, distance travelled, unit conversions, and catch-up distances).',
    coreObjectives: [
      'Interpret and use graphs in practical situations including travel graphs and conversion graphs.',
      'Draw graphs from given data and spot impossible segments (vertical jumps or backwards time).',
    ],
    extendedObjectives: [
      'Apply rate of change to kinematics involving distance–time and speed–time graphs, acceleration, deceleration, and unit conversions ($\\text{km/h}^2$ to $\\text{m/s}^2$, $\\text{km}$ to $\\text{m}$).',
      'Calculate distance travelled as area under a speed–time graph and find unknown speeds/times from difference in distance between two vehicles.',
    ],
    keyFormulas: [
      { label: 'Distance–Time Graph', latex: '\\text{Gradient} = \\text{Speed}' },
      { label: 'Speed–Time Graph', latex: '\\text{Gradient} = \\text{Acceleration}, \\qquad \\text{Area under graph} = \\text{Distance}' },
      { label: 'Average speed over journey', latex: '\\text{Average speed} = \\frac{\\text{Total distance travelled}}{\\text{Total time taken}}' },
    ],
    studyNotes: [
      {
        heading: 'Always check which graph is plotted AND match your units!',
        body: 'Students frequently confuse Distance–Time and Speed–Time graphs. A horizontal line on a Distance–Time graph means STATIONARY ($v = 0$), whereas a horizontal line on a Speed–Time graph means CONSTANT SPEED (acceleration $= 0$). Break speed–time areas into triangles, rectangles, and trapeziums. Watch Paper 4 unit traps: if speed is in $\\text{m/s}$ and total distance is $45\\text{ km}$, convert $45\\text{ km} = 45\\,000\\text{ m}$ and convert any time $T$ in minutes to $60T$ seconds before setting Area $= \\text{Distance}$! Similarly, $1944\\text{ km/h}^2 = \\frac{1944 \\times 1000}{3600^2} = 0.15\\text{ m/s}^2$.',
      },
      {
        heading: 'Impossible travel-graph segments & two-vehicle problems',
        body: 'On a speed–time or distance–time graph, a vertical line or a segment sloping backwards in time is physically impossible (infinite acceleration or travelling back in time). When comparing a car and a bus on the same speed–time axes ("the car travelled $134\\text{ m}$ more than the bus"), subtract the smaller area from the larger area and set equal to $134$.',
      },
    ],
    workedExamples: [
      {
        title: 'Area under a speed–time graph with unit conversion (Extended)',
        question: '(a) A train accelerates from rest to $24\\text{ m/s}$ in $12\\text{ s}$, cruises at $24\\text{ m/s}$ for $30\\text{ s}$, then decelerates to rest in $8\\text{ s}$. Calculate the total distance. (b) A car travels at $30\\text{ m/s}$ after accelerating from rest for $15\\text{ s}$. After $T$ minutes total, the distance travelled is $45\\text{ km}$. Find $T$.',
        marks: 6,
        steps: [
          '(a) Trapezium with parallel sides $30\\text{ s}$ and $(12 + 30 + 8) = 50\\text{ s}$, height $24\\text{ m/s}$: Area $= \\frac{1}{2}(30 + 50) \\times 24 = 960\\text{ m}$.',
          '(b) Convert $45\\text{ km} = 45\\,000\\text{ m}$ and total time $= 60T\\text{ seconds}$.',
          'Split area into initial triangle $+$ constant-speed rectangle: $\\frac{1}{2}(15)(30) + 30(60T - 15) = 45\\,000$.',
          'Simplify and solve: $225 + 1800T - 450 = 45\\,000 \\implies 1800T = 45\\,225 \\implies T = 25.125\\text{ min}$ ($25.1\\text{ min}$ to $3$ s.f.).',
        ],
        answer: '(a) $960\\text{ m}$; (b) $T = 25.1\\text{ min}$ (exact $25.125$)',
        markSchemeNotes: 'M1 trapezium area, A1 $960$; B1 $45\\,000\\text{ m}$ and $60T$, M1 triangle $+$ rectangle equation, A1 $T$.',
      },
    ],
    commonMistakes: [
      'Reading speed off a distance–time graph without computing gradient, forgetting $\\frac{1}{2}$ in triangular areas, or mixing $\\text{km}$ / $\\text{min}$ with $\\text{m/s}$.',
    ],
    quickCheck: {
      id: 'qc-2.9',
      prompt: 'On a speed–time graph, a car slows uniformly from $30\\text{ m/s}$ to $10\\text{ m/s}$ in $5\\text{ seconds}$. What is its deceleration in $\\text{m/s}^2$?',
      answer: '4',
      numericAnswer: 4,
      tolerance: 0,
      hint: 'Acceleration $= \\frac{10 - 30}{5} = -4\\text{ m/s}^2$. Deceleration is positive.',
      solution: 'Deceleration $= \\frac{30 - 10}{5} = 4\\text{ m/s}^2$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '2.10',
    chapterId: 2,
    code: '2.10',
    title: 'Graphs of functions',
    tier: 'Core & Extended',
    summary: 'Construct tables of values, plot linear, quadratic, cubic, reciprocal, and exponential graphs, estimate gradients via tangents, count roots for $f(x) = k$, and solve equations graphically.',
    coreObjectives: [
      'Construct tables of values for functions of the form $ax + b$, $\\pm x^2 + ax + b$, $\\frac{a}{x}$ ($x \\neq 0$).',
      'Draw and interpret these graphs and solve linear and quadratic equations approximately by graphical methods.',
    ],
    extendedObjectives: [
      'Construct and plot cubic, combined ($\\frac{x^2}{2} + \\frac{1}{x^2} - \\frac{2}{x}$), and exponential ($a^x$, $2 \\times 0.5^x - 1$) graphs, draw tangents (including from an external point) to estimate gradients, find $k$ values for given numbers of solutions, and identify straight lines solving $f(x) = g(x)$.',
    ],
    keyFormulas: [
      { label: 'Graphical solution rearrangement', latex: '\\text{To solve } f(x) = 0 \\text{ using plotted } y = g(x), \\text{ draw } y = g(x) - f(x)' },
    ],
    studyNotes: [
      {
        heading: 'Forward & reverse straight-line graph matching',
        body: 'If you have plotted $y = x^2 - 3x + 1$ and need to solve $x^2 - 5x - 2 = 0$, rearrange the new equation so the left-hand side matches your plotted curve: $x^2 - 3x + 1 = 2x + 3$, then draw $y = 2x + 3$. Reverse question: if a line drawn on $y = x^2 - 2x + 1$ solves $x^2 - 7x + 5 = 0$, subtract the target from the plotted curve: $y = (x^2 - 2x + 1) - (x^2 - 7x + 5) = 5x - 4$!',
      },
      {
        heading: 'Horizontal line $y = k$: counting $3$, $2$, or $0$ solutions',
        body: 'Cambridge often plots a cubic or exponential curve and asks for values of $k$ giving $3$, $2$, or $0$ solutions to $f(x) = k$. Think of a horizontal ruler $y = k$: for a cubic with a local maximum $M$ and local minimum $m$, $f(x) = k$ has **$3$ solutions** when $m < k < M$, **$2$ solutions** right ON a turning point ($k = M$ or $k = m$), and **$1$ solution** outside. For exponential $y = 2 \\times 0.5^x - 1$, there are **no solutions** when $k$ lies on or below the horizontal asymptote $y = -1$ (so highest integer $k = -1$)!',
      },
    ],
    workedExamples: [
      {
        title: 'Matching a plotted curve to a new equation & finding $k$ (Extended)',
        question: '(a) The graph of $y = x^2 + 2x - 5$ is drawn. State the equation of the straight line you should draw to solve $x^2 - x - 7 = 0$. (b) The cubic $y = 2x^3 + 6x^2 - 2.5$ has local maximum $5.5$ and local minimum $-2.5$. State the two values of $k$ for which $2x^3 + 6x^2 - 2.5 = k$ has exactly two solutions.',
        marks: 4,
        steps: [
          '(a) Isolate $x^2 + 2x - 5$ on the left: $x^2 + 2x - 5 = 3x + 2$, so draw $y = 3x + 2$.',
          '(b) A horizontal line $y = k$ cuts a cubic twice only when it sits tangent to either turning point: $k = 5.5$ or $k = -2.5$.',
        ],
        answer: '(a) $y = 3x + 2$; (b) $k = 5.5$ or $k = -2.5$',
        markSchemeNotes: 'M1 isolating $x^2+2x-5$, A1 $y = 3x + 2$; B1 each turning-point height.',
      },
    ],
    commonMistakes: [
      'Connecting quadratic or reciprocal points with straight ruler segments instead of a smooth curve.',
      'Drawing a line across the $x = 0$ asymptote of a reciprocal graph $y = \\frac{a}{x}$, or missing the sign flip when subtracting equations to find $y = mx + c$.',
    ],
    quickCheck: {
      id: 'qc-2.10',
      prompt: 'For $y = x^2 - 4x + 1$, what is the $y$-value when $x = -2$?',
      answer: '13',
      numericAnswer: 13,
      tolerance: 0,
      hint: '$(-2)^2 - 4(-2) + 1 = 4 + 8 + 1$.',
      solution: '$4 + 8 + 1 = 13$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '2.11',
    chapterId: 2,
    code: '2.11',
    title: 'Sketching curves',
    tier: 'Core & Extended',
    summary: 'Recognise and sketch linear, quadratic, cubic (positive, negative, and double-root), reciprocal, and exponential ($a^x$, $2^{-x}$) curves with intercepts, turning points, and asymptotes.',
    coreObjectives: [
      'Recognise, sketch and interpret graphs of linear and quadratic functions (finding roots and turning point coordinates).',
    ],
    extendedObjectives: [
      'Recognise, sketch and interpret cubic ($+x^3$ vs $-x^3$ end behaviour and repeated roots like $x(x - 2)^2$), reciprocal ($\\frac{a}{x}, \\frac{a}{x^2}$), and exponential ($ka^x$, $2^{-x}$) curves and identify asymptotes.',
    ],
    keyFormulas: [
      { label: 'Three quadratic forms', latex: 'y = ax^2 + bx + c = a(x - h)^2 + k = a(x - x_1)(x - x_2)' },
      { label: 'Axis of symmetry & vertex', latex: 'x = -\\frac{b}{2a} = h = \\frac{x_1 + x_2}{2},\\qquad \\text{Vertex } (h, k)' },
      { label: 'Cubic standard & factored forms', latex: 'y = ax^3 + bx^2 + cx + d \\qquad \\Longleftrightarrow \\qquad y = k(x - \\alpha)(x - \\beta)(x - \\gamma)' },
      { label: 'Cubic y-intercept & turning points', latex: '\\text{y-int: } (0, d) \\text{ or } (0, -k\\alpha\\beta\\gamma); \\qquad \\text{Local max/min: } \\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0' },
      { label: 'Cubic end behaviour', latex: '+ax^3 \\ (a > 0): \\swarrow \\text{ to } \\nearrow \\qquad -ax^3: \\nwarrow \\text{ to } \\searrow' },
    ],
    studyNotes: [
      {
        heading: 'The Three Quadratic Function Forms, Concavity & Axis of Symmetry',
        body: 'Recognise immediately which key features each algebraic form reveals on a parabola $y = ax^2 + bx + c$: (1) **General Form** $ax^2 + bx + c$ gives the $y$-intercept $(0, c)$ directly, opening **upward** ($\\cup$, minimum vertex) when $a > 0$ or **downward** ($\\cap$, maximum vertex) when $a < 0$; its axis of symmetry is $x = -\\frac{b}{2a}$. (2) **Vertex (Completed-Square) Form** $a(x - h)^2 + k$ reveals the turning point $(h, k)$ and axis of symmetry $x = h$ directly. (3) **Factored Form** $a(x - x_1)(x - x_2)$ reveals the $x$-intercepts $(x_1, 0)$ and $(x_2, 0)$ directly, with axis of symmetry halfway between them at $x = \\frac{x_1 + x_2}{2}$.',
      },
      {
        heading: 'What Comes First on Cubics? Shape & Intercepts First ([IGCSE 0580] vs [Add Math 0606])',
        body: '**Yes—when learning cubic graphs, overall SHAPE and intercepts come FIRST; exact local min/local max coordinates are NOT always needed initially!** Prioritize in two levels: **(1) Priority 1 (Sketching Foundation — [IGCSE 0580] & [Add Math 0606] Ch. 4):** get the end behaviour right ($a > 0$: $\\swarrow\\to\\nearrow$; $a < 0$: $\\nwarrow\\to\\searrow$), plot/label the **$y$-intercept** ($x = 0$) and **$x$-intercepts** (crossing cleanly at simple factors $(x - \\alpha)$ and bouncing tangentially at $(x - \\beta)^2$), and draw one smooth S-curve. **(2) Priority 2 (Exact Turning Points — Only when asked in [IGCSE 0580] 2.12 or [Add Math 0606] Ch. 14):** locate exact local max/local min via $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ only if the question asks for stationary points or horizontal-line $f(x) = k$ root counts! **Curriculum Split:** **[IGCSE 0580]** focuses on table-of-values plotting, shape recognition, bounce $x(x-a)^2$, and $y=k$ intersections; **[Add Math 0606]** adds factored equation recovery $k(x-\\alpha)(x-\\beta)(x-\\gamma)$, **modulus graphs $y = |f(x)|$**, **cubic inequalities**, and Factor Theorem splitting.',
      },
      {
        heading: 'Cubic Graphs: y-Intercept, Factored Coefficients ($k$ & $a,b,c,d$), Local Max & Min',
        body: 'Every Cambridge cubic $y = ax^3 + bx^2 + cx + d$ ($a \\neq 0$) rises $\\swarrow\\to\\nearrow$ when $a > 0$ (local max first, then local min) or falls $\\nwarrow\\to\\searrow$ when $a < 0$ (local min first, then local max). **(1) $y$-intercept:** in standard form, set $x = 0$ to read $(0, d)$ straight away; in factored form $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$, NEVER expand first—plug $x = 0$ directly to get $y_0 = k(-\\alpha)(-\\beta)(-\\gamma)$! **(2) Coefficients when already factored ([Add Math 0606] / Extended):** if a graph gives roots $\\alpha, \\beta, \\gamma$ (or bounce root $(x - \\beta)^2$), plug any non-root point $(x_1, y_1)$ such as $(0, y_0)$ into $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ to solve for leading coefficient $k$; if asked for $a, b, c, d$, expand two brackets first, multiply by the third, then scale every term by $k$ (watch reversed brackets like $(2 - x) = -(x - 2)$ or $(2x - 1)$!). **(3) Local max & local min (Optional for pure sketching; required when calculus/turning points are asked):** cubics go to $\\pm\\infty$, so peaks/valleys are **local** extrema, NOT midpoints between roots. Solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ (if $\\Delta \\le 0$, $0$ turning points exist), substitute each $x$ into $y$, and classify via $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 6ax + 2b$ ($< 0$ max, $> 0$ min). Bounce shortcut: $(x - \\beta)^2$ has $(\\beta, 0)$ as a turning point and the second at $x = \\frac{2\\alpha + \\beta}{3}$!',
      },
      {
        heading: 'When a Cubic Is NOT in Factored Form ($y = ax^3 + bx^2 + cx + d$)',
        body: 'Do NOT force factorisation if $y = ax^3 + bx^2 + cx + d$ cannot split cleanly! Follow the Cambridge two-path rule: **(A) Check for easy factorisation first:** pull out a common factor like $x$ (e.g. $x^3 - 4x^2 + 4x = x(x - 2)^2$) or spot a simple root $r$ dividing $d$ ($f(r) = 0$ by Factor Theorem) to divide into $(x - r)(px^2 + qx + s)$. **(B) If it does NOT factorise cleanly:** (1) read the **$y$-intercept $(0, d)$** immediately; (2) check end behaviour from the sign of $a$; (3) find **local maximum & local minimum** straight from $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ (using the quadratic formula if needed!); (4) build a **table of values** around the turning points and $(0, d)$ to plot a smooth S-curve, locating approximate $x$-intercepts wherever $y$ **changes sign** ($+$ to $-$ or $-$ to $+$).',
      },
      {
        heading: 'What Cambridge expects on a sketch (including double-root & negative cubics)',
        body: 'A sketch does not need plotted grid squares, but MUST show: (1) correct overall shape and end behaviour ($+x^3$ rises on the right; $-x^3$ falls on the right), (2) all $x$-intercepts and $y$-intercept labelled clearly — watch **repeated factors** like $y = x^3 - 4x^2 + 4x = x(x - 2)^2$, where the curve **touches and bounces** off the $x$-axis at $(2, 0)$ without crossing!, (3) local max & local min coordinates (or turning point regions matching gradient-sign clues: $+ \\to 0 \\to -$ gives local maximum), and (4) exponential $y = 4^x$ (rising left-to-right through $(0,1)$) vs $y = 2^{-x}$ (decaying rightwards through $(0,1)$ with asymptote $y = 0$).',
      },
    ],
    workedExamples: [
      {
        title: 'Turning point, intercepts & double-root cubic sketch',
        question: '(a) State the turning point and $y$-intercept of $y = (x - 3)^2 - 5$. (b) Write $y = x^3 - 4x^2 + 4x$ in factored form $x(x - a)^2$ and describe how it meets the $x$-axis.',
        marks: 4,
        steps: [
          '(a) Minimum when $x = 3$, $y = -5$: turning point $(3, -5)$. At $x = 0$, $y = (-3)^2 - 5 = 4$: $(0, 4)$.',
          '(b) Factor $x$: $y = x(x^2 - 4x + 4) = x(x - 2)^2$, so $a = 2$.',
          'The curve crosses the $x$-axis at $(0, 0)$ and **touches** the $x$-axis (local minimum) at $(2, 0)$ before rising to $+\\infty$.',
        ],
        answer: '(a) $(3, -5)$, $(0, 4)$; (b) $y = x(x - 2)^2$, crosses $(0,0)$, touches $(2,0)$',
        markSchemeNotes: 'B1 $(3,-5)$, B1 $(0,4)$; B1 $x(x-2)^2$, B1 smooth cubic crossing $0$ and turning on $x$-axis at $2$.',
      },
      {
        title: 'Unfactored cubic: y-intercept, local max/min & sketching $y = x^3 - 3x^2 - 9x + 5$',
        question: 'A cubic curve has non-factorised equation $y = x^3 - 3x^2 - 9x + 5$. (a) State its $y$-intercept and end behaviour. (b) Find the coordinates of its local maximum and local minimum.',
        marks: 6,
        steps: [
          '(a) Set $x = 0$: $y = 5 \\implies$ $y$-intercept is $(0, 5)$. Since $a = +1 > 0$, the curve goes $\\swarrow$ on the left to $\\nearrow$ on the right.',
          '(b) Differentiate: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3x^2 - 6x - 9$. Set $= 0$: $3(x^2 - 2x - 3) = 3(x - 3)(x + 1) = 0 \\implies x = -1$ or $x = 3$.',
          'Find $y$-coordinates from the ORIGINAL equation: at $x = -1$, $y = (-1)^3 - 3(-1)^2 - 9(-1) + 5 = 10$; at $x = 3$, $y = 27 - 27 - 27 + 5 = -22$.',
          'Classify via $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 6x - 6$: at $x = -1$, $-12 < 0 \\implies$ **Local Maximum $(-1, 10)$**; at $x = 3$, $+12 > 0 \\implies$ **Local Minimum $(3, -22)$**.',
        ],
        answer: '(a) $(0, 5)$, $\\swarrow\\nearrow$; (b) Local max $(-1, 10)$, Local min $(3, -22)$',
        markSchemeNotes: 'B1 $(0,5)$, B1 end behaviour; M1 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$, A1 both $(x,y)$, M1A1 classification.',
      },
    ],
    commonMistakes: [
      'Writing the turning point of $(x - 3)^2 - 5$ as $(-3, -5)$ instead of $(+3, -5)$, or crossing straight through $(2, 0)$ on a repeated factor $(x - 2)^2$.',
      'Assuming $k = 1$ in factored form $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ instead of solving for $k$ using the $y$-intercept $(0, y_0)$ or an extra point.',
      'Assuming cubic turning points sit halfway between $x$-intercepts (unlike parabolas, cubic peaks/valleys are NOT symmetric around roots—always use $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$!).',
    ],
    quickCheck: {
      id: 'qc-2.11',
      prompt: 'For the curve $y = (x + 4)^2 - 9$, what is the $x$-coordinate of the minimum turning point?',
      answer: '-4',
      numericAnswer: -4,
      tolerance: 0,
      hint: 'Set $x + 4 = 0$.',
      solution: '$x + 4 = 0 \\implies x = -4$ (vertex is at $(-4, -9)$).',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '2.12',
    chapterId: 2,
    code: '2.12',
    title: 'Differentiation',
    tier: 'Extended',
    summary: 'Differentiate polynomials $ax^n$, solve missing-power/coefficient derivatives, find tangent equations (including two parallel tangents), and classify stationary points on quadratics, cubics, and quartics ($x^4$).',
    coreObjectives: [
      'Connect gradient of a curve to rate of change.',
    ],
    extendedObjectives: [
      'Differentiate functions of the form $ax^n$ ($n$ a positive integer or zero), including equating derivatives ($2ax^7 + 3x^k \\to 42x^6 + 15x^{k-1}$).',
      'Find equations of tangents, find and classify stationary points (including quartics like $x^4 - 8x^2 + 5$), and determine $k$ ranges for fewer than $3$ roots of $f(x) = k$.',
    ],
    keyFormulas: [
      { label: 'Power rule', latex: 'y = ax^n \\implies \\frac{\\mathrm{d}y}{\\mathrm{d}x} = anx^{n-1}' },
      { label: 'Stationary points', latex: '\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0' },
      { label: 'Second derivative test', latex: '\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} > 0 \\text{ (Minimum)}, \\qquad \\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} < 0 \\text{ (Maximum)}' },
    ],
    studyNotes: [
      {
        heading: 'Finding and classifying turning points (cubics & quartics $x^4$)',
        body: 'Both $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ and derived-function notation $\\mathrm{f}\'(x)$ represent the gradient function. Step 1: Differentiate to find $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$. Step 2: Solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ — watch quartics like $y = x^4 - 8x^2 + 5$, where $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 4x^3 - 16x = 4x(x - 2)(x + 2) = 0$ gives **THREE** turning points ($x = 0, 2, -2$)! Step 3: Substitute back into the ORIGINAL $y$ equation to get $(x, y)$. Step 4: Use $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$ (or gradient sign change) to classify max vs min.',
      },
      {
        heading: 'Reverse derivatives, parallel tangents & root-count $k$ ranges',
        body: 'On Paper 2, you may be given a derivative like "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(2ax^7 + 3x^k) = 42x^6 + 15x^{k-1}$": match $14a = 42 \\implies a = 3$ and $3k = 15 \\implies k = 5$. When asked for **two tangents with gradient $10$**, solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 10$ to get TWO $x$-values, find each $y$, and write BOTH $y = 10x + c$ lines. And if $(x_0, y_{\\min})$ and $(x_1, y_{\\max})$ are the turning points of a cubic, $f(x) = k$ has **fewer than $3$ solutions** whenever $k \\le y_{\\min}$ or $k \\ge y_{\\max}$ (wait: strictly $< 3$ solutions includes $= 2$ at the turning points and $= 1$ outside, i.e. $k \\le y_{\\min}$ or $k \\ge y_{\\max}$!).',
      },
    ],
    workedExamples: [
      {
        title: 'Turning points of a cubic (Extended)',
        question: 'Find the coordinates of the stationary points of $y = x^3 - 3x^2 - 9x + 4$ and determine their nature.',
        marks: 5,
        steps: [
          'Differentiate: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3x^2 - 6x - 9$.',
          'Set to zero: $3(x^2 - 2x - 3) = 0 \\implies (x - 3)(x + 1) = 0 \\implies x = 3$ or $x = -1$.',
          'At $x = 3$: $y = 27 - 27 - 27 + 4 = -23$. At $x = -1$: $y = -1 - 3 + 9 + 4 = 9$.',
          'Second derivative: $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 6x - 6$. At $x = 3$, $+12 > 0$ (minimum); at $x = -1$, $-12 < 0$ (maximum).',
        ],
        answer: '$(-1, 9)$ Maximum, $(3, -23)$ Minimum',
        markSchemeNotes: 'M1 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$, M1 setting $=0$, A1 $(3,-23)$ and $(-1,9)$, M1A1 classifying.',
      },
      {
        title: 'Two points with a given tangent gradient (Paper 4)',
        question: 'A curve has equation $y = 5 + 8x - \\frac{4}{3}x^3$. Find the coordinates of the two points where the tangent has gradient $-28$.',
        marks: 5,
        steps: [
          'Differentiate: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 8 - 4x^2$.',
          'Set gradient $= -28$: $8 - 4x^2 = -28 \\implies 4x^2 = 36 \\implies x = \\pm 3$.',
          'At $x = 3$: $y = 5 + 24 - 36 = -7$. At $x = -3$: $y = 5 - 24 + 36 = 17$.',
        ],
        answer: '$(3, -7)$ and $(-3, 17)$',
        markSchemeNotes: 'B1 $8 - 4x^2$, M1 setting $= -28$, A1 $x = \\pm 3$, A1 both $(x, y)$ pairs.',
      },
    ],
    commonMistakes: [
      'Forgetting that the derivative of a constant is $0$, or cancelling $x = 0$ when solving $4x^3 - 16x = 0$ (never divide by $x$!).',
      'Giving only $x$-values when the question asks for coordinates $(x, y)$, or forgetting BOTH $\\pm$ roots in $x^2 = 9$.',
    ],
    quickCheck: {
      id: 'qc-2.12',
      prompt: 'For $y = 2x^3 - 6x + 5$, find the gradient of the curve at $x = 2$.',
      answer: '18',
      numericAnswer: 18,
      tolerance: 0,
      hint: '$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 6x^2 - 6$. Substitute $x = 2$.',
      solution: '$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 6(2)^2 - 6 = 24 - 6 = 18$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '2.13',
    chapterId: 2,
    code: '2.13',
    title: 'Functions',
    tier: 'Extended',
    summary: 'Evaluate function notation $\\mathrm{f}(x)$, state discrete ranges from finite domains, solve $\\mathrm{h}^{-1}(x) = k$ via $\\mathrm{h}(k)$, form composite functions $\\mathrm{fg}(x)$, and find inverse functions $\\mathrm{f}^{-1}(x)$.',
    coreObjectives: [
      'Evaluate linear algebraic expressions for given inputs.',
    ],
    extendedObjectives: [
      'Use function notation ($\\mathrm{f}(x) = 3x - 5$, $x^{\\frac{1}{5}}$, $2^x$), identify domain exclusions and finite ranges from discrete domains like $\\{-3, 0, 2\\}$.',
      'Find inverse functions $\\mathrm{f}^{-1}(x)$ (including rational $\\frac{10}{x-2}$ and cubic $x^3 + 1$), solve $\\mathrm{h}^{-1}(x) = k$, simplify $\\frac{2}{\\mathrm{f}(x)} - \\frac{5}{\\mathrm{g}(x)}$, and solve $\\mathrm{fg}(x) = \\mathrm{gf}(x)$.',
    ],
    keyFormulas: [
      { label: 'Composite function order', latex: '\\mathrm{fg}(x) = \\mathrm{f}(\\mathrm{g}(x)) \\quad \\text{(apply } \\mathrm{g} \\text{ first, then } \\mathrm{f}\\text{)}' },
      { label: 'Inverse shortcut & identity', latex: '\\mathrm{h}^{-1}(x) = k \\iff x = \\mathrm{h}(k), \\qquad \\mathrm{f}\\mathrm{f}^{-1}(x) = x' },
    ],
    studyNotes: [
      {
        heading: 'Core Concept & [IGCSE 0580] vs [Add Math 0606] Functions Boundary',
        body: 'A **Mapping** takes input $x$ to output $y$; a **Relation** connects $x$ and $y$; a **Function** is a relation where every input $x$ produces **exact one output $y$** (so only **One-to-One** e.g. $y = x - 2$ and **Many-to-One** e.g. $y = x^2 - 2$ are functions; **One-to-Many** $y = \\pm x$ and **Many-to-Many** $x^2 + y^2 = 4$ fail the **Vertical Line Test**). **[IGCSE 0580 Scope]:** function notation $\\mathrm{f}(x) = y$ or $\\mathrm{f}: x \\mapsto y$, finite/discrete ranges, zero-denominator exclusions, right-to-left composite $\\mathrm{fg}(x)$, 3-step algebraic inverse $\\mathrm{f}^{-1}(x)$, and $\\mathrm{h}^{-1}(x) = k \\iff x = \\mathrm{h}(k)$. **[Add Math 0606 Scope (Ch. 1)]:** Maximal/Largest Possible Domain & Range via Nature of Numbers ($x \\in \\mathbb{R}$; $x^2 \\ge 0$; $\\sqrt{x} \\implies x \\ge 0$; $\\frac{1}{x} \\implies x \\ne 0$, output $\\ne 0$), Horizontal Line Test & restricting many-to-one quadratics around turning point $x_{\\text{sp}}$, composite existence $R_g \\subseteq D_f$, reflection across $y = x$, and Modulus $|\\mathrm{f}(x)|$.',
      },
      {
        heading: 'Three-step method for $\\mathrm{f}^{-1}(x)$ & the instant $\\mathrm{h}^{-1}(x) = k$ shortcut ([IGCSE 0580])',
        body: '1. Write $y = \\mathrm{f}(x)$. 2. Swap $x$ and $y$. 3. Solve for $y$ and write $\\mathrm{f}^{-1}(x) = \\dots$ (watch root/power inverses: $x^3 + 1 \\leftrightarrow \\sqrt[3]{x - 1}$ and $x^{1/5} \\leftrightarrow x^5$). **Huge exam shortcut**: when asked "Find $x$ when $\\mathrm{h}^{-1}(x) = 5$", do NOT waste time deriving $\\mathrm{h}^{-1}(x)$ — simply compute $x = \\mathrm{h}(5)$! Similarly, $\\mathrm{ff}^{-1}(x - 1) = x - 1$ immediately, and $\\mathrm{f}(x) = \\mathrm{f}^{-1}(x)$ identifies a **self-inverse** function.',
      },
      {
        heading: 'Discrete ranges, excluded domains & combining functions into fractions ([IGCSE 0580])',
        body: 'When given a discrete domain such as $\\{-3, 0, 2\\}$ for $\\mathrm{g}(x) = 5 - 2x$, substitute each input to get the exact range set $\\{11, 5, 1\\}$. For denominators like $\\frac{1}{2x - 5}$, exclude $x = 2.5$ (domain $x \\in \\mathbb{R}, x \\neq 2.5$). Also practise writing function expressions such as $\\frac{2}{\\mathrm{f}(x)} - \\frac{5}{\\mathrm{g}(x)}$ or $(\\mathrm{f}(x))^2 - \\mathrm{ff}(x)$ as simplified polynomials/single fractions.',
      },
    ],
    workedExamples: [
      {
        title: 'Composite, exponential & inverse shortcut (Extended)',
        question: 'Given $\\mathrm{f}(x) = 3 - 2x$, $\\mathrm{g}(x) = 2x + 3$, and $\\mathrm{h}(x) = 2^x$: (a) Find $x$ when $\\mathrm{gg}(x) = 7$. (b) Find $x$ when $\\mathrm{h}^{-1}(x) = 5$.',
        marks: 5,
        steps: [
          '(a) $\\mathrm{gg}(x) = 2(2x + 3) + 3 = 4x + 9$. Set $4x + 9 = 7 \\implies 4x = -2 \\implies x = -0.5$.',
          '(b) Use inverse symmetry directly: $\\mathrm{h}^{-1}(x) = 5 \\implies x = \\mathrm{h}(5) = 2^5 = 32$.',
        ],
        answer: '(a) $x = -0.5$; (b) $x = 32$',
        markSchemeNotes: 'M1 for $2(2x+3)+3$, M1 for $4x+9=7$, A1 $-0.5$; M1 for $\\mathrm{h}(5)$, A1 $32$.',
      },
    ],
    commonMistakes: [
      'Computing $\\mathrm{fg}(x)$ when asked for $\\mathrm{gf}(x)$ — always work from the inside (right) to the outside (left).',
      'Confusing $\\mathrm{f}^{-1}(x)$ with the reciprocal $\\frac{1}{\\mathrm{f}(x)}$, or trying to take logarithms when $\\mathrm{h}^{-1}(x) = 5$ simply means $\\mathrm{h}(5)$!',
    ],
    quickCheck: {
      id: 'qc-2.13',
      prompt: 'If $\\mathrm{f}(x) = 3x + 2$ and $\\mathrm{g}(x) = x - 5$, calculate $\\mathrm{fg}(7)$.',
      answer: '8',
      numericAnswer: 8,
      tolerance: 0,
      hint: 'Find $\\mathrm{g}(7)$ first, then plug into $\\mathrm{f}$.',
      solution: '$\\mathrm{g}(7) = 7 - 5 = 2$, so $\\mathrm{f}(2) = 3(2) + 2 = 8$.',
    },
    sandbox: 'geogebra-graph',
  },
];

import React, { useEffect, useState } from 'react';
import { ChevronRight, Pin } from 'lucide-react';
import type { SubjectCode } from '../types/syllabus';
import { KaTeXFormula, MathText } from './MathText';

interface FormulaSheetModalProps {
  open: boolean;
  subject?: SubjectCode;
  onClose: () => void;
}

interface FormulaSheetEntry {
  title: string;
  latex: string;
  where: string;
  tier?: string;
}

const GIVEN_FORMULAS_0580: FormulaSheetEntry[] = [
  {
    title: 'Area of a trapezium',
    latex: 'A = \\frac{1}{2}(a + b)h',
    where: 'Where: $A$ = area; $a, b$ = lengths of the two **parallel** sides; $h$ = perpendicular height between them.',
    tier: 'Core & Extended',
  },
  {
    title: 'Curved surface area of a cylinder',
    latex: 'A = 2\\pi r h',
    where: 'Where: $A$ = curved surface area (excluding top & bottom circles); $r$ = circular base radius; $h$ = perpendicular cylinder height.',
    tier: 'Core & Extended',
  },
  {
    title: 'Volume of a prism / cylinder',
    latex: 'V = A_{\\text{cross}} l \\qquad V_{\\text{cyl}} = \\pi r^2 h',
    where: 'Where: $V$ = volume; $A_{\\text{cross}}$ = uniform cross-sectional area; $l$ = prism length; $r$ = base radius; $h$ = perpendicular height.',
    tier: 'Core & Extended',
  },
  {
    title: 'Curved surface area & volume of a cone',
    latex: 'A = \\pi r l \\qquad V = \\frac{1}{3}\\pi r^2 h',
    where: 'Where: $r$ = circular base radius; $h$ = perpendicular vertical height (apex to centre); $l = \\sqrt{r^2 + h^2}$ = slant height along the side.',
    tier: 'Core & Extended (2025+)',
  },
  {
    title: 'Surface area & volume of a sphere',
    latex: 'A = 4\\pi r^2 \\qquad V = \\frac{4}{3}\\pi r^3',
    where: 'Where: $A$ = total outer surface area; $V$ = volume; $r$ = sphere radius (for a hemisphere, total SA $= 2\\pi r^2 + \\pi r^2 = 3\\pi r^2$).',
    tier: 'Core & Extended (2025+)',
  },
  {
    title: 'Volume of a pyramid',
    latex: 'V = \\frac{1}{3} \\times \\text{base area} \\times h',
    where: 'Where: $V$ = pyramid volume; $\\text{base area}$ = area of the polygon base; $h$ = perpendicular height from base to apex.',
    tier: 'Core & Extended (2025+)',
  },
  {
    title: 'Quadratic formula',
    latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
    where: 'Where: $a$ = coefficient of $x^2$ ($a \\ne 0$); $b$ = coefficient of $x$; $c$ = constant term in $ax^2 + bx + c = 0$.',
    tier: 'Extended (2025+)',
  },
  {
    title: 'Sine rule & Cosine rule',
    latex: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} \\qquad a^2 = b^2 + c^2 - 2bc\\cos A',
    where: 'Where: $a, b, c$ = triangle side lengths; $A, B, C$ = interior angles directly **opposite** sides $a, b, c$ respectively.',
    tier: 'Extended (2025+)',
  },
  {
    title: 'Area of any triangle',
    latex: '\\text{Area} = \\frac{1}{2}ab\\sin C',
    where: 'Where: $a, b$ = lengths of any two adjacent sides; $C$ = **included** angle directly between sides $a$ and $b$.',
    tier: 'Extended (2025+)',
  },
];

const MEMORISED_FORMULAS_0580: FormulaSheetEntry[] = [
  {
    title: 'Compound Interest',
    latex: 'A = P\\left(1 + \\frac{r}{100}\\right)^n',
    where: 'Where: $A$ = final total amount (principal + interest); $P$ = initial principal; $r$ = interest rate per period ($\\%$); $n$ = number of compounding periods.',
  },
  {
    title: 'Pythagoras’ Theorem',
    latex: 'a^2 + b^2 = c^2',
    where: 'Where: $c$ = **hypotenuse** (longest side, opposite $90^\\circ$); $a, b$ = the two shorter perpendicular legs.',
  },
  {
    title: 'SOH CAH TOA',
    latex: '\\sin\\theta = \\frac{\\text{O}}{\\text{H}},\\quad \\cos\\theta = \\frac{\\text{A}}{\\text{H}},\\quad \\tan\\theta = \\frac{\\text{O}}{\\text{A}}',
    where: 'Where: $\\theta$ = acute reference angle; $\\text{O}$ = Opposite side to $\\theta$; $\\text{A}$ = Adjacent side next to $\\theta$; $\\text{H}$ = Hypotenuse.',
  },
  {
    title: 'Straight-line gradient & distance',
    latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}, \\qquad d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
    where: 'Where: $m$ = gradient (slope); $d$ = distance between points $(x_1, y_1)$ and $(x_2, y_2)$.',
  },
  {
    title: 'Interior angle sum of an n-gon',
    latex: 'S = (n - 2) \\times 180^\\circ',
    where: 'Where: $S$ = sum of all interior angles of any $n$-sided polygon; $n$ = number of sides ($n \\ge 3$).',
  },
  {
    title: 'Frequency Density (Histograms)',
    latex: '\\text{Frequency Density} = \\frac{\\text{Frequency}}{\\text{Class Width}}',
    where: 'Where: $\\text{Frequency}$ = count in the class (equals bar **area**); $\\text{Class Width} = \\text{upper boundary} - \\text{lower boundary}$.',
  },
];

const GIVEN_FORMULAS_0606: FormulaSheetEntry[] = [
  {
    title: 'Equation of a circle',
    latex: '(x - a)^2 + (y - b)^2 = r^2',
    where: 'Where: $(a, b)$ = coordinates of the circle centre; $r$ = circle radius ($r > 0$).',
    tier: 'Ch. 8 · Circle Geometry',
  },
  {
    title: 'Mensuration (Cone, Sphere, Pyramid)',
    latex: 'A_{\\text{cone}} = \\pi r l, \\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h, \\quad A_{\\text{sphere}} = 4\\pi r^2, \\quad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3, \\quad V_{\\text{pyr}} = \\frac{1}{3}Ah',
    where: 'Where: $r$ = base/sphere radius; $h$ = perpendicular vertical height; $l = \\sqrt{r^2 + h^2}$ = slant height of cone; $A$ = pyramid base area.',
    tier: '2025–2027 Formula Page',
  },
  {
    title: 'Quadratic equations & discriminant',
    latex: 'ax^2 + bx + c = 0 \\implies x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
    where: 'Where: $a, b, c$ = real coefficients ($a \\ne 0$); $\\Delta = b^2 - 4ac$ = discriminant ($> 0$: 2 roots, $= 0$: 1 repeated root, $< 0$: 0 real roots).',
    tier: 'Ch. 2 · Quadratics',
  },
  {
    title: 'Binomial Theorem (positive integer n)',
    latex: '(a + b)^n = a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\dots + \\binom{n}{r}a^{n-r}b^r + \\dots + b^n, \\quad \\binom{n}{r} = \\frac{n!}{(n-r)!r!}',
    where: 'Where: $a, b$ = first and second terms inside the bracket; $n$ = positive integer power; $r$ = term index ($0 \\le r \\le n$, $(r+1)$th term).',
    tier: 'Ch. 12 · Series',
  },
  {
    title: 'Arithmetic Series (AP)',
    latex: 'u_n = a + (n - 1)d \\qquad S_n = \\frac{1}{2}n\\{2a + (n - 1)d\\}',
    where: 'Where: $u_n$ = $n$th term; $S_n$ = sum of first $n$ terms; $a$ = first term; $d = u_{k+1} - u_k$ = common difference; $n$ = number/position of terms.',
    tier: 'Ch. 12 · Series',
  },
  {
    title: 'Geometric Series (GP) & Sum to Infinity',
    latex: 'u_n = ar^{n-1} \\qquad S_n = \\frac{a(1 - r^n)}{1 - r} \\;(r \\neq 1) \\qquad S_\\infty = \\frac{a}{1 - r} \\;(|r| < 1)',
    where: 'Where: $u_n$ = $n$th term; $S_n$ = sum of first $n$ terms; $S_\\infty$ = infinite sum; $a$ = first term; $r = \\frac{u_{k+1}}{u_k}$ = common ratio; $n$ = term count.',
    tier: 'Ch. 12 · Series',
  },
  {
    title: 'Trigonometric Pythagorean Identities',
    latex: '\\sin^2 A + \\cos^2 A = 1 \\qquad \\sec^2 A = 1 + \\tan^2 A \\qquad \\operatorname{cosec}^2 A = 1 + \\cot^2 A',
    where: 'Where: $A$ = any angle (degrees or radians where defined); $\\sec A = \\frac{1}{\\cos A}$, $\\operatorname{cosec} A = \\frac{1}{\\sin A}$, $\\cot A = \\frac{1}{\\tan A}$.',
    tier: 'Ch. 10 · Trigonometry',
  },
  {
    title: 'Triangle Laws (Sine, Cosine & Area)',
    latex: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} \\qquad a^2 = b^2 + c^2 - 2bc\\cos A \\qquad \\Delta = \\frac{1}{2}ab\\sin C',
    where: 'Where: $a, b, c$ = triangle side lengths; $A, B, C$ = interior angles opposite sides $a, b, c$; $\\Delta$ = triangle area.',
    tier: 'Ch. 9 & 10',
  },
];

const MEMORISED_FORMULAS_0606: FormulaSheetEntry[] = [
  {
    title: 'Circular Measure (θ in radians)',
    latex: 's = r\\theta, \\qquad A_{\\text{sector}} = \\frac{1}{2}r^2\\theta, \\qquad \\pi\\text{ rad} = 180^\\circ',
    where: 'Where: $s$ = arc length; $A_{\\text{sector}}$ = sector area; $r$ = circle radius; $\\theta$ = central angle strictly in **radians**.',
  },
  {
    title: 'Logarithm Laws & Change of Base',
    latex: '\\log_a(xy) = \\log_a x + \\log_a y, \\quad \\log_a\\!\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y, \\quad \\log_a b = \\frac{\\ln b}{\\ln a}',
    where: 'Where: $a$ = log base ($a > 0, a \\ne 1$); $x, y, b$ = strictly positive arguments ($> 0$); $\\ln = \\log_e$ (base $e \\approx 2.718$).',
  },
  {
    title: 'Permutations & Combinations',
    latex: '^nP_r = \\frac{n!}{(n - r)!}, \\qquad ^nC_r = \\binom{n}{r} = \\frac{n!}{(n - r)!r!}',
    where: 'Where: $n$ = total distinct items available; $r$ = items selected ($0 \\le r \\le n$). Use $^nP_r$ when **order matters** and $^nC_r$ when **order does not matter**.',
  },
  {
    title: 'Standard Derivatives (x in radians for trig)',
    latex: '\\frac{d}{dx}(x^n)=nx^{n-1}, \\quad \\frac{d}{dx}(e^{kx})=ke^{kx}, \\quad \\frac{d}{dx}(\\ln x)=\\frac{1}{x}, \\quad \\frac{d}{dx}(\\sin x)=\\cos x, \\quad \\frac{d}{dx}(\\cos x)=-\\sin x, \\quad \\frac{d}{dx}(\\tan x)=\\sec^2 x',
    where: 'Where: $x$ = independent variable ($x > 0$ for $\\ln x$, radians for trig); $n, k$ = constants; $e$ = Euler’s constant.',
  },
  {
    title: 'Chain, Product & Quotient Rules',
    latex: '\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}, \\qquad \\frac{d}{dx}(uv)=u\\frac{dv}{dx}+v\\frac{du}{dx}, \\qquad \\frac{d}{dx}\\!\\left(\\frac{u}{v}\\right)=\\frac{v\\frac{du}{dx}-u\\frac{dv}{dx}}{v^2}',
    where: 'Where: $u = u(x)$ and $v = v(x)$ = differentiable functions of $x$ ($v \\ne 0$ for quotient rule); $y$ = composite outer function of $u$.',
  },
  {
    title: 'Standard Integrals & Kinematics',
    latex: '\\int (ax+b)^n\\,dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+c \\;(n\\neq -1), \\quad \\int \\frac{1}{ax+b}\\,dx=\\frac{1}{a}\\ln|ax+b|+c, \\quad v=\\frac{ds}{dt}, \\; a=\\frac{dv}{dt}',
    where: 'Where: $a, b$ = constants ($a \\ne 0$); $n$ = power; $c$ = constant of integration; $s$ = displacement; $v$ = velocity; $a$ = acceleration; $t$ = time.',
  },
  {
    title: 'Unit Vector & Circle Tangent Perpendicularity',
    latex: '\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{|\\mathbf{v}|} = \\frac{a\\mathbf{i}+b\\mathbf{j}}{\\sqrt{a^2+b^2}}, \\qquad m_{\\text{radius}} \\times m_{\\text{tangent}} = -1',
    where: 'Where: $\\mathbf{v}$ = vector with East/North components $a, b$; $\\hat{\\mathbf{v}}$ = unit vector (length $1$); $m_{\\text{radius}}, m_{\\text{tangent}}$ = perpendicular gradients.',
  },
  {
    title: 'Completed-Square Circle Form',
    latex: 'x^2 + y^2 + 2gx + 2fy + c = 0 \\implies \\text{Centre } (-g, -f), \\quad r = \\sqrt{g^2 + f^2 - c}',
    where: 'Where: $g, f, c$ = constants once coefficients of $x^2$ and $y^2$ are both $1$; centre is $(-g, -f)$ and radius is $r$.',
  },
];

export const FormulaSheetModal: React.FC<FormulaSheetModalProps> = ({
  open,
  subject = '0580',
  onClose,
}) => {
  const [pinnedForAnnotate, setPinnedForAnnotate] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const is0606 = subject === '0606';
  const givenFormulas = is0606 ? GIVEN_FORMULAS_0606 : GIVEN_FORMULAS_0580;
  const memorisedFormulas = is0606 ? MEMORISED_FORMULAS_0606 : MEMORISED_FORMULAS_0580;

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end ${
        pinnedForAnnotate ? 'pointer-events-none' : 'bg-[var(--sk-ink)]/30 backdrop-blur-[1px]'
      }`}
      role="dialog"
      aria-modal={!pinnedForAnnotate}
      aria-labelledby="formula-sheet-title"
      onClick={(e) => {
        if (!pinnedForAnnotate && e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="pointer-events-auto bg-white border-l-2 border-[var(--sk-ink)] w-full sm:w-[470px] md:w-[520px] h-full flex flex-col shadow-[-6px_0_24px_rgba(15,37,87,0.16)]">
        <div className="px-5 py-4 border-b-[1.5px] border-[var(--sk-line)] flex items-center justify-between gap-3 bg-[var(--sk-surface)]">
          <div className="min-w-0">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--sk-pri)] mb-0.5">
              Quick Formula Sidebar · {subject}
            </div>
            <h2 id="formula-sheet-title" className="font-display text-base sm:text-lg font-bold text-[var(--sk-ink)]">
              {is0606
                ? 'IGCSE Add Maths (0606) Formulas'
                : 'IGCSE Maths (0580) Formula Sheet'}
            </h2>
            <p className="text-xs text-[var(--sk-dim)] mt-0.5">
              {is0606
                ? 'Official Paper 1 & Paper 2 formulas + key recall rules'
                : 'Printed exam formulas vs essential memorised formulas (2025–2027)'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-testid="pin-formula-sidebar-btn"
              aria-pressed={pinnedForAnnotate}
              onClick={() => setPinnedForAnnotate((v) => !v)}
              title="Keep sidebar open while annotating PDFs on the left"
              className={`hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                pinnedForAnnotate
                  ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)] border-[var(--sk-pri)]'
                  : 'bg-white text-[var(--sk-dim)] border-[var(--sk-line)] hover:text-[var(--sk-ink)]'
              }`}
            >
              <Pin className="w-3.5 h-3.5 shrink-0" />
              <span>{pinnedForAnnotate ? 'Pinned' : 'Allow Annotate'}</span>
            </button>
            <button
              type="button"
              data-testid="hide-formula-sidebar-btn"
              onClick={onClose}
              aria-label="Hide formula sidebar"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-[var(--sk-ink)] bg-white hover:bg-[var(--sk-chip)] border border-[var(--sk-line)] cursor-pointer shrink-0"
            >
              <ChevronRight className="w-4 h-4 shrink-0" />
              <span>Hide</span>
            </button>
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-6 flex-1">
          <section>
            <div className="mb-3">
              <h3 className="font-display text-sm font-bold text-[var(--sk-ink)]">
                Provided on the 2025–2027 Examination Formula Page
              </h3>
              <p className="text-xs text-[var(--sk-dim)]">
                {is0606
                  ? 'Printed on Page 2 of both 0606 Paper 1 (Non-Calculator) and Paper 2 (Calculator)'
                  : 'Included inside Papers 1, 2, 3, and 4 for reference during the exam'}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {givenFormulas.map((f) => (
                <div key={f.title} className="p-3.5 sk-card-soft space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-xs text-[var(--sk-dim)]">
                    <span className="font-semibold text-[var(--sk-ink)]">{f.title}</span>
                    {f.tier && <span className="shrink-0 text-[11px]">{f.tier}</span>}
                  </div>
                  <div className="overflow-x-auto text-[var(--sk-ink)]">
                    <KaTeXFormula latex={f.latex} />
                  </div>
                  <p className="pt-2 border-t border-[var(--sk-line)]/80 text-xs text-[var(--sk-body)] leading-relaxed">
                    <MathText text={f.where} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-3">
              <h3 className="font-display text-sm font-bold text-[var(--sk-ink)]">
                Must Be Memorised (Not Printed on the Exam Sheet)
              </h3>
              <p className="text-xs text-[var(--sk-dim)]">
                {is0606
                  ? 'Core rules tested without formula-sheet prompts across 0606 Papers 1 & 2'
                  : 'Required by syllabus recall in both Core and Extended tiers'}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {memorisedFormulas.map((f) => (
                <div
                  key={f.title}
                  className="p-3.5 rounded-xl border-[1.5px] border-[var(--sk-line)] bg-white space-y-2"
                >
                  <div className="text-xs font-semibold text-[var(--sk-ink)]">{f.title}</div>
                  <div className="overflow-x-auto text-[var(--sk-ink)]">
                    <KaTeXFormula latex={f.latex} />
                  </div>
                  <p className="pt-2 border-t border-[var(--sk-line)]/80 text-xs text-[var(--sk-body)] leading-relaxed">
                    <MathText text={f.where} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
};

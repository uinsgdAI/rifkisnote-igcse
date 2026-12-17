import type { SubtopicNote } from '../../types/syllabus';

export const CHAPTER_4_NOTES_0606: SubtopicNote[] = [
  {
    id: '4.1',
    chapterId: 4,
    code: '4.1',
    title: 'Solving modulus equations',
    tier: 'Extended',
    summary:
      'Solve $|ax + b| = c$, $|ax + b| = cx + d$, $|ax + b| = |cx + d|$, and $|ax^2 + bx + c| = d$ accurately, always rejecting extraneous roots when the right-hand side is linear.',
    bigIdea:
      'Squaring or splitting cases solves $|A| = B$, yet squaring can create false solutions where $B < 0$ because $|A|$ can never be negative. Always check every candidate root back in the original equation!',
    keyFindings: [
      {
        title: 'Crucial Extraneous-Root Check',
        finding: 'For $|ax + b| = cx + d$, ANY solution making $cx + d < 0$ is **invalid** and must be explicitly rejected!',
      },
    ],
    stepByStepMethod: [
      'For $|ax + b| = k$ ($k \\ge 0$): split into $ax + b = k$ or $ax + b = -k$. (If $k < 0$, there are no solutions.)',
      'For $|ax + b| = cx + d$: solve $ax + b = cx + d$ and $ax + b = -(cx + d)$ (or square both sides), THEN test every root to ensure $cx + d \\ge 0$.',
      'For $|ax + b| = |cx + d|$: either square both sides $(ax+b)^2 = (cx+d)^2$ using difference of two squares, or solve $ax + b = \\pm(cx + d)$ — no extraneous roots occur here because both sides are non-negative.',
      'For $|ax^2 + bx + c| = d$ ($d > 0$): solve two quadratics $ax^2 + bx + c = d$ and $ax^2 + bx + c = -d$.',
    ],
    comparisonTable: {
      title: 'Modulus Equation Strategy Selector',
      headers: ['Equation Type', 'Best Method', 'Extraneous Check Needed?'],
      rows: [
        ['$|ax + b| = k$ ($k \\ge 0$)', '$ax + b = \\pm k$', 'No (provided $k \\ge 0$)'],
        ['$|ax + b| = cx + d$', '$ax + b = \\pm(cx + d)$ + check $cx+d \\ge 0$', 'YES — reject if RHS $< 0$'],
        ['$|ax + b| = |cx + d|$', '$(ax+b)^2 - (cx+d)^2 = 0$', 'No (both sides $\\ge 0$)'],
        ['$|ax^2 + bx + c| = d$', '$ax^2 + bx + c = \\pm d$', 'No (check discriminant of each)'],
      ],
    },
    rapidSummary: [
      { rule: 'Never negative', detail: '$|A| = B \\implies B \\ge 0$ MUST hold.' },
      { rule: 'Squaring trick', detail: '$|u| = |v| \\iff u^2 = v^2 \\iff (u - v)(u + v) = 0$.' },
      { rule: 'Quadratic modulus', detail: 'Check BOTH $f(x) = +d$ and $f(x) = -d$ for up to 4 roots.' },
    ],
    coreObjectives: [
      'Solve equations of the type $|ax + b| = c$ ($c \\ge 0$), $|ax + b| = cx + d$, $|ax + b| = |cx + d|$, and $|ax^2 + bx + c| = d$, graphically or algebraically.',
    ],
    extendedObjectives: [],
    keyFormulas: [
      { label: 'Two-modulus identity', latex: '|u| = |v| \\iff u^2 = v^2 \\iff (u - v)(u + v) = 0' },
    ],
    studyNotes: [
      {
        heading: 'Why Graph + Algebra Saves Marks on $|ax+b| = cx+d$',
        body: 'A V-shaped graph $y = |2x - 1|$ and a straight line $y = x - 3$ may cut once, twice, or not at all! Sketching the gradient ($2$ vs $1$) instantly warns you if one of the two algebraic branches never intersects the true V-arm.',
      },
    ],
    workedExamples: [
      {
        title: 'Detecting and rejecting an extraneous root',
        question: 'Solve the equation $|3x - 2| = x - 4$.',
        marks: 3,
        steps: [
          'Method 1 (Cases): $3x - 2 = x - 4 \\implies 2x = -2 \\implies x = -1$, OR $3x - 2 = -(x - 4) \\implies 4x = 6 \\implies x = 1.5$.',
          'Check $x = -1$: RHS $= -1 - 4 = -5 < 0$, while LHS $= |-5| = 5$. Invalid!',
          'Check $x = 1.5$: RHS $= 1.5 - 4 = -2.5 < 0$, while LHS $= |2.5| = 2.5$. Also invalid!',
          '(Note: Because $|3x - 2|$ rises steeper than $x - 4$ and its vertex $(2/3, 0)$ lies above $x - 4$ everywhere, there are no solutions.)',
        ],
        answer: 'No real solutions',
        markSchemeNotes: 'M1 for solving linear branches, A1 obtaining $-1$ and $1.5$, A1 rejecting both because RHS $< 0$.',
      },
    ],
    commonMistakes: [
      'Accepting a root of $|ax + b| = cx + d$ obtained from squaring without checking $cx + d \\ge 0$.',
      'Forgetting the $-d$ case when solving $|ax^2 + bx + c| = d$.',
    ],
    coursebookTip: 'Show your substitution check explicitly ("check $x = \\dots$: RHS $< 0$, reject") — examiners award an A1 specifically for rejecting invalid roots.',
    quickCheck: {
      id: '0606-4.1-qc',
      marks: 2,
      paperType: 'Non-Calculator',
      prompt: 'Find the sum of all solutions to $|2x - 1| = |x + 5|$.',
      answer: '4.67',
      acceptedAnswers: ['14/3', '4.67'],
      numericAnswer: 14 / 3,
      tolerance: 0.02,
      hint: 'Solve $2x - 1 = x + 5$ and $2x - 1 = -(x + 5)$, then add the two roots.',
      solution: 'Case 1: $2x - 1 = x + 5 \\implies x = 6$. Case 2: $2x - 1 = -x - 5 \\implies 3x = -4 \\implies x = -\\frac{4}{3}$. Sum $= 6 - \\frac{4}{3} = \\frac{14}{3} \\approx 4.67$.',
    },
  },
  {
    id: '4.2',
    chapterId: 4,
    code: '4.2',
    title: 'Modulus inequalities & hidden quadratics',
    tier: 'Extended',
    summary:
      'Solve modulus inequalities ($|ax+b| < c$, $|ax+b| > cx+d$, $|ax+b| \\le |cx+d|$) and reduce disguised equations by substitution (e.g. $x^{2/3}$, $e^x$, $\\ln x$).',
    bigIdea:
      'Modulus inequalities turn into double linear inequalities or squared quadratics; disguised equations reveal familiar quadratics as soon as you define $u = x^{1/3}$, $u = e^x$, or $u = \\ln x$.',
    keyFindings: [
      {
        title: 'Squaring Preserves Inequalities Between Non-Negatives',
        finding: 'Since $|A| \\ge 0$ and $|B| \\ge 0$, $|A| > |B| \\iff A^2 > B^2 \\iff (A - B)(A + B) > 0$.',
      },
    ],
    stepByStepMethod: [
      'For $|ax + b| < c$ ($c > 0$): write $-c < ax + b < c$ and isolate $x$ across all three parts.',
      'For $|ax + b| > c$ ($c > 0$): split into TWO separate tails: $ax + b < -c$ OR $ax + b > c$.',
      'For hidden quadratics like $x^{2/3} - 5x^{1/3} + 6 = 0$, let $u = x^{1/3}$, solve for $u$, then reverse the substitution ($x = u^3$).',
      'Discard any invalid $u$-roots if $u = e^x$ ($u$ MUST be $> 0$!) or $u = \\sqrt{x}$ ($u \\ge 0$).',
    ],
    rapidSummary: [
      { rule: 'Sandwich rule', detail: '$|u| \\le k \\iff -k \\le u \\le k$.' },
      { rule: 'Two-tail rule', detail: '$|u| > k \\iff u < -k \\text{ or } u > k$.' },
      { rule: 'Hidden $e^x$ root', detail: 'If $u = e^x$, any negative root $u < 0$ yields NO real $x$.' },
    ],
    coreObjectives: [
      'Solve graphically or algebraically equations and inequalities of the type $|ax + b| > c$, $|ax + b| \\le cx + d$, and $|ax + b| < |cx + d|$.',
      'Use substitution to form and solve a quadratic equation in disguise (such as $x^{2/3}$, $e^x$, or $\\ln 5x$).',
    ],
    extendedObjectives: [],
    keyFormulas: [
      { label: 'Double inequality', latex: '|ax + b| < c \\iff -c < ax + b < c' },
      { label: 'Substitution power law', latex: 'x^{2n} = (x^n)^2, \\qquad e^{2x} = (e^x)^2' },
    ],
    studyNotes: [
      {
        heading: 'Examples of Hidden Quadratics on 0606 Papers',
        body: 'Watch for the middle term — it always tells you what substitution $u$ to pick:',
        bullets: [
          '$2x^{2/3} + x^{1/3} - 6 = 0 \\implies$ let $u = x^{1/3}$ so $2u^2 + u - 6 = 0$.',
          '$(\\ln x)^2 - 3\\ln x + 2 = 0 \\implies$ let $u = \\ln x$ so $u^2 - 3u + 2 = 0 \\implies x = e^1, e^2$.',
          '$3e^x + 4e^{-x} = 8 \\implies$ multiply through by $e^x$: $3(e^x)^2 - 8e^x + 4 = 0$.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Solving a hidden exponential quadratic',
        question: 'Solve the equation $2e^{2x} - 5e^x - 3 = 0$, giving exact answers.',
        marks: 4,
        steps: [
          'Let $u = e^x$ (noting $u > 0$ for all real $x$). The equation becomes $2u^2 - 5u - 3 = 0$.',
          'Factorise: $(2u + 1)(u - 3) = 0 \\implies u = -\\frac{1}{2}$ or $u = 3$.',
          'Reject $u = -\\frac{1}{2}$ because $e^x > 0$ always.',
          'From $e^x = 3$, take natural logs: $x = \\ln 3$.',
        ],
        answer: '$x = \\ln 3$',
        markSchemeNotes: 'M1 substituting $u = e^x$, A1 factorising, B1 rejecting $u = -1/2$, A1 for $x = \\ln 3$.',
      },
    ],
    commonMistakes: [
      'Solving $u^2 - 5u + 6 = 0$ to get $u = 2, 3$ and forgetting to transform back to $x$ (e.g. $x = 2^3 = 8$ if $u = x^{1/3}$).',
      'Trying to take $\\ln(-0.5)$ instead of rejecting negative $e^x$ values.',
    ],
    coursebookTip: 'For $|ax + b| < |cx + d|$, squaring to get $(ax + b)^2 - (cx + d)^2 < 0$ and factoring by difference of two squares avoids messy sign-case trees.',
    quickCheck: {
      id: '0606-4.2-qc',
      marks: 2,
      paperType: 'Non-Calculator',
      prompt: 'Solve $x^{2/3} - 5x^{1/3} + 6 = 0$ and enter the **larger** solution for $x$.',
      answer: '27',
      numericAnswer: 27,
      tolerance: 0,
      hint: 'Let $u = x^{1/3}$, find $u$, then cube $u$.',
      solution: '$u^2 - 5u + 6 = 0 \\implies u = 2$ or $3$, so $x = 2^3 = 8$ or $x = 3^3 = 27$. Larger root is $27$.',
    },
  },
  {
    id: '4.3',
    chapterId: 4,
    code: '4.3',
    title: 'Cubic graphs, |f(x)| cusps & cubic inequalities',
    tier: 'Extended',
    summary:
      'Sketch factored or unfactored cubic polynomials, find $y$-intercepts, stretch/expanded coefficients, and local maximum/minimum turning points, reflect negative branches for $y = |f(x)|$, and solve cubic inequalities.',
    bigIdea:
      'When sketching a cubic graph, **overall shape & intercepts come FIRST**—exact calculus local max/min coordinates are NOT needed in Ch. 4 unless requested! Factored form $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ exposes all $x$-intercepts, bounces $(x - \\beta)^2$, and end behaviour ($k > 0$: $\\swarrow\\to\\nearrow$; $k < 0$: $\\nwarrow\\to\\searrow$); when NOT factored ($y = ax^3 + bx^2 + cx + d$), $d$ gives the $y$-intercept, Factor Theorem splits linear factors, and $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ (Ch. 14) pinpoints turning points if needed.',
    keyFindings: [
      {
        title: 'Priority 1 (Shape & Roots) vs Priority 2 (Local Max/Min in Ch. 14)',
        finding: 'Simple factor $(x - \\alpha)$ crosses the axis; squared factor $(x - \\beta)^2$ **touches (bounces)** tangentially—giving one turning point at $(\\beta, 0)$ and the second at $x = \\frac{2\\alpha + \\beta}{3}$. In Ch. 4 sketching & inequalities, focus on shape, $x$/$y$-intercepts, and signs FIRST; exact local max/min via $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ belongs to Ch. 14 when turning points are explicitly asked.',
      },
    ],
    stepByStepMethod: [
      'Find $x$-intercepts from factored form (simple $(x - \\alpha)$ crosses; squared $(x - \\beta)^2$ touches and bounces). If NOT factored ($ax^3 + bx^2 + cx + d$), use Factor Theorem ($f(p/q) = 0$) + division into $(px - q)(rx^2 + sx + t)$ and check discriminant $s^2 - 4rt$.',
      'Find the $y$-intercept directly: set $x = 0$ in factored form without expanding ($y_0 = k(-\\alpha)(-\\beta)(-\\gamma)$), or read $(0, d)$ directly in standard form (for $y = |f(x)|$, use $(0, |f(0)|)$).',
      'Find coefficients from a factored graph/equation: plug a non-root point such as $(0, y_0)$ into $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ to solve for stretch factor $k$, then expand brackets and multiply every term by $k$ if $a, b, c, d$ are asked.',
      'Find local maximum & local minimum: expand into $ax^3 + bx^2 + cx + d$ (if needed), solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ for $x$, substitute back into $y$, and classify via $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 6ax + 2b$ ($< 0$ local max, $> 0$ local min) or gradient signs.',
      'For $y = |f(x)|$ and inequalities: sketch $y = f(x)$ first, reflect every region with $y < 0$ upward (turning negative local minima into positive local maxima and creating V-cusps at simple roots), or read $f(x) \\ge d$ intervals directly from your factored sketch (expanding & re-factoring $f(x) - d = 0$ when $d \\ne 0$).',
    ],
    rapidSummary: [
      { rule: 'Find coeff $k$ & expanded $a,b,c,d$', detail: 'Plug $(0, y_0)$ or an extra point into $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ to find $k$, then expand if $ax^3+bx^2+cx+d$ is required.' },
      { rule: 'y-intercept in both forms', detail: 'Factored: substitute $x = 0$ straight into brackets. Standard: read $(0, d)$ immediately. Modulus $|f(x)|$: $(0, |f(0)|)$.' },
      { rule: 'Local max & min on cubics', detail: 'Solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ (or for $k(x-\\alpha)(x-\\beta)^2$, turning points lie at $x = \\beta$ and $x = \\frac{2\\alpha + \\beta}{3}$).' },
      { rule: 'Not in factored form?', detail: 'Read $(0, d)$, split via Factor Theorem + quadratic factor (check $\\Delta$), or use $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$ directly if roots are irrational.' },
    ],
    coreObjectives: [
      'Sketch the graphs of cubic polynomials and their moduli, when given as a product of three linear factors or in standard form.',
      'Find $y$-intercepts, stretch/polynomial coefficients ($k$ and $a, b, c, d$), and local maximum/minimum turning points of cubic graphs.',
      'Recover a cubic equation $f(x) = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ from its sketch (including repeated roots and vertical scale $k$).',
      'Solve graphically or algebraically cubic inequalities of the form $f(x) \\ge d$, $f(x) > d$, $f(x) \\le d$ and $f(x) < d$ where $f(x)$ is a product of three linear factors.',
    ],
    extendedObjectives: [],
    keyFormulas: [
      { label: 'Factored cubic', latex: 'y = k(x - \\alpha)(x - \\beta)(x - \\gamma)' },
      { label: 'Standard cubic & y-intercept', latex: 'y = ax^3 + bx^2 + cx + d, \\qquad y\\text{-int} = (0, d) \\text{ or } (0, -k\\alpha\\beta\\gamma)' },
      { label: 'Cubic local max & min', latex: '\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0; \\qquad \\text{Bounce } (x - \\beta)^2 \\implies x_{\\text{tp}} = \\beta,\\; \\frac{2\\alpha + \\beta}{3}' },
    ],
    studyNotes: [
      {
        heading: 'Priority Order & [IGCSE 0580] vs [Add Math 0606] Scope Split',
        body: '**Yes—shape & intercepts come FIRST; exact local max/min coordinates are NOT the main focus when first sketching!** In Ch. 4 (`0606`), Cambridge expects you to sketch the **overall S-shape** ($k > 0$: $\\swarrow\\nearrow$ vs $k < 0$: $\\nwarrow\\searrow$), mark all **$x$-intercepts** (including bounce $(x - \\beta)^2$), mark the **$y$-intercept**, and solve cubic inequalities or $|f(x)|$ cusps—you only compute exact local max/min via $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ in **Ch. 14** (or when turning points are explicitly asked). **Curriculum Split:** **[IGCSE 0580]** only covers plotting cubic tables, recognising $+x^3$ vs $-x^3$ & $x(x-a)^2$, and $y=k$ root counts; **[Add Math 0606]** adds recovering $k$ from a sketch, **modulus graphs $y = |f(x)|$**, **cubic inequalities $f(x) \\ge d$**, and **Factor Theorem** (`Ch. 3`) for unfactored cubics.',
      },
      {
        heading: 'Factored Form: Finding Stretch Coefficient $k$, $y$-Intercept, and Expanded $a, b, c, d$',
        body: 'Step 1: Read every $x$-intercept from the diagram (or given factors). Simple root $\\alpha$ gives $(x - \\alpha)$; a **touch/bounce** on the axis at $\\beta$ gives $(x - \\beta)^2$. Write $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ (NEVER assume $k = 1$!). Step 2 (**$y$-intercept & finding $k$**): To find the $y$-intercept of a known factored cubic, just set $x = 0$ without expanding: $y_0 = k(-\\alpha)(-\\beta)(-\\gamma)$ (and for $y = |f(x)|$, take $|y_0|$). Conversely, when recovering $k$ from a sketch, plug the $y$-intercept $(0, y_0)$ or another labelled point $(x_1, y_1)$ into the brackets to solve for $k$. Step 3 (**Coefficients $a, b, c, d$**): Multiply two brackets first, multiply by the third bracket, then multiply every term by $k$! Quick check on general factors $(c_1 x - p)(c_2 x - q)(c_3 x - r)$: the leading coefficient $a$ equals $k \\cdot c_1 c_2 c_3$ and the constant term $d$ equals $-k p q r$ (watch sign flips like $(3 - x) = -(x - 3)$).',
      },
      {
        heading: 'Finding Local Maximum & Local Minimum (Plus Non-Factored Cubics $ax^3 + bx^2 + cx + d$)',
        body: '**Local Max & Min:** Unlike a parabola, cubic turning points are **NOT** halfway between roots, and they are called *local* because the curve still rises/falls to $\\pm\\infty$. To find exact local max/min coordinates, expand into $y = ax^3 + bx^2 + cx + d$, solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$, substitute each $x$ back into $y$, and check $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 6ax + 2b$ ($< 0$ local max, $> 0$ local min). *(Special bounce shortcut: for $y = k(x - \\alpha)(x - \\beta)^2$, $(\\beta, 0)$ is automatically one turning point and the other sits at $x = \\frac{2\\alpha + \\beta}{3}$!)* **When NOT in factored form:** (1) read **$y$-intercept $(0, d)$** and end behaviour ($a > 0 \\implies \\swarrow\\nearrow$, $a < 0 \\implies \\nwarrow\\searrow$) straight away; (2) try Factor Theorem ($f(p/q) = 0$) and divide to get $(px - q)(rx^2 + sx + t)$, checking $\\Delta = s^2 - 4rt$ (if $\\Delta < 0$, only ONE $x$-intercept exists!); (3) if the cubic cannot factorise over integers, use $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ + $(0, d)$ to pinpoint its shape and turning points without needing rational roots.',
      },
      {
        heading: 'Sketching $y = |f(x)|$ & Solving Cubic Inequalities Cleanly',
        body: 'Always draw the normal cubic $y = f(x)$ lightly first with all $x$-intercepts, $y$-intercept, and local turning points. Next, reflect ONLY the negative portions ($f(x) < 0$) across the $x$-axis so they bounce sharply into V-cusps on the $x$-axis—note that any negative **local minimum** $(x_{\\min}, -h)$ reflects upward into a smooth **local maximum** $(x_{\\min}, +h)$ on $y = |f(x)|$, and the $y$-intercept becomes $(0, |f(0)|)$. For inequalities like $(x + 2)(x - 1)(x - 4) \\ge 0$, read the $x$-intervals where your unreflected curve sits on or above the $x$-axis: $-2 \\le x \\le 1$ and $x \\ge 4$. Avoid expanding into $x^3 + \\dots$ unless shifting by a non-zero constant $d$.',
      },
    ],
    workedExamples: [
      {
        title: 'Finding a cubic equation from x-intercepts, a bounce root & y-intercept',
        question: 'A cubic curve crosses the $x$-axis at $(-1, 0)$, touches the $x$-axis at $(2, 0)$, and passes through $(0, -8)$. Find its equation in the form $y = ax^3 + bx^2 + cx + d$ and state the coordinates of its local maximum and local minimum.',
        marks: 6,
        steps: [
          'Simple root at $x = -1$ gives $(x + 1)$; tangent bounce at $x = 2$ gives $(x - 2)^2$. So $y = k(x + 1)(x - 2)^2$.',
          'Substitute $(0, -8)$ to find $k$: $-8 = k(0 + 1)(0 - 2)^2 = 4k \\implies k = -2$.',
          'Expand $(x - 2)^2 = x^2 - 4x + 4$, multiply by $(x + 1) \\to x^3 - 3x^2 + 4$, then multiply by $k = -2$: $y = -2x^3 + 6x^2 - 8$ (so $a = -2, b = 6, c = 0, d = -8$).',
          'Find local extrema: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = -6x^2 + 12x = -6x(x - 2) = 0 \\implies x = 0$ or $x = 2$. At $x = 0$, $y = -8$ with $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = +12 > 0$ (**Local Minimum $(0, -8)$**); at $x = 2$, $y = 0$ with $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = -12 < 0$ (**Local Maximum $(2, 0)$**). Notice $x = \\frac{2(-1) + 2}{3} = 0$!',
        ],
        answer: '$y = -2x^3 + 6x^2 - 8$; Local min $(0, -8)$, Local max $(2, 0)$',
        markSchemeNotes: 'M1 writing $k(x+1)(x-2)^2$, M1 solving $k = -2$, M1A1 expanding to $-2x^3 + 6x^2 - 8$, M1A1 local min & max.',
      },
      {
        title: 'Non-factored cubic: Factor Theorem, y-intercept & local turning points',
        question: 'A curve has unfactored equation $y = x^3 - 6x^2 + 9x - 4$. (a) State its $y$-intercept, factorise $y$ completely, and find all $x$-intercepts. (b) Find and classify its local maximum and local minimum.',
        marks: 6,
        steps: [
          '(a) At $x = 0$, $y = -4 \\implies$ $y$-intercept $(0, -4)$. Test $x = 1$: $1 - 6 + 9 - 4 = 0$, so $(x - 1)$ is a factor.',
          'Divide $x^3 - 6x^2 + 9x - 4$ by $(x - 1)$: quotient is $x^2 - 5x + 4 = (x - 1)(x - 4)$, so $y = (x - 1)^2(x - 4)$. Crosses at $(4, 0)$ and touches/bounces at $(1, 0)$.',
          '(b) Differentiate: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0 \\implies x = 1$ or $x = 3$.',
          'At $x = 1$: $y = 0$, $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 6(1) - 12 = -6 < 0 \\implies$ **Local Maximum $(1, 0)$**. At $x = 3$: $y = (3-1)^2(3-4) = -4$, $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = +6 > 0 \\implies$ **Local Minimum $(3, -4)$**.',
        ],
        answer: '(a) $y$-int $(0, -4)$, $y = (x-1)^2(x-4)$, $x$-ints $1$ (bounce) and $4$; (b) Local max $(1, 0)$, Local min $(3, -4)$',
        markSchemeNotes: 'B1 $(0,-4)$, M1 Factor Theorem $f(1)=0$, A1 $(x-1)^2(x-4)$, M1 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$, A1 both turning points classified.',
      },
      {
        title: 'Sketching a cubic with a repeated factor and solving an inequality',
        question: 'Solve the cubic inequality $(x + 1)(x - 2)^2 > 0$.',
        marks: 3,
        steps: [
          'Identify roots: crosses at $x = -1$ and touches (bounces) at $x = 2$.',
          'As $x \\to \\infty$, the leading coefficient is $+1 > 0$, so the curve rises above the $x$-axis for $x > 2$ and also stays positive between $-1$ and $2$ because it only touches $0$ at $x = 2$.',
          'Since the inequality is strict ($> 0$), exclude the roots $x = -1$ and $x = 2$ themselves.',
        ],
        answer: '$x > -1, \\; x \\neq 2$ (equivalently $-1 < x < 2$ or $x > 2$)',
        markSchemeNotes: 'M1 sketch showing touch at $x=2$ & crossing at $x=-1$, A1 for $x > -1$, A1 excluding $x = 2$.',
      },
    ],
    commonMistakes: [
      'Forgetting the leading stretch constant $k$ when writing a cubic equation from its graph ($y = (x-\\alpha)(x-\\beta)(x-\\gamma)$ fails unless verified against an extra point!).',
      'Assuming cubic turning points sit halfway between roots—always differentiate $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ (or use $x = \\frac{2\\alpha+\\beta}{3}$ when $(x-\\beta)^2$ bounces).',
      'Including the tangent point $x = 2$ inside a strict inequality $(x+1)(x-2)^2 > 0$.',
      'Reflecting only one side of a cubic below the $x$-axis when sketching $y = |f(x)|$, or forgetting to flip $(0, f(0))$ to $(0, |f(0)|)$.',
    ],
    coursebookTip: 'Always double-check one test point (such as $x = 0$) in $k(x - \\alpha)(x - \\beta)(x - \\gamma)$ to verify BOTH your scale factor $k$ and $y$-intercept, and use $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ for exact local max/min coordinates.',
    sandbox: 'geogebra-graph',
    quickCheck: {
      id: '0606-4.3-qc',
      marks: 2,
      paperType: 'Non-Calculator',
      prompt: 'Find the $y$-intercept of $y = |2(x + 1)(x - 3)(x - 2)|$.',
      answer: '12',
      numericAnswer: 12,
      tolerance: 0,
      hint: 'Substitute $x = 0$ inside the modulus bars.',
      solution: '$y = |2(1)(-3)(-2)| = |12| = 12$.',
    },
  },
];

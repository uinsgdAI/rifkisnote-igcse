import type { SubtopicNote } from '../../types/syllabus';

export const CHAPTER_3_NOTES: SubtopicNote[] = [
  {
    id: '3.1',
    chapterId: 3,
    code: '3.1',
    title: 'Coordinates',
    tier: 'Core & Extended',
    summary: 'Read, plot, and interpret Cartesian coordinates $(x, y)$ across all four quadrants.',
    coreObjectives: [
      'Use and interpret Cartesian coordinates in two dimensions.',
    ],
    keyFormulas: [
      { label: 'Coordinate convention', latex: '(x, y) = (\\text{horizontal}, \\text{vertical})' },
    ],
    studyNotes: [
      {
        heading: 'Quadrants, axes, and rotated congruent rectangles',
        body: 'Always move horizontally along the $x$-axis first, then vertically along the $y$-axis. Points on the $x$-axis have $y = 0$; points on the $y$-axis have $x = 0$. When an exam pattern joins congruent rectangles rotated by $90^\\circ$ on coordinate axes, use differences between known corner coordinates to deduce the rectangle length $l$ and width $w$ first, then step along horizontal and vertical edges.',
      },
    ],
    workedExamples: [
      {
        title: 'Fourth vertex of a parallelogram',
        question: 'Points $A(1, 2)$, $B(5, 2)$, and $C(6, 5)$ are three vertices of parallelogram $ABCD$. Find the coordinates of $D$.',
        marks: 2,
        steps: [
          'Vector $\\vec{BA} = (-4, 0)$.',
          'Apply the same shift from $C(6, 5)$: $D = (6 - 4, 5 + 0) = (2, 5)$.',
        ],
        answer: '$(2, 5)$',
        markSchemeNotes: 'M1 for matching horizontal/vertical shift, A1 for $(2, 5)$.',
      },
      {
        title: 'Rotated congruent rectangles on coordinate axes',
        question: 'Three congruent rectangles of width $w$ and length $l$ are joined at corners on a grid. Rectangle 1 stands vertically with top-left corner $A(2, 5)$ and bottom-right corner $B(4, 1.5)$. Rectangle 2 lies horizontally with bottom-left corner at $B(4, 1.5)$ and top-right corner $C$. Rectangle 3 stands vertically with bottom-left corner at $C$ and top-right corner $D$. Find $C$ and $D$.',
        marks: 3,
        steps: [
          'From $A(2, 5)$ and $B(4, 1.5)$ on vertical Rectangle 1: $w = 4 - 2 = 2$ and $l = 5 - 1.5 = 3.5$.',
          'Horizontal Rectangle 2 steps $+l$ right and $+w$ up from $B(4, 1.5)$: $C = (4 + 3.5,\\ 1.5 + 2) = (7.5, 3.5)$.',
          'Vertical Rectangle 3 steps $+w$ right and $+l$ up from $C(7.5, 3.5)$: $D = (7.5 + 2,\\ 3.5 + 3.5) = (9.5, 7)$.',
        ],
        answer: '$C(7.5, 3.5)$ and $D(9.5, 7)$',
        markSchemeNotes: 'B1 for $w = 2$ and $l = 3.5$, B1 for $C(7.5, 3.5)$, B1 for $D(9.5, 7)$.',
      },
    ],
    commonMistakes: [
      'Reversing $(x, y)$ as $(y, x)$ when reading points from a grid.',
      'Swapping $l$ and $w$ after a $90^\\circ$ rotation between adjacent rectangles.',
    ],
    quickCheck: {
      id: 'qc-3.1',
      prompt: 'A point is at $(-3, 4)$ and translates $5$ units right and $6$ units down. What is its new $x$-coordinate?',
      answer: '2',
      numericAnswer: 2,
      tolerance: 0,
      hint: 'Add $5$ to $-3$.',
      solution: '$(-3 + 5, 4 - 6) = (2, -2)$, so the $x$-coordinate is $2$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '3.2',
    chapterId: 3,
    code: '3.2',
    title: 'Drawing linear graphs',
    tier: 'Core & Extended',
    summary: 'Draw straight-line graphs and find axis intercepts and intersection points from equations in the form $y = mx + c$ or $ax + by = c$.',
    coreObjectives: [
      'Draw straight-line graphs for linear equations.',
    ],
    keyFormulas: [
      { label: 'Cover-up intercept method', latex: 'ax + by = c \\implies x\\text{-int } (\\tfrac{c}{a}, 0),\\ y\\text{-int } (0, \\tfrac{c}{b})' },
      { label: 'Both intercepts of $y = mx + c$', latex: 'x\\text{-intercept } (y = 0): \\left(-\\frac{c}{m},\\ 0\\right), \\quad y\\text{-intercept } (x = 0): (0, c)' },
    ],
    studyNotes: [
      {
        heading: 'Plotting three points & finding both intercepts',
        body: 'Two points define a line, but calculating THREE points catches arithmetic errors immediately: if the third point does not lie on the same straight ruler line, re-check your substitution! Do not stop at the $y$-intercept $c$ when asked where a line crosses the axes: set $y = 0$ to find the $x$-intercept too (e.g. $y = 5x + 12$ crosses the $x$-axis at $0 = 5x + 12 \\implies (-2.4, 0)$).',
      },
      {
        heading: 'Where two lines intersect',
        body: 'The intersection point $P$ of two straight lines satisfies BOTH equations simultaneously. Substitute one equation into the other (for example, $y = 2x - 5$ meeting $y = 3$ gives $3 = 2x - 5 \\implies x = 4$, so $P(4, 3)$).',
      },
    ],
    workedExamples: [
      {
        title: 'Finding intercepts of $2x + 3y = 12$',
        question: 'Find the coordinates where the line $2x + 3y = 12$ crosses the $x$-axis and $y$-axis.',
        marks: 2,
        steps: [
          'Crosses $x$-axis when $y = 0$: $2x = 12 \\implies x = 6 \\implies (6, 0)$.',
          'Crosses $y$-axis when $x = 0$: $3y = 12 \\implies y = 4 \\implies (0, 4)$.',
        ],
        answer: '$(6, 0)$ and $(0, 4)$',
        markSchemeNotes: 'B1 for $(6, 0)$, B1 for $(0, 4)$.',
      },
      {
        title: 'Intersection of two lines & finding an $x$-intercept',
        question: '(a) Find the coordinates where the line $y = 5x + 12$ crosses the $x$-axis. (b) The line $y = 2x - 5$ intersects the line $y = 3$ at $P$. Find $P$.',
        marks: 3,
        steps: [
          '(a) On the $x$-axis, $y = 0$: $0 = 5x + 12 \\implies 5x = -12 \\implies x = -2.4$, so $(-2.4, 0)$.',
          '(b) Substitute $y = 3$ into $y = 2x - 5$: $3 = 2x - 5 \\implies 2x = 8 \\implies x = 4$, so $P(4, 3)$.',
        ],
        answer: '(a) $(-2.4, 0)$, (b) $(4, 3)$',
        markSchemeNotes: 'M1 setting $y = 0$, A1 $(-2.4, 0)$; B1 $P(4, 3)$.',
      },
    ],
    commonMistakes: [
      'Drawing vertical lines $x = k$ horizontally or horizontal lines $y = k$ vertically.',
      'Setting $x = 0$ instead of $y = 0$ when asked for the $x$-axis intercept.',
    ],
    quickCheck: {
      id: 'qc-3.2',
      prompt: 'At what $y$-value does the line $3x - 2y = 10$ cross the $y$-axis?',
      answer: '-5',
      numericAnswer: -5,
      tolerance: 0,
      hint: 'Substitute $x = 0$.',
      solution: '$-2y = 10 \\implies y = -5$.',
    },
    sandbox: 'linear-graph',
  },
  {
    id: '3.3',
    chapterId: 3,
    code: '3.3',
    title: 'Gradient of linear graphs',
    tier: 'Core & Extended',
    summary: 'Find the gradient of a straight line from a graph, from rearranged equations $ax + by + d = 0$, or from two coordinate pairs $(x_1, y_1)$ and $(x_2, y_2)$.',
    coreObjectives: [
      'Find the gradient of a straight line.',
    ],
    extendedObjectives: [
      'Calculate the gradient of a straight line from the coordinates of two points on it.',
    ],
    keyFormulas: [
      { label: 'Gradient formula', latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{\\text{Rise}}{\\text{Run}}' },
      { label: 'Standard form rearrangement', latex: 'ax + by + d = 0 \\implies y = -\\frac{a}{b}x - \\frac{d}{b} \\quad (m = -\\tfrac{a}{b})' },
    ],
    studyNotes: [
      {
        heading: 'Checking sign, grid scales, and general equations',
        body: 'Lines sloping upward left-to-right have positive gradient; lines sloping downward have negative gradient. When reading rise/run off a graph, ALWAYS read the axis numbers — do not count grid squares if the $x$ and $y$ axes have different scales! For implicit lines like $3x - 8y + 20 = 0$, isolate $+y$ first ($8y = 3x + 20 \\implies y = \\frac{3}{8}x + \\frac{5}{2}$) so you do not lose negative signs.',
      },
      {
        heading: 'Algebraic coordinate parameters from gradient',
        body: 'Topical papers often give unknown letters inside points (e.g. $A(a, 12)$ and $B(b, 27)$) together with a numerical gradient $m$. Substitute straight into $\\frac{y_2 - y_1}{x_2 - x_1} = m$ and rearrange for the requested letter.',
      },
    ],
    workedExamples: [
      {
        title: 'Gradient between two points',
        question: 'Find the gradient of the line joining $A(-2, 7)$ and $B(4, -5)$.',
        marks: 2,
        steps: [
          'Substitute into $m = \\frac{y_2 - y_1}{x_2 - x_1}$: $m = \\frac{-5 - 7}{4 - (-2)}$.',
          'Simplify: $m = \\frac{-12}{6} = -2$.',
        ],
        answer: '$-2$',
        markSchemeNotes: 'M1 for $\\frac{-5 - 7}{4 - (-2)}$, A1 for $-2$.',
      },
      {
        title: 'Rearranging $3x - 8y + 20 = 0$ & algebraic coordinate relation',
        question: '(a) Find the gradient of the line $3x - 8y + 20 = 0$. (b) Point $A$ is $(a, 12)$ and point $B$ is $(b, 27)$. The line $AB$ has gradient $3$. Express $a$ in terms of $b$.',
        marks: 4,
        steps: [
          '(a) Add $8y$ to both sides: $8y = 3x + 20 \\implies y = \\frac{3}{8}x + \\frac{5}{2}$, so $m = \\frac{3}{8}$.',
          '(b) Set up $\\frac{27 - 12}{b - a} = 3 \\implies \\frac{15}{b - a} = 3$.',
          'Multiply by $(b - a)$: $15 = 3(b - a) \\implies b - a = 5 \\implies a = b - 5$.',
        ],
        answer: '(a) $\\frac{3}{8}$, (b) $a = b - 5$',
        markSchemeNotes: 'M1 isolating $y$, A1 $\\frac{3}{8}$; M1 gradient equation, A1 $a = b - 5$.',
      },
    ],
    commonMistakes: [
      'Putting $\\frac{x_2 - x_1}{y_2 - y_1}$ upside down instead of $\\frac{\\Delta y}{\\Delta x}$.',
      'Counting squares instead of reading axis scale values.',
      'Reading gradient directly from $3x - 8y + 20 = 0$ as $3$ or $-\\frac{3}{8}$ without isolating $+8y$.',
    ],
    quickCheck: {
      id: 'qc-3.3',
      prompt: 'Find the gradient of the line passing through $(1, 3)$ and $(5, 19)$.',
      answer: '4',
      numericAnswer: 4,
      tolerance: 0,
      hint: '$\\frac{19 - 3}{5 - 1}$.',
      solution: '$m = \\frac{16}{4} = 4$.',
    },
    sandbox: 'linear-graph',
  },
  {
    id: '3.4',
    chapterId: 3,
    code: '3.4',
    title: 'Length and midpoint',
    tier: 'Extended',
    summary: 'Calculate exact surd lengths, midpoints, reverse axis coordinates, and triangle types from coordinate pairs.',
    coreObjectives: [
      'Find the midpoint of simple horizontal or vertical segments.',
    ],
    extendedObjectives: [
      'Calculate the length and the coordinates of the midpoint of a straight line from the coordinates of its end points.',
    ],
    keyFormulas: [
      { label: 'Length of segment', latex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}' },
      { label: 'Midpoint', latex: 'M = \\left(\\frac{x_1 + x_2}{2},\\ \\frac{y_1 + y_2}{2}\\right)' },
    ],
    studyNotes: [
      {
        heading: 'Reversing midpoint & leaving simplest surd form',
        body: 'If you are given one endpoint $A$ and the midpoint $M$, and asked for $B$, use the step-jump method: find the change in $x$ and $y$ from $A$ to $M$, then apply that exact same change from $M$ to $B$. On Non-Calculator Paper 2, always simplify square roots to simplest surd form (e.g. $\\sqrt{45} = \\sqrt{9 \\times 5} = 3\\sqrt{5}$, $\\sqrt{90} = 3\\sqrt{10}$).',
      },
      {
        heading: 'Reverse distance (two axis points) & classifying triangles',
        body: 'When told a point $H$ lies on an axis ($x$-axis $\\implies (x, 0)$, $y$-axis $\\implies (0, y)$) at fixed distance $d$ from $G$, square the distance formula: $(x - x_G)^2 + (y - y_G)^2 = d^2$. Taking $\\pm\\sqrt{\\dots}$ always reveals TWO symmetric positions! To classify $\\triangle ABC$ as scalene, isosceles, or equilateral from coordinates, compute all three side lengths $AB$, $BC$, and $AC$ and compare.',
      },
    ],
    workedExamples: [
      {
        title: 'Midpoint and simplest surd length (Non-Calculator Paper 2)',
        question: 'Points $A(2, 9)$ and $B(5, 3)$ form a line segment. Find (a) the midpoint of $AB$ and (b) the exact length $AB$ in simplest surd form.',
        marks: 4,
        steps: [
          '(a) Midpoint $= \\left(\\frac{2 + 5}{2},\\ \\frac{9 + 3}{2}\\right) = (3.5, 6)$.',
          '(b) $AB = \\sqrt{(5 - 2)^2 + (3 - 9)^2} = \\sqrt{3^2 + (-6)^2} = \\sqrt{9 + 36} = \\sqrt{45}$.',
          'Simplify surd: $\\sqrt{45} = \\sqrt{9 \\times 5} = 3\\sqrt{5}$.',
        ],
        answer: '(a) $(3.5, 6)$, (b) $3\\sqrt{5}$',
        markSchemeNotes: 'B1 for $(3.5, 6)$, M1 for $3^2 + (-6)^2$, A1 for $\\sqrt{45}$, A1 for $3\\sqrt{5}$.',
      },
      {
        title: 'Two possible points on an axis & classifying a triangle',
        question: '(a) $G$ is $(-5, 4)$ and $H$ lies on the $y$-axis such that $GH = 13$. Find the two possible coordinates of $H$. (b) Show whether $\\triangle PQR$ with $P(0, 2), Q(3, 3), R(4, 0)$ is scalene, isosceles, or equilateral.',
        marks: 6,
        steps: [
          '(a) Since $H$ is on the $y$-axis, let $H = (0, y)$. Then $(0 - (-5))^2 + (y - 4)^2 = 13^2$.',
          'Simplify: $25 + (y - 4)^2 = 169 \\implies (y - 4)^2 = 144 \\implies y - 4 = \\pm 12$.',
          'So $y = 4 + 12 = 16$ or $y = 4 - 12 = -8$, giving $H(0, 16)$ and $H(0, -8)$.',
          '(b) $PQ = \\sqrt{3^2 + 1^2} = \\sqrt{10}$, $QR = \\sqrt{1^2 + (-3)^2} = \\sqrt{10}$, $PR = \\sqrt{4^2 + (-2)^2} = \\sqrt{20}$. Since $PQ = QR \\neq PR$, $\\triangle PQR$ is isosceles.',
        ],
        answer: '(a) $(0, 16)$ and $(0, -8)$; (b) Isosceles',
        markSchemeNotes: 'M1 distance eq with $x=0$, M1 $\\pm 12$, A1 both points; M1 three side lengths, A1 isosceles.',
      },
    ],
    commonMistakes: [
      'Subtracting coordinates instead of averaging (adding and dividing by $2$) for the midpoint.',
      'Forgetting the negative square root $\\pm\\sqrt{k}$ when solving $(y - 4)^2 = 144$, missing the second valid point.',
    ],
    quickCheck: {
      id: 'qc-3.4',
      prompt: 'Find the length of the line segment joining $(1, 2)$ and $(4, 6)$.',
      answer: '5',
      numericAnswer: 5,
      tolerance: 0,
      hint: '$\\sqrt{(4-1)^2 + (6-2)^2} = \\sqrt{3^2 + 4^2}$.',
      solution: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$.',
    },
    sandbox: 'linear-graph',
  },
  {
    id: '3.5',
    chapterId: 3,
    code: '3.5',
    title: 'Equations of linear graphs',
    tier: 'Core & Extended',
    summary: 'Interpret and find the equation of a straight line in slope-intercept form $y = mx + c$ or integer general form $px + qy = r$.',
    coreObjectives: [
      'Interpret and obtain the equation of a straight-line graph in the form $y = mx + c$.',
    ],
    keyFormulas: [
      { label: 'Slope-intercept form', latex: 'y = mx + c \\quad (m = \\text{gradient},\\ c = y\\text{-intercept})' },
      { label: 'Point-gradient equation', latex: 'y - y_1 = m(x - x_1)' },
      { label: 'Integer general form', latex: 'px + qy = r \\quad (p, q, r \\in \\mathbb{Z})' },
    ],
    studyNotes: [
      {
        heading: 'Rearranging & converting to integer form $px + qy = r$',
        body: 'Never read $m$ from $3x + 2y = 8$ as $3$! Always rearrange into $y = mx + c$ first: $2y = -3x + 8 \\implies y = -1.5x + 4$, so gradient $m = -1.5$ and $y$-intercept is $(0, 4)$. Conversely, if Paper 2 or 4 asks for $px + qy = r$ where $p, q, r$ are integers, multiply EVERY term by the common denominator of all fractions and collect $x$ and $y$ on the same side.',
      },
    ],
    workedExamples: [
      {
        title: 'Line through two points in $y = mx + c$ and $px + qy = r$',
        question: 'Find the equation of the straight line passing through $(2, 5)$ and $(6, 2)$. Give your final answer in the form $px + qy = r$, where $p, q, r$ are integers.',
        marks: 4,
        steps: [
          'Gradient $m = \\frac{2 - 5}{6 - 2} = -\\frac{3}{4}$.',
          'Substitute $(2, 5)$ into $y = -\\frac{3}{4}x + c$: $5 = -\\frac{3}{4}(2) + c \\implies c = 5 + \\frac{3}{2} = \\frac{13}{2}$.',
          'Multiply every term of $y = -\\frac{3}{4}x + \\frac{13}{2}$ by $4$ to clear denominators: $4y = -3x + 26$.',
          'Rearrange into integer general form: $3x + 4y = 26$.',
        ],
        answer: '$3x + 4y = 26$',
        markSchemeNotes: 'M1 for $m = -\\frac{3}{4}$, M1 for finding $c = \\frac{13}{2}$, M1 clearing fractions, A1 $3x + 4y = 26$.',
      },
    ],
    commonMistakes: [
      'Reading $m$ from $ax + by = c$ without isolating $y$.',
      'Multiplying the $x$-term by the denominator to clear fractions while forgetting to multiply $y$ or $c$.',
    ],
    quickCheck: {
      id: 'qc-3.5',
      prompt: 'What is the gradient of the line $4x + 2y = 10$?',
      answer: '-2',
      numericAnswer: -2,
      tolerance: 0,
      hint: 'Rearrange into $y = mx + c$: $2y = -4x + 10$.',
      solution: '$y = -2x + 5$, so the gradient is $-2$.',
    },
    sandbox: 'linear-graph',
  },
  {
    id: '3.6',
    chapterId: 3,
    code: '3.6',
    title: 'Parallel lines',
    tier: 'Core & Extended',
    summary: 'Find the equation of a straight line parallel to a given line, including equations requiring rearrangement first.',
    coreObjectives: [
      'Determine the equation of a straight line parallel to a given line.',
    ],
    keyFormulas: [
      { label: 'Parallel condition', latex: 'L_1 \\parallel L_2 \\iff m_1 = m_2' },
    ],
    studyNotes: [
      {
        heading: 'Rearrange before copying gradient $m$',
        body: 'Parallel lines have the EXACT same gradient $m$. If the reference line is given in implicit or split form such as $8y + 4x = 5$ or $2y = 5 - x$, divide through to isolate $y$ FIRST ($y = -\\frac{1}{2}x + \\frac{5}{8}$ or $y = -\\frac{1}{2}x + 2.5$), then copy $m = -\\frac{1}{2}$ and substitute the given point $(x_1, y_1)$ to solve for the new $c$.',
      },
    ],
    workedExamples: [
      {
        title: 'Parallel line from rearranged equation',
        question: 'Find the equation of the line parallel to $8y + 4x = 5$ that passes through $(4, -1)$.',
        marks: 3,
        steps: [
          'Rearrange $8y + 4x = 5$: $8y = -4x + 5 \\implies y = -\\frac{1}{2}x + \\frac{5}{8}$, so parallel gradient $m = -\\frac{1}{2}$.',
          'Substitute $(4, -1)$ into $y = -\\frac{1}{2}x + c$: $-1 = -\\frac{1}{2}(4) + c \\implies -1 = -2 + c \\implies c = 1$.',
          'Equation: $y = -\\frac{1}{2}x + 1$.',
        ],
        answer: '$y = -\\frac{1}{2}x + 1$',
        markSchemeNotes: 'M1 isolating $y$ to get $m = -\\frac{1}{2}$, M1 substituting $(4, -1)$, A1 final equation.',
      },
    ],
    commonMistakes: [
      'Keeping the old $c$ value instead of solving for the new $y$-intercept.',
      'Assuming the gradient of $2y = 5 - x$ is $-1$ or $5$ instead of dividing by $2$ to get $-\\frac{1}{2}$.',
    ],
    quickCheck: {
      id: 'qc-3.6',
      prompt: 'A line is parallel to $y = 5x + 2$ and passes through $(1, 9)$. What is its $y$-intercept $c$?',
      answer: '4',
      numericAnswer: 4,
      tolerance: 0,
      hint: '$9 = 5(1) + c$.',
      solution: '$9 = 5 + c \\implies c = 4$.',
    },
    sandbox: 'linear-graph',
  },
  {
    id: '3.7',
    chapterId: 3,
    code: '3.7',
    title: 'Perpendicular lines',
    tier: 'Extended',
    summary: 'Find gradients and equations of perpendicular lines, perpendicular bisectors, kite diagonals, and intersection coordinates (foot of perpendicular).',
    coreObjectives: [
      'Recognise right-angled intersections on coordinate axes.',
    ],
    extendedObjectives: [
      'Find the gradient of parallel and perpendicular lines and determine the equation of a perpendicular bisector.',
    ],
    keyFormulas: [
      { label: 'Perpendicular gradients', latex: 'm_1 \\times m_2 = -1 \\iff m_2 = -\\frac{1}{m_1}' },
      { label: 'Perpendicular through origin', latex: 'y = m_{\\perp} x \\quad (c = 0)' },
    ],
    studyNotes: [
      {
        heading: 'Perpendicular line through point $P$ vs perpendicular bisector',
        body: 'Read the question wording carefully! A line **perpendicular to $AB$ passing through a given point $P$** (for example, through $A$, through $(-1, 3)$, or through the origin $(0, 0)$) uses $m_{\\perp} = -\\frac{1}{m_{AB}}$ and substitutes **$P$** — do NOT calculate a midpoint! Only a **perpendicular bisector** of $AB$ requires BOTH $m_{\\perp}$ AND the midpoint $M$ of $AB$. Always rearrange $3y = 4x - 5$ or $8y + 4x = 5$ into $y = mx + c$ before taking $-\\frac{1}{m}$.',
      },
      {
        heading: 'Finding the foot of a perpendicular ($5$-mark intersection)',
        body: 'Topical Paper 2/4 questions frequently ask for the point $C$ on line $AB$ such that $CD$ is perpendicular to $AB$ (or where two perpendicular lines meet at $P$). Solve in four clean steps: (1) Find the equation of $AB$; (2) Find $m_{\\perp}$ and the equation of $CD$ through $D$; (3) Equate both $y$-expressions to find $x_C$; (4) Substitute back to get $y_C$.',
      },
    ],
    workedExamples: [
      {
        title: 'Perpendicular bisector in integer form `"Show that 2y + 5x = 74"`',
        question: 'Line segment $AB$ has endpoint $A(7, 5)$ and midpoint $M(12, 7)$. Show that the perpendicular bisector of $AB$ has equation $2y + 5x = 74$.',
        marks: 4,
        steps: [
          'Gradient of $AM$ (which equals $m_{AB}$): $m_{AB} = \\frac{7 - 5}{12 - 7} = \\frac{2}{5}$.',
          'Perpendicular gradient: $m_{\\perp} = -\\frac{5}{2}$.',
          'Equation through midpoint $M(12, 7)$: $y - 7 = -\\frac{5}{2}(x - 12)$.',
          'Multiply by $2$: $2y - 14 = -5x + 60 \\implies 2y + 5x = 74$.',
        ],
        answer: '$2y + 5x = 74$',
        markSchemeNotes: 'B1 $m_{AB} = \\frac{2}{5}$, M1 $m_{\\perp} = -\\frac{5}{2}$, M1 sub $M(12, 7)$, A1 integer form shown without errors.',
      },
      {
        title: 'Foot of perpendicular from point $D$ to line $AB$ (Paper 4)',
        question: '$A$ is $(2, 3)$ and $B$ is $(6, 5)$. Point $C$ lies on the line $AB$. Point $D$ is $(2, 5.5)$ and line $CD$ is perpendicular to $AB$. Find the coordinates of $C$.',
        marks: 5,
        steps: [
          'Gradient of $AB$: $m_{AB} = \\frac{5 - 3}{6 - 2} = \\frac{1}{2}$. Using $A(2, 3)$: $3 = \\frac{1}{2}(2) + c \\implies c = 2$, so line $AB$ is $y = 0.5x + 2$.',
          'Since $CD \\perp AB$, $m_{CD} = -2$. Using $D(2, 5.5)$: $5.5 = -2(2) + c \\implies c = 9.5$, so line $CD$ is $y = -2x + 9.5$.',
          'Solve simultaneously where $AB$ and $CD$ meet at $C$: $0.5x + 2 = -2x + 9.5 \\implies 2.5x = 7.5 \\implies x = 3$.',
          'Substitute $x = 3$ into $AB$: $y = 0.5(3) + 2 = 3.5$. Thus $C = (3, 3.5)$.',
        ],
        answer: '$C(3, 3.5)$',
        markSchemeNotes: 'M1 equation of $AB$, B1 $m_{CD}=-2$, M1 equation of $CD$, M1 solving simultaneously, A1 $(3, 3.5)$.',
      },
    ],
    commonMistakes: [
      'Taking only the reciprocal ($\\frac{1}{m}$) or only the negative ($-m$) instead of BOTH negative AND reciprocal.',
      'Using an endpoint $A$ or $B$ instead of the midpoint $M$ for a perpendicular bisector — or wrongly using midpoint $M$ when asked for a perpendicular line passing through a named point $P$.',
    ],
    quickCheck: {
      id: 'qc-3.7',
      prompt: 'A line has gradient $\\frac{2}{3}$. What is the gradient of a line perpendicular to it? (Enter as decimal or -a/b)',
      answer: '-1.5',
      acceptedAnswers: ['-1.5', '-3/2'],
      numericAnswer: -1.5,
      tolerance: 0.001,
      hint: 'Flip the fraction and change the sign.',
      solution: '$m_{\\perp} = -\\frac{1}{2/3} = -\\frac{3}{2} = -1.5$.',
    },
    sandbox: 'linear-graph',
  },
];

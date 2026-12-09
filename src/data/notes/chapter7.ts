import type { SubtopicNote } from '../../types/syllabus';

export const CHAPTER_7_NOTES: SubtopicNote[] = [
  {
    id: '7.1',
    chapterId: 7,
    code: '7.1',
    title: 'Transformations',
    tier: 'Core & Extended',
    summary: 'Changing plane / shape: master both finding the image and describing the single transformation across Translation, Reflection, Enlargement, and Rotation.',
    aims: [
      'Finding the image (menentukan bayangan $A\'$ dari objek $A$ dan aturan transformasinya)',
      'Finding the type of transformation (mendeskripsikan transformasi tunggal secara lengkap dari objek ke bayangan)',
    ],
    coreObjectives: [
      'Translate plane figures using a column vector $T\\binom{a}{b}$ and find the vector mapping $A \\to A\'$.',
      'Reflect simple plane figures in horizontal, vertical, or diagonal mirror lines ($y = \\pm x$, $x = c$, $y = c$).',
      'Enlarge plane figures by positive or fractional scale factors from a given centre of enlargement.',
      'Rotate simple plane figures about a centre by multiples of $90^\\circ$ ($90^\\circ$ CW, $90^\\circ$ ACW, $180^\\circ$).',
    ],
    extendedObjectives: [
      'Perform and describe enlargements with negative scale factors ($k < 0$), where the image lies on the opposite side of the centre.',
      'Find centres of enlargement via corresponding-point rays and centres of rotation via perpendicular bisectors.',
    ],
    keyFormulas: [
      {
        label: '1. Translation',
        latex: 'A \\xrightarrow{T\\binom{a}{b}} A\' \\quad (a: +\\to / -\\leftarrow,\\ \\ b: +\\uparrow / -\\downarrow)',
        note: 'To describe: state **Translation** + <u>column vector</u> $\\binom{a}{b}$.',
      },
      {
        label: '2. Reflection',
        latex: '\\text{Object distance to mirror} = \\text{Image distance to mirror}',
        note: 'To describe: state **Reflection** + <u>mirror line equation</u> (e.g. $y = \\frac{1}{2}$, $y = -x$, $x = 0$).',
      },
      {
        label: '3. Enlargement',
        latex: 'k = \\frac{\\text{unit of image}}{\\text{unit of object}} \\quad (k > 1 \\text{ upscale},\\ 0 < k < 1 \\text{ downscale},\\ k < 0 \\text{ opposite side})',
        note: 'To describe: state **Enlargement** + <u>scale factor $k$</u> + <u>centre $(x, y)$</u>.',
      },
      {
        label: '4. Rotation',
        latex: '\\binom{dx}{dy} \\xrightarrow{90^\\circ\\text{ CW}} \\binom{dy}{-dx},\\quad \\xrightarrow{90^\\circ\\text{ ACW}} \\binom{-dy}{dx},\\quad \\xrightarrow{180^\\circ} \\binom{-dx}{-dy}',
        note: 'To describe: state **Rotation** + <u>angle</u> + <u>direction (CW/ACW)</u> + <u>centre $(x, y)$</u>.',
      },
    ],
    keyFindings: [
      {
        title: '1. Translation — Moving or Shifting the Object',
        finding: '**Finding the image**: use $A \\xrightarrow{T\\binom{a}{b}} A\'$ where $a$ is <u>horizontal movement</u> ($+\\to$ right, $-\\leftarrow$ left) and $b$ is <u>vertical movement</u> ($+\\uparrow$ up, $-\\downarrow$ down). **Finding the single transformation**: we must <u>find</u> the <u>column vector</u> (e.g. $B$ to $B\'$ is translation by $\\binom{-6}{3}$).',
        noteBox: 'Pick one clear vertex on the object and count horizontal steps ($a$) then vertical steps ($b$) to the corresponding vertex on the image. Never write a fraction line inside a column vector!',
      },
      {
        title: '2. Reflection — Mirroring the Object',
        finding: '**Finding the image**: reflect across the given mirror line ($y$-axis, $x = 2$, $y = x$, $y = \\frac{1}{2}$, $y = -x$). **Finding the single transformation**: we must <u>find</u> the <u>mirror line equation</u> (e.g. $A \\to B$: $y = \\frac{1}{2}$; $A \\to C$: $y = -x$; $A \\to D$: $x = 0$ or $y$-axis).',
        noteBox: '<u>Object and image should have equal perpendicular distance to the mirror</u>. To find an unknown mirror line, construct the <u>perpendicular bisector of corresponding points</u> ($A$ and $A\'$).',
      },
      {
        title: '3. Enlargement — Upscale or Downscale an Object',
        finding: '**Finding the image**: use <u>scale factor</u> $k$ and <u>centre of enlargement</u>. If $k > 1$, the object <u>enlarges with the same direction</u>; if $0 < k < 1$, it <u>downscales with the same direction</u>; if $k < 0$, it moves to the <u>opposite direction from the centre</u>. **Finding single transformation**: we must find the <u>scale factor</u> and the <u>centre of enlargement</u>.',
        noteBox: 'To find the <u>centre</u>: <u>connect at least two corresponding points</u> with straight rays until they meet. To find the <u>scale factor</u>: $k = \\frac{\\text{unit of image}}{\\text{unit of object}}$ (make $k$ negative if the image is on the opposite side of the centre).',
      },
      {
        title: '4. Rotation — Turning the Object About a Fixed Point',
        finding: '**Finding the image**: apply <u>angle</u> ($90^\\circ$ or $180^\\circ$), <u>direction</u> (<u>clockwise</u> CW or <u>anticlockwise</u> ACW), and <u>centre of rotation</u> $(c_x, c_y)$ using vector turn rules from the centre. **Finding single transformation**: we must find <u>angle</u>, <u>direction</u> (omit only for $180^\\circ$), and <u>centre of rotation</u>.',
        noteBox: '<u>Distance from the centre to every corresponding vertex stays equal</u>. To locate the <u>centre of rotation</u>, draw the <u>perpendicular bisector of at least two pairs of corresponding points</u> ($A \\to A\'$ and $B \\to B\'$); their intersection is the exact centre (for $180^\\circ$, simply find the midpoint of $AA\'$).',
      },
    ],
    studyNotes: [
      {
        heading: '1. Translation & 2. Reflection — Notebook Worked Reference',
        body: 'In Cambridge 0580, every transformation question asks either to draw the image from given parameters or to state the **single transformation** from object to image. Never mix two transformations in one answer.',
        bullets: [
          'Translation example: $A \\xrightarrow{T\\binom{3}{-2}} A\'$ shifts every vertex $3$ units right and $2$ units down; $B$ to $B\'$ going $6$ left and $3$ up is **Translation by $\\binom{-6}{3}$**.',
          'Reflection image examples: $A \\xrightarrow{R\\ y\\text{-axis}} B$, $A \\xrightarrow{R\\ x=2} C$, and $A \\xrightarrow{R\\ y=x} D$ (swapping $(x, y) \\mapsto (y, x)$).',
          'Reflection reverse examples: (i) $A$ to $B$: Reflection by $y = \\frac{1}{2}$; (ii) $A$ to $C$: Reflection by $y = -x$; (iii) $A$ to $D$: Reflection at $x = 0$ (or $y$-axis).',
        ],
        noteBox: 'Always check perpendicular distance on BOTH sides of the mirror line: if $A$ is $2$ units right of $x = 2$, its image $C$ must be $2$ units left of $x = 2$ (at $x = 0$).',
      },
      {
        heading: '3. Enlargement & 4. Rotation — Ray Lines, Bisectors & Coordinate Turns',
        body: 'For scale factor and rotation turns, always measure vectors **from the centre $(c_x, c_y)$ to each object vertex**, transform that vector, and add it back to $(c_x, c_y)$.',
        bullets: [
          'Enlargement examples (finding image): (i) $A \\xrightarrow{\\text{Enl. s.f. } 2,\\text{ centre }(5,4)} B$; (ii) $A \\xrightarrow{\\text{Enl. s.f. } \\frac{1}{2},\\text{ centre }(10,3)} C$; (iii) $A \\xrightarrow{\\text{Enl. s.f. } -\\frac{1}{2},\\text{ centre }(4,-1)} D$.',
          'Enlargement reverse examples (finding centre & $k$): (i) $A$ to $B$: Enlargement, s.f. $\\frac{1}{2}$, centre $(6, 6)$; (ii) $A$ to $C$: Enlargement, s.f. $-\\frac{1}{2}$, centre $(2, 1)$; (iii) $A$ to $D$: Enlargement, s.f. $-2$, centre $(5, 0)$.',
          'Rotation step-by-step from centre $(c_x, c_y)$: let $dx = x - c_x$ and $dy = y - c_y$. For <u>$90^\\circ$ clockwise</u> ($= 270^\\circ$ ACW), new offset is $(dy, -dx)$; for <u>$90^\\circ$ anticlockwise</u> ($= 270^\\circ$ CW), new offset is $(-dy, dx)$; for <u>$180^\\circ$</u>, new offset is $(-dx, -dy)$.',
          'Rotation verification: trace the L-shape from centre to vertex on tracing paper or grid squares—if the L goes $3$ right and $1$ up, a $90^\\circ$ clockwise turn makes it go $3$ down and $1$ right!',
        ],
        noteBox: 'For Rotation, $90^\\circ$ clockwise is identical to $270^\\circ$ anticlockwise, and $180^\\circ$ clockwise is identical to $180^\\circ$ anticlockwise (so Cambridge awards full marks without CW/ACW on $180^\\circ$).',
      },
    ],
    workedExamples: [
      {
        title: 'Negative scale factor enlargement (Extended)',
        question: 'Triangle $A$ has vertex $P(3, 2)$. It is enlarged by scale factor $-2$ about centre $(1, 1)$. Find the image $P\'$.',
        marks: 2,
        steps: [
          'Vector from centre $(1, 1)$ to $P(3, 2)$ is $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$.',
          'Multiply by $-2$: $\\begin{pmatrix} -4 \\\\ -2 \\end{pmatrix}$ (opposite direction from centre).',
          'Add to centre: $(1 - 4, 1 - 2) = (-3, -1)$.',
        ],
        answer: '$(-3, -1)$',
        markSchemeNotes: 'M1 for vector from centre $\\times (-2)$, A1 for $(-3, -1)$.',
      },
      {
        title: 'Rotation 90° clockwise & anticlockwise about a non-origin centre',
        question: 'Triangle $P$ has vertex $V(4, 3)$. Rotate $V$ (a) $90^\\circ$ clockwise about centre $(1, 1)$, and (b) $90^\\circ$ anticlockwise about centre $(1, 1)$.',
        marks: 4,
        steps: [
          'Offset from centre $(1, 1)$ to $V(4, 3)$ is $\\begin{pmatrix} dx \\\\ dy \\end{pmatrix} = \\begin{pmatrix} 4 - 1 \\\\ 3 - 1 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$.',
          '(a) $90^\\circ$ clockwise maps $\\begin{pmatrix} dx \\\\ dy \\end{pmatrix} \\mapsto \\begin{pmatrix} dy \\\\ -dx \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}$. Add to centre $(1, 1)$: $(1 + 2, 1 - 3) = (3, -2)$.',
          '(b) $90^\\circ$ anticlockwise maps $\\begin{pmatrix} dx \\\\ dy \\end{pmatrix} \\mapsto \\begin{pmatrix} -dy \\\\ dx \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 3 \\end{pmatrix}$. Add to centre $(1, 1)$: $(1 - 2, 1 + 3) = (-1, 4)$.',
        ],
        answer: '(a) $(3, -2)$, (b) $(-1, 4)$',
        markSchemeNotes: 'B1 offset $(3, 2)$, B1 $(3, -2)$, B1 $(-1, 4)$, B1 valid centre addition.',
      },
    ],
    commonMistakes: [
      'Giving two transformations when the question states "Describe fully the SINGLE transformation".',
      'Forgetting the direction (clockwise or anticlockwise) on a $90^\\circ$ rotation, or forgetting the centre $(x, y)$.',
      'Measuring enlargement rays from $(0, 0)$ instead of the stated centre of enlargement.',
    ],
    quickCheck: {
      id: 'qc-7.1',
      prompt: 'Point $(4, 1)$ is rotated $90^\\circ$ clockwise about centre $(1, 2)$. What is the $y$-coordinate of its image?',
      answer: '-1',
      numericAnswer: -1,
      tolerance: 0,
      hint: 'Vector from centre $(1, 2)$ to $(4, 1)$ is $\\binom{3}{-1}$. Under $90^\\circ$ CW, $\\binom{dx}{dy} \\mapsto \\binom{dy}{-dx} = \\binom{-1}{-3}$. Add back to $(1, 2)$.',
      solution: 'Offset $\\binom{3}{-1}$ turns $90^\\circ$ CW to $\\binom{-1}{-3}$. Image is $(1 - 1, 2 - 3) = (0, -1)$, so its $y$-coordinate is $-1$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '7.2',
    chapterId: 7,
    code: '7.2',
    title: 'Vectors in two dimensions',
    tier: 'Extended',
    summary: 'Describe translations using column vectors, add and subtract vectors, and multiply vectors by scalars.',
    coreObjectives: [
      'Describe translations using column vectors.',
    ],
    extendedObjectives: [
      'Add and subtract vectors and multiply a vector by a scalar.',
      'Understand position vectors $\\vec{OA} = \\mathbf{a}$ and displacement vectors $\\vec{AB} = \\mathbf{b} - \\mathbf{a}$.',
    ],
    keyFormulas: [
      { label: 'Column & $\\mathbf{i}, \\mathbf{j}$ notation', latex: '\\begin{pmatrix} x \\\\ y \\end{pmatrix} = x\\mathbf{i} + y\\mathbf{j},\\qquad \\mathbf{i} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix},\\ \\mathbf{j} = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}' },
      { label: 'Column vector arithmetic', latex: '\\begin{pmatrix} x_1 \\\\ y_1 \\end{pmatrix} + \\begin{pmatrix} x_2 \\\\ y_2 \\end{pmatrix} = \\begin{pmatrix} x_1 + x_2 \\\\ y_1 + y_2 \\end{pmatrix}' },
      { label: 'Displacement vector', latex: '\\vec{AB} = \\vec{OB} - \\vec{OA} = \\mathbf{b} - \\mathbf{a},\\qquad \\vec{BA} = -\\vec{AB}' },
    ],
    studyNotes: [
      {
        heading: 'Line vs Line Segment vs Ray, and $\\mathbf{i}, \\mathbf{j}$ Basis Form',
        body: 'Distinguish geometry terms cleanly: a **line** extends infinitely in both directions; a **ray** starts at one fixed endpoint and extends infinitely in one direction; a **line segment** has two fixed endpoints. A geometric vector $\\vec{AB}$ is a **directed line segment** carrying BOTH magnitude and direction (reversing arrows negates it: $\\vec{AO} = -\\vec{OA} = -\\mathbf{a}$). Column vectors $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ and unit-vector notation $x\\mathbf{i} + y\\mathbf{j}$ represent the exact same vector, and Column vectors NEVER have a horizontal fraction line!',
      },
    ],
    workedExamples: [
      {
        title: 'Vector linear combination (Extended)',
        question: 'Given $\\mathbf{p} = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$ and $\\mathbf{q} = \\begin{pmatrix} -1 \\\\ 4 \\end{pmatrix}$, calculate $2\\mathbf{p} - 3\\mathbf{q}$.',
        marks: 2,
        steps: [
          '$2\\mathbf{p} = \\begin{pmatrix} 6 \\\\ -4 \\end{pmatrix}$ and $3\\mathbf{q} = \\begin{pmatrix} -3 \\\\ 12 \\end{pmatrix}$.',
          'Subtract: $\\begin{pmatrix} 6 - (-3) \\\\ -4 - 12 \\end{pmatrix} = \\begin{pmatrix} 9 \\\\ -16 \\end{pmatrix}$.',
        ],
        answer: '$\\begin{pmatrix} 9 \\\\ -16 \\end{pmatrix}$',
        markSchemeNotes: 'M1 for either scalar multiple, A1 for $\\begin{pmatrix} 9 \\\\ -16 \\end{pmatrix}$.',
      },
    ],
    commonMistakes: [
      'Computing $\\vec{AB}$ as $\\mathbf{a} - \\mathbf{b}$ instead of $\\mathbf{b} - \\mathbf{a}$.',
    ],
    quickCheck: {
      id: 'qc-7.2',
      prompt: 'If $\\vec{OA} = \\begin{pmatrix} 2 \\\\ 7 \\end{pmatrix}$ and $\\vec{OB} = \\begin{pmatrix} 6 \\\\ 1 \\end{pmatrix}$, what is the top ($x$) component of $\\vec{AB}$?',
      answer: '4',
      numericAnswer: 4,
      tolerance: 0,
      hint: '$\\vec{AB} = \\vec{OB} - \\vec{OA}$.',
      solution: '$\\vec{AB} = \\begin{pmatrix} 6 - 2 \\\\ 1 - 7 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -6 \\end{pmatrix}$, so top component is $4$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '7.3',
    chapterId: 7,
    code: '7.3',
    title: 'Magnitude of a vector',
    tier: 'Extended',
    summary: 'Calculate the magnitude $|\\mathbf{v}|$ of a two-dimensional vector using Pythagoras’ theorem.',
    coreObjectives: [
      'Relate horizontal and vertical vector components to a right-angled triangle.',
    ],
    extendedObjectives: [
      'Calculate the magnitude of a vector $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ as $\\sqrt{x^2 + y^2}$.',
    ],
    keyFormulas: [
      { label: 'Vector magnitude', latex: '\\left|\\begin{pmatrix} x \\\\ y \\end{pmatrix}\\right| = \\sqrt{x^2 + y^2}' },
    ],
    studyNotes: [
      {
        heading: 'Squaring negative components',
        body: 'Magnitude is a length and is ALWAYS non-negative. When a component is negative, e.g. $\\begin{pmatrix} -5 \\\\ 12 \\end{pmatrix}$, $(-5)^2 = +25$, so $|\\mathbf{v}| = \\sqrt{25 + 144} = 13$.',
      },
    ],
    workedExamples: [
      {
        title: 'Magnitude of a displacement vector (Extended)',
        question: 'Points $P$ and $Q$ have position vectors $\\begin{pmatrix} 1 \\\\ 5 \\end{pmatrix}$ and $\\begin{pmatrix} 7 \\\\ -3 \\end{pmatrix}$. Find $|\\vec{PQ}|$.',
        marks: 3,
        steps: [
          '$\\vec{PQ} = \\begin{pmatrix} 7 - 1 \\\\ -3 - 5 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ -8 \\end{pmatrix}$.',
          '$|\\vec{PQ}| = \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.',
        ],
        answer: '$10$',
        markSchemeNotes: 'B1 for $\\begin{pmatrix} 6 \\\\ -8 \\end{pmatrix}$, M1 for $\\sqrt{6^2 + (-8)^2}$, A1 for $10$.',
      },
    ],
    commonMistakes: [
      'Evaluating $(-8)^2$ as $-64$ on a calculator without brackets.',
    ],
    quickCheck: {
      id: 'qc-7.3',
      prompt: 'Find the magnitude of $\\mathbf{v} = \\begin{pmatrix} 8 \\\\ -15 \\end{pmatrix}$.',
      answer: '17',
      numericAnswer: 17,
      tolerance: 0,
      hint: '$\\sqrt{8^2 + (-15)^2}$.',
      solution: '$\\sqrt{64 + 225} = \\sqrt{289} = 17$.',
    },
    sandbox: 'geogebra-graph',
  },
  {
    id: '7.4',
    chapterId: 7,
    code: '7.4',
    title: 'Vector geometry',
    tier: 'Extended',
    summary: 'Express geometric paths in terms of base vectors $\\mathbf{a}$ and $\\mathbf{b}$, extract edge ratios, prove parallelism vs collinearity, prove trapeziums/parallelograms, and solve extended-line intersections.',
    aims: [
      'Route any vector $\\vec{AB}$ through known edges and fractional ratios cleanly without sign errors',
      'Distinguish **parallel** vectors from **collinear** points and prove shapes (**trapezium**, **parallelogram**, **rhombus**) or **intersection ratios** on Paper 2 and Paper 4',
    ],
    coreObjectives: [
      'Follow directed line segments along polygon edges.',
    ],
    extendedObjectives: [
      'Represent vectors by directed line segments and use sums and differences to express paths in terms of two non-parallel base vectors.',
      'Use scalar multiples to distinguish parallel segments from collinear points, prove quadrilaterals (trapezium, parallelogram, rhombus), and solve intersecting line ratios.',
    ],
    keyFormulas: [
      {
        label: 'Ratio splitting along segment',
        latex: 'AP : PB = m : n \\implies \\vec{AP} = \\frac{m}{m + n}\\vec{AB},\\quad \\vec{OP} = \\frac{n\\mathbf{a} + m\\mathbf{b}}{m + n}',
        note: 'Add the ratio parts $m + n$ first; notice the weight swap on $\\mathbf{a}$ and $\\mathbf{b}$!',
      },
      {
        label: 'Parallel vs Collinear',
        latex: '\\vec{PQ} = k\\,\\vec{RS} \\implies PQ \\parallel RS \\text{ and } |PQ| = |k||RS|',
        note: 'Collinear ONLY if they ALSO share a common point (e.g. $\\vec{PQ} = k\\,\\vec{PR}$ or $\\vec{QR}$).',
      },
      {
        label: 'Trapezium vs Parallelogram',
        latex: '\\text{Trapezium: } \\vec{AB} = k\\,\\vec{DC}\\ (k \\neq 1),\\ \\vec{AD} \\not\\parallel \\vec{BC} \\qquad \\text{Parallelogram: } \\vec{AB} = \\vec{DC}\\ (k = 1)',
      },
    ],
    keyFindings: [
      {
        title: '1. Parallel vs Collinear — Exact Exam Distinction',
        finding: 'If $\\vec{AB} = k\\,\\vec{CD}$ ($k \\neq 0$), both vectors share the same direction bracket and are <u>parallel</u> with $|AB| = |k||CD|$. If they share **NO common point** (e.g. $\\vec{GH}$ and $\\vec{JK}$), state: (1) they are <u>parallel</u> (same direction if $k > 0$, opposite if $k < 0$), and (2) state the length ratio $|GH| = |k||JK|$. ONLY when they **share a common point** (e.g. $\\vec{XY} = 3\\mathbf{a}+2\\mathbf{b}$ and $\\vec{ZY} = 6\\mathbf{a}+4\\mathbf{b} = 2\\vec{XY}$ sharing $Y$) are the points <u>collinear</u> (lie on a straight line)!',
        noteBox: 'Check arrow order before writing position facts! Because $\\vec{ZY} = 2\\vec{XY}$, travelling $Z \\to Y$ covers twice $X \\to Y$ ending at $Y$, meaning $X$ is the **midpoint of $ZY$** (sketch $Z \\to X \\to Y$ every time!). Likewise, $\\vec{OM} = \\frac{4}{3}\\vec{OP}$ ($k > 1$, shared $O$) proves $M$ lies on $OP$ **extended past $P$**.',
      },
      {
        title: '2. Proving Geometric Shapes (Trapezium, Parallelogram, Rhombus)',
        finding: 'Write the vertices in **cyclic perimeter order** (e.g. $O \\to A \\to D \\to C$) and compute vectors along BOTH pairs of opposite sides. A <u>trapezium</u> requires **one pair of opposite sides parallel and of unequal length**: show $\\vec{CD} = k\\,\\vec{OA}$ with $k > 0,\\ k \\neq 1$ (e.g. $\\vec{CD} = 5\\vec{OA}$), and confirm the other pair ($\\vec{OC}$ and $\\vec{AD}$) are NOT scalar multiples. A <u>parallelogram</u> requires one pair of opposite sides **parallel AND equal**: $\\vec{AB} = \\vec{DC}$ ($k = 1$). A <u>rhombus</u> is a parallelogram with equal adjacent lengths ($|\\vec{AB}| = |\\vec{AD}|$).',
        noteBox: 'Wait for hidden geometry clues! In a rhombus or parallelogram whose diagonals intersect at $P$, the diagonals bisect each other: $\\vec{AP} = \\vec{PC}$ and $\\vec{OP} = \\vec{PB}$ — use this immediately to jump from midpoint $P$ to opposite vertices!',
      },
      {
        title: '3. Extracting Ratios Backwards from a Position Vector',
        finding: 'If given $\\vec{OA} = \\mathbf{x}$, $\\vec{OB} = \\mathbf{y}$, and $\\vec{OD} = \\frac{3}{7}\\mathbf{x} + \\frac{4}{7}\\mathbf{y}$, find $AD : DB$ by computing $\\vec{AD} = \\vec{OD} - \\vec{OA} = -\\frac{4}{7}\\mathbf{x} + \\frac{4}{7}\\mathbf{y} = \\frac{4}{7}(\\mathbf{y} - \\mathbf{x}) = \\frac{4}{7}\\vec{AB}$. Since $AD$ is $\\frac{4}{7}$ of $AB$, $DB$ is $\\frac{3}{7}$, giving $AD : DB = 4 : 3$. For diagonal intersections like $OT : TP$, compute $\\vec{OT}$ and $\\vec{TP}$ separately in terms of $\\mathbf{a}$ and $\\mathbf{b}$ and compare their factored scalar multipliers.',
        noteBox: 'Shortcut check: whenever $\\vec{OD} = (1 - \\lambda)\\mathbf{x} + \\lambda\\mathbf{y}$, $D$ ALWAYS lies on $AB$ and splits $AD : DB = \\lambda : (1 - \\lambda)$ — notice $\\frac{4}{7}$ sits on $\\mathbf{y}$ ($B$), NOT on $\\mathbf{x}$ ($A$)!',
      },
      {
        title: '4. Intersecting Extended Lines via Two Scalar Parameters',
        finding: 'When two lines extend to meet at a point $W$ (e.g. trapezium legs $PQ$ and $OR$ extended to $W$, or $ON$ and $CB$ extended to $D$), express $\\vec{OW}$ along **two independent routes** using **two DIFFERENT scalar letters** ($k$ and $m$): Route 1 along the extended base ($\\vec{OW} = k\\,\\vec{OR}$), Route 2 along the other side ($\\vec{OW} = \\vec{OP} + m\\,\\vec{PQ}$). Expand both into $\\alpha\\mathbf{a} + \\beta\\mathbf{b}$ and equate the coefficients of $\\mathbf{a}$ and $\\mathbf{b}$ simultaneously.',
        noteBox: 'NEVER reuse the letter $k$ for both routes — that falsely forces both extensions to have equal scaling factors! Always use $k$ and $m$ (or $\\lambda$ and $\\mu$).',
      },
    ],
    studyNotes: [
      {
        heading: '1. Parallel vs Collinear: The Two-Checklist Rule',
        body: 'Past-paper mark schemes test the difference between two disjoint parallel segments and three collinear points strictly:',
        bullets: [
          'Two Facts (No shared point): When asked to "write down two facts about vectors $\\vec{GH} = \\frac{5}{6}(2\\mathbf{p}+\\mathbf{q})$ and $\\vec{JK} = \\frac{5}{18}(2\\mathbf{p}+\\mathbf{q})$", extract the multiplier $\\vec{GH} = 3\\vec{JK}$. Your two facts are: (1) $\\vec{GH}$ and $\\vec{JK}$ are **parallel** (same direction since $3 > 0$), and (2) $|\\vec{GH}| = 3|\\vec{JK}|$ (length of $GH$ is $3$ times $JK$). Never call them collinear!',
          'Two Statements About Points (Shared point): Given $\\vec{XY} = 3\\mathbf{a} + 2\\mathbf{b}$ and $\\vec{ZY} = 6\\mathbf{a} + 4\\mathbf{b}$, we have $\\vec{ZY} = 2\\vec{XY}$ AND they share point $Y$. Statement 1: $X, Y, Z$ are **collinear** (lie on the same straight line). Statement 2: $X$ is the **midpoint of $ZY$** (or $ZY = 2XY$).',
          'Checking Direction for Midpoint vs Extension & Hexagon Proofs: Sketch arrows on paper! For $\\vec{ZY} = 2\\vec{XY}$, arrow $Z \\to Y$ has the same direction as $X \\to Y$ with double length, placing $X$ halfway between $Z$ and $Y$. In a regular hexagon $OABCDE$ with centre $M$ ($\\vec{OA} = \\mathbf{a}, \\vec{OB}$ via $\\vec{AB} = \\mathbf{b}$, opposite edges equal & parallel), if $\\vec{AG} = \\frac{3}{2}\\vec{AE}$ then $\\vec{AG}$ and $\\vec{AE}$ are parallel ($k = 1.5 > 0$, same direction) and share $A$, proving $A, E, G$ are collinear with $E$ lying between $A$ and $G$!',
        ],
        noteBox: 'If $\\vec{PQ} = -\\frac{1}{2}\\vec{RS}$ (negative $k$), they are STILL parallel, but point in **opposite directions** with $|RS| = 2|PQ|$.',
      },
      {
        heading: '2. Proving Quadrilaterals: Trapezium vs Parallelogram vs Rhombus',
        body: 'In vector geometry, you prove the identity of a quadrilateral $ABCD$ strictly from the vectors of its four edges $\\vec{AB}, \\vec{BC}, \\vec{CD}, \\vec{DA}$ (paying attention to vertex order around the perimeter):',
        bullets: [
          'Trapezium proof: Find both candidate opposite pairs! Even if one pair looks obviously parallel in a `NOT TO SCALE` sketch, test both: show one opposite pair satisfies $\\vec{CD} = k\\,\\vec{OA}$ with $k \\neq 1$ (parallel, unequal lengths), while the non-parallel legs (e.g. $\\vec{OC} = 2\\mathbf{m}+\\mathbf{n}$ and $\\vec{AD} = 10\\mathbf{m}-3\\mathbf{n}$) are NOT scalar multiples (since $\\frac{10}{2} = 5 \\neq \\frac{-3}{1}$). State explicitly: **"$CD$ is parallel to $OA$ ($\\vec{CD} = 5\\vec{OA}$) with $AD$ not parallel to $OC$, so $OADC$ is a trapezium."**',
          'Parallelogram proof: Show $\\vec{AB} = \\vec{DC}$ (exact equality: $k = 1$, same direction AND equal magnitude). Note: Showing $\\vec{AB} = -\\vec{CD}$ is the same fact since reversing $C \\to D$ gives $D \\to C$.',
          'Rhombus proof: First prove it is a parallelogram ($\\vec{AB} = \\vec{DC}$), then prove adjacent edges have equal magnitude ($|\\vec{AB}| = |\\vec{AD}|$) or diagonals bisect at $90^\\circ$.',
        ],
        noteBox: 'Beware of the `bow-tie` (crossed quadrilateral) trap! In $OADC$, $OA$ and $CD$ are parallel in the SAME sense ($\\vec{CD} = +5\\vec{OA}$ implies $\\vec{OA}$ and $\\vec{CD}$ point opposite ways around the cyclic boundary $O \\to A \\to D \\to C$, just like a real non-crossed trapezium!).',
      },
      {
        heading: '3. Extracting Ratios & Solving Extended Intersections',
        body: 'Topical Paper 2 and Paper 4 questions combine ratio extraction with solving simultaneous scalar equations:',
        bullets: [
          'Finding $AD : DB$ from $\\vec{OD} = p\\mathbf{x} + q\\mathbf{y}$: Compute $\\vec{AD} = \\vec{OD} - \\vec{OA} = (p - 1)\\mathbf{x} + q\\mathbf{y}$ and compare with $\\vec{AB} = -\\mathbf{x} + \\mathbf{y}$. When $p + q = 1$, $\\vec{AD} = q(\\mathbf{y} - \\mathbf{x}) = q\\,\\vec{AB}$, so $AD : DB = q : p$.',
          'Using Similar Triangles as a Fast Check for Intersections: When trapezium $OPQR$ has parallel top & bottom bases with $|\\vec{RQ}| = \\frac{3}{5}|\\vec{OP}|$ and slanted sides $PQ, OR$ extended to meet at $W$, triangles $\\triangle WRQ$ and $\\triangle WOP$ are mathematically similar (AA) with length ratio $3 : 5$. Therefore $WR : WO = 3 : 5 \\implies RO : WO = 2 : 5 \\implies \\vec{OW} = \\frac{5}{2}\\vec{OR}$ — confirming the exact scalar-equating algebra!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Proving a quadrilateral is a trapezium (rhombus diagonals)',
        question: '$OABC$ is a rhombus whose diagonals $OB$ and $AC$ intersect at $P$. Given $\\vec{OP} = 2\\mathbf{m}$ and $\\vec{AP} = \\mathbf{n}$, find (a) $\\vec{OA}$ and $\\vec{OC}$ in terms of $\\mathbf{m}$ and $\\mathbf{n}$, and (b) given point $D$ such that $\\vec{AD} = 10\\mathbf{m} - 3\\mathbf{n}$, **show that $OADC$ is a trapezium**.',
        marks: 5,
        steps: [
          '(a) Diagonals of a rhombus bisect each other at $P$, so $\\vec{PC} = \\vec{AP} = \\mathbf{n}$ and $\\vec{PA} = -\\mathbf{n}$.',
          'Thus $\\vec{OA} = \\vec{OP} + \\vec{PA} = 2\\mathbf{m} - \\mathbf{n}$ and $\\vec{OC} = \\vec{OP} + \\vec{PC} = 2\\mathbf{m} + \\mathbf{n}$.',
          '(b) Find the opposite side $\\vec{CD}$ around $O-A-D-C$: $\\vec{CD} = \\vec{CO} + \\vec{OA} + \\vec{AD} = -(2\\mathbf{m} + \\mathbf{n}) + (2\\mathbf{m} - \\mathbf{n}) + (10\\mathbf{m} - 3\\mathbf{n}) = 10\\mathbf{m} - 5\\mathbf{n}$.',
          'Factor out $5$: $\\vec{CD} = 5(2\\mathbf{m} - \\mathbf{n}) = 5\\vec{OA}$.',
          'Check non-parallel pair: $\\vec{OC} = 2\\mathbf{m} + \\mathbf{n}$ and $\\vec{AD} = 10\\mathbf{m} - 3\\mathbf{n}$ are NOT scalar multiples ($\\frac{10}{2} \\neq \\frac{-3}{1}$).',
          'Conclusion: One pair of opposite sides is parallel ($CD \\parallel OA$ with $CD = 5\\,OA \\neq OA$) and the other pair is not parallel, so $OADC$ is a trapezium.',
        ],
        answer: '(a) $\\vec{OA} = 2\\mathbf{m} - \\mathbf{n}$, $\\vec{OC} = 2\\mathbf{m} + \\mathbf{n}$; (b) $\\vec{CD} = 5\\vec{OA}$, shown',
        markSchemeNotes: 'B1 $\\vec{OA}$, B1 $\\vec{OC}$, M1 route $\\vec{CD} = \\vec{CO} + \\vec{OA} + \\vec{AD}$, A1 $\\vec{CD} = 10\\mathbf{m} - 5\\mathbf{n}$, A1 explicit parallel conclusion $\\vec{CD} = 5\\vec{OA}$ (one pair parallel, unequal lengths).',
      },
      {
        title: 'Extracting ratio $AD : DB$ from a position vector & parallel vs collinear points',
        question: '(a) $\\vec{OA} = \\mathbf{x}$, $\\vec{OB} = \\mathbf{y}$, and $\\vec{OD} = \\frac{3}{7}\\mathbf{x} + \\frac{4}{7}\\mathbf{y}$. Calculate the ratio $AD : DB$. (b) Given $\\vec{XY} = 3\\mathbf{a} + 2\\mathbf{b}$ and $\\vec{ZY} = 6\\mathbf{a} + 4\\mathbf{b}$, write down **two** statements about the relationship between the points $X, Y$ and $Z$.',
        marks: 4,
        steps: [
          '(a) Find $\\vec{AB} = \\mathbf{y} - \\mathbf{x}$ and $\\vec{AD} = \\vec{OD} - \\vec{OA} = \\left(\\frac{3}{7}\\mathbf{x} + \\frac{4}{7}\\mathbf{y}\\right) - \\mathbf{x} = -\\frac{4}{7}\\mathbf{x} + \\frac{4}{7}\\mathbf{y} = \\frac{4}{7}(\\mathbf{y} - \\mathbf{x}) = \\frac{4}{7}\\vec{AB}$.',
          'Hence $AD$ is $4$ parts out of $7$ along $AB$, so $DB$ is $7 - 4 = 3$ parts: $AD : DB = 4 : 3$.',
          '(b) Factor: $\\vec{ZY} = 2(3\\mathbf{a} + 2\\mathbf{b}) = 2\\vec{XY}$, and both vectors contain point $Y$.',
          'Statement 1: Points $X, Y$ and $Z$ lie on the same straight line (are **collinear**). Statement 2: $X$ is the **midpoint of $ZY$** (since $Z \\to Y = 2 \\times (X \\to Y)$).',
        ],
        answer: '(a) $4 : 3$; (b) Collinear, and $X$ is the midpoint of $ZY$',
        markSchemeNotes: 'M1 $\\vec{AD} = \\frac{4}{7}(\\mathbf{y}-\\mathbf{x})$ or $\\vec{OD} = \\mathbf{x} + k(\\mathbf{y}-\\mathbf{x})$, A1 $4:3$; B1 collinear / straight line, B1 $X$ midpoint of $ZY$ (or $ZY = 2XY$).',
      },
      {
        title: 'Vector path with ratio point (Extended)',
        question: 'In $\\triangle OAB$, $\\vec{OA} = \\mathbf{a}$ and $\\vec{OB} = \\mathbf{b}$. $M$ lies on $AB$ such that $AM : MB = 1 : 2$. Find $\\vec{OM}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.',
        marks: 3,
        steps: [
          'Find $\\vec{AB} = \\vec{AO} + \\vec{OB} = -\\mathbf{a} + \\mathbf{b}$.',
          'Since $AM : MB = 1 : 2$, $\\vec{AM} = \\frac{1}{3}\\vec{AB} = \\frac{1}{3}(\\mathbf{b} - \\mathbf{a})$.',
          '$\\vec{OM} = \\vec{OA} + \\vec{AM} = \\mathbf{a} + \\frac{1}{3}\\mathbf{b} - \\frac{1}{3}\\mathbf{a} = \\frac{2}{3}\\mathbf{a} + \\frac{1}{3}\\mathbf{b}$.',
        ],
        answer: '$\\frac{2}{3}\\mathbf{a} + \\frac{1}{3}\\mathbf{b}$',
        markSchemeNotes: 'B1 for $\\vec{AB} = \\mathbf{b} - \\mathbf{a}$, M1 for $\\mathbf{a} + \\frac{1}{3}(\\mathbf{b} - \\mathbf{a})$, A1 simplified.',
      },
    ],
    commonMistakes: [
      'Using $\\frac{1}{2}$ instead of $\\frac{1}{3}$ when given ratio $1 : 2$ (total parts $= 1 + 2 = 3$).',
      'Saying two vectors with NO shared point (e.g. $\\vec{GH}$ and $\\vec{JK}$) are collinear — they are only **parallel** unless a common point exists!',
      'Writing "they are collinear" without explicitly naming the shared common point AND showing the scalar multiple.',
      'In a trapezium proof, computing $\\vec{CD}$ with vertices in the wrong cyclic order or failing to confirm the other pair of sides is NOT parallel.',
      'Reusing the same scalar letter $k$ on both routes of an extended-line intersection proof.',
    ],
    quickCheck: {
      id: 'qc-7.4',
      prompt: 'If $\\vec{PQ} = 2\\mathbf{a} + 6\\mathbf{b}$ and $\\vec{QR} = 3\\mathbf{a} + 9\\mathbf{b}$, then $\\vec{QR} = k\\vec{PQ}$. What is $k$?',
      answer: '1.5',
      acceptedAnswers: ['1.5', '3/2'],
      numericAnswer: 1.5,
      tolerance: 0.001,
      hint: 'Factor out $2$ from $\\vec{PQ}$ and $3$ from $\\vec{QR}$.',
      solution: '$\\vec{PQ} = 2(\\mathbf{a} + 3\\mathbf{b})$ and $\\vec{QR} = 3(\\mathbf{a} + 3\\mathbf{b})$, so $k = \\frac{3}{2} = 1.5$.',
    },
  },
];

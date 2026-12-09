import type { TextbookEnrichment } from './textbookGuide1to4';

export const TEXTBOOK_GUIDE_5_TO_9: Record<string, TextbookEnrichment> = {
  '5.1': {
    bigIdea: 'Converting metric units is simply multiplying or dividing by powers of $10$ — EXCEPT for area ($10^2$) and volume ($10^3$), because squares have two perpendicular dimensions and cubes have three!',
    stepByStepMethod: [
      'Write the linear conversion factor $k$ first (e.g. $1\\text{ m} = 100\\text{ cm}$, $1\\text{ km} = 1000\\text{ m}$).',
      'To convert area units, multiply or divide by $k^2$ ($1\\text{ m}^2 = 10\\,000\\text{ cm}^2$).',
      'To convert volume units, multiply or divide by $k^3$ ($1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$); remember $1\\text{ litre} = 1000\\text{ cm}^3$.',
    ],
    comparisonTable: {
      title: 'Metric Length, Area, Volume & Capacity Scale Factors',
      headers: ['Dimension', 'Conversion Pair', 'Scale Factor'],
      rows: [
        ['Length', '$1\\text{ m} \\leftrightarrow \\text{cm}$', '$\\times 100$ / $\\div 100$'],
        ['Area', '$1\\text{ m}^2 \\leftrightarrow \\text{cm}^2$', '$\\times 100^2 = 10\\,000$'],
        ['Volume', '$1\\text{ m}^3 \\leftrightarrow \\text{cm}^3$', '$\\times 100^3 = 1\\,000\\,000$'],
        ['Capacity', '$1\\text{ litre} \\leftrightarrow \\text{cm}^3$', '$1\\text{ L} = 1000\\text{ cm}^3 = 1000\\text{ ml}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Square & Cube Conversion Trap in Real-World Contexts',
        body: 'In carpeting, tiling, or tank-filling questions, dimensions are frequently mixed (e.g. tank floor $2.4\\text{ m} \\times 1.5\\text{ m}$ filled with $600\\text{ ml}$ bottles). Convert ALL lengths into centimetres FIRST ($240\\text{ cm} \\times 150\\text{ cm}$) or convert litres to $\\text{m}^3$ ($1000\\text{ L} = 1\\text{ m}^3$) before dividing.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Converting area & capacity',
        question: '(a) Convert $4.2\\text{ m}^2$ into $\\text{cm}^2$. (b) A rectangular tank measures $50\\text{ cm} \\times 40\\text{ cm} \\times 30\\text{ cm}$. How many litres does it hold?',
        marks: 3,
        steps: [
          '(a) $4.2 \\times 100^2 = 4.2 \\times 10\\,000 = 42\\,000\\text{ cm}^2$.',
          '(b) Volume $= 50 \\times 40 \\times 30 = 60\\,000\\text{ cm}^3$. Divide by $1000$: $60\\text{ litres}$.',
        ],
        answer: '(a) $42\\,000\\text{ cm}^2$, (b) $60\\text{ litres}$',
        markSchemeNotes: 'B1 $42\\,000$; M1 $60\\,000 \\div 1000$, A1 $60\\text{ L}$.',
      },
    ],
    rapidSummary: [
      { rule: 'Square/Cube your conversion factor', detail: '$1\\text{ cm}^2 = 10^2 = 100\\text{ mm}^2$; $1\\text{ cm}^3 = 10^3 = 1000\\text{ mm}^3$.' },
      { rule: 'Volume to capacity', detail: '$1000\\text{ cm}^3 = 1\\text{ litre}$ and $1\\text{ m}^3 = 1000\\text{ litres}$.' },
    ],
  },
  '5.2': {
    bigIdea: 'For triangles, parallelograms, and trapeziums, height MUST always be the **perpendicular** height ($90^\\circ$ to the base), never the slanted edge length.',
    stepByStepMethod: [
      'Trace the base and verify you have the perpendicular height $h$ (look for the $90^\\circ$ square symbol!).',
      'Split L-shapes or compound figures by drawing clean horizontal or vertical cuts, or subtract unshaded cut-outs from an enclosing rectangle.',
      'For perimeter, walk carefully around ONLY the OUTER boundary — never include internal cut lines!',
    ],
    comparisonTable: {
      title: '2D Area Formulae (Memorised for 2025–2027)',
      headers: ['Shape', 'Area Formula', 'Perimeter Note'],
      rows: [
        ['Rectangle', '$l \\times w$', '$2(l + w)$'],
        ['Triangle', '$\\frac{1}{2} \\times b \\times h$', 'Sum of all $3$ outer sides'],
        ['Parallelogram', '$b \\times h$', '$2(a + b)$ using slanted side'],
        ['Trapezium', '$\\frac{1}{2}(a + b)h$', 'Average of parallel sides $\\times$ perp height'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Working Backwards from a Given Area (Algebraic Lengths)',
        body: 'In Paper 3 and Paper 4, you may be given a trapezium\'s area and asked to find a missing parallel side or height, or form a quadratic equation in $x$. Write the formula first, substitute known numbers, and solve carefully step by step.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Reverse trapezium formula',
        question: 'A trapezium has area $54\\text{ cm}^2$, perpendicular height $6\\text{ cm}$, and one parallel side $7\\text{ cm}$. Find the length of the other parallel side.',
        marks: 2,
        steps: [
          'Substitute into $A = \\frac{1}{2}(a + b)h$: $54 = \\frac{1}{2}(7 + b)(6) = 3(7 + b)$.',
          'Divide by $3$: $18 = 7 + b \\implies b = 11\\text{ cm}$.',
        ],
        answer: '$11\\text{ cm}$',
        markSchemeNotes: 'M1 for $\\frac{1}{2}(7+b)\\times 6 = 54$, A1 $11$.',
      },
    ],
    rapidSummary: [
      { rule: 'Memorise Trapezium area', detail: 'Area $= \\frac{1}{2}(a + b)h$ is NOT on the 2025–2027 formula sheet.' },
      { rule: 'Outer boundary only', detail: 'Internal dividing lines count toward area sum, never perimeter.' },
    ],
  },
  '5.3': {
    bigIdea: 'Two radii $OA$ and $OB$ divide every circle into a **minor sector** (angle $\\theta < 180^\\circ$) and a **major sector** (reflex angle $360^\\circ - \\theta$). Both use the exact same fraction rule $\\frac{\\text{sector angle}}{360^\\circ}$ of circumference ($2\\pi r$) or area ($\\pi r^2$), and their areas always sum to $\\pi r^2$.',
    stepByStepMethod: [
      'Check whether the question asks for the **minor sector** ($\\theta < 180^\\circ$) or the **major sector** (use reflex angle $360^\\circ - \\theta$).',
      'Convert diameter to radius immediately ($r = \\frac{d}{2}$) before squaring in $\\pi r^2$.',
      'Keep $\\pi$ exact until the end on Non-Calculator Papers 1 & 2 ("give your answer in terms of $\\pi$"), or use $\\text{Major Area} = \\pi r^2 - \\text{Minor Area}$ as a fast check.',
      'For PERIMETER of either a minor or major sector, add BOTH straight radii PLUS its curved arc: $P = 2r + \\frac{\\text{angle}}{360}(2\\pi r)$.',
    ],
    comparisonTable: {
      title: 'Full Circle vs Minor Sector vs Major Sector',
      headers: ['Measurement', 'Full Circle ($360^\\circ$)', 'Minor Sector ($\\theta < 180^\\circ$)', 'Major Sector ($360^\\circ - \\theta$)'],
      rows: [
        ['Curved edge', '$2\\pi r = \\pi d$', 'Minor arc $= \\frac{\\theta}{360} \\times 2\\pi r$', 'Major arc $= \\frac{360 - \\theta}{360} \\times 2\\pi r$'],
        ['Sector area', '$\\pi r^2$', '$\\frac{\\theta}{360} \\times \\pi r^2$', '$\\frac{360 - \\theta}{360} \\times \\pi r^2 = \\pi r^2 - A_{\\text{minor}}$'],
        ['Full perimeter', '$2\\pi r$', 'Minor arc $+ 2r$', 'Major arc $+ 2r$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Reverse Problems: Given Major or Minor Sector Area',
        body: 'If a question gives the **major sector area** $A_{\\text{major}}$ and radius $r$, set $\\frac{\\theta_{\\text{major}}}{360}\\pi r^2 = A_{\\text{major}}$ to find the reflex angle $\\theta_{\\text{major}}$, then subtract $360^\\circ - \\theta_{\\text{major}}$ if it asks for the acute/obtuse angle $\\angle AOB$ of the minor sector!',
      },
      {
        heading: 'Area of a Circular Segment (Sector minus Triangle)',
        body: 'In Extended Paper 4, the minor segment cut off by chord $AB$ equals $\\text{Minor Sector } OAB - \\triangle OAB$. Use $\\frac{\\theta}{360}\\pi r^2 - \\frac{1}{2} r^2 \\sin\\theta$! (And the **major segment** equals $\\text{Full Circle } \\pi r^2 - \\text{Minor Segment}$.)',
      },
      {
        heading: 'Rolling a Sector into a Hollow Cone (Extended)',
        body: 'When a sector of radius $R$ and angle $\\theta$ is rolled so its straight edges meet to form a cone, the sector radius $R$ becomes the cone **slant height** $l$, and the sector arc length $\\frac{\\theta}{360}(2\\pi R)$ equals the cone base circumference $2\\pi r_{\\text{cone}}$, giving $r_{\\text{cone}} = \\frac{\\theta}{360}R$ and vertical height $h = \\sqrt{R^2 - r_{\\text{cone}}^2}$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Major sector area and perimeter from the minor angle',
        question: 'A circle of radius $6\\text{ cm}$ has minor sector angle $\\angle AOB = 120^\\circ$. Find, in terms of $\\pi$, (a) the area of the minor sector, (b) the area of the major sector, and (c) the perimeter of the major sector.',
        marks: 5,
        steps: [
          '(a) Minor sector area $= \\frac{120}{360} \\times \\pi(6^2) = \\frac{1}{3} \\times 36\\pi = 12\\pi\\text{ cm}^2$.',
          '(b) Reflex angle for major sector $= 360^\\circ - 120^\\circ = 240^\\circ$. Major sector area $= \\frac{240}{360} \\times 36\\pi = \\frac{2}{3} \\times 36\\pi = 24\\pi\\text{ cm}^2$ (check: $12\\pi + 24\\pi = 36\\pi$).',
          '(c) Major arc $= \\frac{240}{360} \\times 2\\pi(6) = \\frac{2}{3} \\times 12\\pi = 8\\pi\\text{ cm}$. Add two radii: $\\text{Major Perimeter} = 8\\pi + 6 + 6 = 8\\pi + 12\\text{ cm}$.',
        ],
        answer: '(a) $12\\pi\\text{ cm}^2$, (b) $24\\pi\\text{ cm}^2$, (c) $8\\pi + 12\\text{ cm}$',
        markSchemeNotes: 'M1 minor area $12\\pi$; B1 reflex $240^\\circ$, A1 major area $24\\pi$; M1 major arc $8\\pi$, A1 $8\\pi + 12$.',
      },
      {
        title: 'Total perimeter of a minor sector in terms of $\\pi$',
        question: 'A minor sector has radius $9\\text{ cm}$ and angle $80^\\circ$. Find its perimeter in the form $a + b\\pi$.',
        marks: 3,
        steps: [
          'Arc length $= \\frac{80}{360} \\times 2\\pi(9) = \\frac{2}{9} \\times 18\\pi = 4\\pi\\text{ cm}$.',
          'Add two straight radii: Perimeter $= 9 + 9 + 4\\pi = 18 + 4\\pi\\text{ cm}$.',
        ],
        answer: '$18 + 4\\pi\\text{ cm}$',
        markSchemeNotes: 'M1 for $\\frac{80}{360}\\times 2\\pi\\times 9 = 4\\pi$, A1 for $18 + 4\\pi$.',
      },
      {
        title: 'Segment area & rolling a sector into a cone (Paper 4 Extended)',
        question: 'A sector has radius $12\\text{ cm}$ and central angle $120^\\circ$. (a) Find the exact area of the minor segment in the form $a\\pi - b\\sqrt{3}$. (b) The sector is rolled into an open cone; find its base radius $r$ and exact vertical height $h$.',
        marks: 5,
        steps: [
          '(a) Sector area $= \\frac{120}{360}\\pi(12^2) = 48\\pi\\text{ cm}^2$; triangle area $= \\frac{1}{2}(12)(12)\\sin 120^\\circ = 72 \\times \\frac{\\sqrt{3}}{2} = 36\\sqrt{3}\\text{ cm}^2$, so segment $= 48\\pi - 36\\sqrt{3}\\text{ cm}^2$.',
          '(b) Arc length $=$ cone circumference $\\implies r = \\frac{120}{360}(12) = 4\\text{ cm}$, with slant height $l = 12\\text{ cm}$.',
          'Vertical height $h = \\sqrt{12^2 - 4^2} = \\sqrt{128} = 8\\sqrt{2}\\text{ cm}$.',
        ],
        answer: '(a) $48\\pi - 36\\sqrt{3}\\text{ cm}^2$, (b) $r = 4\\text{ cm}$, $h = 8\\sqrt{2}\\text{ cm}$',
        markSchemeNotes: 'M1 sector, M1 $\\frac{1}{2}r^2\\sin\\theta$, A1 $48\\pi - 36\\sqrt{3}$; B1 $r=4$, A1 $8\\sqrt{2}$.',
      },
    ],
    rapidSummary: [
      { rule: 'Minor vs Major Sector', detail: 'Minor uses angle $\\theta < 180^\\circ$; Major uses reflex angle $360^\\circ - \\theta$, and $\\text{Minor Area} + \\text{Major Area} = \\pi r^2$.' },
      { rule: 'Sector perimeter needs $+ 2r$', detail: 'Arc length alone omits the two straight edge radii (applies to both minor and major sectors).' },
      { rule: 'Keep exact $\\pi$', detail: 'On Non-Calculator Papers 1/2, leave answers like $12\\pi + 8$.' },
    ],
  },
  '5.4': {
    bigIdea: 'Every straight prism has volume $\\text{Cross-section Area} \\times \\text{Length}$. Every pointed pyramid or cone takes exactly $\\frac{1}{3}$ of its matching prism/cylinder volume.',
    stepByStepMethod: [
      'Identify whether the solid is uniform (prism/cylinder) or pointed (pyramid/cone $\\to \\frac{1}{3}$ factor).',
      'Check if a cylinder or hollow hemisphere is **open** at the top or **solid** when calculating total surface area (do you include $1$ or $2$ circular caps?).',
      'For cones, separate perpendicular height $h$ (volume) from slant height $l = \\sqrt{r^2 + h^2}$ (curved surface area $\\pi r l$).',
    ],
    comparisonTable: {
      title: '3D Volume & Surface Area Formulae (2025–2027)',
      headers: ['Solid', 'Volume', 'Total Surface Area', 'On Formula Sheet?'],
      rows: [
        ['Uniform Prism / Cylinder', '$A_{\\text{cross}} \\times l$ / $\\pi r^2 h$', 'Sum of faces / $2\\pi r h + 2\\pi r^2$', 'Memorise'],
        ['Pyramid / Cone', '$\\frac{1}{3} A_{\\text{base}} h$ / $\\frac{1}{3}\\pi r^2 h$', 'Base + $\\pi r l$ ($l=\\sqrt{r^2+h^2}$)', 'Provided for Cone/Pyramid'],
        ['Sphere', '$\\frac{4}{3}\\pi r^3$', '$4\\pi r^2$', 'Provided'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Conservation of Volume When Melting / Pouring Liquids',
        body: 'When a solid metal sphere or cuboid is melted and recast into smaller cones, or water pours from one container into another, **Total Volume stays strictly constant**. Set $V_{\\text{before}} = N \\times V_{\\text{after}}$ and cancel $\\pi$ on both sides before reaching for your calculator!',
      },
      {
        heading: 'Nets of 3D Objects (Coursebook Ch. 7.2)',
        body: 'Unfolding a 3D solid along its edges produces a flat **net** whose total area equals the solid\'s Total Surface Area. Match edge lengths where flaps fold shut:',
        bullets: [
          'Cuboid: $6$ rectangular faces in $3$ matching pairs ($l\\times w$, $l\\times h$, $w\\times h$).',
          'Triangular Prism: $3$ rectangles side by side with $2$ congruent triangles on opposite sides.',
          'Cylinder: $1$ central rectangle of width $2\\pi r$ (the circle circumference!) and height $h$, plus $2$ circular discs of radius $r$.',
          'Square-based Pyramid / Cone: $1$ square base with $4$ congruent triangles (or $1$ circle + $1$ sector of arc length $2\\pi r$ for a cone).',
        ],
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Solid hemisphere total surface area',
        question: 'Calculate the exact total surface area of a solid hemisphere of radius $5\\text{ cm}$ in terms of $\\pi$.',
        marks: 3,
        steps: [
          'Curved dome area $= \\frac{1}{2}(4\\pi r^2) = 2\\pi(5^2) = 50\\pi\\text{ cm}^2$.',
          'Flat circular base area $= \\pi r^2 = \\pi(5^2) = 25\\pi\\text{ cm}^2$. Total $= 75\\pi\\text{ cm}^2$.',
        ],
        answer: '$75\\pi\\text{ cm}^2$',
        markSchemeNotes: 'M1 curved area $2\\pi r^2$, M1 adding flat circle $\\pi r^2$, A1 $75\\pi$.',
      },
    ],
    rapidSummary: [
      { rule: 'Solid hemisphere SA $= 3\\pi r^2$', detail: 'Half a sphere ($2\\pi r^2$) PLUS the flat circular cut face ($\\pi r^2$).' },
      { rule: 'Cone height vs slant height', detail: 'Volume uses vertical $h$; Curved SA uses slant $l = \\sqrt{r^2 + h^2}$.' },
    ],
  },
  '5.5': {
    bigIdea: 'Compound shapes break into standard rectangles, triangles, sectors, cylinders, and cones. Frustums (cones/pyramids with top tips chopped off) subtract the small upper piece from the full original cone/pyramid.',
    stepByStepMethod: [
      'Divide compound shapes into clean numbered parts ($V_1, V_2$ or $A_1, A_2$).',
      'For TOTAL surface area of joined solids (e.g. hemisphere on top of cylinder), calculate ONLY the **exposed outside surfaces** — do NOT include the hidden circular seam inside!',
      'For a frustum of a cone, use similar triangles ($\\frac{r}{R} = \\frac{h_{\\text{small}}}{H_{\\text{full}}}$) to find full height, then subtract $V_{\\text{big}} - V_{\\text{small}}$.',
    ],
    comparisonTable: {
      title: 'Compound Solid Strategies',
      headers: ['Composite Solid', 'Volume Rule', 'Exposed Surface Area Rule'],
      rows: [
        ['Cylinder + Hemisphere (capsule/silo)', '$V_{\\text{cyl}} + V_{\\text{hemi}}$', 'Base $\\pi r^2$ + Wall $2\\pi r h$ + Dome $2\\pi r^2$'],
        ['Cone Frustum (chopped top)', '$V_{\\text{large cone}} - V_{\\text{removed tip}}$', 'Bottom circle + Top circle + $(\\pi R L - \\pi r l)$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Finding Similar Heights in Frustums (Extended)',
        body: 'Never subtract slant heights naively without finding the apex height via similar triangles: if top radius is $4\\text{ cm}$ and bottom radius is $10\\text{ cm}$, the removed top cone is linearly $0.4$ of the entire full cone.',
      },
      {
        heading: 'Liquid Displacement & Frustum Curved Surface Area',
        body: 'When a solid of volume $V_{\\text{solid}}$ is fully submerged in a cylinder of radius $R$, water rises by $\\Delta h$ where $\\pi R^2 \\Delta h = V_{\\text{solid}}$ (cancel $\\pi$ first!). For a frustum of slant length $s$, find the tip slant height $l$ by $\\frac{l}{l+s} = \\frac{r}{R}$, then subtract curved surface areas $\\pi R L - \\pi r l$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Frustum volume using similar cones',
        question: 'A cone of height $12\\text{ cm}$ and base radius $6\\text{ cm}$ has the top $4\\text{ cm}$ sliced off horizontally. Find the frustum volume in terms of $\\pi$.',
        marks: 3,
        steps: [
          'Removed tip has height $4\\text{ cm}$, linear ratio $k = \\frac{4}{12} = \\frac{1}{3}$, so tip radius $= 6 \\times \\frac{1}{3} = 2\\text{ cm}$.',
          'Frustum volume $= \\frac{1}{3}\\pi(6^2)(12) - \\frac{1}{3}\\pi(2^2)(4) = 144\\pi - \\frac{16}{3}\\pi = \\frac{416}{3}\\pi\\text{ cm}^3$.',
        ],
        answer: '$\\frac{416}{3}\\pi\\text{ cm}^3$',
        markSchemeNotes: 'B1 tip radius $2\\text{ cm}$, M1 subtracting two cone volumes, A1 $\\frac{416}{3}\\pi$.',
      },
      {
        title: 'Water displacement & frustum curved surface area (Paper 4 Extended)',
        question: '(a) A solid sphere of radius $6\\text{ cm}$ is fully submerged in a cylindrical tank of radius $10\\text{ cm}$ partially filled with water. Find the exact rise in water level $\\Delta h$. (b) A cone frustum has top radius $3\\text{ cm}$, bottom radius $9\\text{ cm}$, and frustum slant side $8\\text{ cm}$; find its curved surface area in terms of $\\pi$.',
        marks: 5,
        steps: [
          '(a) $V_{\\text{sphere}} = \\frac{4}{3}\\pi(6^3) = 288\\pi\\text{ cm}^3$. Equate to displaced cylinder: $\\pi(10^2)\\Delta h = 288\\pi \\implies \\Delta h = \\frac{288}{100} = 2.88\\text{ cm}$.',
          '(b) Let removed tip slant height be $l$: $\\frac{l}{l + 8} = \\frac{3}{9} = \\frac{1}{3} \\implies 3l = l + 8 \\implies l = 4\\text{ cm}$ and full $L = 12\\text{ cm}$.',
          'Curved SA $= \\pi(9)(12) - \\pi(3)(4) = 108\\pi - 12\\pi = 96\\pi\\text{ cm}^2$.',
        ],
        answer: '(a) $2.88\\text{ cm}$, (b) $96\\pi\\text{ cm}^2$',
        markSchemeNotes: 'M1 $288\\pi = 100\\pi\\Delta h$, A1 $2.88$; B1 $l=4$, M1 $\\pi RL - \\pi rl$, A1 $96\\pi$.',
      },
    ],
    rapidSummary: [
      { rule: 'Subtract hidden seams', detail: 'Joined interior faces are invisible from the outside and do not count toward Surface Area.' },
      { rule: 'Frustums = Big minus Tip', detail: 'Find the full original height via similar radii ($r/R = h/H$) first.' },
    ],
  },
  '6.1': {
    bigIdea: 'Pythagoras applies strictly to right-angled triangles linking side lengths ONLY ($a^2 + b^2 = c^2$), where hypotenuse $c$ is always the longest side facing the $90^\\circ$ angle.',
    stepByStepMethod: [
      'Identify the hypotenuse (directly opposite the $90^\\circ$ box) and label it $c$.',
      'To find the hypotenuse: ADD squares ($c = \\sqrt{a^2 + b^2}$).',
      'To find a shorter leg: SUBTRACT squares ($a = \\sqrt{c^2 - b^2}$).',
    ],
    comparisonTable: {
      title: 'Common Pythagorean Triples (Non-Calculator Speed)',
      headers: ['Basic Triple', 'Scaled Multiples', 'Exam Tip'],
      rows: [
        ['$3, 4, 5$', '$6, 8, 10$ · $9, 12, 15$ · $1.5, 2, 2.5$', 'Spot immediately on Paper 1 & 2'],
        ['$5, 12, 13$', '$10, 24, 26$ · $2.5, 6, 6.5$', 'Frequent in circle tangent questions'],
        ['$8, 15, 17$', '$16, 30, 34$', 'Check longest side is opposite $90^\\circ$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Converse of Pythagoras (Testing Right Angles)',
        body: 'To prove $\\triangle ABC$ has a right angle, compute $a^2 + b^2$ (the two shorter sides) and $c^2$ (the longest side) separately. If $a^2 + b^2 = c^2$, it IS right-angled opposite $c$; if unequal, it is NOT right-angled.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Converse test + coordinate distance',
        question: 'A triangle has sides $9\\text{ cm}$, $12\\text{ cm}$, and $16\\text{ cm}$. Show whether it is right-angled.',
        marks: 2,
        steps: [
          'Shorter sides squared: $9^2 + 12^2 = 81 + 144 = 225$.',
          'Longest side squared: $16^2 = 256$. Since $225 \\neq 256$, NOT right-angled.',
        ],
        answer: 'No, not right-angled ($225 \\neq 256$)',
        markSchemeNotes: 'M1 for $9^2 + 12^2$ and $16^2$, A1 valid conclusion.',
      },
    ],
    rapidSummary: [
      { rule: 'Hypotenuse = biggest side', detail: 'If finding a shorter side, ALWAYS subtract from hypotenuse squared.' },
      { rule: '3D cuboid diagonal', detail: 'Apply Pythagoras twice cleanly: $d = \\sqrt{a^2 + b^2 + c^2}$.' },
    ],
  },
  '6.2': {
    bigIdea: 'In any right-angled triangle with acute angle $\\theta$, SOH-CAH-TOA connects two side lengths to $\\theta$. Every triangle with the same angle $\\theta$ shares exact fixed side ratios.',
    stepByStepMethod: [
      'Label `H` (Hypotenuse opposite $90^\\circ$), `O` (Opposite $\\theta$), and `A` (Adjacent next to $\\theta$).',
      'Pick the ratio containing ONLY the side you have and the side/angle you want (`SOH`, `CAH`, or `TOA`).',
      'When solving for a missing ANGLE, use the inverse key ($\\sin^{-1}, \\cos^{-1}, \\tan^{-1}$).',
      'When unknown is in the denominator ($\\sin 35^\\circ = \\frac{12}{x}$), swap $x$ and $\\sin 35^\\circ$: $x = \\frac{12}{\\sin 35^\\circ}$.',
    ],
    comparisonTable: {
      title: 'SOH-CAH-TOA Selection Matrix',
      headers: ['Known / Target Sides', 'Ratio', 'Inverse Angle Formula'],
      rows: [
        ['Opposite & Hypotenuse', '$\\sin\\theta = \\frac{O}{H}$', '$\\theta = \\sin^{-1}\\left(\\frac{O}{H}\\right)$'],
        ['Adjacent & Hypotenuse', '$\\cos\\theta = \\frac{A}{H}$', '$\\theta = \\cos^{-1}\\left(\\frac{A}{H}\\right)$'],
        ['Opposite & Adjacent', '$\\tan\\theta = \\frac{O}{A}$', '$\\theta = \\tan^{-1}\\left(\\frac{O}{A}\\right)$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Angles of Elevation & Depression',
        body: 'Both angles are ALWAYS measured from the **horizontal** eye line (never from a vertical cliff or wall!). By alternate angles on parallel horizontals, the angle of depression from cliff-top $A$ down to boat $B$ equals the angle of elevation from $B$ up to $A$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Unknown in denominator',
        question: 'In a right triangle, the side adjacent to $38^\\circ$ is $14\\text{ cm}$. Calculate the hypotenuse length to $3$ s.f.',
        marks: 2,
        steps: [
          'Adjacent & Hypotenuse $\\to$ Cosine: $\\cos 38^\\circ = \\frac{14}{H}$.',
          'Rearrange: $H = \\frac{14}{\\cos 38^\\circ} = 17.766\\dots \\approx 17.8\\text{ cm}$.',
        ],
        answer: '$17.8\\text{ cm}$',
        markSchemeNotes: 'M1 for $\\frac{14}{\\cos 38^\\circ}$, A1 for $17.8$.',
      },
    ],
    rapidSummary: [
      { rule: 'Denominator unknown $\\implies$ Divide', detail: 'Do NOT multiply $14 \\times \\cos 38^\\circ$ when $H$ is on the bottom!' },
      { rule: 'Angles to 1 d.p.', detail: 'Cambridge standard accuracy for degree angles is $1$ decimal place.' },
    ],
  },
  '6.3': {
    bigIdea: 'For Non-Calculator Paper 2, exact trigonometric values come straight from half an equilateral triangle ($30^\\circ$-$60^\\circ$-$90^\\circ$) and an isosceles right triangle ($45^\\circ$-$45^\\circ$-$90^\\circ$).',
    stepByStepMethod: [
      'Draw the $1$-$1$-$\\sqrt{2}$ right triangle for $45^\\circ$ and the $1$-$\\sqrt{3}$-$2$ triangle for $30^\\circ, 60^\\circ$.',
      'Recall the square-root pattern for sine: $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ across $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$!',
      'Divide $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ if you forget any exact tangent value, and leave answers in simplified surd form.',
    ],
    comparisonTable: {
      title: 'Exact Trigonometric Values Table (Paper 2 Essential)',
      headers: ['Angle $\\theta$', '$\\sin\\theta$', '$\\cos\\theta$', '$\\tan\\theta$'],
      rows: [
        ['$0^\\circ$', '$0$', '$1$', '$0$'],
        ['$30^\\circ$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$'],
        ['$45^\\circ$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$1$'],
        ['$60^\\circ$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{2}$', '$\\sqrt{3}$'],
        ['$90^\\circ$', '$1$', '$0$', 'Undefined'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Combining Exact Trig Values with Surd Rationalisation',
        body: 'In Paper 2 non-calculator questions, expect exact right triangles with $30^\\circ, 45^\\circ$, or $60^\\circ$ AND compound exact trig fractions whose denominators must be rationalised with conjugates (such as multiplying top and bottom by $\\sqrt{3}+1$).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Exact triangle calculation (Paper 2 Non-Calculator)',
        question: 'A right triangle has hypotenuse $10\\text{ cm}$ and angle $60^\\circ$. Find the exact perimeter in the form $a + b\\sqrt{3}$.',
        marks: 3,
        steps: [
          'Adjacent $= 10\\cos 60^\\circ = 10(\\frac{1}{2}) = 5\\text{ cm}$.',
          'Opposite $= 10\\sin 60^\\circ = 10(\\frac{\\sqrt{3}}{2}) = 5\\sqrt{3}\\text{ cm}$. Perimeter $= 10 + 5 + 5\\sqrt{3} = 15 + 5\\sqrt{3}\\text{ cm}$.',
        ],
        answer: '$15 + 5\\sqrt{3}\\text{ cm}$',
        markSchemeNotes: 'B1 adj $5$, B1 opp $5\\sqrt{3}$, A1 $15 + 5\\sqrt{3}$.',
      },
      {
        title: 'Compound exact trig quotient with rationalisation (Paper 2)',
        question: 'Without using a calculator, express $\\frac{1 + \\tan 30^\\circ}{1 - \\tan 30^\\circ}$ in the form $a + b\\sqrt{3}$ where $a$ and $b$ are integers.',
        marks: 4,
        steps: [
          'Substitute $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$ and clear inner fractions by multiplying numerator and denominator by $\\sqrt{3}$: $\\frac{\\sqrt{3} + 1}{\\sqrt{3} - 1}$.',
          'Multiply by the conjugate $\\frac{\\sqrt{3} + 1}{\\sqrt{3} + 1}$: $\\frac{(\\sqrt{3}+1)^2}{(\\sqrt{3})^2 - 1^2} = \\frac{3 + 2\\sqrt{3} + 1}{3 - 1} = \\frac{4 + 2\\sqrt{3}}{2} = 2 + \\sqrt{3}$.',
        ],
        answer: '$2 + \\sqrt{3}$',
        markSchemeNotes: 'B1 $\\tan 30^\\circ = 1/\\sqrt{3}$, M1 conjugate $\\sqrt{3}+1$, M1 numerator $4+2\\sqrt{3}$, A1 $2+\\sqrt{3}$.',
      },
    ],
    rapidSummary: [
      { rule: 'Cosine reverses Sine', detail: '$\\sin 30^\\circ = \\cos 60^\\circ = 0.5$ because $30^\\circ + 60^\\circ = 90^\\circ$.' },
      { rule: 'Know both Paper 2 triangles', detail: 'Sketch $1$-$1$-$\\sqrt{2}$ ($45^\\circ$) and $1$-$\\sqrt{3}$-$2$ ($30^\\circ/60^\\circ$) at the start of Non-Calculator Paper 2.' },
    ],
  },
  '6.4': {
    bigIdea: 'Sine and Cosine curves oscillate smoothly between $-1$ and $+1$ every $360^\\circ$, meaning trigonometric equations usually produce TWO angles between $0^\\circ$ and $360^\\circ$ using wave symmetry.',
    stepByStepMethod: [
      'Find the principal calculator angle $\\theta_1 = \\sin^{-1}(\\dots)$ or $\\cos^{-1}(\\dots)$ or $\\tan^{-1}(\\dots)$.',
      'Use curve symmetry to find the second solution in $[0^\\circ, 360^\\circ]$: Sine $\\to 180^\\circ - \\theta_1$; Cosine $\\to 360^\\circ - \\theta_1$; Tangent $\\to \\theta_1 + 180^\\circ$.',
      'If $\\sin\\theta = -k$, first find acute reference $\\alpha = \\sin^{-1}(+k)$, then place into Quadrant 3 ($180^\\circ + \\alpha$) and Quadrant 4 ($360^\\circ - \\alpha$).',
    ],
    comparisonTable: {
      title: 'Trig Function Properties & Symmetry ($0^\\circ \\le x \\le 360^\\circ$)',
      headers: ['Function', 'Period', 'Range', 'Second Solution Shortcut'],
      rows: [
        ['$y = \\sin x$', '$360^\\circ$', '$-1 \\le y \\le 1$', '$180^\\circ - x_1$ (and $+360^\\circ$ if negative)'],
        ['$y = \\cos x$', '$360^\\circ$', '$-1 \\le y \\le 1$', '$360^\\circ - x_1$'],
        ['$y = \\tan x$', '$180^\\circ$', 'All real $y$', '$x_1 + 180^\\circ$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Asymptotes of $y = \\tan x$ & Linear-Trig Rearrangements',
        body: 'Because $\\tan x = \\frac{\\sin x}{\\cos x}$, wherever $\\cos x = 0$ (at $90^\\circ$ and $270^\\circ$), $\\tan x$ shoots to $\\pm\\infty$ along vertical asymptotes. For equations like $2\\sin x + \\sqrt{3} = 0$, isolate $\\sin x = -\\frac{\\sqrt{3}}{2}$ first, find the acute reference angle $\\alpha$, then map into the negative quadrants ($180^\\circ + \\alpha$ and $360^\\circ - \\alpha$).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Solving negative cosine equation',
        question: 'Solve $\\cos x = -0.5$ for $0^\\circ \\le x \\le 360^\\circ$.',
        marks: 2,
        steps: [
          'Calculator gives $x_1 = \\cos^{-1}(-0.5) = 120^\\circ$.',
          'Cosine symmetry gives $x_2 = 360^\\circ - 120^\\circ = 240^\\circ$.',
        ],
        answer: '$120^\\circ$ and $240^\\circ$',
        markSchemeNotes: 'B1 $120^\\circ$, B1 $240^\\circ$.',
      },
      {
        title: 'Linear sine & tangent equations on $[0^\\circ, 360^\\circ]$',
        question: 'Solve (a) $2\\sin x + \\sqrt{3} = 0$ and (b) $\\tan x = \\sqrt{3}$ for $0^\\circ \\le x \\le 360^\\circ$.',
        marks: 4,
        steps: [
          '(a) Rearrange: $\\sin x = -\\frac{\\sqrt{3}}{2}$. Acute reference angle $\\alpha = \\sin^{-1}(\\frac{\\sqrt{3}}{2}) = 60^\\circ$.',
          'Sine is negative in Quadrants $3$ and $4$: $x = 180^\\circ + 60^\\circ = 240^\\circ$ and $x = 360^\\circ - 60^\\circ = 300^\\circ$.',
          '(b) Principal angle $\\tan^{-1}(\\sqrt{3}) = 60^\\circ$; add the $180^\\circ$ period for the second solution: $x = 60^\\circ + 180^\\circ = 240^\\circ$.',
        ],
        answer: '(a) $240^\\circ, 300^\\circ$; (b) $60^\\circ, 240^\\circ$',
        markSchemeNotes: 'B1 $240^\\circ$, B1 $300^\\circ$; B1 $60^\\circ$, B1 $240^\\circ$.',
      },
    ],
    rapidSummary: [
      { rule: 'Use ASTC / wave symmetry', detail: 'Almost all trig equations in $[0^\\circ, 360^\\circ]$ have $2$ solutions.' },
      { rule: 'Check tangent period', detail: '$\\tan x$ repeats every $180^\\circ$ with vertical asymptotes at $90^\\circ$ and $270^\\circ$.' },
    ],
  },
  '6.5': {
    bigIdea: 'For ANY non-right triangle, Sine Rule matches opposite side–angle pairs ($\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$), while Cosine Rule handles two sides + included angle (`SAS`) or all three sides (`SSS`).',
    stepByStepMethod: [
      'Always label corners $A, B, C$ and opposite lowercase sides $a, b, c$.',
      'Check if you know a complete opposite pair ($a$ and $\\angle A$): YES $\\implies$ Sine Rule; NO (`SAS` or `SSS`) $\\implies$ Cosine Rule.',
      'For area of any triangle without perpendicular height: $\\text{Area} = \\frac{1}{2}ab\\sin C$ using two sides and the INCLUDED angle between them.',
    ],
    comparisonTable: {
      title: 'Sine Rule vs Cosine Rule Decision Table',
      headers: ['Known Information', 'Formula to Use', 'Watch-out'],
      rows: [
        ['Opposite pair $(a, A)$ + another side or angle', '$\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$', 'Ambiguous case if finding obtuse angle via $\\sin^{-1}$'],
        ['2 sides + angle between them (`SAS`)', '$c^2 = a^2 + b^2 - 2ab\\cos C$', 'Remember to take $\\sqrt{\\cdot}$ at the end!'],
        ['All 3 sides known (`SSS`)', '$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$', 'Side $c$ subtracted is opposite target angle $C$'],
        ['Area from `SAS`', '$\\text{Area} = \\frac{1}{2}ab\\sin C$', 'Must use the INCLUDED angle $C$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'The Ambiguous Case of the Sine Rule (Obtuse Angle Check)',
        body: 'Because $\\sin(180^\\circ - \\theta) = \\sin\\theta$, calculator $\\sin^{-1}$ ALWAYS returns an acute angle! If the question states or shows angle $B$ is **obtuse**, subtract your calculator result from $180^\\circ$ (or use Cosine Rule when possible, since $\\cos^{-1}$ distinguishes obtuse angles automatically!).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Finding largest angle from SSS',
        question: 'A triangle has sides $5\\text{ cm}$, $7\\text{ cm}$, and $10\\text{ cm}$. Calculate the largest angle to $1$ d.p.',
        marks: 3,
        steps: [
          'The largest angle faces the longest side ($c = 10\\text{ cm}$).',
          '$\\cos C = \\frac{5^2 + 7^2 - 10^2}{2(5)(7)} = \\frac{25 + 49 - 100}{70} = \\frac{-26}{70} \\implies C = \\cos^{-1}(-\\frac{26}{70}) = 111.8^\\circ$.',
        ],
        answer: '$111.8^\\circ$',
        markSchemeNotes: 'M1 Cosine Rule with $10^2$ subtracted, A1 $-26/70$, A1 $111.8^\\circ$.',
      },
      {
        title: 'Ambiguous case of the Sine Rule (two valid triangles)',
        question: 'In $\\triangle ABC$, $AB = 9\\text{ cm}$, $BC = 6\\text{ cm}$, and $\\angle BAC = 35^\\circ$. Calculate the two possible values of $\\angle ACB$ to $1$ decimal place.',
        marks: 4,
        steps: [
          'Apply the Sine Rule using opposite pairs: $\\frac{\\sin C}{9} = \\frac{\\sin 35^\\circ}{6} \\implies \\sin C = \\frac{9\\sin 35^\\circ}{6} = 0.86036\\dots$',
          'Acute value: $C_1 = \\sin^{-1}(0.86036\\dots) = 59.357\\dots^\\circ \\approx 59.4^\\circ$.',
          'Obtuse value via $\\sin(180^\\circ - \\theta) = \\sin\\theta$: $C_2 = 180^\\circ - 59.357\\dots^\\circ = 120.642\\dots^\\circ \\approx 120.6^\\circ$ (valid since $35^\\circ + 120.6^\\circ < 180^\\circ$).',
        ],
        answer: '$59.4^\\circ$ and $120.6^\\circ$',
        markSchemeNotes: 'M1 Sine Rule, A1 $0.860\\dots$, A1 $59.4^\\circ$, B1 $180^\\circ - C_1 = 120.6^\\circ$.',
      },
    ],
    rapidSummary: [
      { rule: 'BIDMAS on Cosine Rule', detail: 'NEVER calculate $(a^2 + b^2 - 2ab)$ before multiplying by $\\cos C$!' },
      { rule: 'Area = $\\frac{1}{2}ab\\sin C$', detail: 'Check you are using two sides and the INCLUDED angle between them.' },
    ],
  },
  '6.6': {
    bigIdea: '3D trigonometry never needs 3D equations — slice any 3D cuboid or pyramid to extract a flat 2D right-angled triangle containing your target angle or line.',
    stepByStepMethod: [
      'Highlight the target line segment and the horizontal floor plane directly underneath it.',
      'Drop a vertical perpendicular straight from the upper endpoint down onto the plane to form a flat 2D right-angled triangle.',
      'Find the diagonal on the floor first using 2D Pythagoras, then solve the upright right-angled triangle using SOH-CAH-TOA.',
    ],
    comparisonTable: {
      title: '3D Triangles Strategy Summary',
      headers: ['Problem Type', '2D Slice Triangle', 'Formula'],
      rows: [
        ['Space diagonal of cuboid $a\\times b\\times c$', 'Floor diagonal $\\to$ vertical height', '$d = \\sqrt{a^2 + b^2 + c^2}$'],
        ['Angle between line $AG$ & base plane', 'Drop vertical $GC$ down to floor corner $C$', '$\\tan\\theta = \\frac{\\text{Vertical height } GC}{\\text{Base diagonal } AC}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Using Exact Midpoints in Symmetrical Pyramids',
        body: 'In a square-based right pyramid $VABCD$, apex $V$ sits directly above the intersection $M$ of base diagonals $AC$ and $BD$. Always sketch flat base $ABCD$ separately first to compute $AM = \\frac{1}{2}AC$, then solve upright triangle $\\triangle VMA$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Angle between space diagonal and base',
        question: 'A cuboid measures $8\\text{ cm} \\times 6\\text{ cm} \\times 5\\text{ cm}$ (height $5\\text{ cm}$). Find the angle its space diagonal makes with the horizontal base.',
        marks: 3,
        steps: [
          'Base diagonal $AC = \\sqrt{8^2 + 6^2} = 10\\text{ cm}$.',
          'In upright triangle, $\\tan\\theta = \\frac{5}{10} = 0.5 \\implies \\theta = \\tan^{-1}(0.5) = 26.6^\\circ$.',
        ],
        answer: '$26.6^\\circ$',
        markSchemeNotes: 'B1 base diagonal $10$, M1 $\\tan\\theta = 5/10$, A1 $26.6^\\circ$.',
      },
      {
        title: '3D Pyramid: slanted edge vs slanted face angle (Paper 4 Extended)',
        question: '$VABCD$ is a square-based right pyramid of base side $10\\text{ cm}$ and vertical height $VM = 12\\text{ cm}$ above the base centre $M$. Find to $1$ d.p. (a) the angle between slanted edge $VA$ and the base $ABCD$, and (b) the angle between triangular face $VBC$ and the base $ABCD$.',
        marks: 5,
        steps: [
          '(a) Base diagonal $AC = \\sqrt{10^2 + 10^2} = 10\\sqrt{2}\\text{ cm}$, so $AM = 5\\sqrt{2}\\text{ cm}$ ($7.071\\dots\\text{ cm}$).',
          'In right $\\triangle VMA$: $\\tan(\\angle VAM) = \\frac{12}{5\\sqrt{2}} \\implies \\angle VAM = 59.5^\\circ$.',
          '(b) Let $N$ be the midpoint of edge $BC$; then $MN = \\frac{10}{2} = 5\\text{ cm}$ is perpendicular to $BC$. In right $\\triangle VMN$: $\\tan(\\angle VNM) = \\frac{12}{5} = 2.4 \\implies \\angle VNM = 67.4^\\circ$.',
        ],
        answer: '(a) $59.5^\\circ$, (b) $67.4^\\circ$',
        markSchemeNotes: 'B1 $AM = 5\\sqrt{2}$, M1 $\\tan(12/5\\sqrt{2})$, A1 $59.5^\\circ$; M1 $\\tan(12/5)$, A1 $67.4^\\circ$.',
      },
    ],
    rapidSummary: [
      { rule: 'Always draw the 2D triangle separately', detail: 'Sketch the extracted triangle flat on the page with its $90^\\circ$ box before using SOH-CAH-TOA.' },
      { rule: 'Keep extra digits mid-calculation', detail: 'Do not round your base diagonal before using it inside the second 2D triangle!' },
    ],
  },
  '7.1': {
    bigIdea: 'Transformation changes a plane figure\'s position, orientation, or size. Every question has two aims: (1) <u>Finding the image</u> using given parameters, or (2) <u>Finding the single transformation</u> by reading the parameters linking object to image.',
    stepByStepMethod: [
      'For **Translation**: count <u>horizontal movement</u> ($a$) and <u>vertical movement</u> ($b$) from one vertex to its image to write $T\\binom{a}{b}$.',
      'For **Reflection**: keep <u>object and image at equal distance to the mirror</u>; to find an unknown mirror, draw the <u>perpendicular bisector of corresponding points</u>.',
      'For **Enlargement**: connect <u>at least two corresponding points</u> with rays to locate the <u>centre of enlargement</u>, then compute <u>scale factor</u> $k = \\frac{\\text{unit of image}}{\\text{unit of object}}$ (negative if opposite side of centre).',
      'For **Rotation**: state <u>angle</u> ($90^\\circ$ or $180^\\circ$), <u>direction</u> (clockwise or anticlockwise), and <u>centre of rotation</u> found from the intersection of two <u>perpendicular bisectors</u> (or midpoint for $180^\\circ$).',
    ],
    comparisonTable: {
      title: 'Full Description Requirements (Full Marks Checklist)',
      headers: ['Transformation', 'What We Must Find / State', 'Example Full Answer'],
      rows: [
        ['1. Translation', 'Name + <u>column vector</u> $\\binom{a}{b}$', 'Translation by $\\binom{-6}{3}$'],
        ['2. Reflection', 'Name + <u>mirror line equation</u>', 'Reflection in $y = \\frac{1}{2}$ (or $y = -x$, $x = 0$)'],
        ['3. Enlargement', 'Name + <u>scale factor $k$</u> + <u>centre $(x, y)$</u>', 'Enlargement, s.f. $-\\frac{1}{2}$, centre $(2, 1)$'],
        ['4. Rotation', 'Name + <u>angle</u> + <u>direction (CW/ACW)</u> + <u>centre</u>', 'Rotation $90^\\circ$ clockwise, centre $(0, 0)$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'How to Find the Centre of Rotation Without Guessing',
        body: 'If you are not sure where the <u>centre of rotation</u> is on a grid: (1) Pick two pairs of corresponding vertices ($A \\to A\'$ and $B \\to B\'$). (2) Draw the <u>perpendicular bisector</u> of segment $AA\'$ and the <u>perpendicular bisector</u> of segment $BB\'$. (3) Their crossing point is the exact <u>centre of rotation</u>! (Special shortcut: for a $180^\\circ$ half-turn, the centre is simply the midpoint of $AA\'$.)',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Describing a single Rotation from two corresponding points',
        question: 'Triangle $P$ has vertices $(1, 1), (3, 1), (3, 2)$ and its image $Q$ has vertices $(-1, 1), (-1, 3), (-2, 3)$. Describe fully the single transformation mapping $P$ onto $Q$.',
        marks: 3,
        steps: [
          'Check size & reflection: $P$ and $Q$ are congruent and $P$ is turned (not flipped), so it is a **Rotation**.',
          'Check vector $(1, 1) \\mapsto (-1, 1)$: about $(0, 0)$, $\\binom{1}{1} \\mapsto \\binom{-1}{1}$ matches $\\binom{dx}{dy} \\mapsto \\binom{-dy}{dx}$, which is **$90^\\circ$ anticlockwise**.',
          'Verify $(3, 1) \\mapsto (-1, 3)$ and $(3, 2) \\mapsto (-2, 3)$ — all match centre $(0, 0)$!',
        ],
        answer: 'Rotation, $90^\\circ$ anticlockwise, centre $(0, 0)$',
        markSchemeNotes: 'B1 Rotation, B1 $90^\\circ$ anticlockwise (or $270^\\circ$ CW), B1 centre $(0, 0)$.',
      },
    ],
    rapidSummary: [
      { rule: 'Never name two transformations', detail: 'Cambridge "describe fully the SINGLE transformation" awards $0$ marks for double answers.' },
      { rule: 'Enlargement $k$ rules', detail: '$k > 1$ upscales same side; $0 < k < 1$ downscales same side; $k < 0$ flips to opposite side of centre.' },
      { rule: 'Rotation requires 3 facts', detail: 'Always state <u>angle</u> ($90^\\circ$ / $180^\\circ$), <u>direction</u> (CW/ACW unless $180^\\circ$), and <u>centre</u> $(x, y)$.' },
    ],
  },
  '7.2': {
    bigIdea: 'Vectors track directed journeys ("magnitude AND direction") rather than fixed positions. To walk from $A$ to $B$ using position vectors from origin $O$, always subtract end minus start: $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$.',
    stepByStepMethod: [
      'Write $\\overrightarrow{AB} = \\overrightarrow{AO} + \\overrightarrow{OB} = -\\mathbf{a} + \\mathbf{b} = \\mathbf{b} - \\mathbf{a}$.',
      'To add or subtract column vectors $\\binom{x}{y}$, add top components together and bottom components together separately.',
      'To show two vectors are parallel, show one is a scalar multiple of the other ($\\mathbf{u} = k\\mathbf{v}$).',
    ],
    comparisonTable: {
      title: 'Column Vector Arithmetic Rules',
      headers: ['Operation', 'Formula', 'Meaning'],
      rows: [
        ['Addition', '$\\binom{x_1}{y_1} + \\binom{x_2}{y_2} = \\binom{x_1+x_2}{y_1+y_2}$', 'Combined nose-to-tail journey'],
        ['Scalar multiple', '$k\\binom{x}{y} = \\binom{kx}{ky}$', 'Parallel vector scaled by $k$'],
        ['Position $\\to$ displacement', '$\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$', 'Journey from $A$ to $B$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Dividing a Segment in a Given Vector Ratio',
        body: 'If point $P$ lies on $AB$ such that $AP : PB = 2 : 3$, then $P$ sits $\\frac{2}{2 + 3} = \\frac{2}{5}$ of the way along $\\overrightarrow{AB}$, so $\\overrightarrow{AP} = \\frac{2}{5}\\overrightarrow{AB}$ and $\\overrightarrow{OP} = \\overrightarrow{OA} + \\frac{2}{5}\\overrightarrow{AB}$. Always add the ratio parts for the denominator!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Vector displacement between coordinates',
        question: 'Point $P$ is $(3, -2)$ and $\\overrightarrow{PQ} = \\binom{-5}{7}$. Find the coordinates of $Q$.',
        marks: 2,
        steps: [
          '$\\overrightarrow{OQ} = \\overrightarrow{OP} + \\overrightarrow{PQ} = \\binom{3}{-2} + \\binom{-5}{7} = \\binom{-2}{5}$.',
        ],
        answer: '$Q(-2, 5)$',
        markSchemeNotes: 'M1 adding position + displacement, A1 $(-2, 5)$.',
      },
    ],
    rapidSummary: [
      { rule: 'Write column vectors vertically', detail: 'Use $\\binom{x}{y}$ without a horizontal fraction bar.' },
      { rule: 'End minus Start', detail: 'Always remember $\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA} = \\mathbf{b} - \\mathbf{a}$.' },
    ],
  },
  '7.3': {
    bigIdea: 'The magnitude $|\\mathbf{v}|$ of a vector $\\binom{x}{y}$ is simply its geometric arrow length computed via Pythagoras: $\\sqrt{x^2 + y^2}$.',
    stepByStepMethod: [
      'Compute horizontal $x$ and vertical $y$ components into a single column vector $\\binom{x}{y}$ first.',
      'Square both numbers (wrapping negatives in brackets so $(-y)^2 > 0$), add, and take $\\sqrt{\\cdot}$.',
      'Scale lengths linearly for multiples: $|k\\mathbf{v}| = |k| \\cdot |\\mathbf{v}|$.',
    ],
    comparisonTable: {
      title: 'Vector vs Magnitude Comparison',
      headers: ['Quantity', 'Notation', 'Output'],
      rows: [
        ['Vector', '$\\mathbf{a} = \\binom{-3}{4}$', 'Directed shift ($2$ numbers)'],
        ['Magnitude', '$|\\mathbf{a}| = \\sqrt{(-3)^2 + 4^2} = 5$', 'Single positive scalar length'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Magnitude of Parallel Scaled Vectors',
        body: 'Scaling a vector by $k$ multiplies its magnitude by $|k|$: $|3\\mathbf{a}| = 3|\\mathbf{a}|$ and $|-2\\mathbf{a}| = 2|\\mathbf{a}|$ (lengths are never negative!).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Magnitude of resultant vector',
        question: 'If $\\mathbf{p} = \\binom{2}{-1}$ and $\\mathbf{q} = \\binom{1}{5}$, find $|\\mathbf{p} + \\mathbf{q}|$.',
        marks: 2,
        steps: [
          'First add vectors: $\\mathbf{p} + \\mathbf{q} = \\binom{3}{4}$.',
          'Take magnitude: $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.',
        ],
        answer: '$5$',
        markSchemeNotes: 'M1 for $\\binom{3}{4}$, A1 for $5$.',
      },
    ],
    rapidSummary: [
      { rule: 'Magnitude is NEVER negative', detail: '$|\\mathbf{v}| \\ge 0$ always.' },
      { rule: 'Add vectors BEFORE length', detail: 'Compute $\\mathbf{a} + \\mathbf{b}$ into one column before applying Pythagoras ($|\\mathbf{a}+\\mathbf{b}| \\neq |\\mathbf{a}| + |\\mathbf{b}|$ unless parallel).' },
    ],
  },
  '7.4': {
    bigIdea: 'In vector geometry proofs, every vector arrow can be detoured through ANY sequence of known paths summing head-to-tail. Factoring out a common direction vector unlocks parallel lines, collinearity, quadrilateral proofs (trapezium vs parallelogram), and extended-line intersections.',
    stepByStepMethod: [
      'Trace polygon edges head-to-tail carefully ($-\\mathbf{a}$ reverses the arrow!) and split ratio segments using denominator $(m + n)$.',
      'Factor out common numerical coefficients completely so direction brackets match identically (e.g. $\\frac{5}{6}(2\\mathbf{p}+\\mathbf{q})$ vs $\\frac{5}{18}(2\\mathbf{p}+\\mathbf{q})$).',
      'For **shape proofs** (trapezium vs parallelogram): test opposite sides! Show $\\vec{CD} = k\\,\\vec{OA}$ ($k \\neq 1$) with non-parallel legs for a trapezium, or $\\vec{AB} = \\vec{DC}$ ($k = 1$) for a parallelogram.',
      'For **intersecting extended lines**: build $\\overrightarrow{OW}$ along two independent routes with two distinct scalars ($k$ and $m$), then equate the coefficients of $\\mathbf{a}$ and $\\mathbf{b}$.',
    ],
    comparisonTable: {
      title: 'Vector Geometry Proof Decision Matrix (Exam Mark Scheme)',
      headers: ['Vector Result', 'Shared Point?', 'Exact Conclusion & Shape Implication'],
      rows: [
        ['$\\overrightarrow{CD} = k\\,\\overrightarrow{AB}$ ($k > 0, k \\neq 1$)', 'No', '$CD$ is **parallel** to $AB$ and $|CD| = k|AB|$ (same direction). If $AD \\not\\parallel BC$, $ABCD$ is a **trapezium**.'],
        ['$\\overrightarrow{CD} = -k\\,\\overrightarrow{AB}$ ($k > 0$)', 'No', '$CD$ is **parallel** to $AB$ in the **opposite direction** with $|CD| = k|AB|$.'],
        ['$\\overrightarrow{AB} = \\overrightarrow{DC}$ ($k = 1$)', 'No', 'Opposite sides are **parallel AND equal** $\\implies ABCD$ is a **parallelogram** (and a **rhombus** if $|AB|=|BC|$).'],
        ['$\\overrightarrow{PQ} = k\\,\\overrightarrow{PR}$', 'Yes ($P$)', 'Parallel vectors sharing common point $P \\implies P, Q, R$ are **collinear** (on one straight line).'],
        ['$\\overrightarrow{OM} = k\\,\\overrightarrow{OP}$ ($k > 1$)', 'Yes ($O$)', '$M$ lies on **$OP$ extended** beyond $P$.'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Ratio of Triangle Areas Sharing Vectors',
        body: 'In Paper 4 extensions, if two triangles share the same height and base ratio $k : 1$, their areas are in ratio $k : 1$; if they are mathematically similar triangles formed by parallel bases ($\\overrightarrow{DE} = k\\overrightarrow{BC}$, e.g. extended sides of a trapezium meeting at $W$), their length ratio is $k : 1$ and their area ratio is $k^2 : 1$.',
      },
      {
        heading: 'Extended Trapezium Sides & Intersection Point ($W$) via Two Routes',
        body: 'A classic 0580 Paper 2/4 question gives trapezium $OPQR$ where $\\overrightarrow{OR} = \\mathbf{a}$, $\\overrightarrow{OP} = \\mathbf{b}$, and $|\\overrightarrow{RQ}| = \\frac{3}{5}|\\overrightarrow{OP}|$ (so $\\overrightarrow{RQ} = \\frac{3}{5}\\mathbf{b}$), and extends slanted edges $PQ$ and $OR$ to meet at $W$. Write $\\overrightarrow{OW}$ in two ways using **distinct** scalars $k$ and $m$: $\\overrightarrow{OW} = k\\mathbf{a}$ (on $OR$ extended) and $\\overrightarrow{OW} = \\mathbf{b} + m\\overrightarrow{PQ}$. Equate $\\mathbf{a}$ and $\\mathbf{b}$ coefficients to solve $k$ and $m$ cleanly.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Extended trapezium intersection $W$ (2-route scalar equating)',
        question: 'In trapezium $OPQR$, $\\overrightarrow{OR} = \\mathbf{a}$, $\\overrightarrow{OP} = \\mathbf{b}$, and $|\\overrightarrow{RQ}| = \\frac{3}{5}|\\overrightarrow{OP}|$ with $RQ$ parallel to $OP$. (a) Find $\\overrightarrow{PQ}$. (b) When $PQ$ and $OR$ are extended, they intersect at $W$. Find the position vector $\\overrightarrow{OW}$.',
        marks: 4,
        steps: [
          '(a) $\\overrightarrow{PQ} = \\overrightarrow{PO} + \\overrightarrow{OR} + \\overrightarrow{RQ} = -\\mathbf{b} + \\mathbf{a} + \\frac{3}{5}\\mathbf{b} = \\mathbf{a} - \\frac{2}{5}\\mathbf{b}$.',
          '(b) Route 1 ($W$ lies on $OR$ extended): $\\overrightarrow{OW} = k\\overrightarrow{OR} = k\\mathbf{a}$.',
          'Route 2 ($W$ lies on $PQ$ extended): $\\overrightarrow{OW} = \\overrightarrow{OP} + m\\overrightarrow{PQ} = \\mathbf{b} + m\\left(\\mathbf{a} - \\frac{2}{5}\\mathbf{b}\\right) = m\\mathbf{a} + \\left(1 - \\frac{2}{5}m\\right)\\mathbf{b}$.',
          'Equate $\\mathbf{b}$ components (Route 1 has $0\\mathbf{b}$): $1 - \\frac{2}{5}m = 0 \\implies m = \\frac{5}{2}$.',
          'Equate $\\mathbf{a}$ components: $k = m = \\frac{5}{2}$, so $\\overrightarrow{OW} = \\frac{5}{2}\\mathbf{a}$.',
        ],
        answer: '(a) $\\mathbf{a} - \\frac{2}{5}\\mathbf{b}$; (b) $\\frac{5}{2}\\mathbf{a}$',
        markSchemeNotes: 'M1 path $\\overrightarrow{PQ}$, A1 $\\mathbf{a}-\\frac{2}{5}\\mathbf{b}$; M1 two scalar routes ($k$ and $m$), M1 equating $\\mathbf{b}$ coefficient to $0$, A1 $\\frac{5}{2}\\mathbf{a}$.',
      },
      {
        title: 'Finding intersection ratio by equating vector coefficients (Paper 4)',
        question: 'In $\\triangle OAB$, $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$. $M$ is the midpoint of $AB$, and $N$ lies on $OB$ with $ON = \\frac{1}{3}OB$. Lines $OM$ and $AN$ intersect at $P$, where $\\overrightarrow{OP} = \\lambda\\overrightarrow{OM}$ and $\\overrightarrow{AP} = \\mu\\overrightarrow{AN}$. Find $\\lambda$ and $\\mu$.',
        marks: 5,
        steps: [
          'Route 1: $\\overrightarrow{OM} = \\mathbf{a} + \\frac{1}{2}(\\mathbf{b} - \\mathbf{a}) = \\frac{1}{2}\\mathbf{a} + \\frac{1}{2}\\mathbf{b}$, so $\\overrightarrow{OP} = \\frac{\\lambda}{2}\\mathbf{a} + \\frac{\\lambda}{2}\\mathbf{b}$.',
          'Route 2: $\\overrightarrow{AN} = -\\mathbf{a} + \\frac{1}{3}\\mathbf{b}$, so $\\overrightarrow{OP} = \\overrightarrow{OA} + \\mu\\overrightarrow{AN} = (1 - \\mu)\\mathbf{a} + \\frac{\\mu}{3}\\mathbf{b}$.',
          'Equate $\\mathbf{a}$ and $\\mathbf{b}$ coefficients: $\\frac{\\lambda}{2} = 1 - \\mu$ and $\\frac{\\lambda}{2} = \\frac{\\mu}{3} \\implies 1 - \\mu = \\frac{\\mu}{3} \\implies \\frac{4}{3}\\mu = 1 \\implies \\mu = \\frac{3}{4}$ and $\\lambda = \\frac{1}{2}$.',
        ],
        answer: '$\\lambda = \\frac{1}{2},\\ \\mu = \\frac{3}{4}$',
        markSchemeNotes: 'B1 $\\overrightarrow{OM}$, M1 second route $(1-\\mu)\\mathbf{a}+\\frac{\\mu}{3}\\mathbf{b}$, M1 equating coefficients, A1 $\\mu=3/4$, A1 $\\lambda=1/2$.',
      },
    ],
    rapidSummary: [
      { rule: 'Parallel $\\neq$ Collinear', detail: 'Same direction bracket = parallel; ONLY collinear if they ALSO share a common point.' },
      { rule: 'Trapezium vs Parallelogram', detail: 'Trapezium: $\\vec{CD} = k\\vec{OA}$ ($k \\neq 1$) + non-parallel legs. Parallelogram: $\\vec{AB} = \\vec{DC}$ ($k = 1$).' },
      { rule: 'Ratio denominators = sum of parts', detail: 'If $AP : PB = 2 : 3$, then $\\overrightarrow{AP} = \\frac{2}{5}\\overrightarrow{AB}$ (NOT $\\frac{2}{3}$!).' },
    ],
  },
  '8.1': {
    bigIdea: 'Probability scales every chance strictly from $0$ (impossible) to $1$ (certain), so the probabilities of all mutually exclusive outcomes ALWAYS sum to $1$.',
    stepByStepMethod: [
      'Check equally likely sample space outcomes or count favourable cases divided by total cases.',
      'Use complement $P(\\text{not } A) = 1 - P(A)$ whenever counting "at least one" or "not".',
      'Give final answers as simplified fractions, decimals, or percentages — NEVER ratios like $1:4$.',
    ],
    comparisonTable: {
      title: 'Probability Scale & Complement Rules',
      headers: ['Value / Notation', 'Meaning', 'Format Allowed'],
      rows: [
        ['$P(A) = 0$', 'Impossible event', 'Write exact fraction, decimal, or percentage'],
        ['$P(A) = 1$', 'Certain event', 'NEVER write as a ratio like $1:4$ or `"1 in 4"`!'],
        ['$P(A\') = 1 - P(A)$', 'Complement (does not happen)', 'Quickest way to find missing table entries'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Finding Missing Probabilities in Spinner Tables',
        body: 'When a biased spinner table lists numerical probabilities plus $x$ and $2x$, set the sum of ALL probabilities in the row equal to $1$ and solve the linear equation cleanly.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Biased spinner table sum = 1',
        question: 'A biased $4$-sided spinner has $P(1)=0.35$, $P(2)=0.25$, $P(3)=x$, $P(4)=3x$. Find $P(4)$.',
        marks: 3,
        steps: [
          'Total $= 1 \\implies 0.35 + 0.25 + 4x = 1 \\implies 4x = 0.40 \\implies x = 0.10$.',
          'Thus $P(4) = 3(0.10) = 0.30$.',
        ],
        answer: '$0.30$',
        markSchemeNotes: 'M1 sum $= 1$, A1 $x = 0.10$, A1 $0.30$.',
      },
    ],
    rapidSummary: [
      { rule: 'Always $0 \\le P \\le 1$', detail: 'If your answer is $> 1$ or negative, stop and check!' },
      { rule: 'Mutually exclusive sum $= 1$', detail: 'Set all outcome rows in a complete probability distribution equal to $1$.' },
    ],
  },
  '8.2': {
    bigIdea: 'Theoretical probability predicts what SHOULD happen in an ideal experiment, while relative frequency uses real trial data to estimate probability — the larger the number of trials, the more reliable the estimate.',
    stepByStepMethod: [
      'Relative frequency $= \\frac{\\text{Observed count}}{\\text{Total trials}}$.',
      'Expected frequency over $N$ future trials $= N \\times P(\\text{event})$.',
      'Note that expected frequency is a theoretical long-run average (can be decimal like $12.5$, though word contexts often round).',
    ],
    comparisonTable: {
      title: 'Theoretical vs Experimental Probability',
      headers: ['Concept', 'Formula', 'When Used'],
      rows: [
        ['Relative frequency', '$\\frac{\\text{Successes}}{\\text{Total trials}}$', 'Estimating biased outcomes from experiments'],
        ['Expected frequency', '$N \\times p$', 'Predicting average count out of $N$ repeats'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Evaluating Reliability in Exam Answers',
        body: 'If Cambridge asks "Which student\'s estimate is more reliable and why?", ALWAYS pick the student who carried out the **largest number of trials** and write: "More trials give a more reliable estimate of probability."',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Relative & expected frequency',
        question: 'A drawing pin lands point-up $28$ times in $80$ throws. Estimate how many times it lands point-up in $500$ throws.',
        marks: 2,
        steps: [
          'Relative frequency $= \\frac{28}{80} = 0.35$.',
          'Expected count $= 500 \\times 0.35 = 175$.',
        ],
        answer: '$175$',
        markSchemeNotes: 'M1 for $\\frac{28}{80} \\times 500$, A1 for $175$.',
      },
    ],
    rapidSummary: [
      { rule: 'More trials = Better estimate', detail: 'State the trial count explicitly when comparing reliability.' },
      { rule: 'Expected frequency $\\neq$ probability', detail: 'Expected count equals $N \\times p$, NOT just $p$.' },
    ],
  },
  '8.3': {
    bigIdea: 'In multi-stage events, trace paths across a tree diagram: **MULTIPLY along branches** (AND), **ADD between separate winning paths** (OR), and reduce remaining totals when picking **WITHOUT replacement**!',
    stepByStepMethod: [
      'Check immediately: WITH replacement (denominators stay equal) vs WITHOUT replacement (denominator AND matching numerator drop by $1$ on second branch!).',
      'Ensure every pair/group of branches from a single node sums to $1$.',
      'Multiply fractions along each relevant route, then sum routes satisfying the condition.',
      'For "at least one", subtract the single "none" route from $1$ ($1 - P(\\text{none})$) to save time!',
    ],
    comparisonTable: {
      title: 'Tree Diagrams: With vs Without Replacement',
      headers: ['Condition', '2nd Draw Probabilities', 'Example ($3$ Red, $7$ Blue)'],
      rows: [
        ['With replacement', 'Independent — unchanged', '$P(R,R) = \\frac{3}{10} \\times \\frac{3}{10} = \\frac{9}{100}$'],
        ['Without replacement', 'Dependent — total drops by $1$', '$P(R,R) = \\frac{3}{10} \\times \\frac{2}{9} = \\frac{6}{90} = \\frac{1}{15}$'],
        ['"Different colours" ($R,B$ or $B,R$)', 'Sum BOTH orders!', '$P(R,B) + P(B,R)$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Sample Space Grids for Dice & Spinners',
        body: 'When rolling two dice or spinning two spinners, draw a $6 \\times 6$ two-way possibility diagram rather than a giant $36$-branch tree; counting diagonals makes sums like "total $= 7$" effortless ($\\frac{6}{36} = \\frac{1}{6}$).',
      },
      {
        heading: 'Algebraic Probability Forming a Quadratic (Paper 4 Classic)',
        body: 'When a bag contains $n$ counters and $k$ are red, taking two without replacement gives $P(RR) = \\frac{k}{n} \\cdot \\frac{k - 1}{n - 1}$. Equating this to a given fraction and cross-multiplying forms a quadratic in $n$ — solve it and **reject the negative root** because counts must be positive integers!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'At least one without replacement',
        question: 'A box holds $4$ mint and $6$ lemon sweets. Two sweets are taken WITHOUT replacement. Find the probability that at least one sweet is mint.',
        marks: 3,
        steps: [
          'Use complement: $1 - P(\\text{neither is mint}) = 1 - P(\\text{Lemon, Lemon})$.',
          '$P(L, L) = \\frac{6}{10} \\times \\frac{5}{9} = \\frac{30}{90} = \\frac{1}{3}$, so $P(\\text{at least 1 mint}) = 1 - \\frac{1}{3} = \\frac{2}{3}$.',
        ],
        answer: '$\\frac{2}{3}$',
        markSchemeNotes: 'M1 for $\\frac{6}{10} \\times \\frac{5}{9}$, M1 $1 - P(L,L)$, A1 $\\frac{2}{3}$.',
      },
      {
        title: 'Algebraic tree diagram forming a quadratic equation (Paper 4)',
        question: 'A bag contains $n$ counters in total, of which $4$ are red and the rest are blue. Two counters are picked at random without replacement. Given that the probability both counters are red is $\\frac{2}{15}$, find the value of $n$.',
        marks: 5,
        steps: [
          'Multiply along the Red–Red branch: $\\frac{4}{n} \\times \\frac{3}{n - 1} = \\frac{2}{15} \\implies \\frac{12}{n(n - 1)} = \\frac{2}{15}$.',
          'Cross-multiply: $2n(n - 1) = 180 \\implies n^2 - n - 90 = 0$.',
          'Factorise: $(n - 10)(n + 9) = 0 \\implies n = 10$ (reject $n = -9$ since $n > 0$).',
        ],
        answer: '$n = 10$',
        markSchemeNotes: 'M1 $\\frac{4}{n}\\cdot\\frac{3}{n-1} = \\frac{2}{15}$, M1 quadratic $n^2-n-90=0$, M1 factorise, A1 $10$ (rejecting $-9$).',
      },
    ],
    rapidSummary: [
      { rule: 'Multiply AND, Add OR', detail: 'Along branches = $\\times$; combining different winning branches = $+$.' },
      { rule: 'Without replacement drops denominator', detail: 'Reduce total items by $1$ on the 2nd stage (and matching colour if picked first).' },
    ],
  },
  '8.4': {
    bigIdea: 'Conditional probability $P(A \\mid B)$ zooms in on a RESTRICTED world: given event $B$ definitely happened, ONLY elements inside $B$ go into your new denominator!',
    stepByStepMethod: [
      'Identify the "given that ..." condition — THAT restricted group becomes your new denominator.',
      'Count how many items inside that restricted group ALSO satisfy the target property for the numerator.',
      'Double-check two-way tables so you divide by the stated row/column subtotal, NOT the grand total.',
    ],
    comparisonTable: {
      title: 'Unconditional vs Conditional Venn / Table Probability',
      headers: ['Question Wording', 'Denominator Used', 'Formula'],
      rows: [
        ['Probability chosen student plays chess AND tennis', 'Entire universal set $n(\\mathscr{E})$', '$\\frac{n(C \\cap T)}{n(\\mathscr{E})}$'],
        ['**Given** student plays chess, probability they play tennis', 'ONLY chess players $n(C)$', '$\\frac{n(C \\cap T)}{n(C)}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Two-Way Tables & Conditional Tree Branches',
        body: 'In two-way tables, conditional wording ("If one of the *girls* is picked at random...") locks you strictly onto the "Girls" row total rather than the grand total.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Conditional probability from Venn diagram',
        question: 'In a club of $40$ members, $22$ swim ($S$), $18$ cycle ($C$), and $8$ do both. Given a randomly chosen member cycles, find the probability they also swim.',
        marks: 2,
        steps: [
          'Restrict denominator to cyclists ONLY: $n(C) = 18$.',
          'Out of those $18$ cyclists, $8$ also swim: $P(S \\mid C) = \\frac{8}{18} = \\frac{4}{9}$.',
        ],
        answer: '$\\frac{4}{9}$',
        markSchemeNotes: 'M1 denominator $18$, A1 $\\frac{4}{9}$.',
      },
      {
        title: 'Reverse conditional probability from a tree diagram (Paper 4)',
        question: 'On any morning, the probability it rains ($R$) is $0.3$. When it rains, the probability Mia is late ($L$) is $0.4$; when it does not rain ($R\'$), the probability she is late is $0.1$. Given that Mia was late today, find the exact probability that it rained.',
        marks: 4,
        steps: [
          'Find both late branches: $P(R \\cap L) = 0.3 \\times 0.4 = 0.12$ and $P(R\' \\cap L) = 0.7 \\times 0.1 = 0.07$.',
          'Total $P(L) = 0.12 + 0.07 = 0.19$.',
          'Apply conditional denominator: $P(R \\mid L) = \\frac{P(R \\cap L)}{P(L)} = \\frac{0.12}{0.19} = \\frac{12}{19}$.',
        ],
        answer: '$\\frac{12}{19}$',
        markSchemeNotes: 'B1 $0.12$, M1 adding $0.12 + 0.07 = 0.19$, M1 $0.12 / 0.19$, A1 $12/19$.',
      },
    ],
    rapidSummary: [
      { rule: '"Given that B..." swaps denominator', detail: 'Divide by $n(B)$, NOT $n(\\mathscr{E})$.' },
      { rule: 'Independent test', detail: 'Events are independent ONLY if $P(A \\cap B) = P(A) \\times P(B)$.' },
    ],
  },
  '9.1': {
    bigIdea: 'Statistics begins with classifying data cleanly: Discrete data is COUNTED in distinct steps ($0, 1, 2, \\dots$), while Continuous data is MEASURED along an unbroken scale ($174.3\\text{ cm}, 12.84\\text{ s}$).',
    stepByStepMethod: [
      'Ask: "Is this number obtained by COUNTING items/sizes or MEASURING on a ruler/scale/stopwatch?"',
      'Check if data is non-numerical (Qualitative) vs numerical (Quantitative).',
      'When designing grouped class intervals for continuous data, write strict inequality bounds without gaps ($10 < h \\le 20$, $20 < h \\le 30$).',
    ],
    comparisonTable: {
      title: 'Statistical Data Types Classification',
      headers: ['Category', 'Sub-type', 'IGCSE Examples'],
      rows: [
        ['Qualitative', 'Non-numerical categories', 'Eye colour, transport mode, favourite subject'],
        ['Quantitative Discrete', 'Exact isolated values (often integers/shoe sizes)', 'Goals scored, siblings, UK shoe size ($7, 7.5, 8$)'],
        ['Quantitative Continuous', 'Measured on continuous scale', 'Height, weight, temperature, race time, distance'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Designing Unbiased Questionnaire Questions (Core)',
        body: 'A good survey question must avoid leading words, include a clear time frame ("How many books did you read *in the last month*?"), and use non-overlapping exhaustive response boxes (`0–2`, `3–5`, `6+`).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Choosing continuous vs discrete bounds',
        question: 'A teacher groups students\' masses ($m\\text{ kg}$). Why is writing classes as `40–50` and `50–60` flawed, and how should it be written?',
        marks: 2,
        steps: [
          'Overlap flaw: a mass of exactly $50\\text{ kg}$ falls into BOTH groups.',
          'Fix with strict inequalities: $40 < m \\le 50$ and $50 < m \\le 60$.',
        ],
        answer: 'Overlap at $50$; write $40 < m \\le 50$ and $50 < m \\le 60$',
        markSchemeNotes: 'B1 overlap flaw identified, B1 strict boundary inequality shown.',
      },
    ],
    rapidSummary: [
      { rule: 'Counted = Discrete; Measured = Continuous', detail: 'Half-values like shoe sizes ($6.5$) remain discrete.' },
      { rule: 'Survey checklist', detail: 'Clear time frame + non-overlapping boxes + unbiased phrasing.' },
    ],
  },
  '9.2': {
    bigIdea: 'Reading charts and two-way tables converts visual patterns into conclusions. To compare ANY two datasets on Cambridge papers, ALWAYS give one comment comparing an **average** and one comparing **spread/consistency** in context.',
    stepByStepMethod: [
      'Complete two-way tables by filling any row or column that has only ONE missing cell first.',
      'Check row totals and column totals match the overall grand total at bottom-right.',
      'For comparison marks, pair every number explicitly ("Class A median $74 >$ Class B median $68$, so Class A scored higher on average") plus context ("Class B IQR $6 <$ Class A IQR $14$, so Class B is more consistent").',
    ],
    comparisonTable: {
      title: 'Interpreting & Comparing Distributions',
      headers: ['Measure Type', 'Examples', 'What Larger vs Smaller Means'],
      rows: [
        ['Location / Average', 'Mean, Median, Mode', 'Higher value = higher/faster/older typical result'],
        ['Spread / Dispersion', 'Range, Interquartile Range (IQR)', 'SMALLER value = MORE consistent / less varied'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Reading Dual & Compound Bar Charts Carefully',
        body: 'In compound (stacked) bar charts, NEVER read a middle segment\'s frequency directly from the top of that bar — subtract the bottom boundary from the top boundary of the shaded band!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Completing a two-way table',
        question: 'Out of $80$ students, $45$ are boys. $26$ boys study Art. In total, $44$ students study Music (the only other option). Find how many girls study Art.',
        marks: 3,
        steps: [
          'Girls total $= 80 - 45 = 35$. Boys studying Music $= 45 - 26 = 19$.',
          'Girls studying Music $= 44 - 19 = 25 \\implies$ Girls studying Art $= 35 - 25 = 10$.',
        ],
        answer: '$10$ girls',
        markSchemeNotes: 'B1 girls $=35$ or boys Music $=19$, M1 subtracting from $44$ / $35$, A1 $10$.',
      },
    ],
    rapidSummary: [
      { rule: 'Smaller IQR / Range = More consistent', detail: 'Never say a smaller range means "worse" or "lower scores".' },
      { rule: 'Two comparison sentences', detail: 'Always compare ONE average (mean/median) AND ONE spread (range/IQR) with context.' },
    ],
  },
  '9.3': {
    bigIdea: 'Mean balances total sum across every value ($\\frac{\\sum x}{n}$), Median picks the middle value after sorting, Mode picks the most frequent value, and for ANY chart (bar, pictogram, pie, stem-and-leaf, polygon, cumulative curve, or histogram) you extract $(x, f)$ first — or bar Area for histograms!',
    stepByStepMethod: [
      'Raw list / Dot plot: SORT ascending first for Median ($\\frac{n+1}{2}$-th position) and Range ($\\text{Max} - \\text{Min}$).',
      'Bar chart / Pictogram / Ungrouped table: read height $f$ (or symbols $\\times$ key). Mode = tallest bar; Median = $\\frac{\\sum f + 1}{2}$-th item via running totals; Mean $= \\frac{\\sum (x \\cdot f)}{\\sum f}$.',
      'Pie chart: Mode = widest sector angle $\\theta$; Median = running angle hitting $180^\\circ$; Mean $= \\frac{\\sum (x \\cdot \\theta)}{360^\\circ}$ (or convert $f = \\frac{\\theta}{360^\\circ}\\times N$).',
      'Grouped table / Frequency polygon / Histogram: find midpoint $x_{\\text{mid}} = \\frac{\\text{low} + \\text{high}}{2}$ (and for histograms, compute Frequency $= \\text{Width} \\times \\text{FD}$ first!), then $\\bar{x} \\approx \\frac{\\sum f x_{\\text{mid}}}{\\sum f}$.',
    ],
    comparisonTable: {
      title: 'Master Cheat-Sheet: Finding Mode, Median & Mean in EVERY Chart',
      headers: ['Chart / Table Type', 'Mode / Modal Class', 'Median', 'Mean'],
      rows: [
        ['Raw List / Dot Plot', 'Most frequent value (tallest dot stack)', 'Sort ascending; value at $\\frac{n+1}{2}$', '$\\frac{\\sum x}{n}$'],
        ['Bar Chart / Pictogram', 'Tallest bar / row with most icons', 'Accumulate bar heights to $\\frac{N+1}{2}$', '$\\frac{\\sum (x \\cdot f)}{\\sum f}$ (numeric $x$-axis only!)'],
        ['Pie Chart', 'Largest sector angle $\\theta$', 'Order categories; cross $180^\\circ$ cumulative angle', '$\\frac{\\sum (x \\cdot \\theta)}{360^\\circ}$ (or use $f = \\frac{\\theta}{360^\\circ}N$)'],
        ['Stem-and-Leaf', 'Repeated leaf in SAME stem row (read `stem|leaf`)', 'Count leaves in order to $\\frac{n+1}{2}$', 'Sum all reconstructed values $\\div n$'],
        ['Ungrouped Freq. Table', '$x$ with highest frequency $f$', 'Running CF reaches $\\frac{N+1}{2}$', '$\\frac{\\sum (x \\cdot f)}{\\sum f}$ (divide by $\\sum f$, NOT rows)'],
        ['Grouped Table / Freq. Polygon', 'Highest frequency class / highest vertex', 'Class containing $\\frac{N}{2}$ (or interpolate)', 'Est. Mean $\\approx \\frac{\\sum (f \\cdot x_{\\text{mid}})}{\\sum f}$'],
        ['Cumulative Freq. Curve / Box Plot', 'Steepest gradient segment (highest FD)', 'Read horizontally at $\\frac{N}{2}$ (line inside box)', 'Recover $f_i = \\text{CF}_i - \\text{CF}_{i-1}$, use $\\frac{\\sum f_i x_{\\text{mid}}}{N}$'],
        ['Histogram (Unequal Widths)', 'Tallest bar = highest FD; largest Area = highest $f$', 'Split total bar AREA ($N$) in half at $\\frac{N}{2}$', 'Use Area $= W \\times \\text{FD}$: $\\frac{\\sum (\\text{Area} \\cdot x_{\\text{mid}})}{N}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Reverse Mean & Combined Mean Problems (Exam Favourite)',
        body: 'Whenever a question says "The mean of $8$ numbers is $15$. Another number is added and the mean becomes $16$", multiply immediately to unlock the **total sum**: Original sum $= 8 \\times 15 = 120$; New sum $= 9 \\times 16 = 144$; Added number $= 144 - 120 = 24$!',
      },
      {
        heading: 'Qualitative vs Quantitative Charts — When Mean & Median DO NOT Exist',
        body: 'If the horizontal axis of a bar chart or sectors of a pie chart represent non-numerical words (e.g. "Bus, Walk, Car, Train"), **only the Mode** (most common category) exists — you CANNOT compute a Mean or Median of "Walk" and "Car"! Mean and Median only apply when categories are numbers (e.g. number of siblings, goals scored, shoe size, or test marks).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Median from a discrete frequency table',
        question: 'A die is rolled $25$ times: scores $1, 2, 3, 4, 5, 6$ occur with frequencies $3, 5, 4, 6, 4, 3$. Find the median score.',
        marks: 2,
        steps: [
          'Median position $= \\frac{25 + 1}{2} = 13$th value.',
          'Running cumulative frequencies: score $1 \\to 3$, score $2 \\to 8$, score $3 \\to 12$, score $4 \\to 18$. The $13$th value sits in score $4$.',
        ],
        answer: '$4$',
        markSchemeNotes: 'M1 for position $\\frac{25+1}{2} = 13$ or cumulative counts, A1 for $4$.',
      },
      {
        title: 'Mode, Median & Mean from a Bar Chart',
        question: 'A bar chart shows books read per student: $0$ books ($f=3$), $1$ book ($f=6$), $2$ books ($f=8$), $3$ books ($f=5$), $4$ books ($f=3$). Find the mode, median, and mean.',
        marks: 4,
        steps: [
          'Mode: tallest bar has height $8$ at $2$ books $\\implies \\text{Mode} = 2$.',
          'Total students $N = 3 + 6 + 8 + 5 + 3 = 25$. Median position $= \\frac{25+1}{2} = 13$th. Cumulative heights: $3, 9, 17$ — the $13$th sits in $2$ books $\\implies \\text{Median} = 2$.',
          'Mean $= \\frac{0(3) + 1(6) + 2(8) + 3(5) + 4(3)}{25} = \\frac{0 + 6 + 16 + 15 + 12}{25} = \\frac{49}{25} = 1.96$ books.',
        ],
        answer: 'Mode $= 2$, Median $= 2$, Mean $= 1.96$',
        markSchemeNotes: 'B1 Mode $2$, M1+A1 Median $2$, M1 $\\sum xf \\div 25$, A1 $1.96$.',
      },
      {
        title: 'Mode, Median & Mean from a Pie Chart (Using Angles Directly)',
        question: 'A pie chart shows goals scored per match: $0$ goals ($72^\\circ$), $1$ goal ($144^\\circ$), $2$ goals ($108^\\circ$), $3$ goals ($36^\\circ$). Find the mode, median, and mean number of goals.',
        marks: 4,
        steps: [
          'Mode: widest sector angle is $144^\\circ$ ($1$ goal) $\\implies \\text{Mode} = 1$.',
          'Median: cumulative angles from $0$ goals: $72^\\circ$, then $72^\\circ + 144^\\circ = 216^\\circ$. Since $180^\\circ$ falls inside $1$ goal, $\\text{Median} = 1$.',
          'Mean weighted by angles (no total $N$ needed!): $\\bar{x} = \\frac{0(72) + 1(144) + 2(108) + 3(36)}{360} = \\frac{0 + 144 + 216 + 108}{360} = \\frac{468}{360} = 1.3$ goals.',
        ],
        answer: 'Mode $= 1$, Median $= 1$, Mean $= 1.3$ goals',
        markSchemeNotes: 'B1 Mode $1$, B1 Median $1$, M1 $\\sum (x\\theta)\\div 360$, A1 $1.3$.',
      },
      {
        title: 'Combined mean of two unequal groups',
        question: 'In a mathematics test, $12$ boys achieve a mean score of $78$ and $18$ girls achieve a mean score of $63$. Calculate the overall mean score of all $30$ students.',
        marks: 3,
        steps: [
          'Boys total $= 12 \\times 78 = 936$; girls total $= 18 \\times 63 = 1134$.',
          'Combined total $= 936 + 1134 = 2070$, divided by total count $30$: $\\text{Mean} = \\frac{2070}{30} = 69$.',
        ],
        answer: '$69$',
        markSchemeNotes: 'M1 $12\\times 78 + 18\\times 63$, M1 $\\div 30$, A1 $69$.',
      },
    ],
    rapidSummary: [
      { rule: 'Grouped mean uses MIDPOINTS', detail: 'Always compute $\\sum(f \\times x_{\\text{mid}}) \\div \\sum f$.' },
      { rule: 'Pie charts & Bar charts', detail: 'Use bar height $f$ or pie angle $\\theta/360^\\circ$; cumulative $180^\\circ$ gives Pie Median.' },
      { rule: 'Combined sums', detail: '$\\text{Sum} = \\text{Mean} \\times \\text{Count}$.' },
    ],
  },
  '9.4': {
    bigIdea: 'Statistical charts turn numbers into geometry: pie charts map proportions to fractions of $360^\\circ$, stem-and-leaf plots preserve raw digits sorted visually via a **Key**, and frequency polygons connect class midpoints.',
    stepByStepMethod: [
      'Pie chart angle: $\\theta = \\frac{\\text{Category Frequency}}{\\text{Total Frequency}} \\times 360^\\circ$; reverse count: $\\text{Frequency} = \\frac{\\theta}{360^\\circ} \\times \\text{Total}$.',
      'Stem-and-leaf (Stage 1 & 2): list stems vertically, jot unordered leaves first, then rewrite leaves in ascending order outward from the stem AND always write an explicit `Key` (e.g. `2 | 3 = 23` or `4 | 7 = 4.7`).',
      'Stem-and-leaf averages: read every number as `stem + leaf` using the Key — never report just the leaf digit! Count $\\frac{n+1}{2}$ along rows for Median, check repeated leaves in the same row for Mode.',
      'Frequency polygon: plot $(x_{\\text{mid}},\\ f)$ at class MIDPOINTS and connect adjacent points with straight ruler lines (Modal class = highest vertex; Estimated Mean $= \\frac{\\sum f x_{\\text{mid}}}{\\sum f}$).',
    ],
    comparisonTable: {
      title: 'Charts Construction & Averages Checklist',
      headers: ['Diagram', 'What to Plot & Mandatory Feature', 'Reading Mode / Median / Mean'],
      rows: [
        ['Pie chart', 'Sector angles summing to $360^\\circ$; label sectors cleanly', 'Mode = largest $\\theta$; Median = $180^\\circ$ mark; Mean $= \\frac{\\sum x\\theta}{360^\\circ}$'],
        ['Bar chart / Pictogram', 'Equal-width bars with equal gaps / symbol Key', 'Mode = tallest bar; Median at $\\frac{N+1}{2}$; Mean $= \\frac{\\sum xf}{\\sum f}$'],
        ['Stem-and-leaf', 'Ordered leaves outward from stem + explicit **Key**', 'Reconstruct via Key: Mode = repeat in same row, Median at $\\frac{n+1}{2}$'],
        ['Frequency polygon', 'Straight lines between $(x_{\\text{mid}}, f)$ at class **MIDPOINTS**', 'Modal class = peak; Median class holds $\\frac{N}{2}$; Est. Mean $= \\frac{\\sum f x_{\\text{mid}}}{\\sum f}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Back-to-Back Stem-and-Leaf Diagrams (Ordering Left vs Right)',
        body: 'When comparing two datasets across a shared central stem (`Class A | Stem | Class B`), always read leaves **from the centre OUTWARD**: the right side increases left-to-right (`2 | 1 5 8` $\\to 21, 25, 28$), while the left side increases **right-to-left** (`9 4 1 | 2` $\\to 21, 24, 29$). Note also that a pie chart shows proportions ONLY — two unequal-sized groups can have identical angles!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Finding total survey size from one pie sector',
        question: 'In a pie chart, $42$ students chose Tennis and their sector angle is $105^\\circ$. Find the total number of students surveyed.',
        marks: 2,
        steps: [
          'Fraction for Tennis $= \\frac{105}{360} = \\frac{7}{24}$.',
          'Scale up: Total $= 42 \\div \\frac{105}{360} = 42 \\times \\frac{360}{105} = 144$ students.',
        ],
        answer: '$144$ students',
        markSchemeNotes: 'M1 for $42 \\times \\frac{360}{105}$, A1 for $144$.',
      },
      {
        title: 'Reading a Back-to-Back Stem-and-Leaf Diagram',
        question: 'A back-to-back stem-and-leaf diagram (`Key: 4 | 2 | 1` means Class A $= 24$, Class B $= 21$) shows Class A (left): `8 5 | 1`, `9 4 1 | 2`, `3 | 3` and Class B (right): `1 | 2 7`, `2 | 1 5 8`, `3 | 0 4 6`. Find the median and range of Class A.',
        marks: 3,
        steps: [
          'Read Class A outward from the central stem (right-to-left): $15, 18, 21, 24, 29, 33$ ($n = 6$ values).',
          'Median position $= \\frac{6+1}{2} = 3.5$th $\\implies \\frac{21 + 24}{2} = 22.5$.',
          'Range $= 33 - 15 = 18$.',
        ],
        answer: 'Median $= 22.5$, Range $= 18$',
        markSchemeNotes: 'B1 sorted Class A list, M1+A1 Median $22.5$, B1 Range $18$.',
      },
    ],
    rapidSummary: [
      { rule: 'Stem-and-leaf Key required', detail: 'Missing the `Key` always drops $1$ mark; combine `stem + leaf` for Mode/Median/Mean.' },
      { rule: 'Back-to-back leaves go outward', detail: 'Left side grows smaller-to-larger right-to-left away from the central stem.' },
      { rule: 'Pie charts show ratios, not totals', detail: 'A $90^\\circ$ sector means $25\\%$ of whichever total sample was surveyed.' },
    ],
  },
  '9.5': {
    bigIdea: 'Scatter diagrams test bivariate relationships: positive correlation slopes up together, negative correlation slopes down inversely, and the best line of best fit balances points evenly while passing through the mean point $(\\bar{x}, \\bar{y})$.',
    stepByStepMethod: [
      'Check scale carefully before plotting ordered pairs $(x, y)$.',
      'Classify correlation: upward drift = positive, downward drift = negative, scattered cloud = zero/no correlation.',
      'Draw a single straight ruler line of best fit with roughly equal points above and below (passing through $(\\bar{x}, \\bar{y})$ if given; NEVER force through $(0,0)$ unless data demands it!).',
    ],
    comparisonTable: {
      title: 'Scatter Graph Interpretation Guide',
      headers: ['Pattern', 'Correlation Type', 'Prediction Reliability'],
      rows: [
        ['Rises tightly left $\\to$ right', 'Strong positive', 'Interpolation inside data range is reliable'],
        ['Falls left $\\to$ right', 'Negative', 'As $x$ increases, $y$ tends to decrease'],
        ['Random cloud', 'Zero / no correlation', 'Do NOT draw a line of best fit'],
        ['Isolated distant point', 'Outlier / anomaly', 'Ignore when positioning line of best fit'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Why Extrapolation Fails in Exam Questions',
        body: 'If Cambridge asks "Why is your prediction for $x = 120$ unreliable?", state clearly: **"$120$ lies outside the range of the given data (extrapolation), and the linear trend may not continue."**',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Anchoring line of best fit through $(\\bar{x}, \\bar{y})$',
        question: 'Five students revise for $x$ hours and score $y\\%$. Mean hours $\\bar{x} = 6$, mean score $\\bar{y} = 68$. A line of best fit has gradient $4.5$. Find its equation.',
        marks: 2,
        steps: [
          'The line of best fit MUST pass through $(\\bar{x}, \\bar{y}) = (6, 68)$.',
          '$68 = 4.5(6) + c \\implies c = 68 - 27 = 41 \\implies y = 4.5x + 41$.',
        ],
        answer: '$y = 4.5x + 41$',
        markSchemeNotes: 'M1 substituting $(6, 68)$, A1 $y = 4.5x + 41$.',
      },
    ],
    rapidSummary: [
      { rule: 'Mean point anchor', detail: 'Pass your line of best fit through $(\\bar{x}, \\bar{y})$ when means are provided.' },
      { rule: 'Beware extrapolation', detail: 'Predictions outside the observed $x$-range are unreliable because the trend may change.' },
    ],
  },
  '9.6': {
    bigIdea: 'A cumulative frequency curve accumulates running totals ("how many values are $\\le x$?"). Always plot cumulative counts against the **UPPER class boundary**, then read off Quartiles at $\\frac{N}{4}$, $\\frac{N}{2}$, and $\\frac{3N}{4}$.',
    stepByStepMethod: [
      'Add frequencies progressively top-to-bottom to complete the Cumulative Frequency column (ending cleanly at total $N$).',
      'Plot each point at **(Upper boundary of class, Cumulative frequency)**, anchored at $0$ on the lowest class start.',
      'Join points with a smooth increasing S-curve (ogive).',
      'Read horizontally from $\\frac{N}{4}$ ($Q_1$), $\\frac{N}{2}$ (Median $Q_2$), and $\\frac{3N}{4}$ ($Q_3$) down to the horizontal data axis; compute $\\text{IQR} = Q_3 - Q_1$.',
    ],
    comparisonTable: {
      title: 'Cumulative Frequency Curve Cutoffs ($N$ Total Items)',
      headers: ['Measure', 'Vertical Axis Position', 'Interpretation'],
      rows: [
        ['Lower Quartile ($Q_1$)', '$\\frac{1}{4}N$ ($25\\%$)', '$25\\%$ of data lies below $Q_1$'],
        ['Median ($Q_2$)', '$\\frac{1}{2}N$ ($50\\%$)', 'Middle $50\\%$ benchmark'],
        ['Upper Quartile ($Q_3$)', '$\\frac{3}{4}N$ ($75\\%$)', '$75\\%$ of data lies below $Q_3$'],
        ['Interquartile Range (IQR)', '$Q_3 - Q_1$', 'Spread of the middle $50\\%$ (ignores outliers)'],
      ],
    },
    extraStudyNotes: [
      {
        heading: '"More Than" & Box-Plot Links (Paper 4)',
        body: 'Because the vertical axis counts values **less than or equal to** $x$, whenever asked "How many students scored *more than* $70$ marks?", read cumulative count $c$ at $x = 70$ and subtract **$N - c$**! On a box-and-whisker plot, the five markers are $\\text{Min}, Q_1, Q_2, Q_3, \\text{Max}$.',
      },
      {
        heading: 'Finding Mean, Median & Modal Class from a Cumulative Curve',
        body: 'Read the **Median ($Q_2$)** straight from $\\frac{N}{2}$ on the vertical axis. For the **Estimated Mean** or **Modal Class**, convert the cumulative table back into separate class frequencies using subtraction ($f_i = \\text{CF}_i - \\text{CF}_{i-1}$), then apply $\\bar{x} \\approx \\frac{\\sum f_i x_{\\text{mid}}}{N}$ (and for modal class with equal widths, look for the steepest vertical jump on the ogive!).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Percentiles & Box-plot comparison',
        question: 'A cumulative frequency graph of $160$ runners shows $Q_1 = 28\\text{ min}$, Median $= 34\\text{ min}$, $Q_3 = 41\\text{ min}$, and the $90$th percentile time is $49\\text{ min}$. Find (a) the IQR and (b) how many runners took longer than $49\\text{ min}$.',
        marks: 3,
        steps: [
          '(a) $\\text{IQR} = Q_3 - Q_1 = 41 - 28 = 13\\text{ minutes}$.',
          '(b) $90\\%$ took $\\le 49\\text{ min}$, so $10\\%$ took longer: $0.10 \\times 160 = 16$ runners.',
        ],
        answer: '(a) $13\\text{ min}$, (b) $16$ runners',
        markSchemeNotes: 'B1 $13$; M1 $0.10\\times 160$, A1 $16$.',
      },
      {
        title: 'Comparing two datasets via box-and-whisker summaries (Paper 4)',
        question: 'Club A has box-plot markers $\\text{Min}=18, Q_1=26, Q_2=35, Q_3=44, \\text{Max}=56$. Club B has $\\text{Min}=22, Q_1=27, Q_2=31, Q_3=36, \\text{Max}=48$. Give two statistical comparisons in context.',
        marks: 3,
        steps: [
          'Compare average (Median): Club A median $35 >$ Club B median $31$, so Club A scored higher on average.',
          'Compare spread (IQR): Club A $\\text{IQR} = 44 - 26 = 18$, while Club B $\\text{IQR} = 36 - 27 = 9$. Since $9 < 18$, Club B\'s scores are more consistent.',
        ],
        answer: 'Club A has higher average ($35 > 31$); Club B is more consistent (IQR $9 < 18$)',
        markSchemeNotes: 'B1 both medians compared in context, M1 both IQRs calculated, A1 valid consistency statement.',
      },
    ],
    rapidSummary: [
      { rule: 'Upper endpoints, NOT midpoints!', detail: 'Plot cumulative frequency at the right-hand boundary of every interval.' },
      { rule: 'More than $k \\implies N - \\text{CF}(k)$', detail: 'Always subtract from total $N$ for "greater than" questions.' },
    ],
  },
  '9.7': {
    bigIdea: 'In a histogram with unequal bar widths, bar HEIGHT is NOT frequency — **BAR AREA IS FREQUENCY**! Think of Frequency Density as "items per unit width" ($\\text{FD} = \\frac{\\text{Frequency}}{\\text{Class Width}}$).',
    stepByStepMethod: [
      'Compute **Class Width** $= \\text{Upper Bound} - \\text{Lower Bound}$ for every row in the table.',
      'Compute **Frequency Density** $= \\frac{\\text{Frequency}}{\\text{Class Width}}$ for every row.',
      'Draw bars touching edge-to-edge across the exact horizontal widths with height equal to Frequency Density.',
      'If working backwards from a drawn histogram without vertical numbers, pick the ONE bar whose frequency is known in the table, calculate its $\\text{FD}$, and label the vertical axis scale proportionally!',
    ],
    comparisonTable: {
      title: 'Bar Chart vs Histogram (Unequal Class Widths)',
      headers: ['Feature', 'Standard Bar Chart', 'IGCSE Histogram'],
      rows: [
        ['Data type', 'Discrete / Categorical', 'Continuous grouped intervals'],
        ['Bar widths', 'Uniform width with gaps between bars', 'Actual class widths; touching bars (NO gaps)'],
        ['Vertical axis ($y$-axis)', 'Raw Frequency', '**Frequency Density** $= \\frac{\\text{Frequency}}{\\text{Class Width}}$'],
        ['What represents Frequency?', 'Height of bar', '**AREA** of bar ($\\text{Width} \\times \\text{Height}$)'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Reverse Histogram Calibration ("Complete the Table and Draw Missing Bars")',
        body: 'In almost every Paper 4 Extended session, one bar is already drawn AND its frequency row is given in the table (e.g. $0 < t \\le 10$ has frequency $15$ and bar height $3\\text{ cm}$). Since true $\\text{FD} = 15 \\div 10 = 1.5$, you know $1.5\\text{ FD} = 3\\text{ cm}$ (i.e. $1\\text{ unit of FD} = 2\\text{ cm}$, or count small squares: total squares in that bar represent $15$ items!). Both **Frequency Density** and **Area-per-Square** give the exact right missing frequencies and bar heights.',
      },
      {
        heading: 'Finding Mean, Median & Modal Class from a Histogram',
        body: '1. **Recover every bar\'s Frequency** first via $\\text{Area} = \\text{Class Width} \\times \\text{FD}$. 2. **Estimated Mean**: multiply each bar\'s Frequency (Area) by its class midpoint and divide by total area $N$. 3. **Median**: find the vertical cut line where cumulative bar area from the left reaches $\\frac{N}{2}$ (using linear interpolation inside that bar). 4. **Modal Density vs Greatest Frequency**: the tallest bar has the highest Frequency Density, while the bar with the largest AREA contains the most items!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Calibrating a partly drawn histogram & table',
        question: 'On a histogram, the interval $10 < x \\le 30$ has frequency $40$ and bar height $4\\text{ cm}$. (a) Find the bar height for $30 < x \\le 35$ which has frequency $15$. (b) The bar for $35 < x \\le 50$ has height $6\\text{ cm}$; find its frequency.',
        marks: 4,
        steps: [
          'Reference $\\text{FD}$ for $10 < x \\le 30$: width $= 20$, so $\\text{FD} = 40 \\div 20 = 2.0$, represented by $4\\text{ cm}$ ($2\\text{ cm}$ per FD unit).',
          '(a) For $30 < x \\le 35$: width $= 5$, $\\text{FD} = 15 \\div 5 = 3.0 \\implies$ height $= 3.0 \\times 2 = 6\\text{ cm}$.',
          '(b) Height $6\\text{ cm} \\implies \\text{FD} = 6 \\div 2 = 3.0$. Width $= 50 - 35 = 15$, so Frequency $= 3.0 \\times 15 = 45$.',
        ],
        answer: '(a) $6\\text{ cm}$, (b) $45$',
        markSchemeNotes: 'B1 ref FD $= 2.0$, M1 scale $\\times 2$ + FD $3.0$, A1 $6\\text{ cm}$; M1 $3.0\\times 15$, A1 $45$.',
      },
      {
        title: 'Estimated Mean & Median directly from a Histogram',
        question: 'A histogram has three bars: $0 < x \\le 10$ ($\\text{FD}=1.2$), $10 < x \\le 20$ ($\\text{FD}=2.8$), and $20 < x \\le 40$ ($\\text{FD}=2.0$). Find (a) the estimated mean, (b) the median, and (c) which bar has the highest frequency vs highest frequency density.',
        marks: 5,
        steps: [
          'Recover frequencies (Area $= \\text{Width} \\times \\text{FD}$): $10\\times 1.2 = 12$, $10\\times 2.8 = 28$, $20\\times 2.0 = 40$. Total $N = 12 + 28 + 40 = 80$.',
          '(a) Midpoints $5, 15, 30$: Estimated Mean $= \\frac{12(5) + 28(15) + 40(30)}{80} = \\frac{60 + 420 + 1200}{80} = \\frac{1680}{80} = 21$.',
          '(b) Median sits at $\\frac{80}{2} = 40$th item from the left. Cumulative area: first bar gives $12$, first + second bar gives $12 + 28 = 40$ exactly at the boundary $\\implies \\text{Median} = 20$.',
          '(c) Highest frequency (largest area) is $20 < x \\le 40$ ($f=40$), whereas the tallest bar (highest FD) is $10 < x \\le 20$ ($\\text{FD}=2.8$).',
        ],
        answer: '(a) $21$, (b) $20$, (c) Highest freq: $20 < x \\le 40$; Tallest bar (FD): $10 < x \\le 20$',
        markSchemeNotes: 'M1 frequencies $12, 28, 40$, M1+A1 Mean $21$, B1 Median $20$, B1 highest freq vs FD.',
      },
      {
        title: 'Estimating frequency in a partial interval (Histogram Interpolation)',
        question: 'In a frequency table, $20 < t \\le 40$ has frequency $30$ and $40 < t \\le 50$ has frequency $24$. Estimate how many values lie in the range $32 < t \\le 45$.',
        marks: 3,
        steps: [
          'Assuming uniform distribution inside each bar: in $20 < t \\le 40$, $\\text{FD} = \\frac{30}{20} = 1.5$, so the sub-width $32 < t \\le 40$ (width $8$) contributes $8 \\times 1.5 = 12$.',
          'In $40 < t \\le 50$, $\\text{FD} = \\frac{24}{10} = 2.4$, so the sub-width $40 < t \\le 45$ (width $5$) contributes $5 \\times 2.4 = 12$.',
          'Total estimated count $= 12 + 12 = 24$.',
        ],
        answer: '$24$',
        markSchemeNotes: 'M1 $\\frac{8}{20}\\times 30 = 12$, M1 $\\frac{5}{10}\\times 24 = 12$, A1 $24$.',
      },
    ],
    rapidSummary: [
      { rule: 'Frequency = Area = Width $\\times$ FD', detail: 'Never plot raw frequency on the vertical axis when widths vary.' },
      { rule: 'Histogram Median & Mean', detail: 'Split total area $N$ in half for Median; use Area $\\times x_{\\text{mid}}$ for Mean.' },
      { rule: 'Touching bars', detail: 'Continuous histograms have zero gaps between adjacent bars.' },
    ],
  },
};

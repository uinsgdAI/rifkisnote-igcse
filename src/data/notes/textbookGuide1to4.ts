import type { SubtopicNote, WorkedExample } from '../../types/syllabus';

export interface TextbookEnrichment {
  bigIdea: string;
  stepByStepMethod: string[];
  comparisonTable: NonNullable<SubtopicNote['comparisonTable']>;
  extraStudyNotes: SubtopicNote['studyNotes'];
  extraWorkedExamples: WorkedExample[];
  rapidSummary: NonNullable<SubtopicNote['rapidSummary']>;
}

export const TEXTBOOK_GUIDE_1_TO_4: Record<string, TextbookEnrichment> = {
  '1.1': {
    bigIdea: 'Every whole number above $1$ has a unique "prime DNA" (prime factorisation). Once you break numbers down into prime factors, comparing what they share gives the HCF, while combining their highest powers gives the LCM.',
    stepByStepMethod: [
      'Divide the integer repeatedly by the smallest prime ($2, 3, 5, 7, \\dots$) until you reach $1$.',
      'Write each number as a product of primes using index notation (e.g. $120 = 2^3 \\times 3 \\times 5$).',
      'For HCF, circle only primes present in ALL numbers and multiply the LOWEST power of each.',
      'For LCM, include EVERY prime from ANY number and multiply the HIGHEST power of each.',
    ],
    comparisonTable: {
      title: 'Number Classification Quick Reference',
      headers: ['Number Family', 'Definition', 'Examples', 'Exam Watch-out'],
      rows: [
        ['Prime number', 'Integer $> 1$ with exactly $2$ distinct factors', '$2, 3, 5, 7, 11, 13$', '$1$ is NOT prime; $2$ is the only even prime'],
        ['Rational ($\\mathbb{Q}$)', 'Expressible as $\\frac{p}{q}$ ($p,q\\in\\mathbb{Z}, q\\neq 0$)', '$-4, \\frac{3}{7}, 0.25, 0.\\dot{3}$', 'All recurring decimals are rational'],
        ['Irrational', 'Non-terminating, non-repeating decimal', '$\\sqrt{2}, \\sqrt{5}, \\pi, 3\\pi$', '$\\sqrt{9}=3$ is rational, not irrational'],
        ['Reciprocal of $x$', 'Multiplicative inverse $\\frac{1}{x}$', 'Reciprocal of $\\frac{3}{4}$ is $\\frac{4}{3}$', '$0$ has no reciprocal'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Using Prime Factors to Test for Square & Cube Numbers (Coursebook Ch. 1.3–1.4 Method)',
        body: 'In Cambridge IGCSE Coursebook and topical papers, you are often asked for the smallest positive integer $k$ that makes $N \\times k$ a perfect square or perfect cube (e.g. $540n$ is a cube number). A number is a perfect square if and only if EVERY exponent in its prime factorisation is even (multiples of $2$); it is a perfect cube if and only if EVERY exponent is a multiple of $3$. Multiply by the missing prime factors needed to bump incomplete exponents up to the next multiple of $2$ or $3$.',
      },
      {
        heading: 'Deductive Prime Factorisation & Quotient Clues',
        body: 'When given $234 = 2 \\times 3^2 \\times 13$ and $1872 = 2^4 \\times 3^2 \\times 13$, write $234 \\times 1872$ as a product of prime factors simply by ADDING exponents ($2^5 \\times 3^4 \\times 13^2$). Conversely, when dividing $x = 3^2 \\times 5^3 \\times 7 \\times 199^{57}$ by $315 = 3^2 \\times 5 \\times 7$, SUBTRACT exponents ($x \\div 315 = 5^2 \\times 199^{57}$)!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Finding $k$ to make a perfect square or cube',
        question: 'Given $140 = 2^2 \\times 5 \\times 7$, find the smallest positive integer $k$ such that $140k$ is a square number. Also find the smallest $n$ such that $540n$ ($540 = 2^2 \\times 3^3 \\times 5$) is a cube number.',
        marks: 3,
        steps: [
          'For $140k = 2^2 \\times 5^1 \\times 7^1 \\times k$: powers of $5$ and $7$ are odd ($1$), so $k = 5 \\times 7 = 35$.',
          'For $540n = 2^2 \\times 3^3 \\times 5^1 \\times n$: cube exponents must be multiples of $3$. We need $2^1$ (to reach $2^3$) and $5^2$ (to reach $5^3$), so $n = 2 \\times 5^2 = 50$.',
        ],
        answer: '$k = 35$, $n = 50$',
        markSchemeNotes: 'M1 for odd powers of $5$ and $7$, A1 $k = 35$; B1 $n = 50$.',
      },
    ],
    rapidSummary: [
      { rule: 'HCF vs LCM', detail: 'HCF takes shared primes (lowest powers); LCM takes all primes (highest powers).' },
      { rule: 'Prime test', detail: '$1$ is not prime; $2$ is the smallest and only even prime. Check $3, 7, 11$ for traps like $51, 87, 91, 111$.' },
      { rule: 'Square vs Cube powers', detail: 'Perfect square $\\iff$ ALL prime exponents even; perfect cube $\\iff$ ALL prime exponents multiples of $3$.' },
    ],
  },
  '1.2': {
    bigIdea: 'Sets are well-defined collections and Venn diagrams turn logical words ("AND", "OR", "NOT") into visual regions you can shade and count systematically without double-counting overlaps.',
    stepByStepMethod: [
      'List $\\mathscr{E}$ cleanly first whenever elements are finite integers.',
      'Fill in Venn diagrams from the CENTRE intersection outward ($A \\cap B \\cap C \\to$ pairs $\\to$ single regions $\\to$ outside $(A \\cup B)\'$).',
      'Translate symbols carefully: $\\cap$ means "and" (overlap), $\\cup$ means "or" (combined), and $\'$ means "not" (complement).',
      'Check that every region in the rectangle sums back to $n(\\mathscr{E})$.',
    ],
    comparisonTable: {
      title: 'Cambridge 0580 Set Notation & Shading Guide',
      headers: ['Symbol / Expression', 'Meaning', 'Venn Region Description'],
      rows: [
        ['$A \\cap B$', 'Intersection ($A$ AND $B$)', 'Only the overlapping lens between $A$ and $B$'],
        ['$A \\cup B$', 'Union ($A$ OR $B$)', 'Everything inside circle $A$, circle $B$, or both'],
        ['$(A \\cup B)\' = A\' \\cap B\'$', 'Neither $A$ nor $B$', 'Only the outer region inside $\\mathscr{E}$ outside both circles'],
        ['$(A \\cap B)\' = A\' \\cup B\'$', 'Not in BOTH $A$ and $B$', 'Everything EXCEPT the central $A \\cap B$ lens'],
        ['$(A \\cap B\') \\cup (A\' \\cap B)$', 'In $A$ OR $B$, but NOT both', 'Outer crescents only (excludes centre overlap and outside)'],
        ['$A \\subset B$', 'Proper subset', 'Circle $A$ sits completely inside circle $B$ ($A \\neq B$)'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Three-Set Venn Shading & Algebraic Regions (Extended)',
        body: 'To shade compound 3-set expressions like $(C \\cup D) \\cap E\'$ or $(J \\cup K\') \\cap L$ accurately on Paper 2/4: lightly pencil-hatch the first bracket, then only darken the regions intersecting the second condition ($\\cap E\'$ cuts away circle $E$). In numerical problems, start from the centre $n(A \\cap B \\cap C)$, express each 2-way petal as $(\\text{pair total} - x)$, and sum all $8$ regions equal to $n(\\mathscr{E})$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Shading and set-builder notation',
        question: 'If $\\mathscr{E} = \\{1, 2, 3, \\dots, 10\\}$, $P = \\{\\text{primes}\\}$, and $E = \\{\\text{even numbers}\\}$, list the elements of $P\' \\cap E$.',
        marks: 2,
        steps: [
          'List $P = \\{2, 3, 5, 7\\}$ so $P\' = \\{1, 4, 6, 8, 9, 10\\}$.',
          'List $E = \\{2, 4, 6, 8, 10\\}$. Take elements in BOTH $P\'$ and $E$.',
        ],
        answer: '$\\{4, 6, 8, 10\\}$',
        markSchemeNotes: 'M1 for $P$ or $P\'$ listed correctly, A1 for $\\{4, 6, 8, 10\\}$.',
      },
    ],
    rapidSummary: [
      { rule: 'Inclusion–Exclusion', detail: '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$ prevents double counting.' },
      { rule: '$n(\\emptyset) = 0$', detail: 'The empty set has zero elements; write $\\emptyset$, never $\\{\\emptyset\\}$.' },
      { rule: 'Fill order', detail: 'Always populate the centre intersection first, then subtract to find outer crescents.' },
    ],
  },
  '1.3': {
    bigIdea: 'Powers compress repeated multiplication ($a^n$), while roots undo powers. For decimals, track decimal places carefully because squaring doubles decimal places while taking a square root halves them.',
    stepByStepMethod: [
      'Separate the sign, integer digits, and decimal place shift before taking roots mentally.',
      'Check if the root index is even (requires a non-negative base in real numbers) or odd (preserves minus signs).',
      'Group perfect-square or perfect-cube factors under large radicals to simplify without a calculator.',
    ],
    comparisonTable: {
      title: 'Benchmark Squares, Cubes & Decimal Roots',
      headers: ['Expression', 'Value', 'Decimal Pattern'],
      rows: [
        ['$11^2, 12^2, 13^2, 14^2, 15^2$', '$121, 144, 169, 196, 225$', '$\\sqrt{1.96} = 1.4$ (halve $2$ d.p. to $1$ d.p.)'],
        ['$2^3, 3^3, 4^3, 5^3, 6^3$', '$8, 27, 64, 125, 216$', '$\\sqrt[3]{0.008} = 0.2$ (divide $3$ d.p. by $3$)'],
        ['$\\sqrt[3]{-125}$', '$-5$', 'Negative base stays negative for odd roots'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Estimating & Bounding Irrational Roots on Paper 1 / Paper 2',
        body: 'To estimate $\\sqrt{50}$ without a calculator, sandwich $50$ between consecutive square numbers: $49 < 50 < 64 \\implies 7 < \\sqrt{50} < 8$. Since $50$ is just above $49$, $\\sqrt{50} \\approx 7.07$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Cube root of a decimal without calculator',
        question: 'Evaluate $\\sqrt[3]{0.027} \\times \\sqrt{0.04}$.',
        marks: 2,
        steps: [
          'Convert to fractions: $\\sqrt[3]{\\frac{27}{1000}} = \\frac{3}{10} = 0.3$.',
          '$\\sqrt{\\frac{4}{100}} = \\frac{2}{10} = 0.2$. Multiply: $0.3 \\times 0.2 = 0.06$.',
        ],
        answer: '$0.06$',
        markSchemeNotes: 'B1 for $0.3$ and $0.2$, A1 for $0.06$.',
      },
    ],
    rapidSummary: [
      { rule: 'Principal root $\\sqrt{x}$', detail: '$\\sqrt{25} = +5$, whereas solving $x^2 = 25$ gives $x = \\pm 5$.' },
      { rule: 'Decimal places under roots', detail: 'Convert $0.0064$ to $\\frac{64}{10000}$ so $\\sqrt{0.0064} = \\frac{8}{100} = 0.08$.' },
    ],
  },
  '1.4': {
    bigIdea: 'Fractions, decimals, and percentages are three languages for the exact same proportion. In Extended algebra, recurring decimals turn into exact fractions by shifting decimal places so the infinite repeating tail cancels out completely.',
    stepByStepMethod: [
      'Write $x = \\text{decimal}$ with digits expanded past the repeating block.',
      'Multiply by $10^k$ to align the start of the repeating tail just after the decimal point (if non-repeating digits precede it).',
      'Multiply again by $10^r$ (where $r$ is the repeating cycle length) and subtract so the infinite tails cancel.',
      'Divide and cancel common factors until the fraction is in simplest form.',
    ],
    comparisonTable: {
      title: 'Core Equivalences & Recurring Decimal Templates',
      headers: ['Fraction', 'Decimal', 'Percentage'],
      rows: [
        ['$\\frac{1}{8}, \\frac{3}{8}, \\frac{5}{8}, \\frac{7}{8}$', '$0.125, 0.375, 0.625, 0.875$', '$12.5\\%, 37.5\\%, 62.5\\%, 87.5\\%$'],
        ['$\\frac{1}{3}, \\frac{2}{3}$', '$0.\\dot{3}, 0.\\dot{6}$', '$33.\\dot{3}\\%, 66.\\dot{6}\\%$'],
        ['$\\frac{1}{6}, \\frac{5}{6}$', '$0.1\\dot{6}, 0.8\\dot{3}$', '$16.\\dot{6}\\%, 83.\\dot{3}\\%$'],
        ['$\\frac{1}{20}, \\frac{1}{25}, \\frac{1}{40}$', '$0.05, 0.04, 0.025$', '$5\\%, 4\\%, 2.5\\%$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Ordering Mixed Fractions, Decimals & Percentages',
        body: 'In Core Paper 1, convert every number to decimals (to 3 or 4 decimal places) OR to percentages before comparing sizes. Never compare numerators of fractions with different denominators directly.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Mixed recurring decimal proof (Extended)',
        question: 'Show algebraically that $0.4\\dot{7} = \\frac{43}{90}$.',
        marks: 2,
        steps: [
          'Let $x = 0.4777\\dots$, so $10x = 4.777\\dots$ and $100x = 47.777\\dots$.',
          'Subtract: $100x - 10x = 47.777\\dots - 4.777\\dots \\implies 90x = 43 \\implies x = \\frac{43}{90}$.',
        ],
        answer: '$\\frac{43}{90}$ (shown)',
        markSchemeNotes: 'M1 for $100x - 10x$, A1 for $90x = 43 \\implies \\frac{43}{90}$.',
      },
    ],
    rapidSummary: [
      { rule: 'Percent means per 100', detail: 'To convert any fraction or decimal to $\\%$, multiply by $100$.' },
      { rule: 'Tail-cancellation rule', detail: 'For $1$ repeating digit multiply by $10$; for $2$ repeating digits multiply by $100$.' },
    ],
  },
  '1.5': {
    bigIdea: 'Inequality symbols ($<, >, \\le, \\ge$) act as strict comparators on the number line: numbers further to the right are always greater, so $-2$ is greater than $-5$.',
    stepByStepMethod: [
      'Convert all values in a mixed list into aligned decimals (e.g. $4$ d.p.) before sorting.',
      'For negative numbers, remember larger magnitude means smaller value ($-3.8 < -3.2$).',
      'Read inequality boundaries carefully: $x > 3$ excludes $3$, while $x \\ge 3$ includes $3$.',
    ],
    comparisonTable: {
      title: 'Inequality Symbols & Number-Line Conventions',
      headers: ['Symbol', 'Meaning', 'Integer Example ($x \\in \\mathbb{Z}$)', 'Graph / Boundary Circle'],
      rows: [
        ['$<$', 'Strictly less than', '$x < 4 \\implies \\dots, 1, 2, 3$', 'Open hollow circle $\\circ$'],
        ['$\\le$', 'Less than or equal to', '$x \\le 4 \\implies \\dots, 2, 3, 4$', 'Filled solid circle $\\bullet$'],
        ['$>$', 'Strictly greater than', '$x > -2 \\implies -1, 0, 1, \\dots$', 'Open hollow circle $\\circ$'],
        ['$\\neq$', 'Not equal to', '$x \\neq 0$', 'Exclude endpoint'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Comparing Negative Decimals & Fractions',
        body: 'Write positive equivalents side-by-side first, then reverse the order when negative signs are restored. For example, $0.625 > 0.6$, so $-0.625 < -0.6$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Ordering mixed numbers',
        question: 'Arrange in ascending order: $0.62$, $\\frac{5}{8}$, $61.5\\%$, $\\frac{3}{5}$.',
        marks: 2,
        steps: [
          'Convert all to decimals: $0.620$, $\\frac{5}{8}=0.625$, $61.5\\%=0.615$, $\\frac{3}{5}=0.600$.',
          'Order smallest to largest: $0.600 < 0.615 < 0.620 < 0.625$.',
        ],
        answer: '$\\frac{3}{5},\\ 61.5\\%,\\ 0.62,\\ \\frac{5}{8}$',
        markSchemeNotes: 'M1 for converting at least two correctly, A1 for exact original list in ascending order.',
      },
    ],
    rapidSummary: [
      { rule: 'Rewrite using original values', detail: 'After converting to decimals to sort, always write your final answer using the question\'s original forms.' },
      { rule: 'Negative ordering', detail: '$-10 < -1$ because $-10$ sits further left on the number line.' },
    ],
  },
  '1.6': {
    bigIdea: 'BODMAS enforces a single universal grammar for arithmetic expressions (Brackets / Of-Indices / Divide-Multiply / Add-Subtract), treating fraction bars and radical roots as grouping symbols alongside parentheses.',
    stepByStepMethod: [
      'Evaluate inside grouping symbols first—brackets $( )$, $[ ]$, horizontal fraction bars, and root signs $\\sqrt{\\dots}$—working from innermost to outermost.',
      'Compute powers and roots ("Of" / Indices) next.',
      'Perform Division and Multiplication left-to-right.',
      'Perform Addition and Subtraction left-to-right; convert mixed numbers to improper fractions before multiplying or dividing.',
    ],
    comparisonTable: {
      title: 'BODMAS & Fraction Operations (Coursebook Ch. 1.5–1.6 & 5.2)',
      headers: ['Operation', 'Exact Method', 'Common Error to Avoid'],
      rows: [
        ['Grouping symbols', 'Work inside parentheses, fraction bars, and roots first', 'Never divide across a fraction bar before simplifying top & bottom'],
        ['Add / Subtract fractions', 'Find Lowest Common Denominator, adjust numerators', 'Never add denominators across'],
        ['Multiply fractions', 'Cross-cancel common factors, multiply top $\\times$ top and bottom $\\times$ bottom', 'Convert mixed numbers to improper first'],
        ['Divide fractions', 'Keep first, Change $\\div$ to $\\times$, Flip second (KCF)', 'Only flip the divisor, never the first fraction'],
        ['Directed numbers', 'Same signs $\\to +$; Different signs $\\to -$', 'Keep $-(-a) = +a$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Grouping Symbols & Showing Method (Coursebook Ch. 1.6)',
        body: 'In Papers 1 and 2, Cambridge mark schemes explicitly award method marks (`M1`) ONLY if you respect grouping symbols (brackets, fraction bars, and roots) and show conversion of mixed numbers to improper fractions with common denominators (for $+ / -$) or the inverted divisor (for $\\div$).',
      },
      {
        heading: 'Non-Calculator Multiplication & Division with Decimals',
        body: 'To multiply decimals (e.g. $0.4 \\times 0.03$), strip decimal points and multiply integers ($4 \\times 3 = 12$), then count TOTAL decimal places across both factors ($1 + 2 = 3$ d.p.) to place the decimal point ($0.012$). To divide by a decimal (e.g. $3.6 \\div 0.04$), rewrite as a fraction and multiply BOTH numerator and denominator by $10, 100, \\dots$ until the denominator is a whole number: $\\frac{3.6}{0.04} = \\frac{360}{4} = 90$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Mixed number subtraction & division',
        question: 'Work out $2\\frac{1}{3} \\div \\left(1\\frac{1}{4} - \\frac{1}{2}\\right)$ without a calculator.',
        marks: 3,
        steps: [
          'Evaluate bracket: $\\frac{5}{4} - \\frac{2}{4} = \\frac{3}{4}$.',
          'Convert $2\\frac{1}{3} = \\frac{7}{3}$. Multiply by reciprocal: $\\frac{7}{3} \\times \\frac{4}{3} = \\frac{28}{9} = 3\\frac{1}{9}$.',
        ],
        answer: '$3\\frac{1}{9}$ (or $\\frac{28}{9}$)',
        markSchemeNotes: 'B1 for $\\frac{3}{4}$ inside bracket, M1 for $\\frac{7}{3} \\times \\frac{4}{3}$, A1 for $3\\frac{1}{9}$.',
      },
      {
        title: 'Non-calculator decimal division & directed order',
        question: 'Evaluate $\\frac{0.48 \\times (-0.5)}{-0.06}$ without a calculator.',
        marks: 2,
        steps: [
          'Compute numerator: $0.48 \\times (-0.5) = -0.24$.',
          'Clear decimal in denominator by multiplying top and bottom by $100$: $\\frac{-0.24}{-0.06} = \\frac{-24}{-6} = 4$.',
        ],
        answer: '$4$',
        markSchemeNotes: 'M1 for $-0.24$ or $\\times 100$, A1 for $+4$.',
      },
    ],
    rapidSummary: [
      { rule: 'BODMAS priority', detail: 'Brackets (and fraction bars/roots) $\\to$ Of/Indices $\\to$ Division/Multiplication (L to R) $\\to$ Addition/Subtraction (L to R).' },
      { rule: 'Mixed numbers first', detail: 'Always turn $2\\frac{3}{5}$ into $\\frac{13}{5}$ before $\\times$ or $\\div$.' },
    ],
  },
  '1.7': {
    bigIdea: 'Index laws turn multiplication/division into simple addition/subtraction of exponents whenever bases match. Negative indices flip reciprocals, and fractional indices mean roots.',
    stepByStepMethod: [
      'Rewrite composite numbers as powers of a prime base (e.g. $8 = 2^3$, $27 = 3^3$, $\\frac{1}{9} = 3^{-2}$).',
      'Apply power-of-a-power $(a^m)^n = a^{mn}$ before combining products/quotients.',
      'For fractional negative exponents $a^{-m/n}$: take the $n$-th root first to keep numbers small, raise to power $m$, then take reciprocal.',
    ],
    comparisonTable: {
      title: 'Complete Index Laws Reference',
      headers: ['Law', 'Formula', 'Example'],
      rows: [
        ['Product & Quotient', '$a^m \\times a^n = a^{m+n},\\ \\frac{a^m}{a^n} = a^{m-n}$', '$x^5 \\div x^{-2} = x^{7}$'],
        ['Zero index', '$a^0 = 1\\ (a \\neq 0)$', '$(5x^3)^0 = 1$'],
        ['Negative index', '$a^{-n} = \\frac{1}{a^n}$', '$4^{-2} = \\frac{1}{16}$'],
        ['Fractional index', '$a^{\\frac{m}{n}} = (\\sqrt[n]{a})^m$', '$27^{\\frac{2}{3}} = (\\sqrt[3]{27})^2 = 3^2 = 9$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Solving Index Equations by Equating Bases (Extended)',
        body: 'If $4^{2x - 1} = 32$, express both sides with prime base $2$: $(2^2)^{2x-1} = 2^5 \\implies 2^{4x-2} = 2^5 \\implies x = 1.75$. For $2^p \\div 4^p = 2^7$, rewrite $4^p = 2^{2p}$ so $2^{p - 2p} = 2^7 \\implies -p = 7 \\implies p = -7$.',
      },
      {
        heading: 'Coefficient-Exponent Isolation ($m^{-1/4} = 27m^{-1}$)',
        body: 'When a variable appears with different negative/fractional exponents on BOTH sides (e.g. $m^{-1/4} = 27m^{-1}$), multiply both sides by $m^1$ to gather all $m$ powers on one side: $m^{3/4} = 27$. Now invert the fractional power: $m = 27^{4/3} = (\\sqrt[3]{27})^4 = 3^4 = 81$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Fractional & negative index simplification',
        question: 'Simplify $\\left(\\frac{16x^8}{81y^{-4}}\\right)^{-\\frac{3}{4}}$.',
        marks: 3,
        steps: [
          'Take fourth root first: $\\left(\\frac{2x^2}{3y^{-1}}\\right)^{-3} = \\left(\\frac{2x^2y}{3}\\right)^{-3}$.',
          'Apply negative sign (invert) and cube: $\\left(\\frac{3}{2x^2y}\\right)^3 = \\frac{27}{8x^6y^3}$.',
        ],
        answer: '$\\frac{27}{8x^6y^3}$',
        markSchemeNotes: 'M1 for fourth root or inverting, B1 for numerator $27$ / denominator $8$, A1 fully simplified.',
      },
      {
        title: 'Solving fractional negative exponent equations ($m^{-1/4} = 27m^{-1}$)',
        question: 'Solve $m^{-\\frac{1}{4}} = 27m^{-1}$ without a calculator.',
        marks: 3,
        steps: [
          'Multiply both sides by $m^1$ (divide by $m^{-1}$): $m^{1 - \\frac{1}{4}} = 27 \\implies m^{\\frac{3}{4}} = 27$.',
          'Raise both sides to reciprocal power $\\frac{4}{3}$: $m = 27^{\\frac{4}{3}} = (\\sqrt[3]{27})^4 = 3^4 = 81$.',
        ],
        answer: '$m = 81$',
        markSchemeNotes: 'M1 gathering $m^{3/4} = 27$, M1 $27^{4/3}$, A1 $m = 81$.',
      },
    ],
    rapidSummary: [
      { rule: 'Negative index $\\neq$ negative value', detail: '$5^{-2} = +\\frac{1}{25}$, never $-25$.' },
      { rule: 'Root before power', detail: 'In $a^{m/n}$, evaluate $\\sqrt[n]{a}$ first so intermediate numbers stay small.' },
    ],
  },
  '1.8': {
    bigIdea: 'Standard form separates size (the power of $10$) from significant digits ($A \\in [1, 10)$), making astronomical and microscopic arithmetic effortless without counting zeroes.',
    stepByStepMethod: [
      'Place the decimal point immediately after the first non-zero digit so $1 \\le A < 10$.',
      'Count places moved: large numbers ($\\ge 10$) have positive $n$; small decimals ($< 1$) have negative $n$.',
      'For multiplication/division: operate on the $A$ coefficients and add/subtract powers of $10$ separately.',
      'For addition/subtraction: match the powers of $10$ first, add/subtract the coefficients, then re-normalise $A$ into $[1, 10)$.',
    ],
    comparisonTable: {
      title: 'Standard Form Operations Summary',
      headers: ['Task', 'Key Strategy', 'Example'],
      rows: [
        ['Multiply', '$(A_1 \\times A_2) \\times 10^{n_1 + n_2}$', '$(4\\times 10^5)(3\\times 10^4) = 12\\times 10^9 = 1.2\\times 10^{10}$'],
        ['Divide', '$\\frac{A_1}{A_2} \\times 10^{n_1 - n_2}$', '$(6\\times 10^3) \\div (2\\times 10^{-4}) = 3\\times 10^7$'],
        ['Add / Subtract', 'Align exponents to larger $10^n$ first', '$4.2\\times 10^5 + 3\\times 10^4 = (4.2 + 0.3)\\times 10^5 = 4.5\\times 10^5$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Re-normalising Overflow After Arithmetic',
        body: 'If your product gives $24 \\times 10^{-5}$, move the decimal one place left (making $24$ smaller by $\\div 10$) and compensate by increasing the exponent by $+1$: $2.4 \\times 10^{-4}$. Remember $-5 + 1 = -4$, NOT $-6$!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Adding two numbers in standard form (Non-Calculator)',
        question: 'Calculate $6.4 \\times 10^{-3} - 8 \\times 10^{-4}$, giving your answer in standard form.',
        marks: 2,
        steps: [
          'Rewrite $8 \\times 10^{-4} = 0.8 \\times 10^{-3}$ so both share $10^{-3}$.',
          'Subtract coefficients: $(6.4 - 0.8) \\times 10^{-3} = 5.6 \\times 10^{-3}$.',
        ],
        answer: '$5.6 \\times 10^{-3}$',
        markSchemeNotes: 'M1 for matching powers of $10$, A1 for $5.6 \\times 10^{-3}$.',
      },
    ],
    rapidSummary: [
      { rule: 'Strict range $1 \\le A < 10$', detail: '$0.8 \\times 10^4$ and $12 \\times 10^4$ are NOT valid standard form.' },
      { rule: 'Exponent direction', detail: 'Shift decimal LEFT $\\implies$ ADD to exponent; shift RIGHT $\\implies$ SUBTRACT from exponent.' },
    ],
  },
  '1.9': {
    bigIdea: 'Estimation gives a fast mental sanity check by rounding every value to $1$ significant figure (or compatible multiples for roots) before calculating.',
    stepByStepMethod: [
      'To round to $n$ significant figures, count from the FIRST non-zero digit on the left.',
      'Check the next digit: $5$ or above rounds up; below $5$ keeps the digit unchanged, padding trailing integer places with zeroes.',
      'For exam estimation ("estimate the value of..."), round EACH term in the formula to $1$ s.f. FIRST — never round the exact answer at the end!',
    ],
    comparisonTable: {
      title: 'Decimal Places vs Significant Figures',
      headers: ['Number', 'To $2$ d.p.', 'To $2$ s.f.', 'To $1$ s.f.'],
      rows: [
        ['$483.71$', '$483.71$', '$480$', '$500$'],
        ['$0.04086$', '$0.04$', '$0.041$', '$0.04$'],
        ['$19.96$', '$19.96$', '$20$', '$20$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Cambridge Standard Rounding Rule',
        body: 'Unless a question specifies otherwise (or money requires $2$ d.p. / angles require $1$ d.p.), give non-exact answers correct to **$3$ significant figures** (`3 s.f.`). Never round intermediate values mid-calculation; keep full display precision or $5+$ s.f. until the final line.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Show-all-steps $1$ s.f. estimation',
        question: 'By writing each number correct to $1$ significant figure, estimate $\\frac{41.8 \\times \\sqrt{98.4}}{0.492}$.',
        marks: 2,
        steps: [
          'Round each term to $1$ s.f.: $41.8 \\approx 40$, $\\sqrt{98.4} \\approx \\sqrt{100} = 10$, $0.492 \\approx 0.5$.',
          'Calculate: $\\frac{40 \\times 10}{0.5} = \\frac{400}{0.5} = 800$.',
        ],
        answer: '$800$',
        markSchemeNotes: 'B1 for $40$, $100$ (or $10$), and $0.5$ shown explicitly, A1 for $800$.',
      },
    ],
    rapidSummary: [
      { rule: 'Zeros in significant figures', detail: 'Leading zeros (`0.0052`) never count; sandwiched/trailing zeros after a decimal (`4.050`) DO count.' },
      { rule: 'Default exam precision', detail: '$3$ s.f. general, $1$ d.p. for angles in degrees, $2$ d.p. for currency.' },
    ],
  },
  '1.10': {
    bigIdea: 'Every physical measurement rounded to step $u$ hides an uncertainty band of $\\pm\\frac{1}{2}u$. Calculating upper and lower bounds tracks the worst-case maximum and minimum possible results.',
    stepByStepMethod: [
      'Identify the rounding unit $u$ (e.g. nearest $1\\text{ cm} \\implies u=1$, nearest $0.1\\text{ kg} \\implies u=0.1$, nearest $10 \\implies u=10$).',
      'Write $\\text{LB} = x - \\frac{u}{2}$ and $\\text{UB} = x + \\frac{u}{2}$ for every measured quantity immediately.',
      'To MAXIMISE $a + b$ or $a \\times b$: use $\\text{UB}(a)$ and $\\text{UB}(b)$. To MINIMISE: use $\\text{LB}(a)$ and $\\text{LB}(b)$.',
      'CRITICAL FOR SUBTRACTION & DIVISION: $\\text{UB}(a - b) = \\text{UB}(a) - \\text{LB}(b)$ and $\\text{UB}(a \\div b) = \\text{UB}(a) \\div \\text{LB}(b)$!',
    ],
    comparisonTable: {
      title: 'Bounds Arithmetic Matrix',
      headers: ['Expression', 'Lower Bound (Minimum)', 'Upper Bound (Maximum)'],
      rows: [
        ['$A + B$', '$A_{\\text{LB}} + B_{\\text{LB}}$', '$A_{\\text{UB}} + B_{\\text{UB}}$'],
        ['$A - B$', '$A_{\\text{LB}} - B_{\\text{UB}}$', '$A_{\\text{UB}} - B_{\\text{LB}}$'],
        ['$A \\times B$', '$A_{\\text{LB}} \\times B_{\\text{LB}}$', '$A_{\\text{UB}} \\times B_{\\text{UB}}$'],
        ['$A \\div B$', '$A_{\\text{LB}} \\div B_{\\text{UB}}$', '$A_{\\text{UB}} \\div B_{\\text{LB}}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Significant-Figure Bounds & Inequality Notation',
        body: 'When a value $m = 340$ is rounded to $2$ significant figures, the place value of the last significant digit ($4$) is tens ($u = 10$), so $\\frac{u}{2} = 5$, giving $335 \\le m < 345$. Notice the strict $<$ on the upper bound in error intervals, while in formula substitution we always plug in $345$ (never $344.99$).',
      },
      {
        heading: '"Suitable Degree of Accuracy" Agreement Rule & Trig Bounds (Paper 4)',
        body: 'To prove a value to a "suitable degree of accuracy", compute BOTH the Upper Bound ($U$) and Lower Bound ($L$) of your compound formula to $4+$ decimal places, then round BOTH $U$ and $L$ step-by-step ($1$ s.f., $2$ s.f., $3$ s.f.): your answer is the **highest precision where $U$ and $L$ agree identically**! Watch trigonometry bounds carefully: on $0^\\circ < \\theta < 90^\\circ$, $\\sin\\theta$ and $\\tan\\theta$ INCREASE with $\\theta$, whereas $\\cos\\theta$ DECREASES as $\\theta$ increases (so $\\text{UB}(\\cos\\theta) = \\cos(\\theta_{\\text{LB}})$)!',
      },
      {
        heading: 'Discrete Count Rounding & Backwards Area/Perimeter Bounds',
        body: 'In cutting/packing questions (e.g. max $3\\text{ m}$ pieces from a $200\\text{ m}$ roll), always round DOWN (`floor`) so partial leftovers do not count; in stride/trip questions covering a minimum target distance, always round UP (`ceiling`). For backwards area-to-width bounds, $W_{\\text{UB}} = \\frac{A_{\\text{UB}}}{L_{\\text{LB}}}$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Upper bound of speed (division rule)',
        question: 'A car travels $240\\text{ km}$ (nearest $10\\text{ km}$) in $3.0\\text{ hours}$ (nearest $0.1\\text{ h}$). Find the upper bound of its average speed.',
        marks: 3,
        steps: [
          'Distance bounds: $235 \\le d < 245$. Time bounds: $2.95 \\le t < 3.05$.',
          'Maximise $\\text{Speed} = \\frac{d}{t}$ using $\\frac{d_{\\text{UB}}}{t_{\\text{LB}}} = \\frac{245}{2.95} = 83.0508\\dots$',
        ],
        answer: '$83.1\\text{ km/h}$ ($3$ s.f.)',
        markSchemeNotes: 'B1 for $245$ and $2.95$, M1 for $245 \\div 2.95$, A1 for $83.1$.',
      },
      {
        title: 'Suitable degree of accuracy & backwards area bound (Paper 4)',
        question: '(a) In $V = \\frac{M}{D}$, $M = 84.0\\text{ g}$ (nearest $0.1\\text{ g}$) and $D = 2.5\\text{ g/cm}^3$ (nearest $0.1\\text{ g/cm}^3$). Find $V$ to a suitable degree of accuracy, giving a clear reason. (b) A rectangle has area $55.2\\text{ cm}^2$ ($1$ d.p.) and length $9\\text{ cm}$ (nearest cm). Find the upper bound of its width.',
        marks: 6,
        steps: [
          '(a) Bounds: $83.95 \\le M < 84.05$ and $2.45 \\le D < 2.55$.',
          '$V_{\\text{UB}} = \\frac{84.05}{2.45} = 34.3061\\dots$ and $V_{\\text{LB}} = \\frac{83.95}{2.55} = 32.9215\\dots$',
          'To $2$ s.f. they give $34$ vs $33$ (disagree); to $1$ s.f. BOTH round to $30$.',
          '(b) Width $= \\frac{A}{L}$, so $W_{\\text{UB}} = \\frac{55.25}{8.5} = 6.5\\text{ cm}$.',
        ],
        answer: '(a) $30\\text{ cm}^3$ ($34.31$ and $32.92$ agree to $30$ at $1$ s.f.); (b) $6.5\\text{ cm}$',
        markSchemeNotes: 'B1 bounds, M1 UB & LB division, A1 $34.31$ & $32.92$, B1 $30$ with reason; B1 $55.25/8.5$, A1 $6.5$.',
      },
    ],
    rapidSummary: [
      { rule: 'Never use .999', detail: 'Use exact half-step $x + \\frac{u}{2}$ as the upper bound (e.g. $12.5$, not $12.49$).' },
      { rule: 'Flip denominators', detail: 'Dividing by the SMALLEST denominator produces the LARGEST quotient.' },
      { rule: 'Floor vs Ceiling', detail: 'Round DOWN for max pieces cut; round UP for minimum whole trips/strides.' },
    ],
  },
  '1.11': {
    bigIdea: 'Ratios compare parts side by side. Adding all parts finds the size of one equal share, while writing $1 : n$ compares quantities as unit multiples.',
    stepByStepMethod: [
      'Convert quantities to the SAME unit before simplifying a ratio.',
      'Sum the ratio parts if given the total, OR take the difference between ratio parts if told "A receives $24$ more than B".',
      'Find the value of $1$ part first, then multiply to answer what the question asks.',
    ],
    comparisonTable: {
      title: 'Three Classic Cambridge Ratio Problems',
      headers: ['Clue Given', 'Method to Find $1$ Part', 'Example ($3 : 5$)'],
      rows: [
        ['Total sum given', '$1\\text{ part} = \\text{Total} \\div (a + b)$', 'Total $= 64 \\implies 64 \\div 8 = 8$'],
        ['One person\'s share given', '$1\\text{ part} = \\text{Share} \\div \\text{their parts}$', 'First gets $18 \\implies 18 \\div 3 = 6$'],
        ['Difference between shares', '$1\\text{ part} = \\text{Difference} \\div (b - a)$', '$B$ gets $14$ more $\\implies 14 \\div 2 = 7$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Combining Two Linked Ratios ($A:B$ and $B:C$)',
        body: 'To merge $A:B = 2:3$ and $B:C = 4:5$, scale both ratios so the linking term $B$ matches the LCM of $3$ and $4$ ($12$): multiply the first by $4$ ($8:12$) and the second by $3$ ($12:15$), giving $A:B:C = 8:12:15$.',
      },
      {
        heading: 'Increasing, Decreasing & Invariant-Quantity Dual Ratios',
        body: 'To increase or decrease a quantity in ratio $a : b$, multiply by $\\frac{a}{b}$. When two ratios across different years keep one person\'s amount fixed (e.g. $5:7$ becomes $9:13$ while the first share is unchanged), scale both ratios so the unchanged share equals their LCM ($45:63$ vs $45:65$) before subtracting parts!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Combining three-way ratios & aspect-ratio cut',
        question: '(a) In a bag, red : blue $= 3 : 4$ and blue : green $= 6 : 7$. Find red : blue : green in simplest form. (b) A rectangle of length $a$ and width $b$ ($a > b$) is cut in half across $a$ to give two smaller rectangles with the same length-to-width ratio as the original. Express $a$ in terms of $b$.',
        marks: 4,
        steps: [
          '(a) $\\text{LCM}(4,6) = 12 \\implies 9:12$ and $12:14 \\implies 9 : 12 : 14$.',
          '(b) Smaller rectangle has longer side $b$ and shorter side $\\frac{a}{2}$. Equate ratios: $\\frac{a}{b} = \\frac{b}{a/2} \\implies \\frac{a^2}{2} = b^2 \\implies a = b\\sqrt{2}$.',
        ],
        answer: '(a) $9 : 12 : 14$; (b) $a = b\\sqrt{2}$',
        markSchemeNotes: 'M1 matching blue to $12$, A1 $9:12:14$; M1 $\\frac{a}{b} = \\frac{b}{a/2}$, A1 $b\\sqrt{2}$.',
      },
      {
        title: 'Decreasing an amount by a given ratio (Ch. 21.7)',
        question: 'A factory reduces its weekly plastic waste of $125\\text{ kg}$ in the ratio $3 : 5$. Calculate the new weekly waste.',
        marks: 2,
        steps: [
          'Multiply by the new-to-old ratio fraction: $125 \\times \\frac{3}{5} = 25 \\times 3 = 75\\text{ kg}$.',
        ],
        answer: '$75\\text{ kg}$',
        markSchemeNotes: 'M1 for $125 \\times \\frac{3}{5}$, A1 for $75$.',
      },
    ],
    rapidSummary: [
      { rule: 'Equal units first', detail: 'Simplify $40\\text{ cm} : 2\\text{ m}$ as $40 : 200 = 1 : 5$.' },
      { rule: 'Map scale $1 : n$', detail: 'Remember areas scale by $n^2$ ($1\\text{ cm}^2 = n^2\\text{ cm}^2$), not $n$.' },
      { rule: 'Unchanged quantity', detail: 'Always align the unchanged member via LCM before comparing parts across two ratios.' },
    ],
  },
  '1.12': {
    bigIdea: 'A rate divides one changing quantity by another (distance per time, mass per volume, force per area). Never average speeds across unequal times — always divide TOTAL distance by TOTAL time.',
    stepByStepMethod: [
      'Write the formula triangle carefully: $D = S \\times T$, $M = \\rho \\times V$, $F = P \\times A$.',
      'Convert all durations into consistent units (minutes $\\div 60 \\to$ decimal hours; $\\text{km/h} \\div 3.6 \\to \\text{m/s}$).',
      'For multi-stage journeys, sum ALL distances and ALL times separately before dividing.',
    ],
    comparisonTable: {
      title: 'Compound Measures & Unit Conversions',
      headers: ['Quantity', 'Formula', 'Common Unit Conversion'],
      rows: [
        ['Speed', '$\\frac{\\text{Total Distance}}{\\text{Total Time}}$', '$\\text{km/h} \\div 3.6 = \\text{m/s}$'],
        ['Density', '$\\frac{\\text{Mass}}{\\text{Volume}}$', '$1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$'],
        ['Pressure', '$\\frac{\\text{Force}}{\\text{Area}}$', '$1\\text{ N/m}^2 = 1\\text{ Pa}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Flow Rates, Passing Bridges & Harmonic Round-Trip Traps',
        body: 'For water flowing at speed $v\\text{ m/s}$ through area $A\\text{ m}^2$, $\\text{Time} = \\frac{V_{\\text{tank}}}{A \\times v}$. For a train clearing a station or bridge, use $\\text{Distance} = L_{\\text{train}} + L_{\\text{bridge}}$. For an equal-distance round trip at two speeds $v_1$ and $v_2$, average speed is $\\frac{2d}{d/v_1 + d/v_2}$ (harmonic mean, ALWAYS less than $\\frac{v_1+v_2}{2}$).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Density of an alloy mixture & round-trip harmonic speed',
        question: '(a) Metal $A$ ($120\\text{ g}$, density $8\\text{ g/cm}^3$) and Metal $B$ ($90\\text{ g}$, density $6\\text{ g/cm}^3$) are melted into an alloy. Calculate the density of the alloy. (b) A cyclist rides $60\\text{ km}$ uphill at $20\\text{ km/h}$ and returns $60\\text{ km}$ downhill at $30\\text{ km/h}$. Find the average speed for the whole trip.',
        marks: 5,
        steps: [
          '(a) Find individual volumes: $V_A = 120 \\div 8 = 15\\text{ cm}^3$ and $V_B = 90 \\div 6 = 15\\text{ cm}^3$. Total mass $= 210\\text{ g}$, total volume $= 30\\text{ cm}^3 \\implies \\text{Density} = 7\\text{ g/cm}^3$.',
          '(b) Time out $= 60 \\div 20 = 3\\text{ h}$; time back $= 60 \\div 30 = 2\\text{ h}$. Total distance $= 120\\text{ km}$, total time $= 5\\text{ h} \\implies 120 \\div 5 = 24\\text{ km/h}$.',
        ],
        answer: '(a) $7\\text{ g/cm}^3$; (b) $24\\text{ km/h}$',
        markSchemeNotes: 'M1 volumes $15, 15$, M1 $210\\div 30$, A1 $7$; M1 $3\\text{ h}$ & $2\\text{ h}$, A1 $24$.',
      },
    ],
    rapidSummary: [
      { rule: 'Never average two speeds', detail: '$\\text{Average speed} = \\frac{\\text{Total Distance}}{\\text{Total Time}}$ (so $20$ and $30$ give $24\\text{ km/h}$, not $25$).' },
      { rule: 'Train clearing a bridge', detail: 'Total distance $= L_{\\text{train}} + L_{\\text{bridge}}$, NOT just $L_{\\text{bridge}}$.' },
      { rule: 'Volume conversion factor', detail: '$1\\text{ m}^3 = 100^3\\text{ cm}^3 = 1\\,000\\,000\\text{ cm}^3$ and $1000\\text{ g} = 1\\text{ kg}$.' },
    ],
  },
  '1.13': {
    bigIdea: 'Think of every percentage change as multiplying by a single decimal multiplier ($1 \\pm \\frac{r}{100}$). Going forwards multiplies by $m$; going backwards ("reverse percentage") ALWAYS divides by $m$.',
    stepByStepMethod: [
      'Identify whether the given value is the ORIGINAL ($100\\%$) or the NEW value after change.',
      'Calculate multiplier $m = 1 + \\frac{r}{100}$ (increase) or $1 - \\frac{r}{100}$ (decrease).',
      'Forward: $\\text{New} = \\text{Original} \\times m$. Reverse: $\\text{Original} = \\text{New} \\div m$.',
      'For compound interest over $n$ years: $\\text{Amount} = P \\times m^n$; subtract $P$ if asked ONLY for the interest earned!',
    ],
    comparisonTable: {
      title: 'Simple Interest vs Compound Interest vs Reverse %',
      headers: ['Topic', 'Formula', 'When Used'],
      rows: [
        ['Percentage Change', '$\\frac{\\text{New} - \\text{Original}}{\\text{Original}} \\times 100\\%$', 'Profit, loss, markup, inflation'],
        ['Simple Interest', '$I = \\frac{PRT}{100},\\ A = P + I$', 'Same fixed dollar interest every year'],
        ['Compound Interest', '$A = P\\left(1 + \\frac{r}{100}\\right)^n$', 'Interest added to balance each year'],
        ['Reverse Percentage', '$\\text{Original} = \\text{Final} \\div m$', 'Sale price or taxed price given, find original'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Successive Changes, "Of the Remaining", & Same-Base Splits',
        body: 'Increasing by $20\\%$ then decreasing by $20\\%$ gives $1.20 \\times 0.80 = 0.96$ ($-4\\%$). When a problem gives a percentage **of the remaining**, multiply the remaining percentage by the next fraction rather than adding percentages straight across. For two people starting on equal salaries with opposite changes ($-r\\%$ and $+r\\%$), reverse the first person\'s change to recover the shared starting base before multiplying for the second person.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Simple vs Compound interest comparison & same-base opposite change',
        question: '(a) Invest $\\$1500$ for $3$ years at $5\\%$ per year. How much MORE interest does compound interest earn than simple interest? (b) Adil and Brian start with equal pay. Adil receives a $7\\%$ cut and now earns $\\$427.80$. Brian receives a $7\\%$ raise. How much does Brian earn?',
        marks: 6,
        steps: [
          '(a) Simple interest: $I_S = \\frac{1500 \\times 5 \\times 3}{100} = \\$225$. Compound amount: $1500 \\times 1.05^3 = \\$1736.4375$, so $I_C = \\$236.4375$. Difference $= \\$11.44$.',
          '(b) Shared starting pay $= 427.80 \\div 0.93 = \\$460$. Brian\'s new pay $= 460 \\times 1.07 = \\$492.20$.',
        ],
        answer: '(a) $\\$11.44$; (b) $\\$492.20$',
        markSchemeNotes: 'M1 simple $225$, M1 $1500\\times 1.05^3$, A1 $11.44$; M1 $427.80\\div 0.93 = 460$, M1 $\\times 1.07$, A1 $492.20$.',
      },
    ],
    rapidSummary: [
      { rule: 'Reverse = Divide', detail: 'Original price is ALWAYS $100\\%$; divide sale price by $(1 - \\frac{r}{100})$ (and for "$60\\%$ less than $X$", divide by $0.40$).' },
      { rule: 'Check question wording', detail: '"Increase by $300\\%$" is $\\times 4$; "compound interest earned" is $A - P$.' },
    ],
  },
  '1.14': {
    bigIdea: 'Scientific calculators follow BIDMAS strictly, so multi-term numerators, denominators, and negative numbers inside powers MUST be bracketed properly. On 2025–2027 exams, reserve calculator work for Papers 3 and 4.',
    stepByStepMethod: [
      'Confirm `D` (Degree mode) appears at the top of your calculator screen.',
      'Use the fraction template key $\\frac{\\square}{\\square}$ or explicit parentheses `(top) ÷ (bottom)`.',
      'Always wrap negative bases in parentheses: `(-3)^2 = 9`.',
      'Write down the unrounded calculator value ($5$–$6$ digits) as an intermediate line before rounding to $3$ s.f.',
    ],
    comparisonTable: {
      title: 'Common Calculator Trap Keys',
      headers: ['Intended Math', 'Correct Keystroke', 'Wrong Keystroke Result'],
      rows: [
        ['$(-4)^2$', '`(-4)^2` $\\to +16$', '`-4^2` $\\to -16$'],
        ['$\\frac{8+4}{2+1}$', '`(8+4)÷(2+1)` $\\to 4$', '`8+4÷2+1` $\\to 11$'],
        ['$\\sin 30^\\circ$', 'Degree mode `D` $\\to 0.5$', 'Radian mode `R` $\\to -0.988$'],
        ['$3\\text{ h } 24\\text{ min}$', '`3 °\'" 24 °\'"` $\\to 3.4\\text{ h}$', 'Typing `3.24`'],
        ['$3^{0.4}$ or $\\sqrt[3]{0.729}$', 'Use $x^\\square$ / $\\sqrt[3]{\\square}$', 'Confusing $x^y$ with $\\times 10^x$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Using ANS Memory & First-Hour Tariff Bills',
        body: 'In multi-part trigonometry or mensuration questions (Paper 4), store full calculator values with `ANS` or `STO A` rather than re-typing a rounded $3$ s.f. value into Part (b). Also watch out for stepped tariff bills ("$\\$45$ for the first hour plus $\\$28$ per additional hour"): subtract the first-hour fee FIRST, divide by the additional-hour rate, then add $+1$ for the initial hour!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Two-step calculator rounding check & first-hour invoice',
        question: '(a) Use your calculator to evaluate $\\frac{7.4^2 + 3.1}{\\sqrt[3]{29.5} - 1.2}$ to $3$ significant figures. (b) A plumber charges $\\$45$ for the first hour and $\\$28$ for each additional hour. If the total bill is $\\$157$, how many hours did the job take?',
        marks: 4,
        steps: [
          '(a) Numerator $= 54.76 + 3.1 = 57.86$. Denominator $= 3.08987\\dots - 1.2 = 1.88987\\dots \\implies 30.6158\\dots \\approx 30.6$.',
          '(b) Subtract first hour: $157 - 45 = \\$112$. Additional hours $= 112 \\div 28 = 4$. Total $= 4 + 1 = 5$ hours.',
        ],
        answer: '(a) $30.6$; (b) $5\\text{ hours}$',
        markSchemeNotes: 'B1 $30.615\\dots$, A1 $30.6$; M1 $(157-45)\\div 28$, A1 $5$ hours.',
      },
    ],
    rapidSummary: [
      { rule: 'Show unrounded step', detail: 'Write $4$–$5$ significant digits before rounding to $3$ s.f.' },
      { rule: 'Paper rules (2025–2027)', detail: 'Papers 1 & 2: Non-Calculator; Papers 3 & 4: Calculator allowed.' },
      { rule: 'Stepped tariffs', detail: 'Always add $+1$ back after dividing remaining cost by the additional-hour rate.' },
    ],
  },
  '1.15': {
    bigIdea: 'Time uses base-$60$ ($1\\text{ h} = 60\\text{ min}$, $1\\text{ min} = 60\\text{ s}$), NOT base-$100$. Always convert minutes into hours by dividing by $60$, and count forward hour-by-hour when finding durations.',
    stepByStepMethod: [
      'Add $12$ to afternoon `pm` hours (except $12:\\text{xx pm}$) to convert to $24$-hour clock.',
      'To find elapsed time between $t_1$ and $t_2$, bridge to the next whole hour, jump whole hours, then add remaining minutes.',
      'To convert decimal hours (e.g. $2.35\\text{ h}$) to hours & minutes, multiply ONLY the decimal part ($0.35 \\times 60 = 21\\text{ min}$).',
    ],
    comparisonTable: {
      title: '12-Hour, 24-Hour & Decimal Time Conversions',
      headers: ['12-Hour Clock', '24-Hour Clock', 'Decimal Hours Equivalence'],
      rows: [
        ['$12:15\\text{ a.m.}$', '$00\\,15$', '$0.25\\text{ h}$ after midnight'],
        ['$12:45\\text{ p.m.}$', '$12\\,45$', '$12.75\\text{ h}$'],
        ['$3:20\\text{ p.m.}$', '$15\\,20$', '$15\\frac{1}{3}\\text{ h} \\approx 15.33\\text{ h}$'],
        ['$11:54\\text{ p.m.}$', '$23\\,54$', '$23.9\\text{ h}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'International Time Zones, Day/Date Rollover & Walking Buffers',
        body: 'East is ahead ($+$) and West is behind ($-$). Track how many times $24:00$ is crossed (both when adding flight time AND when adding the $+\\text{timezone}$ offset!) so you update the weekday and calendar date accurately. For bus/train problems with a walk from home, add walking time FIRST to find which departure you actually catch.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Converting speed-formula decimal hours & backwards midnight subtraction',
        question: '(a) A coach drives $156\\text{ km}$ at $48\\text{ km/h}$. Give the journey time in hours and minutes. (b) A movie ends at $00:35$ and lasts $2\\text{ hours } 50\\text{ minutes}$. At what time did it start?',
        marks: 4,
        steps: [
          '(a) $\\text{Time} = 156 \\div 48 = 3.25\\text{ hours}$; $0.25 \\times 60 = 15\\text{ min} \\implies 3\\text{ h } 15\\text{ min}$.',
          '(b) Subtract $2\\text{ hours}$: $00:35 \\to 22:35$ (previous day), then bridge backwards $50\\text{ min}$: $22:35 - 35\\text{ min} = 22:00$, minus $15\\text{ min} = 21:45$.',
        ],
        answer: '(a) $3\\text{ h } 15\\text{ min}$; (b) $21:45$',
        markSchemeNotes: 'M1 $156 \\div 48 = 3.25$, A1 $3\\text{ h } 15\\text{ min}$; M1 backwards across midnight, A1 $21:45$.',
      },
    ],
    rapidSummary: [
      { rule: 'Never write 2.30 h for 2 h 30 m', detail: '$2\\text{ h } 30\\text{ m} = 2.5\\text{ hours}$; $1\\text{ h } 12\\text{ m} = 1.2\\text{ hours}$.' },
      { rule: 'Bridge whole hours', detail: 'Avoid vertical borrowing in base-10 when subtracting clock times.' },
      { rule: 'Count midnight crossings', detail: 'Track weekday and calendar date whenever a $24:00$ boundary is crossed.' },
    ],
  },
  '1.16': {
    bigIdea: 'Money problems test three everyday financial mechanics: converting currencies along a known unit rate ($1\\text{ Home} = r\\text{ Foreign}$), applying percentage commissions/discounts/profit/loss cleanly, and comparing unit prices for "best buy" decisions.',
    stepByStepMethod: [
      'Write the exchange rate clearly as $1\\text{ Base} = r\\text{ Target}$. Ask yourself: "Should the numerical amount get larger or smaller?"',
      'Going FROM the $1$-unit currency $\\to$ MULTIPLY by $r$. Going BACK TO the $1$-unit currency $\\to$ DIVIDE by $r$.',
      'Deduct bank commission BEFORE converting currency (unless stated otherwise), and retain full calculator decimals until rounding final money to $2$ decimal places (nearest cent/penny).',
      'For wages & utility bills: split regular hours vs overtime rate ($1.5\\times$ or $2\\times$), or fixed standing charge $+$ (units used $\\times$ tariff).',
    ],
    comparisonTable: {
      title: 'Cambridge 0580 Money & Financial Arithmetic Guide',
      headers: ['Situation', 'Formula / Direction', 'Worked Mini-Example'],
      rows: [
        ['Convert $1\\text{ Home} = r\\text{ Foreign}$ forward', '$\\text{Home} \\times r$', '$\\$200$ at $\\$1 = €0.92 \\implies 200 \\times 0.92 = €184$'],
        ['Convert back to the "$1$" currency', '$\\text{Foreign} \\div r$', '$€184$ back at $0.92 \\implies 184 \\div 0.92 = \\$200$'],
        ['Bank commission ($c\\%$ fee)', 'Fee $= \\frac{c}{100} \\times \\text{Amount}$; Net $= \\text{Amount} \\times (1 - \\frac{c}{100})$', '$2\\%$ commission on $\\$500$ leaves $\\$490$'],
        ['Profit or Loss $\\%$', '$\\frac{\\text{Selling} - \\text{Cost}}{\\text{Cost Price}} \\times 100\\%$', 'Buy $\\$40$, sell $\\$50 \\implies \\frac{10}{40}\\times 100 = 25\\%$'],
        ['Best Buy (value comparison)', 'Compare $\\text{Cost} \\div \\text{Mass}$ or $\\text{Mass} \\div \\text{Cost}$', '$500\\text{ g}$ for $\\$2.40$ ($\\$0.48/100\\text{ g}$) beats $300\\text{ g}$ for $\\$1.56$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Overtime Wages, Household Bills & Commission (Coursebook Focus)',
        body: 'Beyond exchange rates, Cambridge 0580 Core and Extended papers routinely set real-world financial tables:',
        bullets: [
          'Overtime Pay: Basic hours are paid at standard hourly rate $R$, while extra hours above the threshold (e.g. $> 40\\text{ h}$) are paid at "time-and-a-half" ($1.5R$) or "double time" ($2R$). Calculate regular pay and overtime pay separately, then add.',
          'Utility Bills (Electricity / Water / Phone): Subtract previous meter reading from current meter reading to get units consumed, multiply by unit cost, add any fixed quarterly standing charge, then apply VAT/sales tax last.',
          'Profit & Loss vs Margin: Percentage profit or loss is ALWAYS measured out of the **Cost Price (original price)**, NEVER the selling price unless explicitly specified.',
        ],
      },
      {
        heading: 'Comparing Two Exchange Rates (Bank A vs Bank B)',
        body: 'If Bank A offers $\\$1 = 1.38\\text{ CAD}$ with zero fee, and Bank B offers $\\$1 = 1.42\\text{ CAD}$ with a flat $\\$15$ fee, convert the SAME dollar amount (remembering to subtract Bank B\'s $\\$15$ fee BEFORE multiplying by $1.42$) and compare the final CAD received.',
      },
      {
        heading: 'Rates Quoted per $\\$100$ & Implied Cross-Unit Conversions',
        body: 'In topical papers, currency boards sometimes quote rates per $\\$100$ (e.g. $\\$100 = 7437.05\\text{ INR}$) instead of per $\\$1$ — divide by $100$ first! Conversely, when told "$\\$300 = 3891$ Namibian dollars", divide $3891 \\div 300 = 12.97$ to recover the implied $\\$1$ exchange rate.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Best-buy unit price, overtime pay & per-100 rate table',
        question: '(a) A $750\\text{ g}$ box of cereal costs $\\$3.60$ and a $1.2\\text{ kg}$ box costs $\\$5.40$. Show which box is better value. (b) Maya earns $\\$16/\\text{h}$ for a basic $38$-hour week and time-and-a-half for overtime. Calculate her pay for working $44$ hours. (c) An exchange board states $\\$100 = 7437.05\\text{ rupees}$. How many rupees are received for $\\$250$?',
        marks: 6,
        steps: [
          '(a) Convert to same unit: $1.2\\text{ kg} = 1200\\text{ g}$. Price per $100\\text{ g}$: Small $= \\frac{3.60}{7.5} = \\$0.48$, Large $= \\frac{5.40}{12} = \\$0.45 \\implies 1.2\\text{ kg}$ box.',
          '(b) Basic pay $= 38 \\times 16 = \\$608$. Overtime $= 6 \\times 16 \\times 1.5 = \\$144$. Total $= \\$752$.',
          '(c) Rate per $\\$1 = 74.3705\\text{ rupees}$, so $250 \\times 74.3705 = 18\\,592.63\\text{ rupees}$.',
        ],
        answer: '(a) $1.2\\text{ kg}$ box; (b) $\\$752$; (c) $18\\,592.63\\text{ rupees}$',
        markSchemeNotes: 'M1 unit comparison, A1 $1.2\\text{ kg}$; M1 $38\\times 16 + 6\\times 24$, A1 $\\$752$; M1 $\\times 2.5$, A1 $18\\,592.63$.',
      },
    ],
    rapidSummary: [
      { rule: 'Always show 2 d.p. for money', detail: 'Write $\\$14.50$, NOT $\\$14.5$ (unless exact integer $\\$14$).' },
      { rule: 'Watch per-$100$ tables', detail: 'Divide $\\$100 = R$ by $100$ first to avoid off-by-$100\\times$ errors.' },
      { rule: 'Keep full precision mid-way', detail: 'Round ONLY on your final answer line; carry $5+$ d.p. through multi-step currency chains.' },
      { rule: 'Cost price in denominator', detail: '$\\%\\text{ profit} = \\frac{\\text{Profit}}{\\text{Cost Price}} \\times 100\\%$.' },
    ],
  },
  '1.17': {
    bigIdea: 'Whenever a population, account balance, or car value changes by a FIXED PERCENTAGE per unit time (instead of a fixed amount), it grows or decays exponentially via $y = A \\times b^t$.',
    stepByStepMethod: [
      'Convert the percentage rate $r\\%$ into the base multiplier $b$: $b = 1 + \\frac{r}{100}$ (growth) or $b = 1 - \\frac{r}{100}$ (decay/depreciation).',
      'Check the time period $n$ carefully (months vs years vs decades!).',
      'Substitute into $V = V_0 \\times b^n$. To find $n$ when $V$ is known, test integer powers of $b$ systematically (trial and improvement).',
    ],
    comparisonTable: {
      title: 'Exponential Growth vs Depreciation Models',
      headers: ['Type', 'Base $b$', 'Long-Term Behaviour'],
      rows: [
        ['Growth ($+r\\%$)', '$b = 1 + \\frac{r}{100} > 1$', 'Doubles repeatedly at fixed intervals'],
        ['Depreciation ($-r\\%$)', '$0 < b = 1 - \\frac{r}{100} < 1$', 'Shrinks toward zero without reaching zero'],
        ['Bacteria / Half-life', '$b = 2$ (doubling) or $b = 0.5$ (halving)', '$n =$ number of doubling/halving cycles'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Finding $n$, Unknown Rate $r\\%$, Daily Rates & Backward Values (Extended)',
        body: 'In Paper 4: (1) to find complete years $n$ to cross a threshold, show both integer powers bracketing it; (2) to solve for annual rate $r\\%$, rearrange $b = \\sqrt[n]{V/V_0}$; (3) for daily compounding at $0.0035\\%$ per day, use $b = 1.000035$ to the power of $365$ days; (4) to go backwards $k$ years or jump from Year $17 \\to 20$, multiply or divide by the exact rolling ratio $b = V_{18}/V_{17}$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Finding years to fall below half value & overall net % change',
        question: '(a) A machine depreciates by $15\\%$ per year. After how many complete years is it worth less than half its purchase price? (b) A town\'s population drops by $3\\%$ each year for $10$ years. Calculate the overall percentage decrease over the $10$ years.',
        marks: 5,
        steps: [
          '(a) Multiplier $b = 1 - 0.15 = 0.85$. $0.85^4 = 0.5220 > 0.5$, while $0.85^5 = 0.4437 < 0.5 \\implies 5$ years.',
          '(b) Ten-year multiplier $= 0.97^{10} = 0.73742\\dots$, which is $73.74\\%$ of original.',
          'Overall percentage decrease $= 100\\% - 73.74\\% = 26.3\\%$ (to $3$ s.f.).',
        ],
        answer: '(a) $5$ years; (b) $26.3\\%$ decrease',
        markSchemeNotes: 'M1 $0.85^n < 0.5$, B1 $0.85^4$ & $0.85^5$, A1 $5$; M1 $0.97^{10}$, A1 $26.3\\%$.',
      },
    ],
    rapidSummary: [
      { rule: 'Growth vs Decay base', detail: '$b > 1$ grows; $0 < b < 1$ decays. To recover rate $r\\%$, compute $\\sqrt[n]{V/V_0}$.' },
      { rule: 'Never multiply linearly', detail: '$10\\%$ depreciation for $3$ years is $0.9^3 = 0.729$ ($27.1\\%$ loss), NOT $30\\%$!' },
    ],
  },
  '1.18': {
    bigIdea: 'Surds are exact square roots of non-square numbers. Treat $\\sqrt{p}$ like an algebraic variable $x$: collect like surds after pulling out the largest perfect square factor.',
    stepByStepMethod: [
      'Factor out the LARGEST square number ($4, 9, 16, 25, 36, 49, \\dots$) using $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$.',
      'Combine like surds ($a\\sqrt{k} + b\\sqrt{k} = (a+b)\\sqrt{k}$); NEVER add unlike surds like $\\sqrt{2} + \\sqrt{3}$.',
      'To rationalise $\\frac{c}{\\sqrt{a}}$, multiply top & bottom by $\\sqrt{a}$. For $\\frac{c}{a + \\sqrt{b}}$, multiply by the conjugate $a - \\sqrt{b}$.',
    ],
    comparisonTable: {
      title: 'Surd Simplification & Rationalising Rules',
      headers: ['Form', 'Action', 'Result'],
      rows: [
        ['$\\sqrt{a} \\times \\sqrt{a}$', 'Square the root', '$a$'],
        ['$\\sqrt{k^2 b}$', 'Pull perfect square outside', '$k\\sqrt{b}$'],
        ['$\\frac{c}{\\sqrt{a}}$', 'Multiply top & bottom by $\\sqrt{a}$', '$\\frac{c\\sqrt{a}}{a}$'],
        ['$\\frac{c}{p + \\sqrt{q}}$', 'Multiply by conjugate $(p - \\sqrt{q})$', '$\\frac{c(p - \\sqrt{q})}{p^2 - q}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Expanding Brackets with Surds (Non-Calculator Paper 2)',
        body: 'Use FOIL carefully just like algebra: $(3 + \\sqrt{5})(2 - \\sqrt{5}) = 6 - 3\\sqrt{5} + 2\\sqrt{5} - 5 = 1 - \\sqrt{5}$. Remember that $(\\sqrt{a} + \\sqrt{b})(\\sqrt{a} - \\sqrt{b}) = a - b$ is why conjugates always eliminate radicals from denominators!',
      },
      {
        heading: 'Decimal Surd Deductions, Quotients & Telescoping Sums (Paper 2)',
        body: 'Beyond conjugate fractions, non-calculator papers test: (1) quotient surd cancellation $\\frac{40\\sqrt{8}}{5\\sqrt{2}} = 8\\sqrt{4} = 16$; (2) **decimal surd deduction** from given approximations (if $\\sqrt{7} \\approx 2.65$ and $\\sqrt{70} \\approx 8.37$, factor out $100$ or $4$ so $\\sqrt{700} = 10\\sqrt{7} = 26.5$ and $\\sqrt{280} = 2\\sqrt{70} = 16.74$); and (3) rationalising consecutive conjugate fractions like $\\frac{1}{\\sqrt{9}+\\sqrt{8}} = \\sqrt{9} - \\sqrt{8}$ so middle roots telescope away.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Rationalising a binomial denominator & quotient surd check',
        question: '(a) Write $\\frac{10}{4 - \\sqrt{6}}$ in the form $a + b\\sqrt{6}$. (b) Show that $\\frac{40\\sqrt{8}}{5\\sqrt{2}}$ is an integer.',
        marks: 4,
        steps: [
          '(a) Multiply numerator and denominator by conjugate $4 + \\sqrt{6}$: $\\frac{10(4 + \\sqrt{6})}{16 - 6} = 4 + \\sqrt{6}$.',
          '(b) Divide integer coefficients and surds separately: $\\frac{40}{5} \\times \\sqrt{\\frac{8}{2}} = 8 \\times \\sqrt{4} = 16$.',
        ],
        answer: '(a) $4 + \\sqrt{6}$; (b) $16$',
        markSchemeNotes: 'M1 $\\times \\frac{4+\\sqrt{6}}{4+\\sqrt{6}}$, A1 $4 + \\sqrt{6}$; M1 $\\sqrt{8/2}$, A1 $16$.',
      },
      {
        title: 'Compound conjugate rationalisation + decimal surd deduction',
        question: '(a) Express $\\frac{6 + \\sqrt{8}}{2 - \\sqrt{2}}$ in the form $p + q\\sqrt{2}$, where $p$ and $q$ are integers. (b) Given $\\sqrt{7} = 2.65$ and $\\sqrt{70} = 8.37$, calculate $\\sqrt{700} + \\sqrt{280}$.',
        marks: 6,
        steps: [
          '(a) $\\sqrt{8} = 2\\sqrt{2}$, so multiply top & bottom by $(2 + \\sqrt{2})$: $\\frac{(6+2\\sqrt{2})(2+\\sqrt{2})}{4-2} = \\frac{16 + 10\\sqrt{2}}{2} = 8 + 5\\sqrt{2}$.',
          '(b) $\\sqrt{700} = \\sqrt{100\\times 7} = 10\\sqrt{7} = 26.5$, and $\\sqrt{280} = \\sqrt{4\\times 70} = 2\\sqrt{70} = 16.74$. Sum $= 43.24$.',
        ],
        answer: '(a) $8 + 5\\sqrt{2}$; (b) $43.24$',
        markSchemeNotes: 'B1 $\\sqrt{8}=2\\sqrt{2}$, M1 conjugate, A1 $8+5\\sqrt{2}$; B1 $10\\sqrt{7}$, B1 $2\\sqrt{70}$, A1 $43.24$.',
      },
    ],
    rapidSummary: [
      { rule: 'Never split sums', detail: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$, NEVER $\\sqrt{9} + \\sqrt{16} = 7$.' },
      { rule: 'Conjugate sign flip', detail: 'Conjugate of $a + b\\sqrt{c}$ is $a - b\\sqrt{c}$.' },
      { rule: 'Pull out powers of $100$', detail: 'Use $\\sqrt{100k} = 10\\sqrt{k}$ and $\\sqrt{4k} = 2\\sqrt{k}$ for decimal surd deductions.' },
    ],
  },
  '2.1': {
    bigIdea: 'Algebra uses letters for unknown numbers so we can generalise rules, prove divisibility properties, and rearrange equations safely using inverse operations like balancing scales.',
    stepByStepMethod: [
      'When substituting negative numbers, wrap EVERY letter in parentheses first (e.g. $x = -2 \\implies 3(-2)^2$).',
      'To change the subject: clear denominators and roots first (square both sides for $\\sqrt{\\dots}$, cube both sides for $\\sqrt[3]{\\dots}$), expand brackets, and collect all target-subject terms on one side.',
      'If the target variable appears twice (or in two fractions like $\\frac{a}{2x - 3} = \\frac{b}{5x}$), cross-multiply, gather $x$-terms on one side, factorise it out into a single bracket, and divide.',
    ],
    comparisonTable: {
      title: 'Changing the Subject Strategy',
      headers: ['Formula Structure', 'First Step', 'Key Trick'],
      rows: [
        ['Fraction $y = \\frac{ax+b}{c}$', 'Multiply both sides by $c$', 'Clear denominator early'],
        ['Root $m = 2p + \\sqrt{\\frac{x}{y}}$', 'Isolate root ($m - 2p$) FIRST, then square', 'Never square term-by-term across $+$'],
        ['Two-fraction $\\frac{a}{2x-3} = \\frac{b}{5x}$', 'Cross-multiply ($5ax = b(2x-3)$)', 'Gather $x$-terms on one side and factorise'],
        ['Cubic $V = 2x^3 - 3y^3$', 'Isolate $y^3$ term, divide by $3$', 'Take cube root $\\sqrt[3]{\\dots}$ of the whole fraction'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Translating Word Sentences & Unit-Mismatch Expressions',
        body: 'In Core and Extended exams, phrases like "five less than twice a number $n$" become $2n - 5$ (not $5 - 2n$). Watch unit traps when forming money expressions: buying $n$ pencils at $p$ cents and paying with a $\\$y$ note gives change $100y - np$ cents (or $y - 0.01np$ dollars) — always convert to a single unit!',
      },
      {
        heading: 'Proving Algebraic Multiples & Symmetric Root Puzzles',
        body: 'When Paper 2 asks you to **show** an expression like $(2n - 5)^2 - 13$ is a multiple of $4$, expand fully to $4n^2 - 20n + 12$ and factor out $4(n^2 - 5n + 3)$. In integer equation puzzles such as "One solution of $ax^2 + b = 181$ ($a, b > 1$ positive integers) is $x = 8$", symmetry forces the other solution $x = -8$, and $64a + b = 181$ gives $a = 2, b = 53$ immediately!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Rearranging a formula with an isolated square root',
        question: 'Make $x$ the subject of $m = 2p + \\sqrt{\\frac{x}{y}}$.',
        marks: 3,
        steps: [
          'Isolate the root term first: $m - 2p = \\sqrt{\\frac{x}{y}}$.',
          'Square BOTH sides as a whole bracket: $(m - 2p)^2 = \\frac{x}{y}$.',
          'Multiply by $y$: $x = y(m - 2p)^2$.',
        ],
        answer: '$x = y(m - 2p)^2$',
        markSchemeNotes: 'M1 isolating $\\sqrt{x/y}$, M1 squaring whole left side, A1 $y(m - 2p)^2$.',
      },
      {
        title: 'Cross-multiplying to change the subject',
        question: 'Make $x$ the subject of $\\frac{a}{2x - 3} = \\frac{b}{5x}$.',
        marks: 4,
        steps: [
          'Cross-multiply: $5ax = b(2x - 3) = 2bx - 3b$.',
          'Gather $x$-terms on one side: $5ax - 2bx = -3b$ (or $3b = 2bx - 5ax$).',
          'Factorise $x$: $x(2b - 5a) = 3b \\implies x = \\frac{3b}{2b - 5a}$.',
        ],
        answer: '$x = \\frac{3b}{2b - 5a}$ (or $\\frac{-3b}{5a - 2b}$)',
        markSchemeNotes: 'M1 cross-multiplying, M1 grouping $x$-terms, M1 factorising $x$, A1 final.',
      },
    ],
    rapidSummary: [
      { rule: 'Isolate roots before squaring', detail: 'In $m = 2p + \\sqrt{x/y}$, subtract $2p$ BEFORE squaring.' },
      { rule: 'Factorise divisibility proofs', detail: 'End "multiple of $k$" proofs with $k(\\dots)$ clearly factored out.' },
    ],
  },
  '2.2': {
    bigIdea: 'Expanding multiplies brackets out into a sum of terms; factorising reverses the process into a clean product of brackets. Checking HCF, difference of two squares, and reordered grouping catches every Paper 2/4 variation.',
    stepByStepMethod: [
      'Always scan for a Highest Common Factor (HCF) across ALL terms first — even a shared binomial bracket such as $(a + 2b)$ in $7(a + 2b)^2 + 4a(a + 2b)$.',
      'Check if two squared terms are subtracted ($a^2 - b^2 \\to (a-b)(a+b)$), including numerical non-calculator differences ($5.37^2 - 4.63^2$).',
      'For $ax^2 + bx + c$ (and two-variable $5x^2 - xy - 4y^2$), find two integers multiplying to $ac$ and summing to $b$.',
      'For 4-term grouping, reorder terms if needed and remember $(1 - q - a + aq) = (1 - q) - a(1 - q) = (1 - q)(1 - a)$.',
    ],
    comparisonTable: {
      title: 'Factorisation Patterns at a Glance',
      headers: ['Expression Pattern', 'Factorised Form', 'Example'],
      rows: [
        ['Common binomial HCF', '$(a+2b)(7(a+2b)+4a)$', '$7(a+2b)^2 + 4a(a+2b) = (a+2b)(11a+14b)$'],
        ['Numerical DOTS (Non-Calc)', '$(a - b)(a + b)$', '$5.37^2 - 4.63^2 = 0.74 \\times 10 = 7.4$'],
        ['Two-variable non-monic', '$(px + qy)(rx + sy)$', '$5x^2 - xy - 4y^2 = (5x + 4y)(x - y)$'],
        ['Reordered grouping ($4$ terms)', '$(1 - 2x)(1 - 2y)$', '$1 + 4xy - 2x - 2y = (1 - 2x) - 2y(1 - 2x)$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Grouping Four-Term Expressions with Reordering or Leading $1$',
        body: 'Sometimes adjacent pairs share no common factor (e.g. $mt - n - m + nt$ or $1 + 4xy - 2x - 2y$). Reorder terms into $(mt - m) + (nt - n) = m(t - 1) + n(t - 1) = (m + n)(t - 1)$. Watch factoring out $-1$: $1 - q - a + aq = 1(1 - q) - a(1 - q) = (1 - q)(1 - a)$.',
      },
      {
        heading: 'Triple-Bracket Coefficient Matching (Cubics Exam Link)',
        body: 'In Paper 2, you may be told $(x + a)(x + 2)(2x + 3) \\equiv 2x^3 + bx^2 + cx - 18$. Multiply ONLY the constants first ($a \\times 2 \\times 3 = -18 \\implies a = -3$), then expand $(x - 3)(x + 2)(2x + 3)$ cleanly to read $b$ and $c$!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Expanding three brackets & matching coefficients',
        question: 'Expand and simplify $(2x - 3)(x + 6)(x - 4)$.',
        marks: 3,
        steps: [
          'Expand two brackets first: $(x + 6)(x - 4) = x^2 + 2x - 24$.',
          'Multiply by $(2x - 3)$: $2x(x^2 + 2x - 24) - 3(x^2 + 2x - 24) = 2x^3 + 4x^2 - 48x - 3x^2 - 6x + 72$.',
          'Collect like terms: $2x^3 + x^2 - 54x + 72$.',
        ],
        answer: '$2x^3 + x^2 - 54x + 72$',
        markSchemeNotes: 'B1 for $x^2 + 2x - 24$, M1 multiplying by $(2x-3)$, A1 simplified.',
      },
      {
        title: 'Two-variable quadratic & reordered 4-term grouping',
        question: 'Factorise completely (a) $5x^2 - xy - 4y^2$ and (b) $1 + 4xy - 2x - 2y$.',
        marks: 4,
        steps: [
          '(a) Split $-xy = +4xy - 5xy$: $5x^2 + 4xy - 5xy - 4y^2 = x(5x + 4y) - y(5x + 4y) = (5x + 4y)(x - y)$.',
          '(b) Rearrange to pair $-2x$: $(1 - 2x) + (-2y + 4xy) = 1(1 - 2x) - 2y(1 - 2x) = (1 - 2x)(1 - 2y)$.',
        ],
        answer: '(a) $(5x + 4y)(x - y)$; (b) $(1 - 2x)(1 - 2y)$',
        markSchemeNotes: 'M1A1 splitting $-xy$; M1 reordering/grouping, A1 $(1 - 2x)(1 - 2y)$.',
      },
    ],
    rapidSummary: [
      { rule: 'Non-Calc $a^2 - b^2$ decimals', detail: 'Spot pairs whose sum or difference is $1, 10, 100$ (e.g. $5.37 + 4.63 = 10$).' },
      { rule: 'Common bracket HCF', detail: 'Treat $(a + 2b)$ like a single letter $u$ before collecting inside the remaining bracket.' },
    ],
  },
  '2.3': {
    bigIdea: 'Algebraic fractions obey identical laws to numerical fractions: you may ONLY cancel FACTORS (things multiplied together), NEVER individual terms separated by $+$ or $-$.',
    stepByStepMethod: [
      'Factorise every numerator and denominator completely FIRST before touching or cancelling anything.',
      'Cancel identical bracket factors top and bottom.',
      'For addition/subtraction, use the product of distinct denominators as the common denominator and wrap subtracted numerators in brackets.',
    ],
    comparisonTable: {
      title: 'Valid vs Illegal Cancellation',
      headers: ['Expression', 'Right or Wrong?', 'Reason'],
      rows: [
        ['$\\frac{x(x+3)}{(x+3)(x-2)} = \\frac{x}{x-2}$', 'Correct', '$(x+3)$ multiplies both top and bottom'],
        ['$\\frac{x + 3}{x + 5} = \\frac{3}{5}$', 'WRONG', '$x$ is added, not a factor!'],
        ['$\\frac{a}{x+1} - \\frac{b}{x-1} = \\frac{a(x-1) - b(x+1)}{(x+1)(x-1)}$', 'Correct', 'Full common denominator with bracketed minus'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Factorising Before Combining & Opposite-Sign Brackets',
        body: 'In Paper 2/4, a quadratic denominator almost always shares a linear factor with the other denominator: e.g. in $\\frac{3}{x-2} + \\frac{5}{x^2-4}$, factorise $x^2 - 4 = (x-2)(x+2)$ so the LCD is just $(x-2)(x+2)$. Also watch opposite-order subtractions like $\\frac{7x - x^2}{49 - x^2} = \\frac{x(7 - x)}{(7 - x)(7 + x)} = \\frac{x}{7 + x}$ or $\\frac{x - 3}{3 - x} = -1$.',
      },
      {
        heading: 'Solving Equations with Algebraic Fractions & Identity Coefficient Matching',
        body: 'To solve equations such as $\\frac{x - 1}{x + 1} - \\frac{6}{x - 1} = 1$, multiply EVERY term (including $1$!) by $(x + 1)(x - 1)$ and expand cleanly into a quadratic. For identity questions like $\\frac{2x - 3}{2x + 3} - \\frac{2x + 3}{2x - 3} = \\frac{ax}{bx^2 - c}$, combine into one fraction $\\frac{-24x}{4x^2 - 9}$ and equate coefficients ($a = -24, b = 4, c = 9$).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Simplifying a rational algebraic fraction & integer minus fraction',
        question: 'Simplify fully (a) $\\frac{2x - 1 - 4ax + 2a}{2x^2 - x}$ and (b) $2 - \\frac{4 - 3x}{x - 2}$.',
        marks: 5,
        steps: [
          '(a) Group numerator pairs: $(2x - 1) - 2a(2x - 1) = (2x - 1)(1 - 2a)$. Factor denominator: $x(2x - 1)$. Cancel $(2x - 1)$ to get $\\frac{1 - 2a}{x}$.',
          '(b) Rewrite $2 = \\frac{2(x - 2)}{x - 2}$ and bracket subtracted top: $\\frac{2x - 4 - (4 - 3x)}{x - 2} = \\frac{5x - 8}{x - 2}$.',
        ],
        answer: '(a) $\\frac{1 - 2a}{x}$; (b) $\\frac{5x - 8}{x - 2}$',
        markSchemeNotes: 'B1 grouping numerator, A1 $\\frac{1-2a}{x}$; M1 common denominator $(x-2)$, A1 $\\frac{5x-8}{x-2}$.',
      },
      {
        title: 'Solving an equation containing two algebraic fractions (Extended)',
        question: 'Solve $\\frac{4}{x + 1} + \\frac{2}{2x - 5} = 3$.',
        marks: 4,
        steps: [
          'Multiply every term by $(x + 1)(2x - 5)$: $4(2x - 5) + 2(x + 1) = 3(x + 1)(2x - 5)$.',
          'Expand both sides: $10x - 18 = 3(2x^2 - 3x - 5) = 6x^2 - 9x - 15$.',
          'Collect to zero: $6x^2 - 19x + 3 = 0 \\implies (6x - 1)(x - 3) = 0 \\implies x = \\frac{1}{6}$ or $x = 3$.',
        ],
        answer: '$x = \\frac{1}{6}$ or $x = 3$',
        markSchemeNotes: 'M1 clearing denominators, M1 $6x^2 - 19x + 3 = 0$, M1 factorising, A1 both roots.',
      },
    ],
    rapidSummary: [
      { rule: 'Factorise first, cancel second', detail: 'Never cancel terms joined by $+$ or $-$.' },
      { rule: 'Bracket negative numerators', detail: 'In $-\\frac{4 - 3x}{x - 2}$, the minus applies to BOTH $4$ and $-3x$.' },
    ],
  },
  '2.4': {
    bigIdea: 'Powers of $x$ and variables inside brackets follow the exact same index laws as numbers — negative powers invert fractions, fractional powers represent roots, and identical bases allow direct exponent equations.',
    stepByStepMethod: [
      'Apply outside powers to coefficients too: $(5x^2)^3 = 5^3 \\cdot x^{2\\times 3} = 125x^6$.',
      'If a fraction has a negative exponent like $\\left(\\frac{27x^9 y^{27}}{64}\\right)^{-\\frac{1}{3}}$, flip the fraction upside down FIRST to change the sign to $+\\frac{1}{3}$.',
      'Rewrite roots into fractional exponents ($\\sqrt[3]{y^2} = y^{2/3}$) and convert all bases in exponential equations ($16, 4, \\frac{1}{2}$) to the smallest prime base ($2$ or $3$).',
    ],
    comparisonTable: {
      title: 'Algebraic Index & Root Simplifications',
      headers: ['Expression / Equation', 'Step', 'Result'],
      rows: [
        ['$(256x^{256})^{\\frac{3}{8}}$', '$256 = 2^8 \\implies (2^8)^{3/8} x^{256 \\times 3/8}$', '$8x^{96}$'],
        ['$\\left(\\frac{27x^9 y^{27}}{64}\\right)^{-\\frac{1}{3}}$', 'Invert: $\\left(\\frac{64}{27x^9 y^{27}}\\right)^{1/3}$', '$\\frac{4}{3x^3 y^9}$'],
        ['$5^n + 5^n + 5^n + 5^n + 5^n = 5^m$', '$5 \\times 5^n = 5^{n+1}$', '$m = n + 1$'],
        ['$m^{-\\frac{1}{4}} = 27m^{-1}$', 'Multiply by $m$: $m^{3/4} = 27$', '$m = 27^{4/3} = 81$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Fractional Roots & Solving Mixed-Base Reciprocal Equations',
        body: 'Paper 2 often links roots: e.g. "$\\sqrt[3]{y^2} = \\sqrt[6]{x}$ and $y = \\sqrt[n]{x}$, find $n$". Convert both sides to fractional indices: $y^{2/3} = x^{1/6} \\implies y = (x^{1/6})^{3/2} = x^{1/4}$, so $n = 4$! For exponential equations with reciprocals like $16^x \\times \\left(\\frac{1}{2}\\right)^4 = 4^{x + 3}$, convert everything to base $2$: $2^{4x} \\cdot 2^{-4} = 2^{2x + 6} \\implies 4x - 4 = 2x + 6 \\implies x = 5$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Equating algebraic powers & solving fractional-power equations',
        question: '(a) Find $m$ in terms of $n$ if $\\frac{16^{5m}}{4} = 64^{2n}$. (b) Find $y$ in terms of $x$ if $3^{2x - 1} = \\frac{1}{9^x} \\times 3^{2y - x}$.',
        marks: 6,
        steps: [
          '(a) Convert to base $2$ (or $4$): $\\frac{(4^2)^{5m}}{4^1} = (4^3)^{2n} \\implies 4^{10m - 1} = 4^{6n}$.',
          'Equate exponents: $10m - 1 = 6n \\implies m = \\frac{6n + 1}{10}$.',
          '(b) Convert $\\frac{1}{9^x} = 3^{-2x}$: $3^{2x - 1} = 3^{-2x + 2y - x} = 3^{2y - 3x}$.',
          'Equate exponents: $2x - 1 = 2y - 3x \\implies 2y = 5x - 1 \\implies y = \\frac{5x - 1}{2}$.',
        ],
        answer: '(a) $m = \\frac{6n + 1}{10}$; (b) $y = \\frac{5x - 1}{2}$',
        markSchemeNotes: 'M1 converting to common base, M1 combining indices, A1 each final expression.',
      },
    ],
    rapidSummary: [
      { rule: 'Flip before negative root', detail: 'Invert $\\left(\\frac{A}{B}\\right)^{-p/q}$ to $\\left(\\frac{B}{A}\\right)^{p/q}$ immediately.' },
      { rule: 'Adding equal powers = multiply', detail: 'Five copies of $5^n$ equals $5 \\times 5^n = 5^{n+1}$, NEVER $5^{5n}$.' },
    ],
  },
  '2.5': {
    bigIdea: 'To solve equations, isolate $x$: linear equations move terms symmetrically; simultaneous equations eliminate one variable; quadratics can be factored, completed-square (even when $a > 1$ or $-x^2$), or plugged into the quadratic formula.',
    stepByStepMethod: [
      'Linear & fractional simultaneous: multiply fractional equations (e.g. $\\frac{1}{2}x - \\frac{1}{3}y = 7 \\implies 3x - 2y = 42$) by the LCD first to work purely with integers.',
      'Simultaneous (one linear + one quadratic): substitute the linear variable into the quadratic, expand to $= 0$, solve for BOTH roots, and pair each root back into the linear equation (or compute chord distance $AB$).',
      'Quadratic: set $= 0$ (even after $x^3$ cancels on both sides!); factorise, complete the square for exact surds $a \\pm \\sqrt{b}$, or use the quadratic formula for decimals.',
    ],
    comparisonTable: {
      title: 'Choosing the Right Equation Method',
      headers: ['Equation Type', 'Best Method', 'Key Check'],
      rows: [
        ['Linear with fractions', 'Multiply through by LCD first', 'Works for $\\frac{3x}{2} + 5y = 5$ too'],
        ['Line meets curve at $A, B$', 'Substitute linear into quadratic', 'Pair every $x$ with its matching $y$'],
        ['"Exact form $a \\pm \\sqrt{b}$"', 'Complete the Square', 'Halve $b$ before squaring inside $(x + b/2)^2$'],
        ['"to 2 d.p." / "3 s.f."', 'Quadratic Formula', 'Check BOTH $+$ and $-$ branches'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Completing the Square (a > 1, p & q Formulas), Vertex & [IGCSE 0580] vs [Add Math 0606]',
        body: 'Write $ax^2 + bx + c = a(x + p)^2 + q$ (including $a > 1$ or $a < 0$) where $p = \\frac{b}{2a}$ and $q = c - \\frac{b^2}{4a}$ (for $a = 1$: $p = \\frac{b}{2}$ and $q = c - p^2$). For $2x^2 + 8x + 3$, factor $2$ first: $2[(x + 2)^2 - 4] + 3 = 2(x + 2)^2 - 5$. For negative $x^2$ like $5 + 12x - 2x^2$, factor $-2$ out: $5 - 2[(x - 3)^2 - 9] = 23 - 2(x - 3)^2$. When given exact roots $\\frac{1 \\pm \\sqrt{17}}{2}$ of $x^2 + gx + h = 0$, match $-g = 1 \\implies g = -1$ and $g^2 - 4h = 17 \\implies h = -4$. **[IGCSE 0580 vs Add Math 0606]:** `0580` stops at solving equations, exact surds $a \\pm \\sqrt{b}$, and reading the vertex; `0606` extends this to **Discriminant $D = b^2 - 4ac$** tests ($D > 0, = 0, < 0$), unified vertex $\\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right)$, and **Range-based solvability** ($f(x) = k$ has solutions iff $k \\in R_f$).',
      },
      {
        heading: 'Word Quadratics: Compound Interest, Two Rectangles & Cube Differences ([IGCSE 0580])',
        body: 'Paper 4 regularly disguises quadratics inside: (1) **Compound interest** ($200(1 + r/100)^2 = 206.46 \\implies r^2 + 200r - 323 = 0$), (2) **Two rectangles** where height difference $H - h = 1$ gives $\\frac{15}{y - 2} - \\frac{20}{y} = 1$, (3) **Unit-cost shopping** ("Gaya spends $\\$48$ at $\\$x$, Myra spends $\\$60$ at $\\$(x+2)$ and buys $4$ fewer"), and (4) **Mixed-time journeys** ($2\\text{ h } 48\\text{ min} = 2.8\\text{ h} = \\frac{14}{5}\\text{ h}$, NEVER $2.48$).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Two-rectangle height difference forming a quadratic (Paper 4)',
        question: 'Rectangle $1$ has width $(y - 2)\\text{ cm}$, height $H\\text{ cm}$, area $15\\text{ cm}^2$. Rectangle $2$ has width $y\\text{ cm}$, height $h\\text{ cm}$, area $20\\text{ cm}^2$. Given $H - h = 1$, form a quadratic equation and solve for $y$.',
        marks: 6,
        steps: [
          'Express heights: $H = \\frac{15}{y - 2}$ and $h = \\frac{20}{y}$.',
          'Set difference $= 1$: $\\frac{15}{y - 2} - \\frac{20}{y} = 1$.',
          'Multiply by $y(y - 2)$: $15y - 20(y - 2) = y(y - 2) \\implies -5y + 40 = y^2 - 2y$.',
          'Rearrange: $y^2 + 3y - 40 = 0 \\implies (y + 8)(y - 5) = 0$. Since width $y > 2$, $y = 5$.',
        ],
        answer: '$y = 5$',
        markSchemeNotes: 'M1 $H - h = 1$, M1 clearing denominators, A1 $y^2 + 3y - 40 = 0$, M1 factorising, A1 $y = 5$.',
      },
      {
        title: 'Line-curve intersection & chord length $AB$ (Extended)',
        question: 'The line $y = x + 1$ meets the curve $y = x^2 - 3x - 11$ at points $A$ and $B$. Find the coordinates of $A$ and $B$, and calculate the exact length $AB$.',
        marks: 6,
        steps: [
          'Equate expressions for $y$: $x^2 - 3x - 11 = x + 1 \\implies x^2 - 4x - 12 = 0$.',
          'Factorise: $(x - 6)(x + 2) = 0 \\implies x = 6$ or $x = -2$.',
          'Use $y = x + 1$: points are $A(-2, -1)$ and $B(6, 7)$.',
          'Length $AB = \\sqrt{(6 - (-2))^2 + (7 - (-1))^2} = \\sqrt{8^2 + 8^2} = \\sqrt{128} = 8\\sqrt{2}$ ($\\approx 11.3$).',
        ],
        answer: '$A(-2, -1)$, $B(6, 7)$; $AB = 8\\sqrt{2}$',
        markSchemeNotes: 'M1 equating, M1 $x^2 - 4x - 12 = 0$, A1 both points, M1A1 Pythagoras distance.',
      },
    ],
    rapidSummary: [
      { rule: 'Mixed hours + min $\\div 60$', detail: '$2\\text{ h } 48\\text{ min} = 2 + \\frac{48}{60} = 2.8\\text{ h}$, NEVER $2.48$.' },
      { rule: 'Never cancel $x$ across $= 0$', detail: 'Even in $x^3 + 4x^2 - 17x = x^3 - 9$, gather to $4x^2 - 17x + 9 = 0$.' },
    ],
  },
  '2.6': {
    bigIdea: 'Inequalities work almost identically to equations, EXCEPT multiplying or dividing by a negative reverses the sign; graphical region questions shade the UNWANTED side and read boundary solid/dashed conventions carefully.',
    stepByStepMethod: [
      'Solve linear and fractional inequalities like equations (multiply out positive denominators first), flipping $<$ $\\leftrightarrow$ $>$ whenever multiplying or dividing by a negative number.',
      'For quadratic inequalities ($x^2 - 9 < 0$), find roots ($\\pm 3$) first, sketch the $U$-curve, then read inside (negative) vs outer tails (positive).',
      'For graphical regions ($y \\le mx + c$), check solid ($\\le, \\ge$) vs dashed ($<, >$), test a clear interior point like $(0, 0)$ or $(4, 2)$, and follow the prompt strictly (almost always: shade UNWANTED, label unshaded $R$).',
    ],
    comparisonTable: {
      title: 'Quadratic & Graphical Inequality Rules',
      headers: ['Inequality / Boundary', 'Visual / Algebraic Meaning', 'Key Check'],
      rows: [
        ['$(x - \\alpha)(x - \\beta) < 0$ ($\\alpha < \\beta$)', 'Below $x$-axis between roots', '$\\alpha < x < \\beta$'],
        ['$(x - \\alpha)(x - \\beta) > 0$', 'Outside roots (two tails)', '$x < \\alpha$ or $x > \\beta$'],
        ['Solid boundary line', 'Included in region $R$', 'Use $\\le$ or $\\ge$'],
        ['Dashed boundary line', 'Strictly excluded from $R$', 'Use $<$ or $>$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Reverse Task: Writing Inequalities from a Shaded Diagram (Paper 2 & Paper 4)',
        body: 'When Cambridge gives a shaded diagram and asks "Find the three/four inequalities that define region $R$", follow three clean steps: (1) Read each boundary line equation carefully ($x = k$, $y = k$, $y = mx + c$, or intercept form $ax + by = c$). (2) Pick a clear interior point INSIDE $R$ — never on an edge! — and plug its $(x, y)$ into each boundary expression to decide $\\le$ vs $\\ge$. (3) Check whether each line is solid ($\\le/\\ge$) or dashed ($</>$). For a rectangle symmetric about $x = 2$ with left edge $x = -1$, the right edge is $x = 2 + 3 = 5$, giving $-1 \\le x \\le 5$.',
      },
      {
        heading: 'Linear Programming Optimisation (Coursebook Ch. 14.4)',
        body: 'When maximising or minimising a linear objective like $P = 3x + 5y$ inside a feasible region $R$, test integer points $(x, y)$ inside $R$ near the upper/outer corners (excluding points on dashed $<$ or $>$ boundaries). *(Formally trimmed in 2025+ 0580, while inequality regions remain Core & Extended).*',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Reading inequalities from a graph & positive-integer filter',
        question: '(a) Find the positive integers satisfying $3n - 8 > 5n - 15$. (b) An unshaded region $R$ lies above solid $x$-axis ($y = 0$), strictly left of dashed $x = 4$, and below/on solid $2x + y = 8$. Write the three inequalities defining $R$.',
        marks: 5,
        steps: [
          '(a) Rearrange: $7 > 2n \\implies n < 3.5$. Since $n$ must be a POSITIVE integer ($n \\ge 1$), the list is $1, 2, 3$ (zero excluded).',
          '(b) Above solid $y = 0 \\implies y \\ge 0$; strictly left of dashed $x = 4 \\implies x < 4$.',
          'Test interior point $(1, 1)$ in $2x + y$ against $8$: $2(1) + 1 = 3 < 8$, and boundary is solid $\\implies 2x + y \\le 8$.',
        ],
        answer: '(a) $1, 2, 3$; (b) $y \\ge 0$, $x < 4$, $2x + y \\le 8$',
        markSchemeNotes: 'M1 $n < 3.5$, A1 $1, 2, 3$; B1 each boundary inequality.',
      },
    ],
    rapidSummary: [
      { rule: 'Flip sign on $\\div (-k)$', detail: '$-2x < 10 \\implies x > -5$.' },
      { rule: 'Test an interior point for $R$', detail: 'Plug $(x_0, y_0) \\in R$ into $ax + by$ to lock in $\\le$ vs $\\ge$.' },
    ],
  },
  '2.7': {
    bigIdea: 'Every polynomial or geometric sequence leaves a fingerprint in its difference pyramid or term ratios: constant 1st difference = linear ($dn+c$), constant 2nd difference = quadratic ($an^2+bn+c$ via $2a, 3a+b, a+b+c$), constant 3rd difference = cubic ($an^3+bn^2+cn+d$ via $6a, 12a+2b, 7a+3b+c, a+b+c+d$), and constant ratio = geometric ($ar^{n-1}$).',
    stepByStepMethod: [
      'Always build the difference pyramid first: 1st differences ($d_1$), then 2nd differences ($d_2$), and if needed 3rd differences ($d_3$).',
      'Quadratic Fast Method: solve top-down along the Term-1 column using $2a = D_2$, then $3a + b = d_1(1)$, then $a + b + c = u_1$ (cross-check with $u_0 = c$ or $u_4$).',
      'Cubic Fast Method: solve $6a = D_3$, then $12a + 2b = d_2(1)$, then $7a + 3b + c = d_1(1)$, then $a + b + c + d = u_1$ (cross-check with $u_5$!).',
      'If differences grow by multiplication instead of polynomial steps, check ratio $r = \\frac{u_2}{u_1}$ for geometric $u_n = a r^{n-1}$, or inspect numerator & denominator separately for fraction sequences.',
    ],
    comparisonTable: {
      title: 'IGCSE 0580 Sequence Types & Fast Coefficient Formulas',
      headers: ['Sequence Type', 'Difference / Ratio Signature', 'Fast Leading-Column Equations ($n=1$)'],
      rows: [
        ['Linear ($dn + c$)', 'Constant 1st diff $d$', '$d = u_2 - u_1$, then $d + c = u_1$ (or $c = u_0$)'],
        ['Quadratic ($an^2 + bn + c$)', 'Constant 2nd diff $D_2$', '$2a = D_2$; $3a + b = d_1(1)$; $a + b + c = u_1$'],
        ['Cubic ($an^3 + bn^2 + cn + d$)', 'Constant 3rd diff $D_3$', '$6a = D_3$; $12a+2b = d_2(1)$; $7a+3b+c = d_1(1)$; $a+b+c+d = u_1$'],
        ['Geometric ($a r^{n-1}$)', 'Constant ratio $r = \\frac{u_{n+1}}{u_n}$', '$a = u_1$, $r^{q-p} = \\frac{u_q}{u_p}$'],
        ['Fraction ($\\frac{P_n}{Q_n}$)', 'Separate top & bottom patterns', 'Solve numerator $P_n$ and denominator $Q_n$ independently'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'The 0th-Term Trick & $n$th Term Verification',
        body: 'In BOTH linear and polynomial sequences, stepping the difference table backwards by ONE column to $n = 0$ immediately gives the constant term ($c$ in $an^2+bn+c$, or $d$ in $an^3+bn^2+cn+d$)! For quadratic $u_n$: $d_0 = d_1(1) - D_2$ and $c = u_1 - d_0$. Even better, if $u_1$ is messy, double-check $u_4$ and $u_5$ by direct substitution — a single arithmetic slip in $b$ or $c$ shows up immediately.',
      },
      {
        heading: 'Cubic ($n^3$), Fractional-Leading, Sum $S_n$, & Symbolic $p/q$ Sequences',
        body: 'For general **cubic** sequences $an^3 + bn^2 + cn + d$ where $a \\neq 1$ or fractions like $\\frac{1}{4}n^3 + an^2 + bn$, use the $6a, 12a+2b, 7a+3b+c, a+b+c+d$ fast system OR subtract $an^3$ from $n^3 = 1, 8, 27, 64, 125$ and solve simultaneous equations using $u_1, u_2$. For **fraction sequences** like $\\frac{2}{27}, \\frac{3}{81}, \\frac{4}{243}, \\dots$, treat numerator (linear $+1$) and denominator ($\\times 3$) independently — and if told "One term in Sequence C is $\\frac{p}{q}$, write the next term", apply those two rules directly to get $\\frac{p+1}{3q}$! If given sum of first $n$ terms $S_n = \\frac{n}{2}(5n - 1)$, find the $3$rd term via $u_3 = S_3 - S_2$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Geometric sequence, symbolic $p/q$ step & sum $S_n$',
        question: '(a) In a geometric sequence, $u_2 = 12$ and $u_5 = -324$. Find $u_n$. (b) In Sequence C ($\\frac{7}{8}, \\frac{8}{16}, \\frac{9}{32}, \\frac{10}{64}, \\dots$), one term is $\\frac{p}{q}$. Write the next term in terms of $p$ and $q$. (c) Sum of first $n$ terms is $S_n = \\frac{n}{2}(5n - 1)$; find $u_3$.',
        marks: 6,
        steps: [
          '(a) $r^3 = \\frac{-324}{12} = -27 \\implies r = -3$; $u_1 = \\frac{12}{-3} = -4$, so $u_n = -4(-3)^{n-1}$.',
          '(b) Numerator increases by $+1$, denominator multiplies by $2$, so next term $= \\frac{p + 1}{2q}$.',
          '(c) $S_3 = \\frac{3}{2}(14) = 21$ and $S_2 = \\frac{2}{2}(9) = 9$, so $u_3 = S_3 - S_2 = 21 - 9 = 12$.',
        ],
        answer: '(a) $-4(-3)^{n-1}$; (b) $\\frac{p + 1}{2q}$; (c) $12$',
        markSchemeNotes: 'M1A1 geometric; B2 $\\frac{p+1}{2q}$; M1 $S_3 - S_2$, A1 $12$.',
      },
      {
        title: 'Cubic & fraction sequence $n$-th term (Extended)',
        question: 'Find the $n$-th term of (a) $2, 9, 28, 65, 126, \\dots$, (b) $3, 14, 39, 84, 155, \\dots$ using $6a, 12a+2b, 7a+3b+c, a+b+c+d$, and (c) $\\frac{3}{4}, \\frac{5}{7}, \\frac{7}{10}, \\frac{9}{13}, \\dots$.',
        marks: 6,
        steps: [
          '(a) Compare against $n^3 = 1, 8, 27, 64, 125$: every term is $1$ higher, so $u_n = n^3 + 1$.',
          '(b) 1st diffs: $11, 25, 45, 71$; 2nd diffs: $14, 20, 26$; 3rd diff: constant $6$. So $6a = 6 \\implies a = 1$; $12(1) + 2b = 14 \\implies b = 1$; $7(1) + 3(1) + c = 11 \\implies c = 1$; $1 + 1 + 1 + d = 3 \\implies d = 0$. Hence $u_n = n^3 + n^2 + n$.',
          '(c) Numerators $3, 5, 7, 9 \\to 2n + 1$; denominators $4, 7, 10, 13 \\to 3n + 1$, giving $\\frac{2n + 1}{3n + 1}$.',
        ],
        answer: '(a) $n^3 + 1$; (b) $n^3 + n^2 + n$; (c) $\\frac{2n + 1}{3n + 1}$',
        markSchemeNotes: 'M1 for comparing with $n^3$, A1 $n^3 + 1$; M1 for 3rd diff $6$ & $a=1,b=1$, A1 $n^3+n^2+n$; B1 numerator $2n+1$, B1 denominator $3n+1$.',
      },
    ],
    rapidSummary: [
      { rule: 'Quadratic $a+b+c$ column', detail: '$2a = D_2$, $3a + b = d_1(1)$, $a + b + c = u_1$ (and $u_0 = c$).' },
      { rule: 'Cubic $a+b+c+d$ column', detail: '$6a = D_3$, $12a+2b = d_2(1)$, $7a+3b+c = d_1(1)$, $a+b+c+d = u_1$.' },
      { rule: '$n$ must be a positive integer', detail: 'Only positive whole numbers ($1, 2, 3, \\dots$) count as valid term positions; $u_n = S_n - S_{n-1}$.' },
    ],
  },
  '2.8': {
    bigIdea: 'Direct proportion means two quantities scale by the SAME factor ($y = kx$), whereas inverse proportion means multiplying one quantity DIVIDES the other by the same factor ($y = \\frac{k}{x}$).',
    stepByStepMethod: [
      'Translate words into a formula with unknown constant $k$ (watch for squares, cubes, or roots like $\\sqrt{x}$ or $x^2$!).',
      'Plug in the given $(x_0, y_0)$ pair to solve for the exact constant $k$.',
      'Rewrite the complete law with $k$ substituted in, then solve for the required value.',
    ],
    comparisonTable: {
      title: 'Direct, Inverse & Shifted Proportion Laws',
      headers: ['Wording', 'Equation', 'Multiplier Effect'],
      rows: [
        ['$y$ directly proportional to $x$', '$y = kx$', '$x \\to 3x \\implies y \\to 3y$'],
        ['$y$ proportional to $(x + 3)^2$', '$y = k(x + 3)^2$', 'Keep $(x + 3)$ inside bracket'],
        ['$y$ inversely proportional to $\\sqrt{x}$', '$y = \\frac{k}{\\sqrt{x}}$', '$x \\to 4x \\implies y \\to \\frac{1}{2}y$'],
        ['$E$ proportional to $v^2$', '$E = kv^2$', '$v$ up $30\\%$ ($1.3v$) $\\implies E$ up $69\\%$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Percentage Effect & Factor Questions Without Knowing $k$',
        body: 'If $y \\propto \\frac{1}{x^2}$ and $x$ is doubled ($2x$), then $y_{\\text{new}} = \\frac{k}{(2x)^2} = \\frac{1}{4}y$ ($75\\%$ decrease). If speed $v$ increases by $30\\%$ where energy $E \\propto v^2$, replace $v$ by $1.3v$: $E_{\\text{new}} = 1.69E$, which is a $69\\%$ increase!',
      },
      {
        heading: 'Chained Variation & Shifted-Variable Solving (Paper 4)',
        body: 'If $y$ is directly proportional to $x^2$ and $x$ is inversely proportional to $z$, combine both laws: $y = k_1\\left(\\frac{k_2}{z}\\right)^2 = \\frac{C}{z^2}$. For shifted expressions like $y \\propto \\sqrt{x - 3}$ or $y \\propto \\frac{1}{(x - 3)^2}$, NEVER drop the $- 3$ inside the root/square.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Direct proportion to shifted cube root & reversing for $x$',
        question: '$y$ is directly proportional to $\\sqrt[3]{x + 5}$. When $x = 3$, $y = 12$. Find $x$ when $y = 18$.',
        marks: 4,
        steps: [
          'Write $y = k\\sqrt[3]{x + 5} \\implies 12 = k\\sqrt[3]{8} = 2k \\implies k = 6$.',
          'When $y = 18$: $18 = 6\\sqrt[3]{x + 5} \\implies \\sqrt[3]{x + 5} = 3 \\implies x + 5 = 27 \\implies x = 22$.',
        ],
        answer: '$x = 22$',
        markSchemeNotes: 'M1 for $y = k\\sqrt[3]{x+5}$, A1 for $k = 6$, M1 cubing, A1 $x = 22$.',
      },
      {
        title: 'Chained variation & percentage scaling (Extended)',
        question: '$y$ is directly proportional to $x^2$ and $x$ is inversely proportional to $z$. Given $y = 18$ when $z = 2$, find $y$ when $z = 6$.',
        marks: 3,
        steps: [
          'Combine variations: $y = k_1 x^2 = k_1\\left(\\frac{k_2}{z}\\right)^2 = \\frac{C}{z^2}$.',
          'Substitute $y = 18, z = 2$: $18 = \\frac{C}{2^2} = \\frac{C}{4} \\implies C = 72$.',
          'When $z = 6$: $y = \\frac{72}{6^2} = \\frac{72}{36} = 2$.',
        ],
        answer: '$y = 2$',
        markSchemeNotes: 'M1 for $y = \\frac{C}{z^2}$, A1 for $C = 72$, A1 for $y = 2$.',
      },
    ],
    rapidSummary: [
      { rule: 'Keep shifted brackets intact', detail: 'Use $(x + 3)^2$ or $\\sqrt{x - 3}$ as one unit.' },
      { rule: 'Multiplier minus $1 = \%$ change', detail: '$1.3^2 = 1.69$ means a $+69\\%$ increase.' },
    ],
  },
  '2.9': {
    bigIdea: 'In Distance–Time graphs, the slope (gradient) IS the speed. In Speed–Time graphs, the slope IS the acceleration and the AREA under the curve IS the total distance travelled — always match $\\text{km}$ / $\\text{m}$ and $\\text{h}$ / $\\text{min}$ / $\\text{s}$ before integrating areas!',
    stepByStepMethod: [
      'Check the vertical axis label FIRST: is it **Distance** or **Speed**? Verify no segment goes vertically or backwards in time.',
      'Convert mismatched units early ($\\text{km} \\to \\text{m}$, $\\text{min} \\to \\text{s}$, or $\\text{km/h}^2 \\times \\frac{1000}{3600^2} \\to \\text{m/s}^2$).',
      'Split Speed–Time areas into triangles, rectangles, and trapeziums; for average speed over a sub-interval (e.g. $15\\text{ s}$ to $30\\text{ s}$), divide ONLY that section\'s area by $(30 - 15)$.',
    ],
    comparisonTable: {
      title: 'Distance–Time vs Speed–Time Graphs',
      headers: ['Graph Feature', 'Distance–Time Graph', 'Speed–Time Graph'],
      rows: [
        ['Horizontal flat line', 'Stationary (Speed $= 0$)', 'Constant speed (Acceleration $= 0$)'],
        ['Gradient (Slope)', 'Speed ($\\frac{\\Delta d}{\\Delta t}$)', 'Acceleration ($\\frac{\\Delta v}{\\Delta t}$)'],
        ['Vertical / backward line', 'Impossible (teleports)', 'Impossible (infinite acceleration / reverse time)'],
        ['Area under line', 'No physical meaning in 0580', 'Total Distance Travelled'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Two-Vehicle Comparisons & Deceleration Unit Conversions (Paper 4)',
        body: 'In Paper 4 two-vehicle speed–time questions ("In the first $40\\text{ s}$ the car travelled $134\\text{ m}$ more than the bus, find constant bus speed $v$"), compute the car\'s trapezium area minus the bus\'s rectangle area $40v$ and equate to $134$. Also watch acceleration given in $\\text{km/h}^2$: convert $1944\\text{ km/h}^2$ into $\\text{m/s}^2$ via $\\frac{1944 \\times 1000}{3600 \\times 3600} = 0.15\\text{ m/s}^2$ before dividing $9\\text{ m/s} \\div 0.15 = 60\\text{ s}$ to stop!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Converting $\\text{km/h}^2$ deceleration & finding unknown initial speed',
        question: '(a) A train moves at $9\\text{ m/s}$ and decelerates uniformly at $1944\\text{ km/h}^2$ until it stops. Show it takes $60\\text{ s}$ to stop. (b) Over $40\\text{ s}$, a car accelerates linearly from $v\\text{ m/s}$ to $(v + 10)\\text{ m/s}$ for $24\\text{ s}$ then stops uniformly in $16\\text{ s}$, covering $1.24\\text{ km}$. Find $v$.',
        marks: 6,
        steps: [
          '(a) Convert deceleration: $\\frac{1944 \\times 1000}{3600^2} = 0.15\\text{ m/s}^2$. Time $= \\frac{9}{0.15} = 60\\text{ s}$.',
          '(b) Convert $1.24\\text{ km} = 1240\\text{ m}$. Trapezium ($0$ to $24\\text{ s}$) $+$ Triangle ($24$ to $40\\text{ s}$): $\\frac{1}{2}(v + v + 10)(24) + \\frac{1}{2}(16)(v + 10) = 1240$.',
          'Simplify: $12(2v + 10) + 8(v + 10) = 1240 \\implies 32v + 200 = 1240 \\implies 32v = 1040 \\implies v = 32.5\\text{ m/s}$.',
        ],
        answer: '(a) Shown ($0.15\\text{ m/s}^2 \\implies 60\\text{ s}$); (b) $v = 32.5\\text{ m/s}$',
        markSchemeNotes: 'M1 converting $\\text{km/h}^2$, A1 $60\\text{ s}$; B1 $1240\\text{ m}$, M1 area sum, A1 $32.5$.',
      },
    ],
    rapidSummary: [
      { rule: 'Check $y$-axis AND units first!', detail: 'Convert $\\text{km} \\to \\text{m}$ and $\\text{km/h}^2 \\div 12\\,960 \\to \\text{m/s}^2$.' },
      { rule: 'Deceleration has NO minus sign', detail: 'If gradient is $-3$, deceleration is $3\\text{ m/s}^2$.' },
    ],
  },
  '2.10': {
    bigIdea: 'Intersections of two graphs solve their combined equation, drawing a tangent lets you read instantaneous gradient, and sliding a horizontal line $y = k$ counts exact roots ($3$, $2$, $1$, or $0$).',
    stepByStepMethod: [
      'Fill in the table of values by bracketing negative $x$ inputs in your calculator ($y = (-2)^3 - 3(-2)$).',
      'Plot each $(x, y)$ point with a small sharp cross and connect with one smooth freehand curve (breaking cleanly across vertical asymptotes $x = 0$!).',
      'To solve $f(x) = g(x)$ or recover which straight line solved a quadratic/cubic, subtract the target equation from your plotted curve.',
    ],
    comparisonTable: {
      title: 'Standard IGCSE Plotted Curve Behaviours',
      headers: ['Equation Family', 'Shape Name', 'Key Behaviour / Solution Count'],
      rows: [
        ['$y = ax^2 + bx + c$', 'Parabola ($U$ or $\\cap$)', 'Symmetric around turning point'],
        ['$y = ax^3 + bx^2 + cx + d$', 'Cubic S-curve', '$3$ roots for $m < k < M$; $2$ roots at turning points'],
        ['$y = \\frac{a}{x}$ or $\\frac{x^2}{2} + \\frac{1}{x^2} - \\frac{2}{x}$', 'Split-branch curve', 'Asymptote at $x = 0$ (never join across $0$!)'],
        ['$y = 2 \\times 0.5^x - 1$', 'Exponential decay', 'Asymptote $y = -1$; $0$ solutions for $k \\le -1$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Reverse Question: Identifying the Straight Line Already Plotted',
        body: 'Paper 2 often states: "The curve $y = x^2 - 2x + 1$ is drawn. A line is drawn to solve $x^2 - 7x + 5 = 0$. Find the equation of the line $y = mx + c$." Simply set your plotted curve equal to the target difference: $(x^2 - 2x + 1) - (x^2 - 7x + 5) = 5x - 4$, so the line MUST be $y = 5x - 4$!',
      },
      {
        heading: 'Estimating the Gradient of a Curve by Drawing a Tangent (Including External Point $P$)',
        body: 'To estimate the gradient at $(x_0, y_0)$ WITHOUT differentiation, place a clear ruler so it touches the curve cleanly at $(x_0, y_0)$ with equal clearance on both sides, draw a long straight line, and pick two well-separated readable grid points to calculate $\\frac{\\Delta y}{\\Delta x}$. Some Paper 2 questions give an external point $P(-2, 11)$ and ask you to draw the tangent from $P$ touching the curve at integer coordinates $(a, b)$, then state $y = mx + c$!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Finding the straight line & asymptote/no-solution $k$ values',
        question: '(a) The curve $y = x^2 - \\frac{3}{2x}$ is plotted. Which straight line solves $x^2 - \\frac{3}{2x} = \\frac{24}{5} - 2x$? (b) For $y = 2 \\times 0.5^x - 1$, state the asymptote equation and highest integer $k$ for which $2 \\times 0.5^x - 1 = k$ has NO solutions.',
        marks: 4,
        steps: [
          '(a) Left-hand side already matches $y$, so draw $y = \\frac{24}{5} - 2x$ ($y = 4.8 - 2x$).',
          '(b) As $x \\to \\infty$, $0.5^x \\to 0$, so $y \\to -1$ from above: asymptote $y = -1$. The curve stays strictly above $-1$, so $k = -1$ has no intersection!',
        ],
        answer: '(a) $y = 4.8 - 2x$; (b) asymptote $y = -1$, highest integer $k = -1$',
        markSchemeNotes: 'B1 $y = 4.8 - 2x$; B1 $y = -1$ asymptote, B1 highest integer $k = -1$.',
      },
      {
        title: 'Estimating instantaneous gradient using a drawn tangent',
        question: 'A tangent is drawn to the curve $y = x^2 - 2x$ at $(3, 3)$ and passes cleanly through $(1, -5)$ and $(4, 7)$. Estimate the gradient of the curve at $x = 3$.',
        marks: 3,
        steps: [
          'Read two well-spaced coordinates on the straight tangent line: $(1, -5)$ and $(4, 7)$.',
          'Calculate gradient: $m = \\frac{7 - (-5)}{4 - 1} = \\frac{12}{3} = 4$.',
        ],
        answer: 'Gradient $\\approx 4$',
        markSchemeNotes: 'B1 tangent drawn touching at $(3, 3)$, M1 for $\\frac{\\Delta y}{\\Delta x}$ using points on tangent, A1 for $4$ (allow Cambridge tolerance band).',
      },
    ],
    rapidSummary: [
      { rule: 'Never connect across $x = 0$', detail: 'Two separate smooth branches whenever $\\frac{a}{x}$ or $\\frac{a}{x^2}$ appears.' },
      { rule: 'Asymptote bounds exponential roots', detail: '$k \\le$ asymptote height gives zero solutions for $k \\cdot a^x + c = k$.' },
    ],
  },
  '2.11': {
    bigIdea: 'Shape & intercepts come FIRST when sketching cubics ($+x^3$ vs $-x^3$, double-root bounce $x(x-a)^2$, $(0, d)$); exact local max/local min via $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ is secondary ([IGCSE 0580] 2.12 / [Add Math 0606] Ch. 14) and only needed when turning-point coordinates or $f(x) = k$ heights are asked.',
    stepByStepMethod: [
      'Priority 1 — Shape & Intercepts ([IGCSE 0580] 2.11): match end behaviour ($+a$ rises $\\swarrow\\to\\nearrow$, $-a$ falls $\\nwarrow\\to\\searrow$), find $y$-intercept ($x = 0$), cross at simple factors $(x - \\alpha)$ and **touch & bounce** at squared factors $(x - \\beta)^2$.',
      'Priority 2 — Local Max/Min (Only if turning points are asked in [IGCSE 0580] 2.12 or [Add Math 0606]): expand to $ax^3 + bx^2 + cx + d$ and solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ (or for $k(x-\\alpha)(x-\\beta)^2$, turning points sit at $(\\beta, 0)$ and $x = \\frac{2\\alpha+\\beta}{3}$).',
      'Unfactored cubic $y = ax^3 + bx^2 + cx + d$: read $(0, d)$ immediately, pull out $x$ or use Factor Theorem ([Add Math 0606]) if possible; if NOT factorisable, sketch from end behaviour + $(0, d)$ + table of values (or $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$ if turning points are needed).',
      'Finding coefficients from a graph ([Add Math 0606] / Extended): write $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ (or $(x - \\beta)^2$), substitute $(0, y_0)$ or an extra point to solve for $k$, then expand brackets for $a, b, c, d$.',
    ],
    comparisonTable: {
      title: 'Cambridge Cubic & Curve Sketching Reference ([IGCSE 0580] vs [Add Math 0606])',
      headers: ['Function / Syllabus', 'Priority 1: Shape & Intercepts', 'Priority 2: Coefficients & Local Max/Min'],
      rows: [
        ['$y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$ (`0580` & `0606`)', 'Crosses $\\alpha, \\beta, \\gamma$; $y$-int $(0, -k\\alpha\\beta\\gamma)$; $+k \\swarrow\\nearrow$, $-k \\nwarrow\\searrow$', '`0606`/Ext: plug $(0, y_0)$ to find $k$; expand & $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ only if turning points asked'],
        ['$y = k(x - \\alpha)(x - \\beta)^2$ (`0580` & `0606`)', 'Crosses $(\\alpha, 0)$; **bounces** at $(\\beta, 0)$; $y$-int $(0, -k\\alpha\\beta^2)$', 'Turning points are at $x = \\beta$ and $x = \\frac{2\\alpha + \\beta}{3}$'],
        ['$y = ax^3 + bx^2 + cx + d$ Unfactored (`0580` & `0606`)', '$y$-int $(0, d)$ directly; `0580` uses table of values & sign changes; `0606` uses Factor Theorem', 'If needed: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ ($0$ bends if $\\Delta \\le 0$)'],
        ['$y = |f(x)|$ & Inequalities (`0606` ONLY)', 'Flip negative branches ($y < 0$) above $x$-axis into V-cusps; $y$-int $(0, |f(0)|)$', 'Negative local min flips upward to positive local max'],
        ['$y = 2^{-x}$ & $y = \\frac{a}{x^2}$ (`0580`)', '$2^{-x}$ crosses $(0, 1)$; $\\frac{a}{x^2}$ has none', 'Horizontal asymptote $y = 0$ (strictly above axis when $a > 0$)'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Priority Guide: [IGCSE 0580] vs [Add Math 0606] (Why Shape Matters First)',
        body: 'Do NOT stress over calculating exact local max/min coordinates before mastering the curve shape! In **[IGCSE 0580] (Ch. 18.1–18.5)**, cubic sketching tests **shape first**: recognise $+x^3$ ($\\swarrow\\to\\nearrow$) vs $-x^3$ ($\\nwarrow\\to\\searrow$), plot the **$y$-intercept** $(0, d)$ and **$x$-intercepts** (watch bounce $(x - \\beta)^2$), draw a smooth S-curve from a table of values, and only later use `2.12 Differentiation` when a question explicitly asks for stationary point coordinates or turning-point heights for $f(x) = k$. In **[Add Math 0606] (Ch. 4.3)**, shape, $x$-intercepts, $y$-intercept, stretch factor $k$, **modulus reflections $y = |f(x)|$**, and **cubic inequalities** come FIRST; calculus turning points ($\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$) only appear once you combine with Ch. 14.',
      },
      {
        heading: 'How to Find Local Min/Max (When Asked), Factored Coefficients & y-Intercept',
        body: 'When a question explicitly asks for turning points: peaks/valleys are called **local maximum** ($+ \\to 0 \\to -$) and **local minimum** ($- \\to 0 \\to +$) because cubic tails extend to $\\pm\\infty$. Expand into $y = ax^3 + bx^2 + cx + d$, solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ (no turning points if $\\Delta \\le 0$), substitute each $x$ into $y$, and test $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 6ax + 2b$ ($< 0$ max, $> 0$ min). **Factored coefficients & $y$-intercept:** for $y = k(x - \\alpha)(x - \\beta)(x - \\gamma)$, find $k$ from one non-root point $(x_1, y_1)$, find $y$-intercept instantly at $x = 0$ without expanding, and expand brackets if $a, b, c, d$ are asked ($a = k \\cdot c_1 c_2 c_3$ for $(c_1 x - \\alpha)$, watching $(3 - x) = -(x - 3)$!).',
      },
      {
        heading: 'How to Handle Non-Factored Cubics & Gradient-Sign Symmetry',
        body: 'If given an unfactored cubic $y = ax^3 + bx^2 + cx + d$: (1) read **$y$-intercept $(0, d)$** and end behaviour ($a > 0$ vs $a < 0$) immediately; (2) test if $x$ factors out (`0580`/`0606`) or apply Factor Theorem (`0606`) $f(r) = 0$; (3) if it does **NOT** factorise nicely, use a short table of values around $(0, d)$ in `0580` (spotting roots via sign change) OR solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ directly if turning points are needed! Helpful inflection symmetry check: $x_{\\text{inf}} = \\frac{x_{\\max} + x_{\\min}}{2} = -\\frac{b}{3a}$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Factored cubic: finding $k$, $y$-intercept, expanded $a, b, c, d$ & local max/min',
        question: 'A cubic in factored form $y = k(x + 2)(x - 1)(x - 4)$ passes through $(2, -16)$. (a) Find the stretch coefficient $k$ and the $y$-intercept. (b) Expand to $y = ax^3 + bx^2 + cx + d$ and state $a, b, c, d$. (c) Find its local maximum and local minimum to $2$ d.p.',
        marks: 7,
        steps: [
          '(a) Substitute $(2, -16)$: $-16 = k(2 + 2)(2 - 1)(2 - 4) = k(4)(1)(-2) = -8k \\implies k = 2$. Set $x = 0$ directly: $y = 2(2)(-1)(-4) = 16$, so $y$-intercept is $(0, 16)$.',
          '(b) Expand two brackets first: $(x - 1)(x - 4) = x^2 - 5x + 4$. Multiply by $(x + 2)$: $x^3 - 3x^2 - 6x + 8$. Multiply by $k = 2$: $y = 2x^3 - 6x^2 - 12x + 16$ (so $a = 2, b = -6, c = -12, d = 16$; notice $d = 16$ confirms the $y$-intercept!).',
          '(c) Differentiate: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 6x^2 - 12x - 12 = 0 \\implies x^2 - 2x - 2 = 0 \\implies x = 1 \\pm \\sqrt{3}$ ($x \\approx -0.73$ or $x \\approx 2.73$).',
          'Substitute back & check $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 12x - 12$: at $x \\approx -0.73$, $y \\approx 20.78$ ($\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} < 0 \\implies$ **Local Max $(-0.73, 20.78)$**); at $x \\approx 2.73$, $y \\approx -20.78$ ($\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} > 0 \\implies$ **Local Min $(2.73, -20.78)$**).',
        ],
        answer: '(a) $k = 2$, $(0, 16)$; (b) $2x^3 - 6x^2 - 12x + 16$; (c) Local max $(-0.73, 20.78)$, Local min $(2.73, -20.78)$',
        markSchemeNotes: 'M1A1 solving $k=2$, B1 $(0,16)$, M1A1 clean expansion, M1 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$, A1 both turning points.',
      },
      {
        title: 'Finding a cubic graph equation from roots, bounce & y-intercept',
        question: 'A cubic curve crosses the $x$-axis at $(-2, 0)$, touches (bounces off) the $x$-axis at $(3, 0)$, and cuts the $y$-axis at $(0, -18)$. Find its equation in expanded form $y = ax^3 + bx^2 + cx + d$ and its second turning point.',
        marks: 5,
        steps: [
          'Crosses at $x = -2$ $\\implies$ simple factor $(x + 2)$. Touches/bounces at $x = 3$ $\\implies$ squared factor $(x - 3)^2$. Write $y = k(x + 2)(x - 3)^2$.',
          'Substitute $(0, -18)$ to find $k$: $-18 = k(0 + 2)(0 - 3)^2 = k(2)(9) = 18k \\implies k = -1$. (Notice $k = -1 < 0$, so the cubic falls $\\nwarrow\\searrow$.)',
          'Expand $(x - 3)^2 = x^2 - 6x + 9$, multiply by $(x + 2) \\to x^3 - 4x^2 - 3x + 18$, then multiply by $-1$: $y = -x^3 + 4x^2 + 3x - 18$.',
          'Turning points: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = -3x^2 + 8x + 3 = -(3x + 1)(x - 3) = 0 \\implies (3, 0)$ is a local maximum and $(-\\frac{1}{3}, -\\frac{500}{27})$ is the local minimum (matches $x = \\frac{2(-2) + 3}{3} = -\\frac{1}{3}$!).',
        ],
        answer: '$y = -x^3 + 4x^2 + 3x - 18$; turning points $(3, 0)$ max and $(-\\frac{1}{3}, -\\frac{500}{27})$ min',
        markSchemeNotes: 'M1 writing $k(x+2)(x-3)^2$, M1 $k = -1$, M1A1 expansion, B1 turning points via $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$.',
      },
      {
        title: 'Sketching a negative cubic & exponential decay $2^{-x}$',
        question: '(a) Find all axis intercepts and end behaviour of $y = (x + 1)(3 - x)(3 + x)$. (b) Describe the key features to mark when sketching $y = 2^{-x}$.',
        marks: 4,
        steps: [
          '(a) Note $(3 - x) = -(x - 3)$, so the leading term is $x(-x)(x) = -x^3$ (expanding gives $y = -x^3 - x^2 + 9x + 9$): curve falls from top-left to bottom-right.',
          'Roots at $x = -3, -1, 3$ and $y$-intercept $(0, 9)$.',
          '(b) $y = 2^{-x} = \\left(\\frac{1}{2}\\right)^x$ crosses $(0, 1)$, remains strictly positive, rises steeply for $x < 0$, and approaches the $x$-axis ($y = 0$ asymptote) as $x \\to +\\infty$.',
        ],
        answer: '(a) $x$-ints $-3,-1,3$, $y$-int $9$, $\\nwarrow\\searrow$; (b) $(0, 1)$, decays to asymptote $y = 0$',
        markSchemeNotes: 'B1 intercepts, B1 negative-cubic shape; B1 $(0, 1)$, B1 smooth decay above $x$-axis.',
      },
    ],
    rapidSummary: [
      { rule: 'Finding cubic from graph', detail: 'Use $y = k(x-\\alpha)(x-\\beta)(x-\\gamma)$ (or $(x-\\beta)^2$ for bounce), plug in $(0, y_0)$ to find $k$, then expand if $a,b,c,d$ are asked.' },
      { rule: 'y-intercept in 2 seconds', detail: 'Read $(0, d)$ directly in standard form; plug $x = 0$ straight into factored brackets without expanding.' },
      { rule: 'Local max & min', detail: 'Always solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ (even when non-factorisable!), plug $x$ into $y$, and test $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$ ($<0$ max, $>0$ min).' },
      { rule: 'Squared factor $(x - \\beta)^2$', detail: 'Touches tangentially at $(\\beta, 0)$ (one turning point) and the other turning point lies at $x = \\frac{2\\alpha + \\beta}{3}$.' },
    ],
  },
  '2.12': {
    bigIdea: 'Differentiation gives $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ everywhere on a curve. Beyond finding max/min on quadratics and cubics, Paper 2/4 tests reverse power-rule parameters, quartics ($x^4$) with $3$ turning points, two parallel tangents, and linking turning-point heights to $f(x) = k$ root counts.',
    stepByStepMethod: [
      'Expand brackets into polynomial power form $ax^n$ first (constants $\\to 0$, linear $bx \\to b$).',
      'To solve reverse problems ($\\frac{\\mathrm{d}}{\\mathrm{d}x}(x^n + qx^2 + 9x) = 3x^2 - 12x + 9$), differentiate symbolically first ($nx^{n-1} + 2qx + 9$) and equate coefficients/powers.',
      'Never divide $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ by $x$ (especially on quartics $4x^3 - 16x = 0$ — factor $4x(x - 2)(x + 2) = 0$ to keep $x = 0$!).',
      'Classify each stationary point via $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$ ($> 0$ min, $< 0$ max) or a gradient-sign check either side.',
    ],
    comparisonTable: {
      title: 'Differentiation Rules & Stationary Classification',
      headers: ['Rule / Test', 'Formula / Condition', 'Meaning'],
      rows: [
        ['Power rule', '$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n) = anx^{n-1}$', 'Gradient function ($\\mathrm{f}\'(x)$)'],
        ['Quartic turning points', '$y = x^4 - 8x^2 + 5 \\implies 4x(x^2 - 4) = 0$', 'Up to $3$ stationary points ($0, 2, -2$)'],
        ['Tangent meets $y$-axis', 'Find $y = mx + c$, set $x = 0$', '$y$-intercept $B = (0, c)$'],
        ['Fewer than $3$ roots of $f(x) = k$', 'Horizontal line above max or below min', '$k \\le y_{\\min}$ or $k \\ge y_{\\max}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Reverse Stationary Points & Cubic Root-Count Link (Paper 2/4)',
        body: 'If told "$y = x^3 + ax + b$ has stationary points $(2, k)$ and $(-2, 10 - k)$", set $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3x^2 + a = 0$ at $x = 2$ to get $a = -12$, then add the two $y$-coordinates: $k + (10 - k) = 10 = (8 - 24 + b) + (-8 + 24 + b) \\implies 2b = 10 \\implies b = 5$! Also practise linking turning points to graphs: once you know $(\\frac{1}{3}, -\\frac{5}{27})$ is a local min and $(-1, 1)$ is a local max of $x^3 + x^2 - x$, $x^3 + x^2 - x = k$ has **fewer than $3$ solutions** whenever $k \\le -\\frac{5}{27}$ or $k \\ge 1$!',
      },
      {
        heading: 'Tangents & Mensuration Optimisation (Paper 4)',
        body: 'For the **tangent equation** at $x = a$, evaluate $y_1$, find $m = \\frac{\\mathrm{d}y}{\\mathrm{d}x}\\big|_{x=a}$, and write $y - y_1 = m(x - a)$ (replace $m$ with $-\\frac{1}{m}$ for the **normal**). If asked for **two tangents with gradient $10$**, solve $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 10$ for BOTH $x$-values and construct both $y = 10x + c$ equations.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Reverse derivative coefficients & quartic turning points',
        question: '(a) The derivative of $2ax^7 + 3x^k$ is $42x^6 + 15x^{k-1}$. Find $a$ and $k$. (b) Find all three turning points of $y = x^4 - 8x^2 + 5$ and identify which one is a maximum.',
        marks: 6,
        steps: [
          '(a) Differentiate: $14ax^6 + 3kx^{k-1}$. Match $14a = 42 \\implies a = 3$ and $3k = 15 \\implies k = 5$.',
          '(b) $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 4x^3 - 16x = 4x(x - 2)(x + 2) = 0 \\implies x = 0, 2, -2$.',
          'Substitute into $y$: $(0, 5)$, $(2, -11)$, $(-2, -11)$. Second derivative $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = 12x^2 - 16$: at $x = 0$, $-16 < 0 \\implies (0, 5)$ is the maximum!',
        ],
        answer: '(a) $a = 3, k = 5$; (b) $(0, 5)$ Max, $(\\pm 2, -11)$ Min',
        markSchemeNotes: 'B1 $a=3$, B1 $k=5$; M1 $4x(x^2-4)=0$, A1 all 3 points, M1A1 classifying $(0, 5)$ max.',
      },
      {
        title: 'Tangent equation & area optimisation (Paper 4)',
        question: '(a) Find the equation of the tangent to $y = x^3 - 4x + 1$ at $x = 2$. (b) A rectangular pen using a straight wall on one side has $40\\text{ m}$ of fencing for the other three sides (two widths $x$, one length $40 - 2x$). Find $x$ that maximises the area.',
        marks: 6,
        steps: [
          '(a) At $x = 2$: $y = 8 - 8 + 1 = 1$, point $(2, 1)$. Gradient $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3x^2 - 4 = 3(4) - 4 = 8$. Tangent: $y - 1 = 8(x - 2) \\implies y = 8x - 15$.',
          '(b) Area $A(x) = x(40 - 2x) = 40x - 2x^2$. Differentiate: $\\frac{\\mathrm{d}A}{\\mathrm{d}x} = 40 - 4x = 0 \\implies x = 10\\text{ m}$ (with $\\frac{\\mathrm{d}^2A}{\\mathrm{d}x^2} = -4 < 0$, confirmed maximum).',
        ],
        answer: '(a) $y = 8x - 15$; (b) $x = 10\\text{ m}$ (max area $200\\text{ m}^2$)',
        markSchemeNotes: 'B1 $(2,1)$, M1 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=8$, A1 $y=8x-15$; M1 $A=40x-2x^2$, M1A1 $\\frac{\\mathrm{d}A}{\\mathrm{d}x}=0 \\implies x=10$.',
      },
    ],
    rapidSummary: [
      { rule: 'Never cancel $x$ in $4x^3 - 16x = 0$', detail: 'Factorise out $4x$ so you never lose the $x = 0$ turning point.' },
      { rule: 'Tangent meets $y$-axis $\\to x = 0$', detail: 'Find full $y = mx + c$ line first, then read $(0, c)$.' },
    ],
  },
  '2.13': {
    bigIdea: 'A function $\\mathrm{f}(x)$ is a machine mapping inputs to outputs. Master right-to-left composition $\\mathrm{fg}(x)$, instant inverse solving $\\mathrm{h}^{-1}(x) = k \\iff x = \\mathrm{h}(k)$, discrete domain $\\to$ range sets, and fractional/power inverses.',
    stepByStepMethod: [
      'Evaluate $\\mathrm{fg}(a)$ from RIGHT to LEFT: compute $\\mathrm{g}(a)$ first, then $\\mathrm{f}(\\text{result})$.',
      'Whenever given a NUMBER on the right of an inverse, e.g. $\\mathrm{h}^{-1}(x) = 5$, do NOT find $\\mathrm{h}^{-1}(x)$ — compute $x = \\mathrm{h}(5)$ directly!',
      'To find the algebraic rule $\\mathrm{f}^{-1}(x)$, set $y = \\mathrm{f}(x)$, swap $x \\leftrightarrow y$, and solve for $y$ (remember $\\mathrm{f}^{-1}(x)$ is NEVER $\\frac{1}{\\mathrm{f}(x)}$).',
    ],
    comparisonTable: {
      title: 'Function Operations Summary',
      headers: ['Function Type / Task', 'Method', 'Watch Out'],
      rows: [
        ['$\\mathrm{fg}(x)$ or $\\mathrm{f}(3 - 2x)$', 'Substitute inner expression into $\\mathrm{f}$', 'Usually $\\mathrm{fg}(x) \\neq \\mathrm{gf}(x)$'],
        ['$\\mathrm{h}^{-1}(x) = k$ (given $k$)', 'Simply evaluate $x = \\mathrm{h}(k)$', 'Saves deriving inverse of $2^x$!'],
        ['$\\mathrm{f}(x) = \\frac{10}{x - 2}$ inverse', 'Swap $x, y$: $x(y - 2) = 10$', '$\\mathrm{f}^{-1}(x) = \\frac{10}{x} + 2$ ($x \\neq 0$)'],
        ['Discrete domain $\\{-3, 0, 2\\}$', 'Plug each domain value into $\\mathrm{g}(x)$', 'Write exact discrete range set $\\{\\dots\\}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Mapping Types, Vertical Line Test & Nature of Numbers ([IGCSE 0580] vs [Add Math 0606])',
        body: '**Only One-to-One and Many-to-One relations are functions** (every input $x$ gives a single unique $y$); One-to-Many ($y = \\pm x$) and Many-to-Many ($x^2 + y^2 = 4$) fail the **Vertical Line Test** ($\\ge 2$ cuts). **Nature of numbers for maximal domain/range:** $x$ takes $\\mathbb{R} \\to \\mathbb{R}$; $x^2$ takes $\\mathbb{R} \\to [0, \\infty)$; $\\sqrt{x}$ requires input $\\ge 0 \\to \\text{output} \\ge 0$; $\\frac{1}{x}$ requires input $\\neq 0 \\to \\text{output} \\neq 0$. **[IGCSE 0580]** tests substitutions, discrete ranges, zero-denominator exclusions, $\\mathrm{fg}(x)$, $\\mathrm{f}^{-1}(x)$, and $\\mathrm{h}^{-1}(x) = k \\iff x = \\mathrm{h}(k)$. **[Add Math 0606]** additionally requires maximal domains/ranges (e.g. $f(x) = \\frac{2x - 1}{x - 3}$ has $D_f: x \\neq 3$ and $R_f: y \\neq 2$), composite existence $R_g \\subseteq D_f$, Horizontal Line Test ($x \\le x_{\\text{sp}}$ or $x \\ge x_{\\text{sp}}$ restriction), reflection across $y = x$, and Modulus $|\\mathrm{f}(x)|$.',
      },
      {
        heading: 'Fractional Combinations & Identity Cancel Shortcuts ([IGCSE 0580] Paper 2 & 4)',
        body: 'In Paper 2/4, expect rational combinations such as "Simplify $\\frac{2}{\\mathrm{f}(x)} - \\frac{5}{\\mathrm{g}(x)}$ as a single fraction" or "$(\\mathrm{f}(x))^2 - \\mathrm{ff}(x) = ax^2 + bx + c$, find $a, b, c$". Watch identity traps too: $\\mathrm{ff}^{-1}(x - 1) = x - 1$ immediately, and $\\mathrm{f}^{-1}\\mathrm{f}(x) = x$ regardless of how messy $\\mathrm{f}$ looks!',
      },
      {
        heading: 'Exponential Function Equations & Excluded Domain Values ([IGCSE 0580])',
        body: 'When $\\mathrm{h}(x) = 2^x$ and $\\mathrm{h}(x) = \\frac{1}{32}$, rewrite $\\frac{1}{32} = 2^{-5}$ to get $x = -5$ without logarithms. Exclude any input causing division by zero (e.g. $\\frac{1}{2x - 5} \\implies x \\neq 2.5$).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Rational inverse, single-fraction difference & $\\mathrm{ff}^{-1}$',
        question: 'Given $\\mathrm{f}(x) = 3x - 4$ and $\\mathrm{g}(x) = \\frac{10}{x - 2}$ ($x \\neq 2$): (a) Find $\\mathrm{g}^{-1}(x)$. (b) Simplify $\\frac{2}{\\mathrm{f}(x)} - \\frac{5}{x + 1}$ as a single fraction. (c) Write down $\\mathrm{ff}^{-1}(x - 1)$.',
        marks: 6,
        steps: [
          '(a) Swap $x, y$: $x = \\frac{10}{y - 2} \\implies y - 2 = \\frac{10}{x} \\implies \\mathrm{g}^{-1}(x) = \\frac{10}{x} + 2$ (or $\\frac{2x + 10}{x}$).',
          '(b) $\\frac{2}{3x - 4} - \\frac{5}{x + 1} = \\frac{2(x + 1) - 5(3x - 4)}{(3x - 4)(x + 1)} = \\frac{22 - 13x}{(3x - 4)(x + 1)}$.',
          '(c) Inverse cancels immediately: $\\mathrm{ff}^{-1}(x - 1) = x - 1$.',
        ],
        answer: '(a) $\\frac{10}{x} + 2$; (b) $\\frac{22 - 13x}{(3x - 4)(x + 1)}$; (c) $x - 1$',
        markSchemeNotes: 'M1A1 $\\mathrm{g}^{-1}(x)$; M1 LCD, A1 $22-13x$; B1 $x-1$.',
      },
      {
        title: 'Solving $\\mathrm{fg}(x) = \\mathrm{gf}(x)$ (Paper 4 Extended)',
        question: 'Given $\\mathrm{f}(x) = 2x + 3$ and $\\mathrm{g}(x) = x^2 - 1$, solve $\\mathrm{fg}(x) = \\mathrm{gf}(x)$, giving solutions to $2$ d.p.',
        marks: 5,
        steps: [
          '$\\mathrm{fg}(x) = 2(x^2 - 1) + 3 = 2x^2 + 1$.',
          '$\\mathrm{gf}(x) = (2x + 3)^2 - 1 = 4x^2 + 12x + 8$.',
          'Equate: $2x^2 + 1 = 4x^2 + 12x + 8 \\implies 2x^2 + 12x + 7 = 0$.',
          'Quadratic formula: $x = \\frac{-12 \\pm \\sqrt{144 - 56}}{4} = \\frac{-12 \\pm \\sqrt{88}}{4} \\approx -0.65$ or $-5.35$.',
        ],
        answer: '$x = -0.65$ or $x = -5.35$',
        markSchemeNotes: 'B1 $\\mathrm{fg}(x)$, B1 $\\mathrm{gf}(x)$, M1 quadratic $=0$, M1 formula, A1 both roots.',
      },
    ],
    rapidSummary: [
      { rule: '$\\mathrm{h}^{-1}(x) = k \\iff x = \\mathrm{h}(k)$', detail: 'Never compute full inverse when a numeric output is given!' },
      { rule: 'Right-to-left composition', detail: '$\\mathrm{fg}(x) = \\mathrm{f}(\\mathrm{g}(x))$, and $\\mathrm{ff}^{-1}(u) = u$.' },
    ],
  },
  '3.1': {
    bigIdea: 'Cartesian coordinates $(x, y)$ pinpoint any flat position using horizontal shift $x$ first and vertical shift $y$ second ("along the corridor, up/down the stairs").',
    stepByStepMethod: [
      'Read horizontal axis ($x$) first, vertical axis ($y$) second.',
      'Check quadrant signs: Q1 $(+,+)$, Q2 $(-,+)$, Q3 $(-,-)$, Q4 $(+,-)$.',
      'Check the axis scale carefully before plotting — one grid square does not always equal $1$ unit!',
    ],
    comparisonTable: {
      title: 'Axes & Quadrants Quick Check',
      headers: ['Location', 'Condition', 'Example'],
      rows: [
        ['On $x$-axis', '$y = 0$', '$(5, 0)$'],
        ['On $y$-axis', '$x = 0$', '$(0, -4)$'],
        ['Origin', '$x = 0, y = 0$', '$(0, 0)$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Completing Symmetric Shapes & Rotated Rectangles on Axes',
        body: 'In Core and Extended papers, three vertices of a parallelogram or rhombus pinpoint the fourth via equal vector shifts ($\\vec{AD} = \\vec{BC}$). For tiled or $90^\\circ$-rotated congruent rectangles (`NOT TO SCALE`), subtract known corner coordinates along one shared edge first to deduce rectangle width $w$ and length $l$, then trace steps cleanly.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Fourth vertex of a parallelogram',
        question: 'Points $A(1, 2)$, $B(5, 2)$, and $C(7, 6)$ are three vertices of parallelogram $ABCD$. Find coordinates of $D$.',
        marks: 2,
        steps: [
          'Moving $B(5,2) \\to A(1,2)$ shifts $(-4, 0)$.',
          'Apply the same shift from $C(7,6)$: $D = (7 - 4, 6 + 0) = (3, 6)$.',
        ],
        answer: '$D(3, 6)$',
        markSchemeNotes: 'M1 for matching opposite side shift, A1 for $(3, 6)$.',
      },
    ],
    rapidSummary: [
      { rule: '$x$ before $y$', detail: 'Point $(a, b)$ moves $a$ horizontally then $b$ vertically.' },
      { rule: 'Zero on the OTHER axis', detail: 'Points on the $x$-axis have $y = 0$; points on the $y$-axis have $x = 0$.' },
    ],
  },
  '3.2': {
    bigIdea: 'To draw a straight line $y = mx + c$, pick $3$ convenient $x$-values, compute $y$, plot the points, and join them across the ENTIRE grid with a ruler. Setting $y = 0$ locates the $x$-intercept, and solving two equations simultaneously finds their intersection.',
    stepByStepMethod: [
      'Rearrange to $y = mx + c$ or plug in $x = 0$ ($y$-intercept) and $y = 0$ ($x$-intercept) quickly.',
      'Plot at least $3$ points (the third acts as an instant error check!).',
      'Draw one straight line extending across the full grid width, or equate two line equations to solve for their intersection point $P$.',
    ],
    comparisonTable: {
      title: 'Special Line Equations',
      headers: ['Equation', 'Direction', 'Gradient'],
      rows: [
        ['$x = k$', 'Vertical line through $(k, 0)$', 'Undefined'],
        ['$y = k$', 'Horizontal line through $(0, k)$', '$0$'],
        ['$y = x$', 'Diagonal through origin at $45^\\circ$', '$1$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Cover-Up Intercepts & Algebraic Intersections',
        body: 'For lines in general form like $3x + 4y = 12$, setting $x = 0$ immediately gives $4y = 12 \\implies (0, 3)$, and setting $y = 0$ gives $3x = 12 \\implies (4, 0)$. To find where two lines cross without plotting (e.g. $y = 2x - 5$ and $y = -x + 4$), set their $y$-expressions equal: $2x - 5 = -x + 4 \\implies x = 3, y = 1$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Testing a point on a line & finding a two-line intersection',
        question: '(a) Does the point $P(4, -5)$ lie on the line $3x + 2y = 2$? (b) Find the intersection of $y = 2x - 5$ and $y = -x + 4$.',
        marks: 4,
        steps: [
          '(a) Substitute $x = 4, y = -5$ into LHS: $3(4) + 2(-5) = 12 - 10 = 2 = \\text{RHS}$, so YES, $P$ lies on the line.',
          '(b) Equate $y$-values: $2x - 5 = -x + 4 \\implies 3x = 9 \\implies x = 3$, then $y = 2(3) - 5 = 1$, giving $(3, 1)$.',
        ],
        answer: '(a) Yes ($12 - 10 = 2$); (b) $(3, 1)$',
        markSchemeNotes: 'M1 substitution, A1 conclusion; M1 equating $2x-5 = -x+4$, A1 $(3, 1)$.',
      },
    ],
    rapidSummary: [
      { rule: 'Always plot 3 points', detail: 'If the 3 points do not form a straight line, re-check your arithmetic!' },
      { rule: 'Set $y = 0$ for $x$-intercept', detail: 'Do not confuse the $y$-intercept $(0, c)$ with the $x$-intercept $(-c/m, 0)$.' },
    ],
  },
  '3.3': {
    bigIdea: 'Gradient measures steepness: vertical rise divided by horizontal run ($m = \\frac{y_2 - y_1}{x_2 - x_1}$). Positive tilts uphill left-to-right; negative tilts downhill.',
    stepByStepMethod: [
      'Label points $(x_1, y_1)$ and $(x_2, y_2)$ in order so you never swap numerator and denominator order.',
      'Rearrange $ax + by + d = 0$ into $y = mx + c$ before reading $m$.',
      'Compute $m = \\frac{y_2 - y_1}{x_2 - x_1}$ keeping negative signs bracketed, and sanity-check uphill ($+$) vs downhill ($-$).',
    ],
    comparisonTable: {
      title: 'Gradient Signs & Special Slopes',
      headers: ['Visual Direction (Left $\\to$ Right)', 'Gradient Value', 'Description'],
      rows: [
        ['Rises uphill', '$m > 0$', 'Positive correlation / increasing'],
        ['Falls downhill', '$m < 0$', 'Negative correlation / decreasing'],
        ['Completely flat', '$m = 0$', 'Horizontal line $y = c$'],
        ['Vertical wall', 'Undefined', 'Division by $\\Delta x = 0$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Collinear Points & Algebraic Midpoint/Gradient Problems',
        body: 'Three points $A, B, C$ are collinear if and only if $\\text{gradient}(AB) = \\text{gradient}(BC)$. When coordinates contain letters like $A(a, 12)$ and $B(b, 27)$ with a given gradient $m = 3$, compute the numeric midpoint coordinate ($\\frac{12+27}{2} = 19.5$) separately and solve $\\frac{27 - 12}{b - a} = 3$ to link $a$ and $b$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Finding a missing coordinate from gradient',
        question: 'The line through $(2, 5)$ and $(k, 17)$ has gradient $3$. Find $k$.',
        marks: 2,
        steps: [
          'Set up $\\frac{17 - 5}{k - 2} = 3 \\implies \\frac{12}{k - 2} = 3$.',
          'Multiply: $3(k - 2) = 12 \\implies k - 2 = 4 \\implies k = 6$.',
        ],
        answer: '$k = 6$',
        markSchemeNotes: 'M1 gradient equation, A1 $k = 6$.',
      },
    ],
    rapidSummary: [
      { rule: 'Rise over Run', detail: 'Always put $y$-difference on top and $x$-difference on the bottom.' },
      { rule: 'Isolate $+y$ cleanly', detail: 'In $3x - 8y + 20 = 0$, move $-8y$ first so $m = +\\frac{3}{8}$, not $-\\frac{3}{8}$.' },
    ],
  },
  '3.4': {
    bigIdea: 'The midpoint simply averages the $x$-coordinates and averages the $y$-coordinates; the distance between two points applies Pythagoras to $(\\Delta x, \\Delta y)$, yielding exact surds on Paper 2 or two symmetric solutions when solving backwards from a fixed length.',
    stepByStepMethod: [
      'Midpoint $M = \\left(\\frac{x_1 + x_2}{2},\\ \\frac{y_1 + y_2}{2}\\right)$ — average $x$ and average $y$.',
      'Length $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ (wrap negative differences in brackets before squaring!).',
      'Leave exact simplest surd form (e.g. $\\sqrt{45} = 3\\sqrt{5}$, $\\sqrt{90} = 3\\sqrt{10}$) on Paper 2; square both sides when solving backwards for an unknown axis coordinate.',
    ],
    comparisonTable: {
      title: 'Midpoint vs Distance Formulae',
      headers: ['Quantity', 'Formula', 'Exam Uses'],
      rows: [
        ['Midpoint $M$', '$\\left(\\frac{x_1 + x_2}{2},\\ \\frac{y_1 + y_2}{2}\\right)$', 'Bisectors, circle centres, reverse endpoint'],
        ['Distance $AB$', '$\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', 'Simplest surd length, triangle type, two axis points'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Reverse Midpoint, Triangle Classification & Two Axis Solutions',
        body: 'If $M(4, 1)$ is the midpoint of $A(1, -3)$ and $B(x, y)$, repeat the jump from $A$ to $M$: $(+3, +4)$ again gives $B(7, 5)$. To prove $\\triangle ABC$ is scalene ($0$ equal), isosceles ($2$ equal), or equilateral ($3$ equal), calculate ALL three lengths $AB, BC, AC$. And if $H$ lies on an axis with distance $GH = d$, remember $\\pm\\sqrt{d^2 - \\Delta^2}$ yields TWO valid answers!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Reverse midpoint endpoint & surd simplification check',
        question: '(a) $M(-2, 5)$ is the midpoint of $PQ$. Given $P(3, 1)$, find $Q$. (b) Find the exact length between $A(-2, 4)$ and $B(7, 1)$ in simplest surd form.',
        marks: 4,
        steps: [
          '(a) Step from $P$ to $M$: $\\Delta x = -2 - 3 = -5$, $\\Delta y = 5 - 1 = +4$. Repeat from $M$: $Q = (-7, 9)$.',
          '(b) $AB = \\sqrt{(7 - (-2))^2 + (1 - 4)^2} = \\sqrt{9^2 + (-3)^2} = \\sqrt{81 + 9} = \\sqrt{90} = 3\\sqrt{10}$.',
        ],
        answer: '(a) $Q(-7, 9)$; (b) $3\\sqrt{10}$',
        markSchemeNotes: 'M1 vector step, A1 $(-7, 9)$; M1 $9^2 + (-3)^2$, A1 $3\\sqrt{10}$.',
      },
    ],
    rapidSummary: [
      { rule: 'Simplify Paper 2 surds', detail: '$\\sqrt{45} = 3\\sqrt{5}$, $\\sqrt{50} = 5\\sqrt{2}$, $\\sqrt{90} = 3\\sqrt{10}$.' },
      { rule: 'Remember $\\pm$ on reverse distance', detail: 'A circle of radius $d$ around $G$ normally cuts an axis in TWO places.' },
    ],
  },
  '3.5': {
    bigIdea: 'Every non-vertical line is uniquely pinned down by its steepness $m$ and its starting height $c$ on the $y$-axis: $y = mx + c$. Clearing denominators produces the exact integer general form $px + qy = r$.',
    stepByStepMethod: [
      'Find gradient $m$ (from two points, a plotted line on a grid, or another parallel/perpendicular line).',
      'Plug in one known point $(x_0, y_0)$ into $y = mx + c$ to solve for $c$.',
      'If $px + qy = r$ ($p, q, r \\in \\mathbb{Z}$) is requested, multiply EVERY term by the denominator and collect $x$ and $y$ on one side.',
    ],
    comparisonTable: {
      title: 'Standard Linear Equation Forms',
      headers: ['Form', 'Best For', 'Example'],
      rows: [
        ['$y = mx + c$', 'Reading gradient $m$ and $y$-int $c$ instantly', '$y = 3x - 4 \\implies m=3, c=-4$'],
        ['$px + qy = r$', 'Integer-coefficient Paper 2/4 answers', '$y = -\\frac{2}{5}x + 2 \\implies 2x + 5y = 10$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Finding Gradient from a Plotted Grid Line $l$',
        body: 'Pick two points where the line crosses exact grid intersections far apart, draw a right-angled triangle, and divide vertical grid units by horizontal grid units — always checking the scale numbers on both axes (and double-checking negative $y$-intercepts visually!).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Equation from two coordinates',
        question: 'Find the equation of the straight line passing through $(2, -1)$ and $(6, 11)$.',
        marks: 3,
        steps: [
          'Gradient $m = \\frac{11 - (-1)}{6 - 2} = \\frac{12}{4} = 3$.',
          'Plug in $(2, -1)$: $-1 = 3(2) + c \\implies c = -7$. Equation: $y = 3x - 7$.',
        ],
        answer: '$y = 3x - 7$',
        markSchemeNotes: 'M1 for $m=3$, M1 substituting point, A1 $y = 3x - 7$.',
      },
    ],
    rapidSummary: [
      { rule: 'Isolate $y$ to read $m$', detail: 'In $2y + 4x = 10$, divide by $2$: $y = -2x + 5$, so $m = -2$ (NOT $4$!).' },
      { rule: 'Multiply ALL terms for $px + qy = r$', detail: 'Multiply $y$, the $x$-term, AND the constant $c$ by the common denominator.' },
    ],
  },
  '3.6': {
    bigIdea: 'Parallel lines share the exact same steepness ($m_1 = m_2$), so their equations differ ONLY by their $y$-intercept shift $c$. Always isolate $y$ completely before reading $m$.',
    stepByStepMethod: [
      'Rearrange the given line (such as $2y = 5 - x$ or $8y + 4x = 5$) into $y = mx + c$ to read off $m_1$.',
      'Keep $m_2 = m_1$ identical for the parallel line.',
      'Substitute the given point $(x_0, y_0)$ into $y = m_1 x + c$ to find the new $c$.',
    ],
    comparisonTable: {
      title: 'Parallel Lines Comparison',
      headers: ['Line 1', 'Line 2', 'Relationship'],
      rows: [
        ['$y = 4x + 1$', '$y = 4x - 9$', 'Parallel ($m_1 = m_2 = 4$)'],
        ['$2y = 5 - x$', '$x + 2y = 12$', 'Parallel ($m_1 = m_2 = -\\frac{1}{2}$)'],
        ['$y = 2x + 1$', '$y = -2x + 1$', 'NOT parallel ($2 \\neq -2$)'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Proving Parallelism in Coordinate & Vector Geometry',
        body: 'In Paper 4, showing two lines never meet requires rearranging both equations into $y = mx + c$ and proving their gradients $m_1$ and $m_2$ are identical while their $y$-intercepts differ (so they are parallel and distinct).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Parallel line from general form',
        question: 'Find the equation of the line parallel to $2x + 5y = 10$ passing through $(5, -3)$.',
        marks: 3,
        steps: [
          'Rearrange: $5y = -2x + 10 \\implies y = -\\frac{2}{5}x + 2$, so $m = -\\frac{2}{5}$.',
          'Substitute $(5, -3)$: $-3 = -\\frac{2}{5}(5) + c \\implies -3 = -2 + c \\implies c = -1$.',
        ],
        answer: '$y = -\\frac{2}{5}x - 1$',
        markSchemeNotes: 'M1 for $m = -\\frac{2}{5}$, M1 substituting $(5, -3)$, A1 final.',
      },
    ],
    rapidSummary: [
      { rule: 'Parallel = Same $m$', detail: 'Never copy the $x$-coefficient before isolating $1y$.' },
      { rule: 'Distinct lines need different $c$', detail: 'Equal $m$ AND equal $c$ represents the exact same line rather than two parallel lines.' },
    ],
  },
  '3.7': {
    bigIdea: 'Perpendicular lines meet at $90^\\circ$ and have negative reciprocal gradients ($m_1 \\times m_2 = -1$). Distinguish whether the perpendicular line passes through a named point $P$ (or the origin $(0,0)$) versus the midpoint $M$ (perpendicular bisector).',
    stepByStepMethod: [
      'Rearrange the given line into $y = mx + c$ first (e.g. $3y = 4x - 5 \\implies m_1 = \\frac{4}{3}$), or find $m_{AB}$ from two points.',
      'Flip the fraction AND change its sign: $m_\\perp = -\\frac{1}{m_1}$.',
      'For a **perpendicular bisector** of $AB$, plug **midpoint $M$** into $y = m_\\perp x + c$. For a perpendicular **through point $P$** (or origin $(0, 0) \\implies y = m_\\perp x$), plug **$P$** instead!',
      'To find the intersection $P$ / foot of perpendicular $C$ where two perpendicular lines meet, solve their two equations simultaneously.',
    ],
    comparisonTable: {
      title: 'Negative Reciprocal Gradient Pairs',
      headers: ['Original Line / Gradient', 'Perpendicular Gradient $m_\\perp$', 'Product Check'],
      rows: [
        ['$m_1 = 3$', '$-\\frac{1}{3}$', '$3 \\times (-\\frac{1}{3}) = -1$'],
        ['$3y = 4x - 5 \\implies m_1 = \\frac{4}{3}$', '$-\\frac{3}{4}$', '$\\frac{4}{3} \\times (-\\frac{3}{4}) = -1$'],
        ['$8y + 4x = 5 \\implies m_1 = -\\frac{1}{2}$', '$+2$', '$(-\\frac{1}{2}) \\times 2 = -1$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Kite Diagonals, Origin Perpendiculars & Shortest Distance (Paper 4)',
        body: 'In a rhombus or kite, diagonals meet at $90^\\circ$ — and in a kite, the diagonals intersection point lies on BOTH diagonals (so a diagonal perpendicular to $y = 4x + 3$ meeting at $(-2, -5)$ simply uses $m_\\perp = -\\frac{1}{4}$ through $(-2, -5)$ to give $y = -0.25x - 5.5$). For a perpendicular through the origin $(0, 0)$, $c = 0$ immediately ($y = m_\\perp x$). And the **shortest distance** from $P$ to line $L$ is $|PQ|$ along the perpendicular meeting $L$ at $Q$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Kite diagonal perpendicular at intersection point',
        question: 'The diagonals of a kite intersect at $(-2, -5)$. One diagonal has equation $y = 4x + 3$. Find the equation of the other diagonal.',
        marks: 3,
        steps: [
          'Kite diagonals are perpendicular: $m_1 = 4 \\implies m_\\perp = -\\frac{1}{4}$.',
          'Both diagonals pass through $(-2, -5)$: $-5 = -\\frac{1}{4}(-2) + c \\implies -5 = 0.5 + c \\implies c = -5.5$.',
        ],
        answer: '$y = -\\frac{1}{4}x - 5.5$ (or $x + 4y = -22$)',
        markSchemeNotes: 'B1 $m_\\perp = -\\frac{1}{4}$, M1 substituting $(-2, -5)$, A1 final equation.',
      },
      {
        title: 'Vertices of a rhombus via perpendicular bisector (Paper 4)',
        question: 'A rhombus $ABCD$ has opposite vertices $A(1, 1)$ and $C(7, 5)$. Vertex $B$ has $x$-coordinate $2$. Find the coordinates of $B$ and $D$.',
        marks: 5,
        steps: [
          'Diagonals of a rhombus bisect at $90^\\circ$: midpoint $M = (\\frac{1+7}{2}, \\frac{1+5}{2}) = (4, 3)$.',
          'Gradient $m_{AC} = \\frac{5-1}{7-1} = \\frac{2}{3} \\implies m_{BD} = -\\frac{3}{2}$.',
          'Equation of $BD$ through $(4, 3)$: $3 = -\\frac{3}{2}(4) + c \\implies c = 9$, so $y = -\\frac{3}{2}x + 9$.',
          'At $x_B = 2$: $y_B = -3 + 9 = 6 \\implies B(2, 6)$. Since $M(4,3)$ is midpoint of $BD$, $D = (2(4)-2, 2(3)-6) = (6, 0)$.',
        ],
        answer: '$B(2, 6)$ and $D(6, 0)$',
        markSchemeNotes: 'B1 midpoint $(4,3)$, M1 $m_{BD} = -\\frac{3}{2}$, A1 $y = -\\frac{3}{2}x + 9$, B1 $B(2,6)$, B1 $D(6,0)$.',
      },
    ],
    rapidSummary: [
      { rule: 'Bisector $\\to M$, Named Point $\\to P$', detail: 'Check whether the question says "bisector" (use midpoint $M$) or "passes through $P$ / origin" (use $P$ or $(0, 0)$).' },
      { rule: 'Flip AND negate', detail: 'Changing only the sign or only flipping loses all follow-through accuracy marks.' },
    ],
  },
  '4.1': {
    bigIdea: 'Geometry problems rely on precise definitions: congruent shapes are identical twins ($\\text{SSS, SAS, ASA, RHS}$), while similar shapes are scaled versions with equal angles and proportional sides.',
    stepByStepMethod: [
      'Mark equal angles, parallel arrows (`>`), and equal side ticks directly onto the diagram first.',
      'Check polygon names carefully by counting vertices ($5$: Pentagon, $6$: Hexagon, $7$: Heptagon, $8$: Octagon, $10$: Decagon).',
      'Classify quadrilaterals using BOTH side equality and diagonal angles.',
    ],
    comparisonTable: {
      title: 'Quadrilateral Hierarchy & Properties',
      headers: ['Quadrilateral', 'Sides & Parallelism', 'Angles & Diagonals'],
      rows: [
        ['Parallelogram', 'Opposite sides parallel & equal', 'Opposite angles equal; diagonals bisect each other'],
        ['Rhombus', 'All $4$ sides equal; opposite parallel', 'Diagonals bisect at $90^\\circ$ and bisect vertex angles'],
        ['Rectangle', 'Opposite sides parallel & equal', 'All angles $90^\\circ$; equal diagonals bisecting each other'],
        ['Kite', '$2$ pairs of adjacent equal sides', 'One pair of opposite angles equal; diagonals meet at $90^\\circ$'],
        ['Trapezium', 'Exactly $1$ pair of parallel sides', 'Co-interior angles between parallel sides sum to $180^\\circ$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Four Congruence Proof Criteria (SSS, SAS, ASA, RHS)',
        body: 'To prove $\\triangle ABC \\equiv \\triangle DEF$ in Paper 4, state THREE matching facts with reasons (e.g. "$AB = DE$ (given)", "$\\angle B = \\angle E$ (alternate angles)", "$BC = EF$ (given)") and finish with the valid test (`SAS`, NOT `ASS`/`SSA`, which is ambiguous!).',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Naming polygons & angle types',
        question: 'Write down the mathematical name of (a) a $7$-sided polygon, (b) a triangle with two equal sides, and (c) an angle of $195^\\circ$.',
        marks: 3,
        steps: [
          '(a) $7$ sides $\\to$ Heptagon.',
          '(b) Two equal sides $\\to$ Isosceles triangle.',
          '(c) Between $180^\\circ$ and $360^\\circ$ $\\to$ Reflex angle.',
        ],
        answer: '(a) Heptagon, (b) Isosceles, (c) Reflex',
        markSchemeNotes: 'B1 each correct geometric term.',
      },
    ],
    rapidSummary: [
      { rule: 'Never use ASS/SSA or AAA', detail: 'Valid congruence proofs are SSS, SAS, ASA/AAS, and RHS only.' },
      { rule: 'Congruent vs Similar', detail: 'Congruent shapes are identical in size ($k = 1$); similar shapes preserve angles with scaled sides.' },
    ],
  },
  '4.2': {
    bigIdea: 'Straightedge-and-compass constructions draw exact points at fixed distances without guessing. Keeping compass arcs clearly visible earns the method marks on Cambridge papers.',
    stepByStepMethod: [
      'Draw base segment accurately with a sharp pencil and ruler.',
      'Open compasses to exact required radius and swing smooth arcs (NEVER erase arcs!).',
      'For a perpendicular bisector: open compass past halfway of $AB$, swing arcs above & below from $A$ and $B$.',
      'For an angle bisector: swing one arc from vertex cutting both arms, then swing equal arcs from those two crossings.',
    ],
    comparisonTable: {
      title: 'Standard Compass Constructions',
      headers: ['Construction', 'Arc Method', 'Locus Meaning'],
      rows: [
        ['Perpendicular bisector of $AB$', 'Equal radii $> \\frac{1}{2}AB$ from $A$ and $B$', 'Points equidistant from two points $A$ and $B$'],
        ['Angle bisector of $\\angle ABC$', 'Arc from $B$, then equal arcs from both intersections', 'Points equidistant from two lines $BA$ and $BC$'],
        ['Circle of radius $r$ around $P$', 'Compass centred at $P$, radius $r$', 'Points at fixed distance $r$ from point $P$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Checking Ruler & Protractor Tolerances',
        body: 'Cambridge mark schemes typically enforce $\\pm 2\\text{ mm}$ tolerance on drawn lengths and $\\pm 2^\\circ$ tolerance on drawn angles. Always sharpen your pencil and align the `0` crosshairs of the protractor carefully.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Loci intersection summary',
        question: 'A treasure is buried equidistant from trees $A$ and $B$, and less than $4\\text{ cm}$ from post $C$. Describe the construction needed.',
        marks: 2,
        steps: [
          'Draw the perpendicular bisector of segment $AB$ (equidistant from $A$ and $B$).',
          'Draw a circle of radius $4\\text{ cm}$ centred at $C$; highlight the segment of the bisector lying inside that circle.',
        ],
        answer: 'Segment of perpendicular bisector of $AB$ inside circle centre $C$, radius $4\\text{ cm}$',
        markSchemeNotes: 'B1 perpendicular bisector of $AB$, B1 circle radius $4\\text{ cm}$ at $C$.',
      },
    ],
    rapidSummary: [
      { rule: 'Keep all compass arcs!', detail: 'Erasing construction arcs costs the construction method marks.' },
      { rule: 'Perpendicular vs Angle bisector', detail: 'Equal distance from $2$ points $\\to$ perp bisector; equal distance from $2$ lines $\\to$ angle bisector.' },
    ],
  },
  '4.3': {
    bigIdea: 'Three-figure bearings remove compass ambiguity by fixing TWO universal rules: ALWAYS start at North ($000^\\circ$), and ALWAYS turn CLOCKWISE using three digits.',
    stepByStepMethod: [
      'Read the phrase "bearing of $B$ **from** $A$": draw a vertical North arrow (`N`) at the **FROM** point ($A$).',
      'Measure the clockwise angle from North at $A$ to line $AB$.',
      'Pad angles below $100^\\circ$ with a leading zero (e.g. $054^\\circ$, never $54^\\circ$).',
      'To reverse ("bearing of $A$ from $B$"): add $180^\\circ$ if original $< 180^\\circ$, or subtract $180^\\circ$ if original $\\ge 180^\\circ$.',
    ],
    comparisonTable: {
      title: 'Compass Points & Reverse Bearings',
      headers: ['Compass Direction', 'Three-Figure Bearing', 'Opposite Back Bearing ($\\pm 180^\\circ$)'],
      rows: [
        ['North (N)', '$000^\\circ$', '$180^\\circ$ (South)'],
        ['East (E)', '$090^\\circ$', '$270^\\circ$ (West)'],
        ['North-East (NE)', '$045^\\circ$', '$225^\\circ$ (SW)'],
        ['South-East (SE)', '$135^\\circ$', '$315^\\circ$ (NW)'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Combining Parallel North Lines with Trigonometry (Paper 4)',
        body: 'All North lines are strictly parallel! Use co-interior angles ($180^\\circ - \\theta$) and alternate angles inside the diagram to find an interior angle of $\\triangle ABC$, then apply Sine Rule or Cosine Rule (`6.5`) to calculate missing distances or final bearings.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Scale drawing + bearing',
        question: 'On a map with scale $1\\text{ cm}$ represents $5\\text{ km}$, harbour $H$ is $3.4\\text{ cm}$ from ship $S$ on a bearing of $215^\\circ$. Find (a) the actual distance and (b) the bearing of $S$ from $H$.',
        marks: 2,
        steps: [
          '(a) Actual distance $= 3.4 \\times 5 = 17\\text{ km}$.',
          '(b) Back bearing (since $215^\\circ > 180^\\circ$): $215^\\circ - 180^\\circ = 035^\\circ$.',
        ],
        answer: '(a) $17\\text{ km}$, (b) $035^\\circ$',
        markSchemeNotes: 'B1 $17\\text{ km}$, B1 $035^\\circ$.',
      },
      {
        title: 'Two-leg bearing with Cosine Rule & final bearing (Paper 4)',
        question: 'A ship sails $12\\text{ km}$ from port $A$ on a bearing of $060^\\circ$ to $B$, then sails $15\\text{ km}$ due South ($180^\\circ$) to $C$. Find (a) distance $AC$ and (b) the bearing of $C$ from $A$ to $1$ d.p.',
        marks: 6,
        steps: [
          'North lines at $A$ and $B$ are parallel. Alternate angle $\\angle ABN = 60^\\circ$, and $BC$ goes due South ($180^\\circ$ from North), so $\\angle ABC = 60^\\circ$.',
          '(a) Cosine Rule in $\\triangle ABC$: $AC^2 = 12^2 + 15^2 - 2(12)(15)\\cos 60^\\circ = 144 + 225 - 180 = 189 \\implies AC = \\sqrt{189} = 13.748\\dots \\approx 13.7\\text{ km}$.',
          '(b) Sine Rule for $\\angle BAC$: $\\frac{\\sin(\\angle BAC)}{15} = \\frac{\\sin 60^\\circ}{\\sqrt{189}} \\implies \\sin(\\angle BAC) = 0.9449\\dots \\implies \\angle BAC = 70.89^\\circ$.',
          'Bearing of $C$ from $A = 060^\\circ + 70.89^\\circ = 130.9^\\circ$.',
        ],
        answer: '(a) $13.7\\text{ km}$, (b) $130.9^\\circ$',
        markSchemeNotes: 'B1 $\\angle ABC=60^\\circ$, M1A1 Cosine Rule $13.7$, M1 Sine Rule $\\angle BAC$, A1 $130.9^\\circ$.',
      },
    ],
    rapidSummary: [
      { rule: 'North, Clockwise, 3 Digits', detail: 'Stand at the point AFTER "from", turn clockwise from North, pad $0$ if $<100^\\circ$.' },
      { rule: 'Reverse bearing = $\\pm 180^\\circ$', detail: 'Switch direction between $A$ and $B$ by adding or subtracting $180^\\circ$ to stay in $[000^\\circ, 360^\\circ)$.' },
    ],
  },
  '4.4': {
    bigIdea: 'When a 2D shape or 3D solid is enlarged by linear scale factor $k$, EVERY length scales by $k$, EVERY area scales by $k^2$, and EVERY volume (or mass of same material) scales by $k^3$.',
    stepByStepMethod: [
      'Match corresponding sides opposite equal angles (especially in "bowtie" parallel triangles!).',
      'Find linear scale factor $k = \\frac{\\text{New length}}{\\text{Original length}}$, or extract $k = \\sqrt{\\frac{A_2}{A_1}}$ or $k = \\sqrt[3]{\\frac{V_2}{V_1}}$.',
      'Scale lengths by $k$, surface/cross-section areas by $k^2$, and volumes/masses by $k^3$.',
    ],
    comparisonTable: {
      title: '1D Length vs 2D Area vs 3D Volume Scaling',
      headers: ['Dimension', 'Scale Factor', 'Reverse Step to Linear $k$'],
      rows: [
        ['Lengths, Perimeters, Radii', '$k$', '$k$ directly'],
        ['Areas, Surface Areas', '$k^2$', '$k = \\sqrt{\\text{Area ratio}}$'],
        ['Volumes, Capacities, Uniform Masses', '$k^3$', '$k = \\sqrt[3]{\\text{Volume ratio}}$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Separating Overlapping Triangles (Textbook Tip)',
        body: 'When a smaller triangle sits inside a larger triangle ($\\triangle ADE$ inside $\\triangle ABC$ with $DE \\parallel BC$), ALWAYS sketch the two triangles SEPARATELY side-by-side! That prevents the classic mistake of using only the truncated segment $DB$ instead of the full side $AB = AD + DB$.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Area & Volume link in similar solids',
        question: 'Two mathematically similar cylinders have volumes $54\\text{ cm}^3$ and $250\\text{ cm}^3$. The surface area of the smaller cylinder is $72\\text{ cm}^2$. Find the surface area of the larger cylinder.',
        marks: 3,
        steps: [
          'Volume ratio $= \\frac{250}{54} = \\frac{125}{27}$. Take cube root for length scale factor: $k = \\sqrt[3]{\\frac{125}{27}} = \\frac{5}{3}$.',
          'Area scale factor $= k^2 = \\frac{25}{9}$. Larger SA $= 72 \\times \\frac{25}{9} = 200\\text{ cm}^2$.',
        ],
        answer: '$200\\text{ cm}^2$',
        markSchemeNotes: 'M1 for $k = \\frac{5}{3}$, M1 for $72 \\times (\\frac{5}{3})^2$, A1 $200$.',
      },
    ],
    rapidSummary: [
      { rule: 'Always pass through $k$ first!', detail: 'Volume $\\xrightarrow{\\sqrt[3]{\\cdot}}$ Length $k$ $\\xrightarrow{(\\cdot)^2}$ Area.' },
      { rule: 'Match opposite sides', detail: 'Identify equal angle pairs before dividing corresponding sides.' },
    ],
  },
  '4.5': {
    bigIdea: 'Line symmetry folds a shape onto itself across a mirror line; rotational symmetry spins it around a centre and counts how many times it matches within one full $360^\\circ$ turn.',
    stepByStepMethod: [
      'Check horizontal, vertical, and diagonal mirror lines carefully (diagonals of a non-square rectangle are NOT mirror lines!).',
      'Count how many times a trace overlaps cleanly during a full $360^\\circ$ spin to get rotational symmetry order.',
      'For 3D prisms, remember a uniform prism always has a plane of symmetry slicing midway through its length.',
    ],
    comparisonTable: {
      title: '2D & 3D Symmetry Cheat Sheet',
      headers: ['Shape', 'Lines / Planes of Symmetry', 'Rotational Order'],
      rows: [
        ['Equilateral triangle', '$3$ lines', 'Order $3$'],
        ['Parallelogram', '$0$ lines', 'Order $2$'],
        ['Rhombus (non-square)', '$2$ lines (diagonals)', 'Order $2$'],
        ['Regular $n$-gon', '$n$ lines', 'Order $n$'],
        ['Cuboid (square cross-section)', '$5$ planes', 'Order $4$ along main axis'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Symmetry of Prisms & Pyramids (Extended)',
        body: 'A cylinder has infinitely many planes of symmetry containing its central axis PLUS one perpendicular cross-sectional plane halfway up its height. A right cone has infinitely many planes through its apex and base diameter.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Symmetry of shaded grid',
        question: 'State the order of rotational symmetry and number of lines of symmetry of a square-based right pyramid.',
        marks: 2,
        steps: [
          'Four planes of symmetry pass vertically through the apex (two joining opposite base midpoints, two joining opposite base diagonals).',
          'Rotating $360^\\circ$ around the vertical axis matches $4$ times (order $4$).',
        ],
        answer: '$4$ planes of symmetry; rotational order $4$',
        markSchemeNotes: 'B1 for $4$ planes, B1 for order $4$.',
      },
    ],
    rapidSummary: [
      { rule: 'No rotational order $0$', detail: 'Every shape matches itself after $360^\\circ$, so the minimum order is $1$.' },
      { rule: 'Rectangle diagonals', detail: 'Diagonals of a rectangle are NOT lines of symmetry (only squares and rhombuses have diagonal symmetry).' },
    ],
  },
  '4.6': {
    bigIdea: 'Polygons obey one astonishingly simple universal rule: if you walk all the way around ANY convex polygon, you turn through one full circle of $360^\\circ$ in exterior angles. Every interior angle pairs with its exterior angle on a straight line ($180^\\circ$).',
    stepByStepMethod: [
      'For ANY regular polygon question, convert to **Exterior Angles FIRST**: $\\text{Exterior} = 180^\\circ - \\text{Interior}$, then $n = \\frac{360^\\circ}{\\text{Exterior}}$.',
      'For irregular polygons with $n$ sides, compute total interior sum $S = (n - 2) \\times 180^\\circ$, subtract known interior angles (or solve for $x$).',
      'For parallel lines (`F` = corresponding equal, `Z` = alternate equal, `C` = co-interior sum to $180^\\circ$), write the exact formal Cambridge reason!',
    ],
    comparisonTable: {
      title: 'Regular Polygon Reference Table & Parallel Angle Rules',
      headers: ['Polygon ($n$ sides)', 'Interior Sum $(n-2)\\times 180^\\circ$', 'Each Exterior ($\\frac{360^\\circ}{n}$)', 'Each Interior ($180^\\circ - \\text{Ext}$)'],
      rows: [
        ['Equilateral Triangle ($3$)', '$180^\\circ$', '$120^\\circ$', '$60^\\circ$'],
        ['Square ($4$)', '$360^\\circ$', '$90^\\circ$', '$90^\\circ$'],
        ['Regular Pentagon ($5$)', '$540^\\circ$', '$72^\\circ$', '$108^\\circ$'],
        ['Regular Hexagon ($6$)', '$720^\\circ$', '$60^\\circ$', '$120^\\circ$'],
        ['Regular Octagon ($8$)', '$1080^\\circ$', '$45^\\circ$', '$135^\\circ$'],
        ['Regular Decagon ($10$)', '$1440^\\circ$', '$36^\\circ$', '$144^\\circ$'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Regular vs Irregular Polygons — Which Formula to Pick?',
        body: 'Think of $(n - 2) \\times 180^\\circ$ as splitting an $n$-sided polygon from one corner into $(n - 2)$ triangles. This sum formula holds for BOTH regular and irregular polygons! However, you can ONLY divide by $n$ (or use $\\text{Exterior} = \\frac{360^\\circ}{n}$) when the question says the polygon is **REGULAR** (all sides and all angles equal).',
      },
      {
        heading: 'Joined Regular Polygons (Tessellation / Meeting at a Point)',
        body: 'A classic Cambridge exam question joins a regular hexagon, a square, and another regular polygon $P$ side-by-side around one vertex. Simply calculate the interior angles of the known polygons ($120^\\circ$ and $90^\\circ$), subtract from $360^\\circ$ ("angles at a point sum to $360^\\circ$") to get $P$\'s interior angle ($150^\\circ$), find its exterior angle ($30^\\circ$), and divide $360 \\div 30 = 12$ sides!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Irregular pentagon + Regular polygon met at a point',
        question: '(a) Four interior angles of an irregular pentagon are $104^\\circ, 118^\\circ, 95^\\circ$, and $131^\\circ$. Find the fifth interior angle. (b) Two regular octagons and a regular polygon $P$ meet completely around a point. How many sides does $P$ have?',
        marks: 4,
        steps: [
          '(a) Pentagon interior sum $= (5 - 2) \\times 180^\\circ = 540^\\circ$. Fifth angle $= 540 - (104 + 118 + 95 + 131) = 540 - 448 = 92^\\circ$.',
          '(b) One interior angle of regular octagon $= 180 - \\frac{360}{8} = 135^\\circ$. Around point: $\\text{Int}_P = 360 - 2(135) = 90^\\circ \\implies \\text{Ext}_P = 180 - 90 = 90^\\circ \\implies n = \\frac{360}{90} = 4$ (a square).',
        ],
        answer: '(a) $92^\\circ$, (b) $4$ sides',
        markSchemeNotes: 'M1 for $(5-2)\\times 180 = 540$, A1 for $92^\\circ$; M1 for octagon $135^\\circ$ and $360 - 270 = 90^\\circ$, A1 for $4$ sides.',
      },
    ],
    rapidSummary: [
      { rule: 'Exterior shortcut', detail: 'For regular polygons, find $\\text{Exterior} = 180^\\circ - \\text{Interior}$ first, then $n = \\frac{360^\\circ}{\\text{Ext}}$.' },
      { rule: 'Interior sum', detail: '$S = (n - 2) \\times 180^\\circ$ works for ALL simple polygons (regular or irregular).' },
      { rule: 'Formal angle words only', detail: 'Write "alternate", "corresponding", or "co-interior angles" — never "Z/F/C angles".' },
    ],
  },
  '4.7': {
    bigIdea: 'Before reaching for advanced circle theorems, check three Core rules that solve half of all circle diagrams: every radius has equal length (isosceles triangles!), diameters create $90^\\circ$ at the circumference, and tangents meet radii at $90^\\circ$.',
    stepByStepMethod: [
      'Mark equal tick lines on EVERY radius drawn from centre $O$.',
      'Spot any line passing through $O$ to the edge (diameter $\\implies 90^\\circ$ at circumference).',
      'Spot any tangent touching at $T$ ($\\angle\\text{radius–tangent} = 90^\\circ$, and two tangents from external $P$ are equal: $PA = PB$).',
    ],
    comparisonTable: {
      title: 'Fundamental Circle Theorems (Part I)',
      headers: ['Theorem', 'Visual Trigger', 'Exact Reason for Mark Scheme'],
      rows: [
        ['Angle in semicircle', 'Triangle built on a diameter', 'Angle in a semicircle is $90^\\circ$'],
        ['Tangent $\\perp$ radius', 'Line touches circle at $1$ point', 'Angle between tangent and radius is $90^\\circ$'],
        ['Two tangents from $P$', 'Two tangents meet outside circle', 'Tangents from an external point are equal ($PA = PB$)'],
        ['Chord symmetry (Ext)', 'Line from $O$ bisects chord', 'Perpendicular from centre bisects a chord'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Perpendicular Bisector of a Chord & Kite Symmetry (Extended)',
        body: 'When two tangents $PA$ and $PB$ meet a circle with centre $O$, quadrilateral $OAPB$ is ALWAYS a symmetric kite with two right angles ($\\angle OAP = \\angle OBP = 90^\\circ$), meaning $\\angle AOB + \\angle APB = 180^\\circ$ and line $OP$ bisects both angles!',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Two tangents forming a cyclic kite',
        question: 'Tangents $PA$ and $PB$ touch circle centre $O$ at $A$ and $B$. If $\\angle APB = 52^\\circ$, find $\\angle OAB$.',
        marks: 3,
        steps: [
          'In kite $OAPB$, $\\angle OAP = \\angle OBP = 90^\\circ$, so $\\angle AOB = 180^\\circ - 52^\\circ = 128^\\circ$.',
          '$\\triangle OAB$ is isosceles ($OA = OB$ radii), so $\\angle OAB = \\frac{180^\\circ - 128^\\circ}{2} = 26^\\circ$.',
        ],
        answer: '$26^\\circ$',
        markSchemeNotes: 'M1 for $\\angle AOB = 128^\\circ$, M1 isosceles $\\triangle OAB$, A1 $26^\\circ$.',
      },
    ],
    rapidSummary: [
      { rule: 'Always mark radii first', detail: 'Two radii + chord always creates an isosceles triangle.' },
      { rule: 'Two right-angle triggers', detail: 'Diameter subtends $90^\\circ$; tangent meets radius at $90^\\circ$.' },
    ],
  },
  '4.8': {
    bigIdea: 'Four Extended circle theorems track arcs and tangents: double angle at centre, equal angles in the same segment, $180^\\circ$ across cyclic quadrilaterals, and the alternate segment theorem.',
    stepByStepMethod: [
      'Trace the TWO endpoints of an arc along the circumference to see what angles stand on that exact arc.',
      'Check if an angle stands at centre $O$ ($2\\theta$) vs circumference ($\\theta$).',
      'Check whether ALL FOUR corners of a quadrilateral touch the circumference (cyclic quad $\\implies$ opposite sum $180^\\circ$).',
      'Where a tangent meets a triangle vertex, compare tangent–chord angle directly to the interior triangle angle facing that chord.',
    ],
    comparisonTable: {
      title: 'Extended Circle Theorems & Exact Reasons',
      headers: ['Theorem', 'Algebraic Rule', 'Required Wording'],
      rows: [
        ['Centre vs Circumference', '$\\angle AOB = 2 \\times \\angle ACB$', 'Angle at centre is twice angle at circumference'],
        ['Same Segment', '$\\angle ACB = \\angle ADB$', 'Angles in the same segment are equal'],
        ['Cyclic Quadrilateral', '$A + C = 180^\\circ,\\ B + D = 180^\\circ$', 'Opposite angles of a cyclic quadrilateral sum to $180^\\circ$'],
        ['Alternate Segment', '$\\angle TAB = \\angle ACB$', 'Alternate segment theorem'],
      ],
    },
    extraStudyNotes: [
      {
        heading: 'Exterior Angle of a Cyclic Quadrilateral',
        body: 'Extending side $AB$ of cyclic quadrilateral $ABCD$ past $B$ to $E$ forms exterior angle $\\angle CBE$. Since $\\angle CBE + \\angle ABC = 180^\\circ$ and $\\angle ADC + \\angle ABC = 180^\\circ$, the exterior angle equals the interior opposite angle: $\\angle CBE = \\angle ADC$!',
      },
      {
        heading: 'Algebraic Angle Chasing Across Multiple Theorems (Paper 4)',
        body: 'Extended Paper 4 questions ask you to "find angle $PQR$ in terms of $x$". Chain theorems systematically: mark radii (isosceles triangles), look for cyclic quads ($180^\\circ - x$), double/halve via centre angle ($2x$ or $\\frac{x}{2}$), and apply the alternate segment theorem wherever a tangent touches a vertex.',
      },
    ],
    extraWorkedExamples: [
      {
        title: 'Alternate segment theorem + triangle angle chase',
        question: 'Triangle $ABC$ is inscribed in a circle. Tangent $XY$ touches the circle at $A$. $\\angle XAB = 58^\\circ$ and $\\angle YAC = 47^\\circ$. Find $\\angle BAC$.',
        marks: 2,
        steps: [
          '$XAY$ is a straight line at $A$, so angles on a straight line sum to $180^\\circ$: $58^\\circ + \\angle BAC + 47^\\circ = 180^\\circ$.',
          '$\\angle BAC = 180^\\circ - 105^\\circ = 75^\\circ$ (and by alternate segment theorem, $\\angle ACB = 58^\\circ, \\angle ABC = 47^\\circ$).',
        ],
        answer: '$75^\\circ$',
        markSchemeNotes: 'M1 for $180 - (58 + 47)$, A1 for $75^\\circ$.',
      },
      {
        title: 'Algebraic circle theorem proof in terms of $x$ (Paper 4)',
        question: 'Points $A, B, C, D$ lie on a circle, centre $O$. Tangent $TA$ touches the circle at $A$ with $\\angle TAB = x$. $BD$ is a diameter and $\\angle CBD = 24^\\circ$. Find $\\angle ADB$ and $\\angle ACD$ in terms of $x$.',
        marks: 4,
        steps: [
          'By alternate segment theorem (tangent $TA$, chord $AB$), $\\angle ADB = \\angle TAB = x$.',
          'Since $BD$ is a diameter, $\\angle BAD = 90^\\circ$ (angle in a semicircle). Also $\\angle BCD = 90^\\circ$, or use same segment on chord $AD$: $\\angle ACD = \\angle ABD = 90^\\circ - x$.',
        ],
        answer: '$\\angle ADB = x$, $\\angle ACD = 90^\\circ - x$',
        markSchemeNotes: 'B1 $\\angle ADB = x$ (alternate segment), B1 $\\angle BAD = 90^\\circ$ (semicircle), M1 $\\angle ABD = 90^\\circ - x$, A1 $\\angle ACD = 90^\\circ - x$ (same segment).',
      },
    ],
    rapidSummary: [
      { rule: 'Four corners ON circle = Cyclic', detail: 'If any corner is at centre $O$, it is NOT cyclic.' },
      { rule: 'Give full theorem names', detail: 'Cambridge often awards separate `B1` marks for the exact geometrical reason.' },
    ],
  },
};

import type { SubjectCode } from '../types/syllabus';

export type ConceptQuestionKind = 'key-concept' | 'common-why';

export interface ConceptualQuestionItem {
  id: string;
  subject: SubjectCode;
  chapterId: number;
  topicId: string;
  topicTitle: string;
  kind: ConceptQuestionKind;
  tier: 'Core' | 'Extended';
  marks: number;
  shortTitle: string;
  question: string;
  intuition: string;
  formalRule: string;
  keyTakeaway: string;
  contrastExample: string;
  commonMisconception: string;
  strategyTags: string[];
}

export const CONCEPTUAL_QUESTIONS_0580: ConceptualQuestionItem[] = [
  {
    id: 'cw-0580-1-1-prime',
    subject: '0580',
    chapterId: 1,
    topicId: '1.1',
    topicTitle: 'Types of number',
    kind: 'common-why',
    tier: 'Core',
    marks: 2,
    shortTitle: 'Why is 1 NOT a prime number?',
    question: 'Why is $1$ NOT classified as a prime number, while $2$ is the only even prime?',
    intuition:
      'Think of prime numbers as indivisible building blocks: every whole number breaks down into a unique prime factor recipe. If $1$ were prime, $6$ could be $2 \\times 3$, $1 \\times 2 \\times 3$, $1^5 \\times 2 \\times 3$, breaking uniqueness.',
    formalRule:
      'A prime number is an integer greater than $1$ that has **exactly two distinct positive factors**: $1$ and itself. The integer $1$ has only **one** factor ($1$), so it fails the definition.',
    keyTakeaway: 'A prime must have exactly 2 distinct factors ($1$ and itself); $1$ only has 1 factor.',
    contrastExample:
      '$2$ has factors $\\{1, 2\\}$ (2 distinct factors -> prime). Every larger even integer has at least $\\{1, 2, n\\}$ (3+ factors -> composite). $1$ has only $\\{1\\}$ (not prime).',
    commonMisconception:
      'Listing $1$ as the smallest prime or assuming odd numbers like $51 = 3 \\times 17$ or $91 = 7 \\times 13$ are automatically prime.',
    strategyTags: [
      'Count Distinct Factors',
      'Check Unique Prime Recipe',
      'Remember 2 Distinct Factors Rule',
    ],
  },
  {
    id: 'cw-0580-1-1-rational',
    subject: '0580',
    chapterId: 1,
    topicId: '1.1',
    topicTitle: 'Types of number',
    kind: 'key-concept',
    tier: 'Core',
    marks: 2,
    shortTitle: 'What is a rational vs irrational number?',
    question: 'What is a rational number, and how can you tell immediately if a decimal or root is irrational?',
    intuition:
      'Rational literally comes from **ratio**: any number that can settle down into a clean fraction of two integers $\\frac{p}{q}$ ($q \\ne 0$). Irrational numbers keep going forever with zero repeating pattern.',
    formalRule:
      'A **rational number** can be written as $\\frac{p}{q}$ where $p, q \\in \\mathbb{Z}$ and $q \\ne 0$ (including all terminating and recurring decimals). An **irrational number** cannot be written as $\\frac{p}{q}$; its decimal expansion is non-terminating and non-recurring.',
    keyTakeaway: 'Rational = can be written as $\\frac{p}{q}$ ($q \\ne 0$); Irrational = non-terminating, non-repeating decimal.',
    contrastExample:
      '$0.\\dot{3} = \\frac{1}{3}$ and $\\sqrt{16} = 4 = \\frac{4}{1}$ are **rational**; $\\pi$, $\\sqrt{2}$, and $1 + \\sqrt{5}$ are **irrational**.',
    commonMisconception:
      'Thinking recurring decimals like $0.\\dot{7}$ or square roots like $\\sqrt{9}$ are irrational just because they look endless or have a $\\sqrt{\\phantom{a}}$ symbol.',
    strategyTags: [
      'Check Ratio p/q',
      'Terminating or Recurring -> Rational',
      'Evaluate Exact Square Root First',
    ],
  },
  {
    id: 'cw-0580-1-7-zero-index',
    subject: '0580',
    chapterId: 1,
    topicId: '1.7',
    topicTitle: 'Indices I',
    kind: 'common-why',
    tier: 'Core',
    marks: 2,
    shortTitle: 'Why does $a^0 = 1$ (and not $0$)?',
    question: 'Why does any non-zero number raised to the power $0$ equal $1$ ($a^0 = 1$, $a \\ne 0$), rather than $0$?',
    intuition:
      'Each step down in exponent divides by the base $a$: $2^3=8 \\to 2^2=4 \\to 2^1=2 \\to 2^0 = 2 \\div 2 = 1$. Or by quotient law, dividing any non-zero value by itself leaves $1$.',
    formalRule:
      'Using the division index law for $a \\ne 0$: $a^0 = a^{n-n} = \\frac{a^n}{a^n} = 1$. Hence $a^0 = 1$ for every $a \\ne 0$.',
    keyTakeaway: '$a^0 = a^{n-n} = \\frac{a^n}{a^n} = 1$ for any $a \\ne 0$.',
    contrastExample:
      '$5^0 = 1$, $(-3)^0 = 1$, $(4x)^0 = 1$, while $4x^0 = 4 \\times 1 = 4$ (because the power $0$ only applies to $x$, not $4$).',
    commonMisconception:
      'Writing $5^0 = 0$ by confusing $5 \\times 0$ with $5^0$, or turning $3x^0$ into $1$ instead of $3 \\times 1 = 3$.',
    strategyTags: [
      'Use Division Index Law a^n / a^n',
      'Check Brackets vs Multiplier',
      'Pattern: Divide by Base Each Step',
    ],
  },
  {
    id: 'cw-0580-1-10-bounds',
    subject: '0580',
    chapterId: 1,
    topicId: '1.10',
    topicTitle: 'Limits of accuracy',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why use strict $<$ on the upper bound?',
    question: 'When a length is $12\\text{ cm}$ to the nearest cm, why is the error interval written $11.5 \\le L < 12.5$ with $<$ instead of $\\le$ on $12.5$?',
    intuition:
      'Because rounding rules round **.5 UP**: if the real length reached exactly $12.5\\text{ cm}$, it would round up to $13\\text{ cm}$, NOT $12\\text{ cm}$! Values just below $12.5$ like $12.4999\\dots$ round to $12$.',
    formalRule:
      'Under half-up rounding to step $\\Delta$, the rounded value $x_0$ corresponds to $x_0 - \\frac{\\Delta}{2} \\le x < x_0 + \\frac{\\Delta}{2}$. The lower bound is included ($\\le$), while the upper bound $x_0 + \\frac{\\Delta}{2}$ rounds to the next interval so it is strict ($<$).',
    keyTakeaway: 'Exactly $12.5$ rounds UP to $13$, so $L$ must be strictly less than $12.5$ ($11.5 \\le L < 12.5$).',
    contrastExample:
      'Yet when computing maximum possible area/perimeter in bounds arithmetic, you still substitute the **boundary value** $12.5$ itself.',
    commonMisconception:
      'Writing $11.5 \\le L \\le 12.4$ (missing $12.45$, $12.49$) or forgetting that $A \\div B$ max uses $\\frac{\\text{UB}(A)}{\\text{LB}(B)}$.',
    strategyTags: [
      'Half-Up Rounding Rule',
      'Lower Bound Included <=',
      'Upper Bound Strict <',
    ],
  },
  {
    id: 'cw-0580-1-18-surds',
    subject: '0580',
    chapterId: 1,
    topicId: '1.18',
    topicTitle: 'Surds',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why does $\\sqrt{2} + \\sqrt{3} \\ne \\sqrt{5}$?',
    question: 'Why can you simplify $\\sqrt{2} \\times \\sqrt{3} = \\sqrt{6}$, yet $\\sqrt{2} + \\sqrt{3} \\ne \\sqrt{5}$?',
    intuition:
      'Square roots are like algebra variables: $a \\times b$ combines into $ab$, whereas $x + y$ are unlike terms and cannot merge! Also check values: $\\sqrt{2}+\\sqrt{3} \\approx 1.41 + 1.73 = 3.14$, nowhere near $\\sqrt{5} \\approx 2.24$.',
    formalRule:
      'Because $(a + b)^2 = a^2 + 2ab + b^2 \\ne a^2 + b^2$, $\\sqrt{a} + \\sqrt{b} \\ne \\sqrt{a+b}$ for positive numbers. Only **like surds** with the same simplified radical part (e.g. $2\\sqrt{3} + 5\\sqrt{3} = 7\\sqrt{3}$) can be added.',
    keyTakeaway: 'Multiplication merges radicals ($\\sqrt{ab}$), whereas addition only combines identical simplified radicals ($2\\sqrt{3}+5\\sqrt{3}=7\\sqrt{3}$).',
    contrastExample:
      '$\\sqrt{12} + \\sqrt{27} = 2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}$ works ONLY after extracting square factors into like surds.',
    commonMisconception:
      'Adding numbers inside separate roots directly, or cancelling $2$ improperly across sums like $\\frac{4 + \\sqrt{2}}{2} = 2 + \\sqrt{2}$ (must divide both terms -> $2 + \\frac{\\sqrt{2}}{2}$).',
    strategyTags: [
      'Check Numerical Estimate',
      'Compare Like Terms (x + y)',
      'Simplify Square Factors First',
    ],
  },
  {
    id: 'cw-0580-1-6-divide-zero',
    subject: '0580',
    chapterId: 1,
    topicId: '1.6',
    topicTitle: 'The four operations',
    kind: 'common-why',
    tier: 'Core',
    marks: 2,
    shortTitle: 'Why can you NEVER divide by $0$ (and why is $(-)(-) = (+)$)?',
    question: 'Why is $\\frac{5}{0}$ undefined (impossible) whereas $\\frac{0}{5} = 0$, and why does $(-2) \\times (-3) = +6$?',
    intuition:
      'Division asks "how many $b$ fit into $a$?" ($\\frac{a}{b} = k \\iff b \\times k = a$). If $b=0$, then $0 \\times k = 5$ has **zero** solutions ($0 \\times k$ is ALWAYS $0$!), and $\\frac{0}{0}$ breaks because every number solves $0 \\times k = 0$. For negatives, $-(-3)$ flips direction twice on the number line back to positive $+$.',
    formalRule:
      'For $a \\ne 0$, $\\frac{a}{0}$ has no solution because $0 \\cdot k = 0 \\ne a$; $\\frac{0}{0}$ is **indeterminate** (not uniquely defined). By distributivity, $(-1)(1 + (-1)) = 0 \\implies -1 + (-1)(-1) = 0 \\implies (-1)(-1) = +1$, preserving consistent algebra.',
    keyTakeaway: '$\\frac{a}{0}$ is undefined because no $k$ solves $0 \\times k = a$ ($a \\ne 0$); subtracting a negative reverses direction twice into $+$.',
    contrastExample:
      '$\\frac{0}{8} = 0$ (valid: $8 \\times 0 = 0$), whereas $\\frac{8}{0}$ is **undefined**. For equations like $\\frac{3}{x-4}$, domain excludes $x = 4$ to prevent dividing by $0$.',
    commonMisconception:
      'Writing $\\frac{5}{0} = 0$ (confusing it with $\\frac{0}{5} = 0$) or turning $3 - (-4)$ into $3 - 4 = -1$.',
    strategyTags: [
      'Rewrite a / b = k <-> b * k = a',
      'Check Denominator Zero Exclusion',
      'Double Negative Flips Sign Back +',
    ],
  },
  {
    id: 'cw-0580-2-6-inequality-flip',
    subject: '0580',
    chapterId: 2,
    topicId: '2.6',
    topicTitle: 'Inequalities',
    kind: 'common-why',
    tier: 'Core',
    marks: 2,
    shortTitle: 'Why flip the inequality sign on $\\times / \\div$ negative?',
    question: 'Why MUST you reverse the inequality sign ($< \\to >$) when multiplying or dividing both sides by a negative number?',
    intuition:
      'Multiplying by $-1$ mirrors the entire number line across $0$: whichever number was further right (larger) ends up further left (more negative, smaller)! Look at $2 < 5$: multiply by $-1$ and $-2 > -5$.',
    formalRule:
      'If $a < b$ and $c < 0$, then $c(b - a) < 0 \\implies cb < ca$, which reverses the order to $ca > cb$. Addition/subtraction shifts the number line without flipping order.',
    keyTakeaway: 'Multiplying/dividing by a negative reflects the number line across $0$, reversing left-to-right order ($2 < 5$ becomes $-2 > -5$).',
    contrastExample:
      'Given $-3x > 12$: dividing by $-3$ gives $x < -4$ (test $x=-5$: $-3(-5) = 15 > 12$ true; test $x=0$: $0 > 12$ false).',
    commonMisconception:
      'Remembering to flip the sign only when dividing by negative, OR accidentally flipping it when just subtracting $3$ or dividing a negative numerator by a **positive** number (e.g. $2x > -10 \\implies x > -5$, no flip!).',
    strategyTags: [
      'Test Numerical Pair (2 < 5)',
      'Number Line Reflection Across 0',
      'Verify with a Test Point',
    ],
  },
  {
    id: 'cw-0580-2-5-zero-product',
    subject: '0580',
    chapterId: 2,
    topicId: '2.5',
    topicTitle: 'Equations',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why set quadratics equal to $0$ before factorising?',
    question: 'Why must a quadratic be rearranged to $ax^2 + bx + c = 0$ before setting factors equal to $0$, instead of writing $x(x - 3) = 4 \\implies x = 4$ or $x - 3 = 4$?',
    intuition:
      'Zero is uniquely special: the ONLY way two numbers multiply to give $0$ is if at least one of them IS $0$. For $4$, pairs could be $1\\times 4$, $2\\times 2$, $0.5\\times 8$, $\\frac{1}{3}\\times 12$ — infinitely many!',
    formalRule:
      'By the **Zero Product Property**, $AB = 0 \\iff A = 0 \\text{ or } B = 0$. No other constant $k \\ne 0$ restricts $A$ and $B$ to a finite set of factor values.',
    keyTakeaway: 'Only $AB = 0$ forces $A = 0$ or $B = 0$ (Zero Product Property); $AB = 4$ has infinitely many solutions.',
    contrastExample:
      '$x(x - 3) = 4 \\implies x^2 - 3x - 4 = 0 \\implies (x - 4)(x + 1) = 0 \\implies x = 4$ or $x = -1$ (check: $(-1)(-4)=4$, NOT $x=7$!).',
    commonMisconception:
      'Dividing both sides by $x$ in $x^2 = 5x$ (which silently destroys the $x = 0$ solution!) or solving factored equations set equal to a non-zero number.',
    strategyTags: [
      'Zero Product Property',
      'Expand -> Collect -> = 0',
      'Never Cancel Unknown x by Division',
    ],
  },
  {
    id: 'cw-0580-2-13-function',
    subject: '0580',
    chapterId: 2,
    topicId: '2.13',
    topicTitle: 'Functions',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'What is a function ($f(x)$)?',
    question: 'What is a function $f(x)$ in mathematics, and what does the notation $f^{-1}(x)$ actually represent?',
    intuition:
      'Picture a reliable machine (or vending machine button): every valid input button $x$ gives **exactly one predictable output** $f(x)$. The inverse $f^{-1}(x)$ is the undo button that maps each output back to its original input.',
    formalRule:
      'A **function** $f$ is a rule assigning **exactly one output value** $f(x)$ (in the range) to each valid input $x$ (in the domain). Its inverse $f^{-1}$ satisfies $f^{-1}(f(x)) = x$ and is obtained algebraically by setting $y = f(x)$, swapping $x$ and $y$, and making $y$ the subject.',
    keyTakeaway: 'A function maps every valid input $x$ to a **unique single output** $f(x)$; $f^{-1}$ undoes $f$ back to $x$.',
    contrastExample:
      '$f(x) = x^2$ is a valid function (one output per $x$). The circle $x^2 + y^2 = 25$ is NOT a function of $x$ because $x = 3$ produces two outputs $y = 4$ and $y = -4$. Also note $f^{-1}(x) \\ne \\frac{1}{f(x)}$.',
    commonMisconception:
      'Confusing $f^{-1}(x)$ (inverse function) with $[f(x)]^{-1} = \\frac{1}{f(x)}$ (reciprocal), or applying $fg(x)$ left-to-right ($f$ first) instead of right-to-left ($g$ first: $f(g(x))$).',
    strategyTags: [
      'Unique Output Per Input',
      'Domain = Allowed Inputs',
      'f^-1 Undoes f (Not 1/f)',
    ],
  },
  {
    id: 'cw-0580-2-12-differentiation',
    subject: '0580',
    chapterId: 2,
    topicId: '2.12',
    topicTitle: 'Differentiation',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'What is differentiation ($\\frac{dy}{dx}$)?',
    question: 'What does $\\frac{dy}{dx}$ actually tell you about a curve $y = f(x)$, and why must $\\frac{dy}{dx} = 0$ at a turning point?',
    intuition:
      'A straight line has the same steepness everywhere, whereas a curve bends — its steepness changes at every single $x$. $\\frac{dy}{dx}$ is the **gradient formula** giving the exact slope of the tangent line right at any point $x$. At the very top of a hill (maximum) or bottom of a valley (minimum), the slope pauses flat at $0$ before turning!',
    formalRule:
      'The **derivative** $\\frac{dy}{dx}$ measures the instantaneous rate of change of $y$ with respect to $x$, equal to the **gradient of the tangent** to $y = f(x)$ at $x$. At a stationary (turning) point, $\\frac{dy}{dx} = 0$.',
    keyTakeaway: '$\\frac{dy}{dx}$ is the gradient of the curve (tangent slope) at any point $x$; turning points occur where $\\frac{dy}{dx} = 0$.',
    contrastExample:
      'For $y = x^2 - 6x$, $\\frac{dy}{dx} = 2x - 6$. At $x = 5$, tangent gradient is $4$; at $x = 3$, $\\frac{dy}{dx} = 0$ gives the minimum turning point $(3, -9)$.',
    commonMisconception:
      'Confusing the **equation of the tangent** (which needs $y - y_1 = m(x - x_1)$) with $\\frac{dy}{dx}$ itself (which only gives the gradient $m$), or forgetting $\\frac{d}{dx}(\\text{constant}) = 0$.',
    strategyTags: [
      'dy/dx = Gradient of Tangent',
      'Turning Point -> Set dy/dx = 0',
      'Distinguish Slope Number vs Tangent Line',
    ],
  },
  {
    id: 'cw-0580-3-7-perp',
    subject: '0580',
    chapterId: 3,
    topicId: '3.7',
    topicTitle: 'Perpendicular lines',
    kind: 'common-why',
    tier: 'Core',
    marks: 3,
    shortTitle: 'Why is $m_1 \\times m_2 = -1$ for perpendicular lines?',
    question: 'Why does rotating a line by $90^\\circ$ give the negative reciprocal gradient $m_1 \\times m_2 = -1$ (and why does a vertical line have an undefined gradient)?',
    intuition:
      'If a right-angled step triangle moves $+a$ right and $+b$ up (gradient $\\frac{b}{a}$), rotating the page $90^\\circ$ makes it move $-b$ horizontally and $+a$ vertically — swapping rise and run AND flipping one sign ($-\\frac{a}{b}$).',
    formalRule:
      'Rotating vector $\\binom{a}{b}$ by $90^\\circ$ anticlockwise gives $\\binom{-b}{a}$. Thus $m_1 = \\frac{b}{a}$ and $m_2 = \\frac{a}{-b} = -\\frac{a}{b}$, so $m_1 m_2 = -1$. For vertical lines, run $= 0$, so $\\frac{\\text{rise}}{0}$ is **undefined**.',
    keyTakeaway: 'A $90^\\circ$ rotation swaps rise and run and flips one sign: $\\frac{b}{a} \\to -\\frac{a}{b}$, giving $m_1 m_2 = -1$.',
    contrastExample:
      'Line $y = \\frac{2}{3}x + 1$ has $m_1 = \\frac{2}{3}$, so any perpendicular line has $m_2 = -\\frac{3}{2}$. Horizontal ($m=0$) is perpendicular to vertical (undefined $m$).',
    commonMisconception:
      'Taking only the reciprocal $\\frac{3}{2}$ (forgetting the negative sign!) or reading $m$ directly from $3x + 2y = 6$ before isolating $y$.',
    strategyTags: [
      '90-Degree Triangle Rotation',
      'Swap Rise & Run + Flip Sign',
      'Division by Zero -> Undefined Gradient',
    ],
  },
  {
    id: 'cw-0580-4-3-bearings',
    subject: '0580',
    chapterId: 4,
    topicId: '4.3',
    topicTitle: 'Scale drawings and bearings',
    kind: 'common-why',
    tier: 'Core',
    marks: 2,
    shortTitle: 'Why are bearings 3-figure clockwise from North?',
    question: 'Why must bearings always be measured **clockwise from North** using 3 digits, and why does the back bearing differ by $180^\\circ$?',
    intuition:
      'Navigation requires one universal zero-line (North) and turn direction so pilots and ships never confuse $045^\\circ$ with $315^\\circ$. Parallel North arrows create co-interior angles summing to $180^\\circ$ between $A$ and $B$.',
    formalRule:
      'Bearing of $B$ from $A$ starts at the North line **through** $A$, rotates clockwise ($000^\\circ$–$360^\\circ$), padded to 3 digits. Since North lines at $A$ and $B$ are parallel, co-interior angles sum to $180^\\circ$, so $\\text{Back Bearing} = \\theta \\pm 180^\\circ$.',
    keyTakeaway: 'North lines are parallel -> co-interior angles give $180^\\circ - \\theta$, leaving clockwise reflex turn $\\theta + 180^\\circ$ (or $\\theta - 180^\\circ$).',
    contrastExample:
      'If $B$ from $A$ is $072^\\circ$, North co-interior angle at $B$ is $180^\\circ - 72^\\circ = 108^\\circ$ anticlockwise from North, so clockwise from North is $360^\\circ - 108^\\circ = 252^\\circ = 072^\\circ + 180^\\circ$.',
    commonMisconception:
      'Drawing the North arrow at the wrong letter (read "**from** $A$" carefully!) or writing $72^\\circ$ instead of $072^\\circ$.',
    strategyTags: [
      'Parallel North Lines',
      'Co-Interior Angles Sum to 180°',
      'Always Start at "From" Point',
    ],
  },
  {
    id: 'cw-0580-5-4-scale',
    subject: '0580',
    chapterId: 5,
    topicId: '5.4',
    topicTitle: 'Surface area and volume',
    kind: 'common-why',
    tier: 'Core',
    marks: 2,
    shortTitle: 'Why do similar areas scale by $k^2$ and volumes by $k^3$?',
    question: 'If all lengths of a 3D solid are doubled ($k = 2$), why does its surface area multiply by $4$ ($k^2$) and its volume multiply by $8$ ($k^3$)?',
    intuition:
      'Area measures 2 perpendicular dimensions ($\\text{length} \\times \\text{width}$), so doubling both gives $2 \\times 2 = 4$ squares. Volume measures 3 dimensions ($l \\times w \\times h$), giving $2 \\times 2 \\times 2 = 8$ cubes.',
    formalRule:
      'For geometrically similar shapes with linear scale factor $k = \\frac{L_2}{L_1}$: every length scales by $k$, every **area** scales by $k^2$, and every **volume** (and uniform-density **mass**) scales by $k^3$.',
    keyTakeaway: '1D lengths $\\times k$, 2D areas $\\times k^2$, 3D volumes/masses $\\times k^3$.',
    contrastExample:
      'Note: scale factors work in **3D similarity** — e.g. if a smaller cone has volume $24\\text{ cm}^3$ and larger similar cone has $k = 1.5$, new volume $= 24 \\times 1.5^3 = 81\\text{ cm}^3$.',
    commonMisconception:
      'Multiplying area or volume directly by $k$ (only works for lengths!), or forgetting to take the **cube root** $\\sqrt[3]{\\frac{V_2}{V_1}}$ before squaring for area.',
    strategyTags: [
      'Count Dimensions: 1D vs 2D vs 3D',
      'Extract Linear Ratio k First',
      'Cube Root Volume -> Square for Area',
    ],
  },
  {
    id: 'cw-0580-6-4-trig-two-sols',
    subject: '0580',
    chapterId: 6,
    topicId: '6.4',
    topicTitle: 'Trigonometric functions',
    kind: 'common-why',
    tier: 'Extended',
    marks: 3,
    shortTitle: 'Why does $\\sin x = 0.5$ have TWO angles in $0^\\circ \\le x \\le 360^\\circ$?',
    question: 'Why do equations like $\\sin x = 0.5$ usually produce TWO solutions in $0^\\circ \\le x \\le 360^\\circ$, even though a calculator only prints one?',
    intuition:
      'On a unit circle, $\\sin x$ is the **vertical height** $y$. A horizontal line at height $y = 0.5$ slices the circle TWICE — once in Quadrant 1 ($30^\\circ$) and once at the symmetric height in Quadrant 2 ($180^\\circ - 30^\\circ = 150^\\circ$)!',
    formalRule:
      'Trigonometric functions are periodic and symmetric across the four quadrants (**ASTC**). Calculators return only the single **principal angle**; you must use the acute reference angle $\\alpha$ in all quadrants matching the sign ($\\sin$ positive in Q1 & Q2; $\\cos$ in Q1 & Q4; $\\tan$ in Q1 & Q3).',
    keyTakeaway: 'A horizontal line $y = k$ intersects a unit circle / trig wave twice per $360^\\circ$ cycle (ASTC symmetry).',
    contrastExample:
      '$\\sin x = 0.5 \\implies x = 30^\\circ, 150^\\circ$; whereas $\\cos x = -0.5$ (negative in Q2 & Q3) with $\\alpha = 60^\\circ$ gives $x = 120^\\circ, 240^\\circ$.',
    commonMisconception:
      'Stopping after the calculator output ($30^\\circ$), or inserting a negative angle directly into $180^\\circ + \\alpha$ instead of using the positive acute reference angle $\\alpha$.',
    strategyTags: [
      'Unit Circle Height (sin) / x-Coord (cos)',
      'ASTC Two Matching Quadrants',
      'Positive Acute Reference Angle First',
    ],
  },
  {
    id: 'cw-0580-7-4-vector-collinear',
    subject: '0580',
    chapterId: 7,
    topicId: '7.4',
    topicTitle: 'Vector geometry',
    kind: 'common-why',
    tier: 'Extended',
    marks: 3,
    shortTitle: 'Parallel vs Collinear vs Trapezium in Vectors',
    question: 'Why does $\\overrightarrow{AB} = k\\,\\overrightarrow{CD}$ prove a trapezium (parallel), whereas $\\overrightarrow{PQ} = k\\,\\overrightarrow{PR}$ proves collinearity?',
    intuition:
      'Two free vectors can point in the exact same direction ($\\mathbf{u} = k\\mathbf{v}$) like opposite railway tracks (**parallel**, forming a trapezium if lengths differ!). To lie on the **exact same straight line** (**collinear**), they must ALSO share a hinge point ($P$).',
    formalRule:
      'If $\\overrightarrow{AB} = k\\,\\overrightarrow{CD}$ ($k \\ne 0$) with no shared vertex, $AB \\parallel CD$ (for a quadrilateral, one pair of opposite parallel sides proves it is a **trapezium**, and $k=1$ proves a **parallelogram**). For **collinearity** of $P, Q, R$, state BOTH: (1) $\\overrightarrow{PQ} = k\\,\\overrightarrow{PR}$ (parallel) AND (2) $P$ **is a common point**.',
    keyTakeaway: 'Scalar multiple alone = parallel (trapezium if unequal, parallelogram if $k=1$); scalar multiple + shared point = collinear.',
    contrastExample:
      'Showing $\\overrightarrow{AB} = 2\\,\\overrightarrow{OC}$ proves $AB \\parallel OC$ with $AB = 2\\,OC$ -> $OABC$ is a trapezium (NOT a parallelogram because lengths differ).',
    commonMisconception:
      'Omitting the mandatory phrase "**...and point P is common**" on a 1-mark "show that P, Q, R lie on a straight line" question (examiners withhold the final A1/B1 mark!).',
    strategyTags: [
      'Factor Scalar Multiple k',
      'Check Shared Hinge Point',
      'Compare Lengths: k=1 Parallelogram vs Trapezium',
    ],
  },
  {
    id: 'cw-0580-8-3-prob',
    subject: '0580',
    chapterId: 8,
    topicId: '8.3',
    topicTitle: 'Probability of combined events',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'What is Mutually Exclusive vs Independent?',
    question: 'What is the difference between **mutually exclusive** events and **independent** events, and why do their probability laws differ?',
    intuition:
      'Mutually exclusive means two outcomes **cannot happen at the same time** (no Venn overlap, e.g. rolling a 2 vs rolling a 5 on one die). Independent means knowing $A$ happened **does not change the odds** of $B$ (e.g. rolling a die and tossing a coin).',
    formalRule:
      '**Mutually exclusive**: $P(A \\cap B) = 0$, so $P(A \\cup B) = P(A) + P(B)$. **Independent**: $P(A \\mid B) = P(A)$ and $P(A \\cap B) = P(A) \\times P(B)$. Two events with non-zero probabilities CANNOT be both mutually exclusive and independent.',
    keyTakeaway: 'Mutually exclusive = zero overlap ($P(A\\cap B)=0$); Independent = separate odds ($P(A\\cap B)=P(A)P(B)$).',
    contrastExample:
      'Drawing 1 card from a bag **without replacement** makes the 2nd draw **dependent** (not independent), because the denominator decreases from $N$ to $N-1$.',
    commonMisconception:
      'Multiplying $P(A) \\times P(B)$ blindly when draws are without replacement, or forgetting to subtract $P(A \\cap B)$ on overlapping Venn sets.',
    strategyTags: [
      'Check Venn Overlap vs Influence',
      'Addition Law (OR) vs Multiplication (AND)',
      'Adjust Denominator Without Replacement',
    ],
  },
  {
    id: 'cw-0580-9-7-histogram',
    subject: '0580',
    chapterId: 9,
    topicId: '9.7',
    topicTitle: 'Histograms',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why do histograms plot Frequency Density instead of Frequency?',
    question: 'Why must a histogram with unequal class widths plot **Frequency Density** ($\\frac{\\text{Frequency}}{\\text{Class Width}}$) on the vertical axis instead of raw Frequency?',
    intuition:
      'Your eyes judge a bar by its **AREA**, not just its height! If one class is twice as wide ($20$ vs $10$) and has the same frequency, making its height the same would visually look twice as huge and misleading.',
    formalRule:
      'In a histogram, **area of bar** $\\propto$ **frequency** ($\\text{Area} = \\text{Class Width} \\times \\text{Frequency Density}$). Dividing frequency by class width ensures every 1-unit horizontal slice faithfully represents frequency density per unit.',
    keyTakeaway: 'Area represents frequency ($\\text{FD} = \\frac{\\text{Freq}}{\\text{Width}}$), keeping bars visually fair when class widths vary.',
    contrastExample:
      'A bar spanning $20 \\le x < 50$ (width $30$) with $15$ items has $\\text{FD} = \\frac{15}{30} = 0.5$, shorter than a narrow bar $10 \\le x < 15$ (width $5$) with $10$ items ($\\text{FD} = 2.0$).',
    commonMisconception:
      'Plotting raw frequency vertically on unequal class intervals or forgetting continuous $0.5$ boundary adjustments (e.g. ages $10$–$19, 20$–$29 \\implies 9.5$–$19.5$, width $10$, NOT $9$!).',
    strategyTags: [
      'Area = Frequency Principle',
      'Check Continuous Gaps (±0.5)',
      'Divide Frequency by Width',
    ],
  },
];

export const CONCEPTUAL_QUESTIONS_0606: ConceptualQuestionItem[] = [
  {
    id: 'cw-0606-1-1-function',
    subject: '0606',
    chapterId: 1,
    topicId: '1.1',
    topicTitle: 'Function notation, domain and range',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 3,
    shortTitle: 'What is a function & what is domain vs range?',
    question: 'What is a function $f : x \\mapsto f(x)$, why is the vertical line test true, and how do **domain** and **range** differ?',
    intuition:
      'Think of a function as a strict mapping machine: every legal input $x$ you feed in (**domain**) leaves through **at most one single exit pipe** $f(x)$ (**range**). Two different inputs may share an output, but one input can NEVER split into two outputs!',
    formalRule:
      'A **function** maps each element $x$ of its **domain** (set of allowed inputs) to a **unique** output $f(x)$ in its **range** (set of actual outputs produced). Only **one-one** or **many-one** mappings are functions; **one-many** mappings fail the vertical line test and are NOT functions.',
    keyTakeaway: 'Every input $x$ in the domain maps to **exactly one** output $f(x)$ (one-one or many-one only).',
    contrastExample:
      '$y = x^2$ ($x \\in \\mathbb{R}$) IS a function (many-one: $x = \\pm 3$ both map to $9$). $y = \\pm\\sqrt{x}$ is NOT a function unless restricted to $+\\sqrt{x}$. Vertical line $x=4$ cutting twice proves not a function.',
    commonMisconception:
      'Saying "all inputs have different outputs" (that is only **one-one**, not general functions!) or giving the domain instead of the range (or writing $x$ instead of $f(x)$ in range inequalities).',
    strategyTags: [
      'One-One & Many-One Allowed',
      'Vertical Line Test (<=1 Hit)',
      'Use f(x) or y for Range',
    ],
  },
  {
    id: 'cw-0606-1-2-inverse-one-one',
    subject: '0606',
    chapterId: 1,
    topicId: '1.2',
    topicTitle: 'One-one functions & inverse functions',
    kind: 'common-why',
    tier: 'Extended',
    marks: 3,
    shortTitle: 'Why must $f$ be one-one to have an inverse $f^{-1}$?',
    question: 'Why does an inverse function $f^{-1}$ ONLY exist if $f$ is **one-one**, and why do we sometimes restrict a quadratic domain like $x \\ge 3$?',
    intuition:
      'Suppose $f(x) = (x-3)^2$. Both $x = 1$ and $x = 5$ give output $4$. If someone asks for the undo machine $f^{-1}(4)$, which way should it go: $1$ or $5$? A function cannot give two answers! Restricting $x \\ge 3$ throws away the left branch so reversing becomes unambiguous.',
    formalRule:
      'Reversing a many-one mapping creates a **one-many** mapping, which is not a function. Therefore $f^{-1}$ exists **if and only if** $f$ is **one-one** (horizontal line test cuts the graph at most once). Moreover, $\\text{Domain}(f^{-1}) = \\text{Range}(f)$ and $\\text{Range}(f^{-1}) = \\text{Domain}(f)$.',
    keyTakeaway: 'Reversing a many-one function turns it into a forbidden one-many relation; restricting at the vertex makes $f$ one-one.',
    contrastExample:
      'For $f(x) = (x-3)^2 + 2$, $f$ has no inverse on $\\mathbb{R}$. With $x \\ge 3$, $f$ is one-one, $\\text{Range}(f)$ is $y \\ge 2$, and $f^{-1}(x) = 3 + \\sqrt{x-2}$ (positive root chosen because $\\text{Range}(f^{-1}) = x \\ge 3$) for $x \\ge 2$.',
    commonMisconception:
      'Choosing the wrong $\\pm\\sqrt{\\cdot}$ sign when finding the inverse of a restricted quadratic, or forgetting to swap domain and range.',
    strategyTags: [
      'Many-One Reversed = One-Many (Illegal)',
      'Cut Domain at Vertex / Turning Point',
      'Check Range(f) = Domain(f^-1)',
    ],
  },
  {
    id: 'cw-0606-1-3-composite',
    subject: '0606',
    chapterId: 1,
    topicId: '1.3',
    topicTitle: 'Composite functions & restricted domains',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why might composite $gf(x)$ NOT exist even if $g$ and $f$ do?',
    question: 'Why is the condition $\\text{Range}(f) \\subseteq \\text{Domain}(g)$ required for the composite function $gf(x)$ to exist?',
    intuition:
      'Think of a 2-stage factory: $f$ finishes step 1 and hands its output straight to machine $g$. If $f$ outputs negative numbers while $g(x) = \\ln x$ or $\\sqrt{x}$ rejects negatives, machine $g$ jams!',
    formalRule:
      'Since $gf(x) = g(f(x))$, every output produced by $f$ becomes an input into $g$. Thus $gf$ is defined on a domain $D$ if and only if $f(x) \\in \\text{Domain}(g)$ for all $x \\in D$, i.e., **Range of** $f \\subseteq$ **Domain of** $g$.',
    keyTakeaway: '$g$ eats the outputs of $f$, so $\\text{Range}(f)$ must fit completely inside $\\text{Domain}(g)$.',
    contrastExample:
      'If $f(x) = x - 5$ ($x \\ge 2$) and $g(x) = \\sqrt{x}$ ($x \\ge 0$), $gf$ does NOT exist because $f(2) = -3 \\notin \\text{Domain}(g)$. Restricting $f$ to $x \\ge 5$ fixes it.',
    commonMisconception:
      'Testing $\\text{Range}(g) \\subseteq \\text{Domain}(f)$ backwards (checking the wrong order of composition).',
    strategyTags: [
      'Inside Function First: g(f(x))',
      'Range(f) Inside Domain(g)',
      'Find Exclusion Bounds',
    ],
  },
  {
    id: 'cw-0606-2-2-discriminant',
    subject: '0606',
    chapterId: 2,
    topicId: '2.2',
    topicTitle: 'Discriminant b² − 4ac & line–curve intersections',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 3,
    shortTitle: 'What is the discriminant $\\Delta = b^2 - 4ac$?',
    question: 'What is the discriminant $b^2 - 4ac$ actually measuring geometrically and algebraically in $ax^2 + bx + c = 0$?',
    intuition:
      'Inside the quadratic formula $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$, $\\Delta = b^2 - 4ac$ sits under the square root. It tells you how far apart the two solutions are! Positive means split apart into 2 intersections; zero collapses both roots together into 1 tangent touch; negative puts you inside $\\sqrt{\\text{neg}}$ (no real hits!).',
    formalRule:
      'For quadratic $ax^2 + bx + c = 0$ ($a\\ne 0$): $\\Delta > 0$ gives **2 real distinct roots** (curve crosses line twice); $\\Delta = 0$ gives **1 repeated real root** (line is **tangent** to curve); $\\Delta < 0$ gives **no real roots** (line does **not meet** curve).',
    keyTakeaway: '$\\Delta > 0$ = 2 distinct crossings; $\\Delta = 0$ = 1 repeated tangent touch; $\\Delta < 0$ = 0 real hits.',
    contrastExample:
      '"Meets at least once / has real roots" means **two** cases combined: $\\Delta \\ge 0$ (NOT strictly $> 0$!). "Always positive" for $ax^2+bx+c > 0$ needs BOTH $a > 0$ AND $\\Delta < 0$.',
    commonMisconception:
      'Using $\\Delta > 0$ instead of $\\Delta \\ge 0$ for "has real roots", or flipping signs on $\\Delta < 0$ when solving the resulting quadratic inequality for $k$.',
    strategyTags: [
      'Equate Line & Curve -> = 0',
      'Match Phrase: Tangent (=0) vs Real (>=0) vs Miss (<0)',
      'Solve k-Inequality via Sketch',
    ],
  },
  {
    id: 'cw-0606-3-1-remainder',
    subject: '0606',
    chapterId: 3,
    topicId: '3.1',
    topicTitle: 'Remainder theorem & Factor theorem',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why does substituting $x = \\frac{b}{a}$ give the Remainder?',
    question: 'Why does evaluating $f\\!\\left(\\frac{b}{a}\\right)$ immediately give the remainder when polynomial $f(x)$ is divided by $(ax - b)$?',
    intuition:
      'Every division writes $\\text{Dividend} = \\text{Divisor} \\times \\text{Quotient} + \\text{Remainder}$. Choosing the magic $x$ that turns the Divisor $(ax - b)$ to **zero** wipes out the messy Quotient completely, leaving ONLY the Remainder!',
    formalRule:
      'Write $f(x) = (ax - b)Q(x) + R$ where $R$ is a constant (degree $< 1$). Substituting $x = \\frac{b}{a}$ makes $(ax - b) = 0$, so $f\\!\\left(\\frac{b}{a}\\right) = 0 \\cdot Q\\!\\left(\\frac{b}{a}\\right) + R = R$. If $R = 0$, $(ax - b)$ is a factor (**Factor Theorem**).',
    keyTakeaway: 'Setting $(ax - b) = 0$ annihilates the Quotient $Q(x)$ in $f(x) = (ax - b)Q(x) + R$, leaving $R$.',
    contrastExample:
      'Dividing $f(x) = 2x^3 - 3x + 4$ by $(2x - 1)$ sets $2x - 1 = 0 \\implies x = \\frac{1}{2}$, so $R = f(\\frac{1}{2}) = \\frac{1}{4} - \\frac{3}{2} + 4 = \\frac{11}{4}$.',
    commonMisconception:
      'Substituting $x = -b$ instead of $x = +\\frac{b}{a}$ (wrong sign or forgetting to divide by coefficient $a$), or forgetting to check if a quadratic factor $Q(x)$ still factorises further.',
    strategyTags: [
      'Write f(x) = (ax - b)Q(x) + R',
      'Set Divisor = 0 for Root x',
      'R = 0 -> Factor Theorem',
    ],
  },
  {
    id: 'cw-0606-6-1-log-domain',
    subject: '0606',
    chapterId: 6,
    topicId: '6.1',
    topicTitle: 'Exponential & logarithmic functions, graphs & asymptotes',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 3,
    shortTitle: 'What is a logarithm & why must $x > 0$?',
    question: 'What is a logarithm $\\log_a x$, and why is $\\log_a x$ undefined whenever $x \\le 0$?',
    intuition:
      'A logarithm is simply the **inverse question to an exponent**: "$\\log_a x$ asks: **what power** do I raise positive base $a$ to in order to get $x$?" Since a positive base $a > 0$ raised to any real power is ALWAYS strictly positive ($a^y > 0$), $x$ can NEVER reach $0$ or a negative number!',
    formalRule:
      'For $a > 0, a \\ne 1$: $y = \\log_a x \\iff a^y = x$. Because $a^y > 0$ for all real $y$, the domain of $y = \\log_a x$ is strictly $x > 0$, with vertical asymptote at $x = 0$ and invariant $x$-intercept $(1, 0)$ (since $a^0 = 1 \\iff \\log_a 1 = 0$).',
    keyTakeaway: '$y = \\log_a x$ means $a^y = x$; since $a^y > 0$ for all real $y$, $x$ must be strictly positive ($x > 0$).',
    contrastExample:
      'When solving $\\log_2(x - 1) + \\log_2(x - 3) = 3 \\implies x = 5$ or $x = -1$, you MUST reject $x = -1$ because $\\log_2(-2)$ is undefined!',
    commonMisconception:
      'Keeping negative/extraneous quadratic roots when solving log equations, or splitting $\\log(A + B)$ into $\\log A + \\log B$ (false! Only multiplication $\\log(AB)$ splits into sum!).',
    strategyTags: [
      'Convert y = log_a(x) <-> a^y = x',
      'Check Strict Domain x > 0',
      'Reject Extraneous Log Roots',
    ],
  },
  {
    id: 'cw-0606-9-1-radian',
    subject: '0606',
    chapterId: 9,
    topicId: '9.1',
    topicTitle: 'Radian measure & arc length s = rθ',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'What is a radian & why does $s = r\\theta$ require radians?',
    question: 'What is $1$ radian geometrically, and why do formulas like $s = r\\theta$, $A = \\frac{1}{2}r^2\\theta$, and $\\frac{d}{dx}(\\sin x) = \\cos x$ fail in degrees?',
    intuition:
      '$1$ radian is the angle formed when you bend a string of length **1 radius** around the rim of a circle! Because a full circle circumference is $2\\pi r$, there are $2\\pi$ radii in a circle ($360^\\circ = 2\\pi\\text{ rad}$), making arc length literally "how many radii $\\theta$ you walked": $r \\times \\theta$.',
    formalRule:
      'One **radian** is the angle subtended at the centre by an arc equal in length to the radius ($\\theta = \\frac{s}{r}$). Thus $s = r\\theta$ and $A = \\frac{1}{2}r^2\\theta$ are **exact ratios** with no artificial $\\frac{\\pi}{180}$ scaling factor — and only in radians is $\\lim_{h\\to 0}\\frac{\\sin h}{h} = 1$, making $\\frac{d}{dx}(\\sin x) = \\cos x$.',
    keyTakeaway: '$\\theta\\text{ rad} = \\frac{s}{r}$ measures angle directly in radius-lengths, making $s = r\\theta$ and trig derivatives exact without scaling constants.',
    contrastExample:
      'With $r=5\\text{ cm}, \\theta=0.8\\text{ rad}$: $s = 5(0.8) = 4\\text{ cm}$. If you accidentally set $\\theta=45^\\circ$ into $r\\theta$, you would get $225\\text{ cm}$ instead of $\\frac{5\\pi}{4} \\approx 3.93\\text{ cm}$!',
    commonMisconception:
      'Leaving calculator in DEG mode during calculus/circular measure questions, or converting answers in radians prematurely instead of giving exact $\\pi$ multiples.',
    strategyTags: [
      'Arc / Radius = Radians',
      'Full Turn = 2π Radians = 360°',
      'Calculus Requires RAD Mode',
    ],
  },
  {
    id: 'cw-0606-10-3-trig-proof',
    subject: '0606',
    chapterId: 10,
    topicId: '10.3',
    topicTitle: 'Trigonometric identities & algebraic proofs',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why must trig "Prove / Show that" keep LHS and RHS separate?',
    question: 'Why do Cambridge mark schemes deduct marks if you cross-multiply both sides ($\\text{LHS} = \\text{RHS}$) inside a trig identity proof?',
    intuition:
      'If you start by assuming $\\text{LHS} = \\text{RHS}$ and cancel everything down to $1 = 1$, you assumed the very thing you were asked to prove! Also a non-reversible step (like squaring both sides or multiplying by $0$) could turn a false statement into $0 = 0$.',
    formalRule:
      'In a valid algebraic proof of $A \\equiv B$, start with **one side only** (usually the more complex side, LHS) and transform it strictly via valid identities ($\\tan\\theta \\equiv \\frac{\\sin\\theta}{\\cos\\theta}$, $\\sin^2\\theta + \\cos^2\\theta \\equiv 1$) step-by-step until it equals the other side (RHS).',
    keyTakeaway: 'Never cross-multiply across $=$ in a proof; start from ONE side (LHS) and algebraically reach the other (RHS).',
    contrastExample:
      'To prove $\\frac{\\sin x}{1-\\cos x} + \\frac{\\sin x}{1+\\cos x} \\equiv 2\\csc x$, combine the two LHS fractions over common denominator $1 - \\cos^2 x = \\sin^2 x$ without touching the RHS.',
    commonMisconception:
      'Treating a "Prove that $\\dots$" question like an equation-solving problem (multiplying both sides across $=$ or testing one angle like $x = 30^\\circ$).',
    strategyTags: [
      'Start From Complex Side Only',
      'Convert sec/cosec/cot/tan to sin & cos',
      'Never Cross-Multiply Across =',
    ],
  },
  {
    id: 'cw-0606-11-1-perm-comb',
    subject: '0606',
    chapterId: 11,
    topicId: '11.1',
    topicTitle: 'Counting principles, factorials & permutations (ⁿPᵣ)',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'What is the difference between ${}^nP_r$ and ${}^nC_r$?',
    question: 'What is the exact difference between a Permutation (${}^nP_r$) and a Combination (${}^nC_r$), and why does ${}^nC_r = \\frac{{}^nP_r}{r!}$?',
    intuition:
      '**P**ermutation cares about **P**osition/order (picking 1st, 2nd, 3rd medal winners from 10 runners). **C**ombination only forms a **C**ommittee/team where roles are identical — dividing by $r!$ removes the $r!$ ways the same chosen group can shuffle chairs.',
    formalRule:
      '${}^nP_r = \\frac{n!}{(n-r)!}$ counts ordered **arrangements** of $r$ distinct items chosen from $n$. ${}^nC_r = \\frac{n!}{r!(n-r)!}$ counts unordered **selections** (subsets), dividing out the $r!$ internal orderings of each group.',
    keyTakeaway: 'Order matters -> Permutation ${}^nP_r$; group/selection order ignores shuffling -> Combination ${}^nC_r = {}^nP_r \\div r!$.',
    contrastExample:
      'Choosing 3 committee members from 8: ${}^8C_3 = 56$. Choosing President, Secretary, Treasurer from 8: ${}^8P_3 = 336 = 56 \\times 3!$.',
    commonMisconception:
      'Multiplying ${}^nC_r$ by $r!$ twice when arranging grouped blocks (the "glue together" method), or missing complementary counting ($\\text{Total} - \\text{Forbidden}$) on "at least one" questions.',
    strategyTags: [
      'Ask: Does Swapping Roles Change Result?',
      'Order Matters -> P | Committee -> C',
      'Divide by r! to Remove Duplicate Shuffles',
    ],
  },
  {
    id: 'cw-0606-12-3-gp-inf',
    subject: '0606',
    chapterId: 12,
    topicId: '12.3',
    topicTitle: 'Geometric progressions (GP), convergence & sum to infinity',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why does Sum to Infinity require $|r| < 1$?',
    question: 'Why does a Geometric Progression only have a finite Sum to Infinity $S_\\infty = \\frac{a}{1-r}$ when $|r| < 1$ (i.e. $-1 < r < 1$)?',
    intuition:
      'In $S_n = \\frac{a(1 - r^n)}{1 - r}$, look at $r^n$ as $n \\to \\infty$. Only numbers strictly between $-1$ and $1$ shrink toward $0$ when raised to higher powers (e.g. $0.5^{100} \\approx 0$). If $|r| \\ge 1$, terms grow or bounce forever and never settle!',
    formalRule:
      'For $S_n = \\frac{a(1 - r^n)}{1 - r}$: as $n \\to \\infty$, $r^n \\to 0$ **if and only if** $|r| < 1$, yielding $S_\\infty = \\frac{a}{1-r}$. When $r = 1$, $S_n = na$ diverges; when $|r| > 1$ or $r = -1$, $r^n$ fails to converge to $0$.',
    keyTakeaway: 'As $n \\to \\infty$, $r^n \\to 0$ strictly when $-1 < r < 1$, collapsing $\\frac{a(1-r^n)}{1-r}$ to $\\frac{a}{1-r}$.',
    contrastExample:
      'If $r = -0.4$, $S_\\infty$ EXISTS ($|{-0.4}| < 1$); if $r = -1.2$ or $r = 1$, sum to infinity does NOT exist.',
    commonMisconception:
      'Writing $r < 1$ (forgetting $-1 < r$, so e.g. $r = -2$ satisfies $r < 1$ yet diverges!) or applying $S_\\infty$ before checking $|r| < 1$.',
    strategyTags: [
      'Inspect r^n as n -> Infinity',
      'Strict Bound -1 < r < 1 (Not r < 1!)',
      'Verify Alternating Negative r',
    ],
  },
  {
    id: 'cw-0606-14-5-plus-c',
    subject: '0606',
    chapterId: 14,
    topicId: '14.5',
    topicTitle: 'Indefinite integration & finding the constant +c',
    kind: 'common-why',
    tier: 'Extended',
    marks: 2,
    shortTitle: 'Why add $+c$ in indefinite integrals (and why does it cancel in definite)?',
    question: 'Why MUST you add $+c$ to every indefinite integral, why does $+c$ disappear inside definite integrals $\\int_a^b f(x)\\,dx$, and what does a negative definite integral mean?',
    intuition:
      'Differentiation kills any constant ($\\frac{d}{dx}(7) = 0$), so $x^2 + 1$, $x^2 - 5$, and $x^2 + 99$ ALL have the same gradient $2x$. Going backwards cannot tell which vertical height $c$ the curve started at! In a definite integral $[F(x) + c]_a^b$, subtracting top minus bottom does $(F(b)+c) - (F(a)+c) = F(b) - F(a)$ so $c$ cancels cleanly.',
    formalRule:
      'Since $\\frac{d}{dx}[F(x)+c] = F\'(x)$, an indefinite integral represents a **family of parallel curves** shifted vertically by constant $c$ (pinned down using a given point $(x_0, y_0)$). For definite integrals, $c$ cancels; **signed area** below the $x$-axis gives negative $\\int_a^b y\\,dx$, so true geometric area splits at roots and takes $\\sum |\\text{sub-integrals}|$.',
    keyTakeaway: 'Constants vanish under $\\frac{d}{dx}$, so $+c$ restores vertical position; in $\\int_a^b$ it cancels, and negative integrals signal region below the $x$-axis.',
    contrastExample:
      'To find the total area enclosed by $y = x^2 - 4$ and the $x$-axis on $[0, 3]$, you MUST split at root $x = 2$: $|\\int_0^2 (x^2-4)dx| + \\int_2^3 (x^2-4)dx = \\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}$, NOT $\\int_0^3 (x^2-4)dx = -3$!',
    commonMisconception:
      'Integrating directly across an $x$-intercept (allowing positive and negative regions to cancel!) or forgetting $+c$ when finding $y$ from $\\frac{dy}{dx}$ or displacement from $v(t)$.',
    strategyTags: [
      'd/dx(c) = 0 -> Reverse Needs +c',
      'Definite Subtract Cancels +c',
      'Find x-Intercepts Before Computing Area',
    ],
  },
  {
    id: 'cw-0606-14-7-kinematics',
    subject: '0606',
    chapterId: 14,
    topicId: '14.7',
    topicTitle: 'Kinematics & motion graphs (s-t, distance-t, v-t, speed-t, a-t)',
    kind: 'key-concept',
    tier: 'Extended',
    marks: 3,
    shortTitle: 'What is Distance vs Displacement (and Speed vs Velocity)?',
    question: 'What is the difference between **displacement** $s$ and **total distance** travelled, and why do you check $v = 0$ before integrating for distance?',
    intuition:
      'Walk $5\\text{ m}$ forward and $2\\text{ m}$ back: your **displacement** from home is $5 - 2 = 3\\text{ m}$, because backwards motion cancels out! Your pedometer (**total distance**) counts $5 + 2 = 7\\text{ m}$ because reversing direction still adds positive ground covered.',
    formalRule:
      'On time interval $[t_1, t_2]$: **displacement** change is $\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt$ (signed integral). **Total distance** splits at every instantaneous rest point where $v(t) = 0$ inside $(t_1, t_2)$ and sums $|\\Delta s|$ over each sub-interval.',
    keyTakeaway: 'Displacement $\\Delta s = \\int v\\,dt$ lets forward/backwards motion cancel; Total Distance splits at $v = 0$ and sums $|\\Delta s|$.',
    contrastExample:
      'If $v(t) = 2t - 6$ from $t=0$ to $t=5$, the particle stops at $t = 3$ ($v=0$). Displacement $= [t^2 - 6t]_0^5 = -5\\text{ m}$, whereas total distance $= |-9| + |+4| = 13\\text{ m}$!',
    commonMisconception:
      'Computing $\\int_{t_1}^{t_2} v\\,dt$ straight across a $v = 0$ sign reversal and quoting it as "distance travelled" (or confusing instantaneous rest $v=0$ with zero acceleration $a=0$).',
    strategyTags: [
      'Solve v(t) = 0 for Reversals',
      'Displacement = Net Signed Integral',
      'Total Distance = Sum of |Sub-Intervals|',
    ],
  },
];

export const ALL_CONCEPTUAL_QUESTIONS: ConceptualQuestionItem[] = [
  ...CONCEPTUAL_QUESTIONS_0580,
  ...CONCEPTUAL_QUESTIONS_0606,
];

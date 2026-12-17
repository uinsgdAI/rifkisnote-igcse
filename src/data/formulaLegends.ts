import type { SubtopicNote } from '../types/syllabus';

/**
 * Explicit symbol & variable definitions ("Where: ...") for every formula in
 * Cambridge IGCSE 0580 and 0606 Study Notes so students never have to guess
 * what letters like n, r, a, d, l, P, R, T, k, θ, or N stand for.
 */
export const FORMULA_LEGENDS_0580: Record<string, string> = {
  // Chapter 1: Number
  '1.1::Prime factor form':
    'Where: $N$ = integer being factorised; $p_1, p_2$ = distinct prime factors (written in ascending order); $a, b$ = positive integer powers.',
  '1.1::Reciprocal of a number':
    'Where: $a$ = numerator ($a \\ne 0$); $b$ = denominator ($b \\ne 0$). Product of a number and its reciprocal is always $1$.',
  '1.1::HCF & LCM relationship':
    'Where: $a, b$ = any two positive integers; $\\text{HCF}$ = Highest Common Factor; $\\text{LCM}$ = Lowest Common Multiple.',
  '1.2::Two-set union cardinality':
    'Where: $n(A)$ = number of elements in set $A$; $n(A \\cup B)$ = total in $A$ or $B$ (or both); $n(A \\cap B)$ = elements in both $A$ and $B$ (subtracted to avoid double-counting).',
  '1.2::Complement count':
    'Where: $\\mathscr{E}$ = universal set (everything under consideration); $n(\\mathscr{E})$ = total elements; $n(A\')$ = elements NOT in set $A$.',
  '1.3::Inverse operations':
    'Where: $a$ = number inside the root ($a \\ge 0$ for $\\sqrt{a}$; any real number for $\\sqrt[3]{a}$); $\\sqrt[3]{a}$ = cube root.',
  '1.3::Product rule for roots':
    'Where: $a, b$ = non-negative numbers ($a \\ge 0, b \\ge 0$) multiplied inside a square root.',
  '1.4::Decimal to percentage':
    'Multiply any decimal by $100$ and add $\\%$ (equivalent to shifting the decimal point $2$ places right).',
  '1.4::Recurring decimal method':
    'Where: $x$ = recurring decimal; $k$ = number of repeating digits in the recurring block (e.g. $0.\\dot{2}\\dot{7}$ has $k = 2$, so use $10^2 x = 100x$).',
  '1.5::Comparison strategy':
    'Rewrite fractions, percentages, and standard form as $4$ d.p. decimals so sizes can be compared directly on one scale.',
  '1.6::Fraction division (Keep-Change-Flip)':
    'Where: $\\frac{a}{b}$ = first fraction (kept); $\\frac{c}{d}$ = divisor fraction ($b, c, d \\ne 0$, flipped to reciprocal $\\frac{d}{c}$).',
  '1.6::BODMAS / Grouping symbols':
    'Order of operations: evaluate Brackets innermost-first, then Indices/roots, then Multiplication & Division left-to-right, then Addition & Subtraction left-to-right.',
  '1.7::Multiplication & Division':
    'Where: $a$ = common base ($a \\ne 0$ when dividing); $m, n$ = indices/exponents (powers).',
  '1.7::Zero & Negative Index':
    'Where: $a$ = non-zero base ($a \\ne 0$); $n$ = positive index (negative power $-n$ means reciprocal $\\frac{1}{a^n}$).',
  '1.7::Fractional Index (Extended)':
    'Where: $a$ = base ($a > 0$); $m$ = numerator power (raise to $m$); $n$ = denominator root ($\\sqrt[n]{a}$ means the $n$th root).',
  '1.8::Standard form definition':
    'Where: $A$ = coefficient with $1 \\le A < 10$; $n$ = integer power of $10$ ($n > 0$ for large numbers $\\ge 10$, $n < 0$ for decimals $< 1$).',
  '1.8::Multiplication in standard form':
    'Where: $a, b$ = front numbers; $m, n$ = powers of $10$. If $a \\times b \\ge 10$, re-normalise $A$ into $[1, 10)$ and adjust the power.',
  '1.9::Default IGCSE accuracy rule':
    'Cambridge default when no accuracy is specified: $3$ significant figures ($3\\text{ s.f.}$) for lengths/values, $1$ decimal place ($1\\text{ d.p.}$) for angles, $2$ d.p. for currency.',
  '1.10::Bound interval':
    'Where: $x$ = rounded measurement value; $\\text{unit}$ = rounding precision step (e.g. nearest $\\text{cm} \\implies \\text{unit} = 1$, $1\\text{ d.p.} \\implies \\text{unit} = 0.1$). Lower bound is $\\le$; upper bound is $<$.',
  '1.10::Quotient bounds (Extended)':
    'Where: $A_{\\text{UB}}, A_{\\text{LB}}$ = upper/lower bounds of numerator $A$; $B_{\\text{UB}}, B_{\\text{LB}}$ = upper/lower bounds of denominator $B$ (divide max by min to maximise!).',
  '1.10::Difference bounds (Extended)':
    'Where: $A_{\\text{UB}}, A_{\\text{LB}}$ = bounds of $A$; $B_{\\text{UB}}, B_{\\text{LB}}$ = bounds of $B$ (subtract smallest $B$ to maximise $A - B$).',
  '1.11::Unit ratio form':
    'Where: $a, b$ = two positive quantities in the same units; divide both sides by $a$ to reach the $1 : n$ form.',
  '1.11::Map scale area ratio':
    'Where: $k$ = linear map/model scale factor (length ratio $1 : k$ squares to area ratio $1 : k^2$, e.g. $1\\text{ cm} : 5\\text{ km} \\implies 1\\text{ cm}^2 : 25\\text{ km}^2$).',
  '1.12::Average speed':
    'Sum ALL distances across every leg and divide by TOTAL elapsed time (including any rest stops)—never average two speeds directly.',
  '1.12::Density & Pressure':
    'Check consistent units before dividing: e.g. mass in $\\text{g}$ & volume in $\\text{cm}^3$ gives $\\text{g/cm}^3$; force in $\\text{N}$ & area in $\\text{m}^2$ gives $\\text{N/m}^2$ (Pa).',
  '1.12::Speed unit conversion':
    'Since $1\\text{ km} = 1000\\text{ m}$ and $1\\text{ hour} = 3600\\text{ s}$, divide by $\\frac{3600}{1000} = 3.6$ to convert $\\text{km/h} \\to \\text{m/s}$, and multiply by $3.6$ to go back.',
  '1.13::Percentage change':
    'Where: $\\text{Change} = \\text{New} - \\text{Original}$; always divide by the **original** starting amount, NOT the final amount.',
  '1.13::Simple interest':
    'Where: $I$ = total interest earned/paid; $P$ = principal (starting amount); $R$ = annual interest rate ($\\text{in }\\%$); $T$ = time in years.',
  '1.13::Compound interest':
    'Where: $A$ = final total amount (principal + interest); $P$ = starting principal; $r$ = interest rate per period ($\\%$); $n$ = number of compounding periods.',
  '1.13::Reverse percentage (Extended)':
    'Where: $\\text{Multiplier} = 1 + \\frac{r}{100}$ (for $+r\\%$ increase) or $1 - \\frac{r}{100}$ (for $-r\\%$ discount). Divide by the multiplier to recover the original $100\\%$ amount.',
  '1.14::Fraction grouping rule':
    'Where: $a, b$ = terms in the numerator; $c, d$ = terms in the denominator. Wrap BOTH numerator and denominator in brackets on a calculator.',
  '1.15::Minutes to decimal hours':
    'Always convert time like $2\\text{ h } 15\\text{ min}$ to $2 + \\frac{15}{60} = 2.25\\text{ h}$ (NOT $2.15\\text{ h}$!) before multiplying by speed.',
  '1.15::Decimal hours to minutes':
    'Take only the digits after the decimal point (e.g. $0.4\\text{ h} \\implies 0.4 \\times 60 = 24\\text{ min}$); keep the whole-number hours unchanged.',
  '1.16::Home to Foreign currency':
    'Where: $r$ = exchange rate in the form $1\\text{ Home unit} = r\\text{ Foreign units}$ (multiply when converting from the "$1$" currency to the "$r$" currency).',
  '1.16::Foreign to Home currency':
    'Where: $\\text{Exchange Rate}$ = value of $1$ Home unit in Foreign currency (divide when converting back to the "$1$" currency).',
  '1.16::Unit price (Best buy)':
    'Where: $\\text{Quantity}$ = weight, volume, or count of items (must be in the same units across options before comparing unit cost).',
  '1.17::Exponential growth / decay':
    'Where: $V$ = final value after $n$ steps; $V_0$ = initial starting value; $r$ = percentage rate of change per step ($\\%$); $n$ = number of time intervals. Use $+$ for growth and $-$ for decay.',
  '1.18::Simplifying surds':
    'Where: $a^2$ = largest perfect square factor inside the root ($a > 0$); $b$ = remaining square-free positive integer.',
  '1.18::Rationalising single surd':
    'Where: $a$ = numerator; $\\sqrt{b}$ = irrational denominator ($b > 0$). Multiply top and bottom by $\\sqrt{b}$ since $\\sqrt{b} \\times \\sqrt{b} = b$.',
  '1.18::Rationalising binomial denominator':
    'Where: $p, q$ = rational coefficients; $\\sqrt{r}$ = surd ($r > 0$). Multiply by conjugate $p - q\\sqrt{r}$ so denominator simplifies by difference of squares to $p^2 - q^2 r$.',

  // Chapter 2: Algebra and Graphs
  '2.1::Substitution discipline':
    'Where: $x$ = negative number being substituted. Without brackets, calculators evaluate $-3^2 = -9$ instead of $(-3)^2 = +9$.',
  '2.1::Unit-consistent expression':
    'Where: $n$ = quantity of items; $p$ = price per item in cents; $y$ = dollar amount paid (converted via $\\$1 = 100\\text{ cents}$ so both terms share cents).',
  '2.2::Difference of two squares':
    'Where: $a, b$ = algebraic expressions whose squares are subtracted (notice there is NO middle term $ab$ in $a^2 - b^2$).',
  '2.2::Perfect square trinomial':
    'Where: $a, b$ = first and second terms inside the bracket; never omit the middle cross-term $\\pm 2ab$.',
  '2.3::Adding fractions':
    'Where: $A, C$ = numerators; $B, D$ = non-zero denominators. Multiply diagonally to reach common denominator $BD$, then simplify.',
  '2.3::Opposite-sign identity':
    'Where: $a, x$ = terms subtracted in opposite orders ($a \\ne x$). Factor $-1$ from one bracket to cancel cleanly to $-1$.',
  '2.4::Power of a product/power':
    'Where: $a$ = numeric/variable coefficient (DO NOT forget to raise $a$ to $n$!); $x$ = variable base; $m$ = inner power; $n$ = outer power.',
  '2.4::Fractional & negative indices':
    'Where: $x$ = positive base; $p$ = integer power; $q$ = root index ($q$th root); $\\frac{A}{B}$ = fraction flipped upside-down by negative exponent $-n$.',
  '2.4::Equating bases':
    'Where: $a$ = common positive base ($a > 0, a \\ne 1$); $f(x), g(x)$ = exponent expressions equated once both sides share base $a$.',
  '2.5::Quadratic Formula (Provided in 2025+)':
    'Where: $a$ = coefficient of $x^2$ ($a \\ne 0$); $b$ = coefficient of $x$; $c$ = constant term in $ax^2 + bx + c = 0$.',
  '2.5::Completing the Square':
    'Where: $b$ = coefficient of $x$; $c$ = constant term in monic quadratic $x^2 + bx + c$. Halve $b$ inside the square, then subtract $(b/2)^2$.',
  '2.5::Chord length between intersections':
    'Where: $(x_1, y_1)$ and $(x_2, y_2)$ = the two line–curve intersection points found by solving simultaneously.',
  '2.6::Sign reversal rule':
    'Where: $a$ = negative coefficient multiplying $x$ ($a < 0$); $b$ = right-hand constant. Dividing/multiplying by negative $a$ flips $<$ to $>$.',
  '2.7::Linear $n\\text{th}$ term':
    'Where: $u_n$ = the $n$th term; $n$ = term position ($1, 2, 3, \\dots$); $d = u_2 - u_1$ = constant 1st difference; $c = u_1 - d = u_0$ = zero-th term.',
  '2.7::Quadratic Fast Method ($a+b+c$)':
    'Where: in $u_n = an^2 + bn + c$, $D_2$ = constant 2nd difference; $d_1 = u_2 - u_1$ = first 1st-difference; $u_1$ = 1st term. Solve $a$, then $b$, then $c$ top-down!',
  '2.7::Cubic Fast Method ($a+b+c+d$)':
    'Where: in $u_n = an^3 + bn^2 + cn + d$, $D_3$ = constant 3rd difference; $d_2(1)$ = first 2nd-difference; $d_1(1) = u_2 - u_1$; $u_1$ = Term 1.',
  '2.7::Geometric & 0th-Term Check':
    'Where: $a = u_1$ = first term; $r$ = common ratio between consecutive terms ($\\frac{u_{k+1}}{u_k}$); $n$ = term position ($n \\ge 1$); $u_0$ = zero-th term check.',
  '2.8::Direct proportion':
    'Where: $y, x$ = proportional variables; $n$ = given power of $x$ (often $1, 2, 3,$ or $\\frac{1}{2}$ for $\\sqrt{x}$); $k$ = constant of proportionality (found from a given $(x, y)$ pair).',
  '2.8::Inverse proportion':
    'Where: $y, x$ = inversely proportional variables; $n$ = power of $x$; $k = y x^n$ = constant of proportionality.',
  '2.8::Shifted binomial variation':
    'Where: $k$ = constant of proportionality; $(x + 3)$ = shifted quantity being squared—keep the whole bracket intact, never split into $x^2 + 9$.',
  '2.9::Distance–Time Graph':
    'Gradient $\\frac{\\Delta\\text{distance}}{\\Delta\\text{time}}$ equals speed; a flat horizontal line (gradient $0$) means the object is stationary.',
  '2.9::Speed–Time Graph':
    'Gradient $\\frac{\\Delta\\text{speed}}{\\Delta\\text{time}}$ equals acceleration (negative = deceleration); shaded area (triangles/rectangles/trapeziums) under the graph equals distance travelled.',
  '2.9::Average speed over journey':
    'Read total distance (total vertical height on $d$–$t$, or total area on $v$–$t$) and divide by total time on the horizontal axis.',
  '2.10::Graphical solution rearrangement':
    'Where: $g(x)$ = curve ALREADY drawn on the grid; $f(x) = 0$ = target equation to solve. Plot the straight line $y = g(x) - f(x)$ and read intersection $x$-values.',
  '2.11::Three quadratic forms':
    'Where: $a$ = vertical stretch & opening ($a > 0$ U-shape, $a < 0$ $\\cap$-shape); $b, c$ = standard coeffs; $(h, k)$ = vertex/turning point; $x_1, x_2$ = $x$-intercepts (roots).',
  '2.11::Axis of symmetry & vertex':
    'Where: $a, b$ = standard coefficients in $y = ax^2 + bx + c$; $(h, k)$ = coordinates of the vertex (turning point); $x_1, x_2$ = roots.',
  '2.11::Cubic standard & factored forms':
    'Where: $a, b, c, d$ = expanded cubic coefficients ($a \\ne 0$); $k$ = stretch/leading factor; $\\alpha, \\beta, \\gamma$ = the three $x$-intercepts (roots).',
  '2.11::Cubic y-intercept & turning points':
    'Where: $(0, d)$ = $y$-intercept from standard form (or $(0, -k\\alpha\\beta\\gamma)$ from factored form); $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ solves for local max/min $x$-coordinates.',
  '2.11::Cubic end behaviour':
    'Where: $a$ = leading coefficient of $x^3$ ($a > 0$ rises bottom-left to top-right; $a < 0$ falls top-left to bottom-right).',
  '2.12::Power rule':
    'Where: $a$ = constant coefficient; $n$ = power/exponent on $x$ (constants differentiate to $0$ since $x^0 \\implies n = 0$).',
  '2.12::Stationary points':
    'Where: $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ = gradient function of the curve; setting it equal to $0$ finds $x$-coordinates of turning points (peaks & valleys).',
  '2.12::Second derivative test':
    'Where: $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$ = rate of change of gradient evaluated at a stationary point $x$: $> 0$ gives local minimum, $< 0$ gives local maximum.',
  '2.13::Composite function order':
    'Where: $\\mathrm{f}, \\mathrm{g}$ = functions; $x$ = input value. Always evaluate the inner (right-hand) function $\\mathrm{g}(x)$ FIRST, then feed that result into $\\mathrm{f}$.',
  '2.13::Inverse shortcut & identity':
    'Where: $\\mathrm{h}^{-1}, \\mathrm{f}^{-1}$ = inverse (undo) functions (NOT $\\frac{1}{\\mathrm{f}(x)}$); $k$ = target output when solving $\\mathrm{h}^{-1}(x) = k$.',

  // Chapter 3: Coordinate Geometry
  '3.1::Coordinate convention':
    'Where: $x$ = horizontal displacement right ($+$) or left ($-$) from origin $(0,0)$; $y$ = vertical displacement up ($+$) or down ($-$).',
  '3.2::Cover-up intercept method':
    'Where: $a, b, c$ = coefficients in $ax + by = c$. Set $y = 0$ to find $x$-intercept $(\\frac{c}{a}, 0)$, set $x = 0$ to find $y$-intercept $(0, \\frac{c}{b})$.',
  '3.2::Both intercepts of $y = mx + c$':
    'Where: $m$ = gradient ($m \\ne 0$); $c$ = $y$-intercept value where the line crosses the $y$-axis.',
  '3.3::Gradient formula':
    'Where: $m$ = slope/gradient; $(x_1, y_1)$ and $(x_2, y_2)$ = any two distinct points on the line (keep subtraction order consistent top & bottom!).',
  '3.3::Standard form rearrangement':
    'Where: $a, b, d$ = constants in $ax + by + d = 0$ ($b \\ne 0$). Always make $y$ the subject before reading gradient $m = -\\frac{a}{b}$.',
  '3.4::Length of segment':
    'Where: $d$ = Euclidean distance between points $(x_1, y_1)$ and $(x_2, y_2)$ (Pythagoras on horizontal run $\\Delta x$ and vertical rise $\\Delta y$).',
  '3.4::Midpoint':
    'Where: $M$ = midpoint halfway between $(x_1, y_1)$ and $(x_2, y_2)$ (average the $x$-coordinates and average the $y$-coordinates).',
  '3.5::Slope-intercept form':
    'Where: $m$ = gradient (slope); $c$ = $y$-intercept (value of $y$ when $x = 0$).',
  '3.5::Point-gradient equation':
    'Where: $m$ = known gradient; $(x_1, y_1)$ = a specific known point that the line passes through.',
  '3.5::Integer general form':
    'Where: $p, q, r$ = integers ($\\in \\mathbb{Z}$) with fractions cleared (multiply through by denominators if Cambridge asks for integer form).',
  '3.6::Parallel condition':
    'Where: $m_1, m_2$ = gradients of lines $L_1$ and $L_2$. Parallel lines share the exact same slope ($m_1 = m_2$) and differ only in $y$-intercept $c$.',
  '3.7::Perpendicular gradients':
    'Where: $m_1$ = gradient of first line; $m_2$ = perpendicular gradient (negative reciprocal of $m_1$, valid when neither line is horizontal/vertical).',
  '3.7::Perpendicular through origin':
    'Where: $m_{\\perp} = -\\frac{1}{m_1}$ = perpendicular gradient; $c = 0$ because the line passes through origin $(0, 0)$.',

  // Chapter 4: Geometry
  '4.1::Polygon names':
    'Prefixes count sides: $5$ = Pentagon, $6$ = Hexagon, $7$ = Heptagon, $8$ = Octagon, $9$ = Nonagon, $10$ = Decagon.',
  '4.2::Locus of equidistant points':
    'Where: $A, B$ = two fixed points. Every point $P$ with $PA = PB$ lies on the perpendicular bisector of segment $AB$.',
  '4.3::Back bearing rule':
    'Where: $A, B$ = two points. Measure clockwise from North ($000^\\circ$–$360^\\circ$) using $3$ digits; add $180^\\circ$ if bearing $< 180^\\circ$, or subtract $180^\\circ$ if $\\ge 180^\\circ$.',
  '4.4::Scale factors (Extended)':
    'Where: $k = \\frac{\\text{new length}}{\\text{old length}}$ = linear scale factor between similar 2D/3D figures ($1$D $\\times k$, $2$D area $\\times k^2$, $3$D volume/mass $\\times k^3$).',
  '4.5::Regular $n$-gon symmetry':
    'Where: $n$ = number of equal sides (and equal angles) of the regular polygon (e.g. regular hexagon has $n = 6$ symmetry lines & order $6$).',
  '4.6::Sum of interior angles':
    'Where: $S$ = sum of all interior angles of ANY $n$-sided polygon (regular or irregular); $n$ = number of sides ($n \\ge 3$).',
  '4.6::Sum of exterior angles':
    'Applies to EVERY convex polygon regardless of number of sides $n$ (divide $360^\\circ$ by exterior angle to find $n$ on regular polygons!).',
  '4.6::Regular polygon exterior angle':
    'Where: $n$ = number of sides of a **regular** polygon (all exterior angles equal, and $\\text{Interior} + \\text{Exterior} = 180^\\circ$ at every vertex).',
  '4.7::Angle in a semicircle':
    'If a triangle inside a circle has a diameter as one side, the angle touching the circumference opposite the diameter is always $90^\\circ$.',
  '4.7::Tangent–radius angle':
    'A tangent line touching a circle at point $P$ always meets the radius $OP$ at exactly $90^\\circ$.',
  '4.8::Centre vs circumference':
    'The angle formed at the circle centre $O$ is twice the angle at the circumference standing on the same arc/chord.',
  '4.8::Cyclic quadrilateral':
    'Where: $\\alpha, \\beta$ = pair of **opposite** interior angles inside a $4$-sided shape whose $4$ vertices all touch the circumference.',
  '4.8::Alternate segment theorem':
    'The acute/obtuse angle between a tangent and a chord equals the angle subtended by that chord in the opposite (alternate) segment.',

  // Chapter 5: Mensuration
  '5.1::Area conversion':
    'Since $1\\text{ m} = 100\\text{ cm}$, square the linear conversion factor ($100^2 = 10\\,000$) when converting between $\\text{m}^2$ and $\\text{cm}^2$.',
  '5.1::Volume conversion':
    'Cube the linear conversion factor ($100^3 = 1\\,000\\,000$) when converting between $\\text{m}^3$ and $\\text{cm}^3$.',
  '5.1::Capacity equivalence':
    'Standard liquid capacity bridges: $1\\text{ cm}^3 = 1\\text{ ml}$, $1000\\text{ cm}^3 = 1\\text{ litre}$, and $1\\text{ m}^3 = 1000\\text{ litres}$.',
  '5.2::Triangle area':
    'Where: $A$ = area; $b$ = base length; $h$ = **perpendicular** height measured at $90^\\circ$ to base $b$ (NOT a slanted edge).',
  '5.2::Parallelogram area':
    'Where: $A$ = area; $b$ = base length; $h$ = perpendicular height between the two parallel bases (NOT the slanted side).',
  '5.2::Trapezium area':
    'Where: $a, b$ = lengths of the two **parallel** sides; $h$ = perpendicular height separating them.',
  '5.3::Circle circumference & area':
    'Where: $C$ = circumference (perimeter); $A$ = area; $r$ = radius (centre to edge); $d = 2r$ = diameter.',
  '5.3::Minor sector (angle $\\theta < 180^\\circ$)':
    'Where: $\\theta$ = central sector angle in degrees ($< 180^\\circ$); $r$ = circle radius (sector perimeter = arc length $+ 2r$).',
  '5.3::Major sector (reflex angle $360^\\circ - \\theta$)':
    'Where: $\\theta$ = minor central angle in degrees ($360^\\circ - \\theta$ is the reflex major angle); $r$ = circle radius.',
  '5.4::Prism & Cylinder':
    'Where: $V$ = volume; $A_{\\text{cross}}$ = uniform cross-sectional area; $l$ = prism length; $r$ = circular base radius; $h$ = perpendicular cylinder height; $\\text{CSA}$ = curved surface area.',
  '5.4::Cone (Provided)':
    'Where: $V$ = volume; $r$ = circular base radius; $h$ = **vertical/perpendicular** height (apex to centre of base); $l = \\sqrt{r^2 + h^2}$ = **slant** height along the side.',
  '5.4::Sphere (Provided)':
    'Where: $V$ = sphere volume; $A$ = outer surface area; $r$ = sphere radius (for a hemisphere, total SA $= 2\\pi r^2 + \\pi r^2 = 3\\pi r^2$).',
  '5.5::Conservation of volume':
    'Where: $V_{\\text{original}}$ = volume of melted/poured solid; $N$ = integer number of identical smaller shapes formed; $V_{\\text{recast}}$ = volume of one small shape.',
  '5.5::Frustum volume':
    'Where: $V_{\\text{large cone}}$ = full original cone down to apex; $V_{\\text{removed top cone}}$ = smaller similar cone cut off (find its radius/height via similarity ratio $k$).',

  // Chapter 6: Trigonometry
  '6.1::Hypotenuse':
    'Where: $c$ = **hypotenuse** (longest side, always opposite the $90^\\circ$ right angle); $a, b$ = the two shorter perpendicular legs.',
  '6.1::Shorter leg':
    'Where: $a, b$ = shorter legs; $c$ = hypotenuse (always subtract from $c^2$ when finding a shorter side, never add!).',
  '6.2::SOH CAH TOA & Coordinates':
    'Where: $\\theta$ = reference angle; $\\text{O}$ = Opposite side to $\\theta$; $\\text{A}$ = Adjacent side next to $\\theta$; $\\text{H}$ = Hypotenuse; $(x,y)$ = point at radius $r = \\sqrt{x^2+y^2}$.',
  '6.2::Pythagorean Identity & Bounds':
    'Where: $\\theta$ = any angle; $\\sin^2\\theta$ means $(\\sin\\theta)^2$. Both $\\sin\\theta$ and $\\cos\\theta$ always stay between $-1$ and $+1$.',
  '6.3::Sine special values':
    'Exact non-calculator ratios (notice the $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ ascending pattern!).',
  '6.3::Cosine special values':
    'Exact non-calculator ratios (reverse of $\\sin$ because $\\cos\\theta = \\sin(90^\\circ - \\theta)$).',
  '6.3::Tangent special values':
    'Exact non-calculator ratios ($\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$; note $\\tan 90^\\circ$ is undefined because $\\cos 90^\\circ = 0$).',
  '6.4::Unit circle ($r = 1$) & CAST':
    'Where: $\\theta$ = angle measured anticlockwise from positive $x$-axis on a circle of radius $r = 1$; Q1–Q4 tell which trig functions are positive.',
  '6.4::Amplitude & Principal Axis':
    'Where: $A$ = amplitude (half peak-to-trough height); $c$ = vertical midline (principal axis); $b$ = frequency ($\\text{period} = \\frac{360^\\circ}{b}$); $y_{\\max}, y_{\\min}$ = peak & trough $y$-values.',
  '6.4::Quadrant symmetries':
    'Where: $\\theta$ = acute reference angle ($0^\\circ < \\theta < 90^\\circ$) used to generate the second solution inside $0^\\circ \\le x \\le 360^\\circ$.',
  '6.5::Sine Rule':
    'Where: $a, b, c$ = side lengths of ANY triangle; $A, B, C$ = interior angles directly **opposite** sides $a, b, c$ respectively.',
  '6.5::Cosine Rule':
    'Where: $A$ = included angle between sides $b$ and $c$; $a$ = side directly opposite angle $A$. Use when given SAS (2 sides + included angle) or SSS (all 3 sides).',
  '6.5::Area of any triangle':
    'Where: $a, b$ = any two sides meeting at a vertex; $C$ = **included** angle directly between sides $a$ and $b$.',
  '6.6::Space diagonal of a cuboid':
    'Where: $D$ = internal 3D corner-to-opposite-corner diagonal; $l, w, h$ = length, width, and height of the cuboid.',

  // Chapter 7: Transformations and Vectors
  '7.1::1. Translation':
    'Where: $a$ = horizontal shift ($+$ right, $-$ left); $b$ = vertical shift ($+$ up, $-$ down). To describe: state **Translation** + <u>column vector</u> $\\binom{a}{b}$.',
  '7.1::2. Reflection':
    'Each vertex moves perpendicularly across the mirror line to equal distance on the opposite side. To describe: state **Reflection** + <u>mirror line equation</u> (e.g. $y = x$, $x = 2$).',
  '7.1::3. Enlargement':
    'Where: $k$ = scale factor ($|k|>1$ enlarges, $0<|k|<1$ shrinks, $k<0$ flips through the centre to the opposite side). State **Enlargement** + <u>scale factor $k$</u> + <u>centre $(x, y)$</u>.',
  '7.1::4. Rotation':
    'Where: $(dx, dy) = (x_{\\text{obj}} - x_{\\text{centre}},\\, y_{\\text{obj}} - y_{\\text{centre}})$ = offset from centre of rotation. State **Rotation** + <u>angle</u> + <u>direction (CW/ACW)</u> + <u>centre $(x, y)$</u>.',
  '7.2::Column & $\\mathbf{i}, \\mathbf{j}$ notation':
    'Where: $x$ = horizontal component ($+$ right, $-$ left); $y$ = vertical component ($+$ up, $-$ down); $\\mathbf{i}, \\mathbf{j}$ = unit vectors along $+x$ and $+y$ axes.',
  '7.2::Column vector arithmetic':
    'Where: $x_1, x_2$ = horizontal components; $y_1, y_2$ = vertical components (add/subtract top rows and bottom rows independently).',
  '7.2::Displacement vector':
    'Where: $O$ = origin; $\\mathbf{a} = \\vec{OA}, \\mathbf{b} = \\vec{OB}$ = position vectors of points $A$ and $B$ (always "end minus start").',
  '7.3::Vector magnitude':
    'Where: $x, y$ = horizontal and vertical components of the vector; $|\\cdot|$ denotes Euclidean length via Pythagoras ($\\ge 0$).',
  '7.4::Ratio splitting along segment':
    'Where: $m : n$ = ratio $AP : PB$ along segment $AB$; $\\mathbf{a} = \\vec{OA}, \\mathbf{b} = \\vec{OB}$. Add total parts $m + n$ first; notice the weight swap $n\\mathbf{a} + m\\mathbf{b}$!',
  '7.4::Parallel vs Collinear':
    'Where: $k$ = non-zero scalar multiplier ($k \\in \\mathbb{R}, k \\ne 0$); collinear ONLY if the two vectors ALSO share a common point (e.g. $\\vec{PQ} = k\\,\\vec{PR}$ shares $P$).',
  '7.4::Trapezium vs Parallelogram':
    'Where: $k$ = non-zero scalar ratio comparing side lengths ($k = 1$ gives equal opposite parallel sides -> Parallelogram; $k \\ne 1$ gives unequal parallel sides -> Trapezium).',

  // Chapter 8: Probability
  '8.1::Theoretical probability':
    'Where: $A$ = target event; $S$ = sample space (all equally likely outcomes); $n(A)$ = favourable outcomes; $n(S)$ = total possible outcomes.',
  '8.1::Complement rule':
    'Where: $A\'$ (or $A^c$) = complement event ("NOT $A$"); total probability of $A$ happening plus not happening is always $1$.',
  '8.2::Relative frequency':
    'Experimental estimate of probability from observed trials (accuracy improves as total trials increase).',
  '8.2::Expected number of outcomes':
    'Where: $n$ = total number of trials/repeats; $p$ = probability of the event occurring in a single trial.',
  '8.3::Addition Law (Venn Diagrams)':
    'Where: $P(A \\cup B)$ = probability of $A$ OR $B$; $P(A \\cap B)$ = overlap ("both $A$ and $B$"), which equals $0$ when mutually exclusive.',
  '8.3::AND rule (independent)':
    'Where: $P(A), P(B)$ = probabilities of independent events (with replacement / separate experiments so $A$ does not alter $B$).',
  '8.3::At least one shortcut':
    'Instead of adding $1, 2, 3, \\dots$ successes separately, subtract the single probability of $0$ successes from $1$.',
  '8.4::Conditional probability formula':
    'Where: $P(A \\mid B)$ = probability of $A$ given $B$ has ALREADY occurred (the denominator restricts from total $S$ down to $B$!).',

  // Chapter 9: Statistics
  '9.1::Discrete vs Continuous':
    'Discrete takes exact separated counts (e.g. shoe size, goals); continuous can take any measured value on an interval (e.g. height, time).',
  '9.2::Data comparison checklist':
    'Always include 1 average comparison (mean or median) AND 1 spread comparison (range or IQR), referencing the real-world units/groups.',
  '9.3::Population vs Sample Mean':
    'Where: $\\mu$ = population mean (size $N$); $\\bar{x}$ = sample mean (size $n$); $f$ = class frequency; $x_{\\text{mid}}$ = class midpoint ($\\frac{\\text{low}+\\text{high}}{2}$); $\\sum f$ = total frequency.',
  '9.3::Median position (Discrete vs Ogive)':
    'Where: $n$ = number of discrete values in an ordered list (use $\\frac{n+1}{2}$th item); $N$ = total cumulative frequency on a continuous ogive (read directly at $\\frac{N}{2}$).',
  '9.4::Pie chart sector angle':
    'Where: $\\theta$ = central angle of the pie slice in degrees ($0^\\circ$ to $360^\\circ$); total of all category angles equals $360^\\circ$.',
  '9.5::Mean point anchor':
    'Where: $\\bar{x}$ = mean of all $x$-values; $\\bar{y}$ = mean of all $y$-values; the line of best fit must pass through $(\\bar{x}, \\bar{y})$ with roughly equal points above and below.',
  '9.6::Interquartile Range (IQR)':
    'Where: $Q_1$ = lower quartile ($25\\%$ mark); $Q_3$ = upper quartile ($75\\%$ mark). IQR measures the spread of the middle $50\\%$ (ignores extreme outliers).',
  '9.6::Reading positions (total $N$)':
    'Where: $N$ = total cumulative frequency on the vertical axis (read $Q_1$ at $\\frac{1}{4}N$, Median $Q_2$ at $\\frac{1}{2}N$, $Q_3$ at $\\frac{3}{4}N$).',
  '9.7::Frequency Density':
    'Where: $\\text{Frequency}$ = count in that class; $\\text{Class Width} = \\text{upper boundary} - \\text{lower boundary}$ (histogram bar height = frequency density).',
  '9.7::Frequency from bar area':
    'In a histogram, **area of bar** equals frequency ($\\text{Class Width} \\times \\text{Height}$), NOT bar height alone.',
};

export const FORMULA_LEGENDS_0606: Record<string, string> = {
  // Chapter 1: Functions
  '1.1::Exponential range':
    'Where: $k$ = positive vertical scale factor ($k > 0$); $a$ = growth/decay rate constant ($a \\ne 0$); $c$ = horizontal asymptote shift ($y = c$).',
  '1.1::Logarithm domain':
    'Where: $g(x)$ = expression inside the logarithm; logs only accept strictly positive arguments ($g(x) > 0$).',
  '1.1::Mapping notation':
    'Where: $f$ = function name; $x$ = input variable; $f(x)$ = output image; $D$ = domain (set of all permitted input values $x$).',
  '1.2::Inverse identity':
    'Where: $f$ = one-one function; $f^{-1}$ = its inverse (reverses outputs back to original inputs, NOT reciprocal $\\frac{1}{f(x)}$).',
  '1.2::Self-inverse property':
    'Where: $f$ = self-inverse function (its graph is symmetric across the mirror line $y = x$, so applying $f$ twice returns $x$).',
  '1.2::Intersection shortcut':
    'Where: $f(x)$ and $f^{-1}(x)$ reflect in $y = x$, so solving $f(x) = x$ finds intersections on the mirror line without inverting $f$ directly.',
  '1.3::Composition':
    'Where: $f, g$ = functions; apply $g$ (the inner/right-hand function) to $x$ FIRST, then apply $f$ to the result $g(x)$. $f^2(x)$ means $f(f(x))$, NOT $[f(x)]^2$.',
  '1.3::Existence condition':
    'Where: $g$ = inner function applied first; $f$ = outer function. Every output produced by $g$ must be a legal input inside $\\text{Domain}(f)$.',
  '1.4::Piecewise modulus':
    'Where: $f(x)$ = inner expression; $|f(x)|$ leaves non-negative parts unchanged and flips negative parts ($f(x) < 0$) across the $x$-axis to $-f(x)$.',
  '1.4::Linear V-vertex':
    'Where: $a, b, c$ = real constants ($a \\ne 0$); $ax + b = 0$ locates the sharp V-tip at $x = -\\frac{b}{a}$ with minimum value $y = c$.',

  // Chapter 2: Quadratic functions
  '2.1::Completed square identity':
    'Where: $a, b, c$ = quadratic coefficients ($a \\ne 0$); $p = \\frac{b}{2a}$ and $q = c - \\frac{b^2}{4a}$ (if $a = 1$: $q = c - p^2$). Turning point is $(-p, q)$ (min if $a > 0$, max if $a < 0$).',
  '2.1::Unified vertex & discriminant link':
    'Where: $D = b^2 - 4ac$ = discriminant; $(h, k)$ = vertex/turning point; $x_1, x_2$ = real roots ($x$-intercepts). Vertex height is always $-\\frac{D}{4a}$.',
  '2.1::Line of symmetry':
    'Where: $a, b$ = coefficients of $x^2$ and $x$ in $ax^2 + bx + c$; the parabola is symmetric across vertical line $x = -\\frac{b}{2a}$.',
  '2.2::Discriminant':
    'Where: $\\Delta$ = discriminant; $a, b, c$ = coefficients in $ax^2 + bx + c = 0$ ($a \\ne 0$). $\\Delta > 0$ (2 roots), $\\Delta = 0$ (1 repeated tangent), $\\Delta < 0$ (0 real roots).',
  '2.2::Always positive quadratic':
    'Where: $a$ = leading $x^2$ coefficient ($a > 0$ opens upwards $\\cup$); $b^2 - 4ac < 0$ ensures the curve never touches or crosses the $x$-axis.',
  '2.3::Quadratic formula':
    'Where: $a, b, c$ = coefficients of $ax^2 + bx + c = 0$ ($a \\ne 0$); gives exact roots when factorisation fails.',
  '2.3::Two-tail inequality':
    'Where: $\\alpha, \\beta$ = the two real roots with $\\alpha < \\beta$; positive product $(> 0)$ holds outside the roots, while $< 0$ holds between $\\alpha < x < \\beta$.',

  // Chapter 3: Factors of polynomials
  '3.1::Remainder theorem':
    'Where: $f(x)$ = polynomial; $(ax - b)$ = linear divisor ($a \\ne 0$); $Q(x)$ = quotient polynomial; $R$ = constant remainder found at $x = \\frac{b}{a}$.',
  '3.1::Factor theorem':
    'Where: $f(x)$ = polynomial; $a, b$ = linear divisor constants ($a \\ne 0$). Remainder $R = 0$ means $(ax - b)$ divides $f(x)$ cleanly.',
  '3.2::Cubic factorisation':
    'Where: $a, b, c, d$ = cubic coefficients; $(px - q)$ = linear factor found via Factor Theorem; $rx^2 + sx + t$ = quadratic quotient found by division or equating coefficients.',

  // Chapter 4: Equations, inequalities and graphs
  '4.1::Two-modulus identity':
    'Where: $u, v$ = expressions inside each modulus (squaring both sides removes $|\\cdot|$ cleanly; factor $u^2 - v^2$ so no root is lost).',
  '4.2::Double inequality':
    'Where: $a, b$ = linear constants ($a \\ne 0$); $c$ = positive bound ($c > 0$). Keep $-c$ and $+c$ symmetrical before isolating $x$.',
  '4.2::Substitution power law':
    'Where: $n$ = base exponent; $e$ = Euler\'s constant. Let $u = x^n$ or $u = e^x$ to convert hidden quadratics into $au^2 + bu + c = 0$.',
  '4.3::Factored cubic':
    'Where: $k$ = vertical scale factor ($k \\ne 0$, sign sets end behaviour); $\\alpha, \\beta, \\gamma$ = the three $x$-intercepts (repeated root creates a tangent bounce at the axis).',
  '4.3::Standard cubic & y-intercept':
    'Where: $a, b, c, d$ = expanded polynomial coefficients ($a \\ne 0$); $d$ = $y$-intercept value at $x = 0$ (or $-k\\alpha\\beta\\gamma$ directly from factored roots).',
  '4.3::Cubic local max & min':
    'Where: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3ax^2 + 2bx + c = 0$ locates stationary points; $x_{\\text{tp}}$ = turning-point $x$-coordinates when root $\\beta$ is squared and $\\alpha$ is simple.',

  // Chapter 5: Simultaneous equations
  '5.1::Tangent intersection':
    'Where: $a, b, c$ = coefficients of the combined quadratic after substituting the linear equation into the curve; $\\Delta = 0$ means the line touches the curve at one point $(x_0, y_0)$.',

  // Chapter 6: Logarithmic and exponential functions
  '6.1::Log–Exponential conversion':
    'Where: $a$ = positive base ($a > 0, a \\ne 1$); $x$ = exponent (power); $y$ = positive output ($y > 0$ because $a^x > 0$ for all real $x$).',
  '6.1::Inverse cancellation':
    'Where: $e$ = natural base ($\\approx 2.718$); $\\ln = \\log_e$; $u$ = positive argument ($u > 0$); $v$ = any real exponent.',
  '6.2::Three log laws':
    'Where: $a$ = common positive base ($a > 0, a \\ne 1$); $x, y$ = strictly positive arguments ($x > 0, y > 0$); $k$ = real exponent brought to the front.',
  '6.2::Change of base':
    'Where: $a$ = original base; $b$ = argument ($b > 0, b \\ne 1$ for reciprocal); $c$ = any new common base (usually $10$ for $\\lg$ or $e$ for $\\ln$).',
  '6.3::Exponential solver':
    'Where: $a, b$ = positive constant bases ($a, b > 0$); $f(x), g(x)$ = exponent expressions brought down as linear factors by taking $\\ln$ on both sides.',
  '6.3::Base conversion equation':
    'Where: $a$ = log base ($a > 0, a \\ne 1$); $u$ = argument expression ($u > 0$ must be verified at the end!); $k$ = constant right-hand value.',

  // Chapter 7: Straight-line graphs
  '7.1::Point–slope line':
    'Where: $m$ = gradient of the line; $(x_1, y_1)$ = coordinates of a known point on the line.',
  '7.1::Perpendicular relation':
    'Where: $m_1, m_2$ = gradients of two perpendicular lines (product is $-1$ when neither line is horizontal/vertical).',
  '7.1::Section / Midpoint':
    'Where: $M$ = midpoint halfway between endpoints $(x_1, y_1)$ and $(x_2, y_2)$.',
  '7.2::Power law linearisation':
    'Where: $A, n$ = constants in $y = Ax^n$; plot $Y = \\lg y$ against $X = \\lg x$ so gradient $m = n$ and $Y$-intercept $c = \\lg A$ ($A = 10^c$).',
  '7.2::Exponential linearisation':
    'Where: $A, b$ = constants in $y = Ab^x$; plot $Y = \\ln y$ against $X = x$ so gradient $m = \\ln b$ ($b = e^m$) and $Y$-intercept $c = \\ln A$ ($A = e^c$).',
  '7.3::Algebraic intercept':
    'Where: $(X_1, Y_1)$ and $(X_2, Y_2)$ = coordinates read off the **transformed linearised graph** axes ($Y = mX + c$), NOT the original $(x, y)$ curve.',

  // Chapter 8: Coordinate geometry of the circle
  '8.1::Standard circle equation':
    'Where: $(a, b)$ = centre coordinates of the circle; $r$ = radius ($r > 0$). Notice the **minus** signs: $(x - (-3))^2 = (x + 3)^2 \\implies a = -3$.',
  '8.1::General circle equation':
    'Where: $g, f, c$ = constants in expanded form (check coefficients of $x^2$ and $y^2$ are both $1$ first!); centre is $C(-g, -f)$ and radius is $r = \\sqrt{g^2 + f^2 - c}$.',
  '8.2::Radius–tangent perpendicularity':
    'Where: $C$ = circle centre; $P$ = point of tangency on circumference; $m_{CP}$ = gradient of radius $CP$; $m_{\\text{tan}}$ = tangent gradient.',
  '8.2::External tangent length':
    'Where: $C$ = circle centre; $P$ = external point; $T$ = touch point on circle ($\\angle CTP = 90^\\circ$); $CT = r$ = circle radius.',
  '8.3::Two-circle overlap condition':
    'Where: $r_1, r_2$ = radii of the two circles; $|C_1 C_2|$ = distance between their centres (equals $r_1 + r_2$ for external touch, $|r_1 - r_2|$ for internal touch).',

  // Chapter 9: Circular measure
  '9.1::Radian conversion':
    'Exact angle equivalence between radians and degrees ($1\\text{ rad} \\approx 57.3^\\circ$; divide degrees by $180^\\circ$ and multiply by $\\pi$ to get radians).',
  '9.1::Arc length':
    'Where: $s$ = curved arc length; $r$ = circle radius; $\\theta$ = central angle strictly in **radians**.',
  '9.1::Chord length':
    'Where: $AB$ = straight-line distance between arc endpoints; $r$ = circle radius; $\\theta$ = central angle between radii $OA$ and $OB$ (in radians, or degrees inside $\\sin/\\cos$).',
  '9.2::Sector area':
    'Where: $A$ = sector area; $r$ = radius; $\\theta$ = central angle in **radians**; $s = r\\theta$ = arc length.',
  '9.2::Minor segment area':
    'Where: $A_{\\text{segment}}$ = shaded area between chord $AB$ and minor arc $AB$; $r$ = radius; $\\theta$ = central angle in **radians** ($\\frac{1}{2}r^2\\theta$ minus triangle $\\frac{1}{2}r^2\\sin\\theta$).',

  // Chapter 10: Trigonometry
  '10.1::Reciprocal definitions':
    'Where: $\\theta$ = angle (degrees or radians). Use the 3rd-letter rule: se**c** $= \\frac{1}{\\cos\\theta}$, cose**c** $= \\frac{1}{\\sin\\theta}$, co**t** $= \\frac{1}{\\tan\\theta}$.',
  '10.2::Amplitude & midline':
    'Where: in $y = a\\sin bx + c$ or $a\\cos bx + c$: $|a|$ = amplitude (half height); $c$ = vertical midline shift; $y_{\\max}, y_{\\min}$ = maximum and minimum $y$-values.',
  '10.2::Periods':
    'Where: $T$ = length of one full repeating cycle; $b$ = horizontal frequency multiplier in $\\sin(bx), \\cos(bx), \\tan(bx)$ ($b > 0$; degrees top, radians bottom).',
  '10.3::Pythagorean triple':
    'Where: $A$ = any valid angle (divide $\\sin^2 A + \\cos^2 A = 1$ by $\\cos^2 A$ to derive $1 + \\tan^2 A = \\sec^2 A$, or by $\\sin^2 A$ for $1 + \\cot^2 A = \\operatorname{cosec}^2 A$).',
  '10.4::Tan conversion':
    'Where: $a, b$ = non-zero constants ($a \\ne 0$). Dividing both sides by $\\cos x$ (valid since $\\cos x = 0$ fails the equation) converts to $\\tan x = -\\frac{b}{a}$.',
  '10.4::Interval scaling':
    'Where: $x$ = target angle variable; $b, c$ = transformation constants inside $\\sin(bx + c)$. Scale the interval BEFORE finding reference angles, and adjust back to $x$ LAST.',

  // Chapter 11: Permutations and combinations
  '11.1::Factorial definition':
    'Where: $n$ = non-negative integer ($n \\in \\mathbb{Z}_{\\ge 0}$); $n!$ counts the total arrangements of $n$ distinct items in a line, with $0! = 1$ by definition.',
  '11.1::Permutations of r from n':
    'Where: $n$ = total number of distinct available items; $r$ = number of items being **ordered/arranged** ($0 \\le r \\le n$; order MATTERS here!).',
  '11.2::Combinations formula':
    'Where: $n$ = total distinct items available; $r$ = number of items **chosen/selected** ($0 \\le r \\le n$; order DOES NOT matter — divides out the $r!$ internal shuffles).',
  '11.2::Symmetry & identity':
    'Where: $n$ = total distinct items; $r$ = chosen subset size ($0 \\le r \\le n$; choosing $r$ items to include equals leaving $n - r$ items out).',

  // Chapter 12: Series
  '12.1::Binomial Theorem (Given)':
    'Where: $a, b$ = first and second terms inside the bracket (keep any minus sign or $x$-power inside $b$!); $n$ = positive integer power; $r$ = step index ($0 \\le r \\le n$).',
  '12.1::General term (r+1)th':
    'Where: $T_{r+1}$ = the $(r+1)$th term (e.g. $r = 0$ gives Term $1$, $r = 3$ gives Term $4$); $n$ = binomial power; $a, b$ = first & second bracket terms.',
  '12.2::AP nth term (Given)':
    'Where: $u_n$ = the $n$th term; $a = u_1$ = first term; $n$ = term position ($n \\ge 1$); $d = u_{k+1} - u_k$ = constant common difference.',
  '12.2::AP sum of n terms (Given)':
    'Where: $S_n$ = sum of the first $n$ terms; $n$ = number of terms summed; $a$ = first term; $l = u_n$ = last ($n$th) term; $d$ = common difference.',
  '12.3::GP nth term (Given)':
    'Where: $u_n$ = the $n$th term; $a = u_1$ = first term; $r = \\frac{u_{k+1}}{u_k}$ = constant common ratio; $n$ = term position ($n \\ge 1$).',
  '12.3::GP finite sum (Given)':
    'Where: $S_n$ = sum of the first $n$ terms; $a$ = first term; $r$ = common ratio ($r \\ne 1$); $n$ = number of terms summed.',
  '12.3::GP sum to infinity (Given)':
    'Where: $S_\\infty$ = limiting total sum of infinite terms; $a$ = first term; $r$ = common ratio (exists ONLY when $-1 < r < 1$, i.e. $|r| < 1$).',

  // Chapter 13: Vectors in two dimensions
  '13.1::Position & displacement':
    'Where: $O$ = origin; $\\overrightarrow{OA}, \\overrightarrow{OB}$ = position vectors of points $A$ and $B$ from origin $O$ (end minus start).',
  '13.1::Magnitude & unit vector':
    'Where: $\\mathbf{a} = \\binom{x}{y}$ = 2D vector with components $x, y$; $|\\mathbf{a}|$ = vector length (speed if velocity); $\\hat{\\mathbf{a}}$ = unit vector of length $1$ in the same direction.',
  '13.2::Equating non-parallel vectors':
    'Where: $\\mathbf{a}, \\mathbf{b}$ = two non-zero, non-parallel base vectors; $\\lambda, \\mu, p, q$ = scalar coefficients (match $\\mathbf{a}$-coeffs and $\\mathbf{b}$-coeffs separately!).',
  '13.2::Parallel condition':
    'Where: $\\mathbf{u}, \\mathbf{v}$ = vectors; $k$ = non-zero scalar multiplier ($k > 0$ same direction, $k < 0$ opposite direction).',
  '13.3::Constant-velocity position':
    'Where: $\\mathbf{r}(t)$ = position vector at time $t$; $\\mathbf{r}_0$ = initial position at $t = 0$; $\\mathbf{v}$ = constant velocity vector; $t$ = elapsed time.',
  '13.3::Bearing resolution (from North)':
    'Where: $V = |\\mathbf{v}|$ = speed (magnitude); $\\theta$ = clockwise bearing angle measured from **North** ($+y$ axis, so $\\sin\\theta$ goes on East $\\mathbf{i}$ and $\\cos\\theta$ on North $\\mathbf{j}$!).',

  // Chapter 14: Calculus
  '14.1::Algebraic, exp & log':
    'Where: $x$ = differentiation variable ($x > 0$ for $\\ln x$); $n$ = any real exponent; $e$ = natural base ($\\approx 2.718$).',
  '14.1::Trigonometric (radians)':
    'Where: $x$ = angle strictly in **radians** (standard derivatives fail in degrees!).',
  '14.2::Chain rule':
    'Where: $y$ is a function of inner expression $u = g(x)$ (multiply outer derivative wrt $u$ by inner derivative $\\frac{du}{dx}$).',
  '14.2::Product rule':
    'Where: $u(x)$ and $v(x)$ = two separate $x$-dependent factors multiplied together in $y = u \\cdot v$.',
  '14.2::Quotient rule':
    'Where: $u(x)$ = numerator function; $v(x)$ = non-zero denominator function ($v(x) \\ne 0$; order on top is $v u\' - u v\'$!).',
  '14.3::Normal gradient & line':
    'Where: $m_T = \\left.\\frac{dy}{dx}\\right|_{x_0}$ = tangent gradient at $(x_0, y_0)$; $m_N$ = normal gradient (perpendicular to tangent); $(x_0, y_0)$ = point on curve.',
  '14.3::Stationary point classification':
    'Where: $\\frac{dy}{dx} = 0$ locates stationary $x$-values; $\\frac{d^2y}{dx^2}$ classifies curve concavity at that $x$ ($< 0$ max, $> 0$ min).',
  '14.4::Connected rates chain rule':
    'Where: $t$ = time; $x$ and $y$ = linked geometric variables (e.g. radius $r$ and volume $V$ related via a formula $V(r)$).',
  '14.4::Small increment approximation':
    'Where: $\\delta x$ = small change in $x$ starting at $x_0$ ($+$ increase, $-$ decrease); $\\delta y$ = approximate resulting change in $y$; $\\left(\\frac{dy}{dx}\\right)_{x=x_0}$ = gradient at $x_0$.',
  '14.5::Linear power & log rule':
    'Where: $a, b$ = linear constants ($a \\ne 0$); $n$ = exponent ($n \\ne -1$; when $n = -1$, use $\\ln|ax+b|$!); $c$ = constant of integration (ALWAYS include $+c$!).',
  '14.5::Exp & trig integrals (radians)':
    'Where: $a, b$ = linear constants ($a \\ne 0$; always divide by inner derivative $a$); $c$ = arbitrary integration constant; angles in **radians**.',
  '14.6::Fundamental theorem':
    'Where: $f(x)$ = antiderivative of $f\'(x)$; $a$ = lower limit; $b$ = upper limit (the $+c$ constant cancels when subtracting $f(b) - f(a)$).',
  '14.6::Area between two curves':
    'Where: $a, b$ = $x$-coordinates of the left/right boundaries (usually intersection points); $y_{\\text{upper}}, y_{\\text{lower}}$ = top and bottom boundary functions on $[a, b]$.',
  '14.7::Kinematics derivatives':
    'Where: $s$ = displacement from fixed origin $O$; $v$ = instantaneous velocity; $a$ = instantaneous acceleration; $t$ = elapsed time.',
  '14.7::Total distance on [0, T]':
    'Where: $v(t)$ = velocity at time $t$; $[0, T]$ = time interval. Split the integral at any $t \\in (0, T)$ where $v(t) = 0$ (direction reversal) and sum absolute values!',
};

export function applyFormulaLegends(
  subtopics: SubtopicNote[],
  legends: Record<string, string>
): SubtopicNote[] {
  return subtopics.map((st) => ({
    ...st,
    keyFormulas: st.keyFormulas.map((f) => {
      const key = `${st.id}::${f.label}`;
      const legend = legends[key];
      if (!legend) return f;
      return {
        ...f,
        note: legend,
      };
    }),
  }));
}

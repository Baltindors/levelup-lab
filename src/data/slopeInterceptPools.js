/** Practice pools for Scroll 5: Slope-Intercept & Linear Graphing. LaTeX uses double-escaped backslashes. */

import { slope } from '../utils/slopeInterceptGrade'

function card(fields) {
  return { ...fields }
}

function tip(result, tipText) {
  return `${result} ${tipText}`
}

/* ---------- Trial 1: Coordinates & Plotting ---------- */

export const slopeCoordsPracticePool = [
  card({
    id: 'sc-id-1',
    topic: 'identify',
    mode: 'identify-coords',
    question: 'What are the coordinates of the plotted point?',
    shownPoints: [[3, 2]],
    targetPoint: [3, 2],
    rule: 'READ $(x,y)$',
    steps: [
      'Start at the origin $(0,0)$.',
      'Count right/left along the $x$-axis to the point (this is $x$).',
      'Count up/down along the $y$-direction (this is $y$).',
      'Write the ordered pair as $(x, y)$.',
    ],
    explanation: tip(
      'The point is $(3, 2)$.',
      'Pro-Tip: Always say $x$ first (left-right), then $y$ (up-down) — like walking, then climbing.',
    ),
  }),
  card({
    id: 'sc-id-2',
    topic: 'identify',
    mode: 'identify-coords',
    question: 'What are the coordinates of the plotted point?',
    shownPoints: [[-4, 1]],
    targetPoint: [-4, 1],
    rule: 'READ $(x,y)$',
    steps: [
      'Find how far left/right from the origin ($x$).',
      'Find how far up/down ($y$).',
      'Negative $x$ means left of the $y$-axis.',
    ],
    explanation: tip(
      'The point is $(-4, 1)$.',
      'Trap: Do not swap the numbers — left 4 and up 1 is $(-4, 1)$, not $(1, -4)$.',
    ),
  }),
  card({
    id: 'sc-id-3',
    topic: 'identify',
    mode: 'identify-coords',
    question: 'What are the coordinates of the plotted point?',
    shownPoints: [[2, -5]],
    targetPoint: [2, -5],
    rule: 'READ $(x,y)$',
    steps: [
      'Read $x$ from the horizontal position.',
      'Read $y$ from the vertical position.',
      'Negative $y$ means below the $x$-axis.',
    ],
    explanation: tip(
      'The point is $(2, -5)$.',
      'Pro-Tip: Below the $x$-axis makes $y$ negative — think “down is minus.”',
    ),
  }),
  card({
    id: 'sc-id-4',
    topic: 'identify',
    mode: 'identify-coords',
    question: 'What are the coordinates of the plotted point?',
    shownPoints: [[-3, -2]],
    targetPoint: [-3, -2],
    rule: 'READ $(x,y)$',
    steps: [
      'Both coordinates are negative in Quadrant III.',
      'Left gives negative $x$; down gives negative $y$.',
    ],
    explanation: tip(
      'The point is $(-3, -2)$.',
      'Trap: Two negatives do not cancel in an ordered pair — both signs stay.',
    ),
  }),
  card({
    id: 'sc-id-5',
    topic: 'identify',
    mode: 'identify-coords',
    question: 'What are the coordinates of the plotted point?',
    shownPoints: [[0, 4]],
    targetPoint: [0, 4],
    rule: 'READ $(x,y)$',
    steps: [
      'The point sits on the $y$-axis.',
      'On the $y$-axis, $x = 0$.',
      'Read the height as $y$.',
    ],
    explanation: tip(
      'The point is $(0, 4)$.',
      'Pro-Tip: Every $y$-intercept looks like $(0, b)$ — the $x$ is always zero.',
    ),
  }),
  card({
    id: 'sc-plot-1',
    topic: 'plot-one',
    mode: 'plot-points',
    question: 'Plot the point $(4, -1)$ on the grid.',
    targetPoints: [[4, -1]],
    maxPoints: 1,
    rule: 'PLOT ONE',
    steps: [
      'From $(0,0)$, move right 4 for $x = 4$.',
      'Then move down 1 for $y = -1$.',
      'Place the dot at the intersection.',
    ],
    explanation: tip(
      'Place a dot at $(4, -1)$.',
      'Trap: Moving down first (thinking of $y$) before $x$ lands you in the wrong spot.',
    ),
  }),
  card({
    id: 'sc-plot-2',
    topic: 'plot-one',
    mode: 'plot-points',
    question: 'Plot the point $(-2, 5)$ on the grid.',
    targetPoints: [[-2, 5]],
    maxPoints: 1,
    rule: 'PLOT ONE',
    steps: ['Move left 2 ($x = -2$).', 'Move up 5 ($y = 5$).', 'Mark the lattice point.'],
    explanation: tip(
      'Place a dot at $(-2, 5)$.',
      'Pro-Tip: “Left then up” is the walk for a negative $x$ and positive $y$.',
    ),
  }),
  card({
    id: 'sc-plot-3',
    topic: 'plot-one',
    mode: 'plot-points',
    question: 'Plot the point $(-5, -3)$ on the grid.',
    targetPoints: [[-5, -3]],
    maxPoints: 1,
    rule: 'PLOT ONE',
    steps: ['Move left 5.', 'Move down 3.', 'Mark $(-5, -3)$.'],
    explanation: tip(
      'Place a dot at $(-5, -3)$.',
      'Trap: Skipping a tick when you count is a common miss — count grid lines carefully.',
    ),
  }),
  card({
    id: 'sc-plot-4',
    topic: 'plot-one',
    mode: 'plot-points',
    question: 'Plot the origin $(0, 0)$.',
    targetPoints: [[0, 0]],
    maxPoints: 1,
    rule: 'PLOT ONE',
    steps: ['The origin is where the axes cross.', 'Both $x$ and $y$ are $0$.'],
    explanation: tip(
      'Place a dot at $(0, 0)$.',
      'Pro-Tip: The origin is the “home base” for every ordered pair.',
    ),
  }),
  card({
    id: 'sc-plot-5',
    topic: 'plot-one',
    mode: 'plot-points',
    question: 'Plot the point $(1, -4)$ on the grid.',
    targetPoints: [[1, -4]],
    maxPoints: 1,
    rule: 'PLOT ONE',
    steps: ['Right 1, then down 4.', 'Mark $(1, -4)$.'],
    explanation: tip(
      'Place a dot at $(1, -4)$.',
      'Trap: $(1, -4)$ is not the same as $(-4, 1)$ — order matters.',
    ),
  }),
  card({
    id: 'sc-multi-1',
    topic: 'plot-multi',
    mode: 'plot-points',
    question: 'Plot both points: $(2, 3)$ and $(-1, 4)$.',
    targetPoints: [
      [2, 3],
      [-1, 4],
    ],
    maxPoints: 2,
    rule: 'PLOT TWO',
    steps: ['Plot $(2, 3)$: right 2, up 3.', 'Plot $(-1, 4)$: left 1, up 4.', 'Order of plotting does not matter.'],
    explanation: tip(
      'Both $(2, 3)$ and $(-1, 4)$ should appear.',
      'Pro-Tip: Each ordered pair is its own address — plot them one at a time.',
    ),
  }),
  card({
    id: 'sc-multi-2',
    topic: 'plot-multi',
    mode: 'plot-points',
    question: 'Plot both points: $(-3, 0)$ and $(0, -2)$.',
    targetPoints: [
      [-3, 0],
      [0, -2],
    ],
    maxPoints: 2,
    rule: 'PLOT TWO',
    steps: [
      '$(-3, 0)$ sits on the $x$-axis.',
      '$(0, -2)$ sits on the $y$-axis.',
    ],
    explanation: tip(
      'Mark $(-3, 0)$ and $(0, -2)$.',
      'Trap: Axis points still need two numbers — one of them is just $0$.',
    ),
  }),
  card({
    id: 'sc-multi-3',
    topic: 'plot-multi',
    mode: 'plot-points',
    question: 'Plot both points: $(5, 1)$ and $(5, -3)$.',
    targetPoints: [
      [5, 1],
      [5, -3],
    ],
    maxPoints: 2,
    rule: 'PLOT TWO',
    steps: ['Same $x = 5$ means a vertical pair.', 'Different $y$ values stack on that vertical line.'],
    explanation: tip(
      'Mark $(5, 1)$ and $(5, -3)$.',
      'Pro-Tip: Matching $x$-coordinates line up vertically; matching $y$ would be horizontal.',
    ),
  }),
  card({
    id: 'sc-multi-4',
    topic: 'plot-multi',
    mode: 'plot-points',
    question: 'Plot both points: $(-4, -1)$ and $(3, -1)$.',
    targetPoints: [
      [-4, -1],
      [3, -1],
    ],
    maxPoints: 2,
    rule: 'PLOT TWO',
    steps: ['Same $y = -1$ means a horizontal pair.', 'Place both dots on that height.'],
    explanation: tip(
      'Mark $(-4, -1)$ and $(3, -1)$.',
      'Trap: Do not change the shared $y$ when you move left/right for $x$.',
    ),
  }),
  card({
    id: 'sc-multi-5',
    topic: 'plot-multi',
    mode: 'plot-points',
    question: 'Plot both points: $(-2, -4)$ and $(4, 2)$.',
    targetPoints: [
      [-2, -4],
      [4, 2],
    ],
    maxPoints: 2,
    rule: 'PLOT TWO',
    steps: ['Plot each ordered pair carefully.', 'Double-check signs before you submit.'],
    explanation: tip(
      'Mark $(-2, -4)$ and $(4, 2)$.',
      'Pro-Tip: After plotting, read each label back — does it match the prompt?',
    ),
  }),
]

/* ---------- Trial 2: Finding Slope ---------- */

export const slopeFindMPracticePool = [
  card({
    id: 'sm-pos-1',
    topic: 'positive',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [1, 2],
      [3, 6],
    ],
    slope: slope(2, 1),
    rule: 'RISE / RUN',
    steps: [
      'Use $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
      '$m = \\frac{6 - 2}{3 - 1} = \\frac{4}{2} = 2$.',
    ],
    explanation: tip(
      'The slope is $m = 2$.',
      'Pro-Tip: Simplify the fraction — $\\frac{4}{2}$ and $2$ are the same slope.',
    ),
  }),
  card({
    id: 'sm-pos-2',
    topic: 'positive',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [0, 1],
      [2, 4],
    ],
    slope: slope(3, 2),
    rule: 'RISE / RUN',
    steps: ['$m = \\frac{4 - 1}{2 - 0} = \\frac{3}{2}$.'],
    explanation: tip(
      'The slope is $m = \\frac{3}{2}$.',
      'Trap: Do not flip to $\\frac{2}{3}$ — rise is the numerator.',
    ),
  }),
  card({
    id: 'sm-pos-3',
    topic: 'positive',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [-2, -1],
      [1, 5],
    ],
    slope: slope(2, 1),
    rule: 'RISE / RUN',
    steps: ['$m = \\frac{5 - (-1)}{1 - (-2)} = \\frac{6}{3} = 2$.'],
    explanation: tip(
      'The slope is $m = 2$.',
      'Pro-Tip: Subtracting a negative adds — $5 - (-1) = 6$.',
    ),
  }),
  card({
    id: 'sm-pos-4',
    topic: 'positive',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [-3, 0],
      [3, 2],
    ],
    slope: slope(1, 3),
    rule: 'RISE / RUN',
    steps: ['$m = \\frac{2 - 0}{3 - (-3)} = \\frac{2}{6} = \\frac{1}{3}$.'],
    explanation: tip(
      'The slope is $m = \\frac{1}{3}$.',
      'Trap: Leave the answer simplified — graders accept $\\frac{1}{3}$, not only $\\frac{2}{6}$.',
    ),
  }),
  card({
    id: 'sm-pos-5',
    topic: 'positive',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [0, -2],
      [4, 2],
    ],
    slope: slope(1, 1),
    rule: 'RISE / RUN',
    steps: ['$m = \\frac{2 - (-2)}{4 - 0} = \\frac{4}{4} = 1$.'],
    explanation: tip(
      'The slope is $m = 1$.',
      'Pro-Tip: Slope $1$ means “up 1, right 1” — a perfect diagonal stair.',
    ),
  }),
  card({
    id: 'sm-neg-1',
    topic: 'negative',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [0, 4],
      [2, 0],
    ],
    slope: slope(-2, 1),
    rule: 'NEGATIVE $m$',
    steps: ['$m = \\frac{0 - 4}{2 - 0} = \\frac{-4}{2} = -2$.'],
    explanation: tip(
      'The slope is $m = -2$.',
      'Pro-Tip: Downhill left-to-right means negative slope.',
    ),
  }),
  card({
    id: 'sm-neg-2',
    topic: 'negative',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [-1, 3],
      [2, -3],
    ],
    slope: slope(-2, 1),
    rule: 'NEGATIVE $m$',
    steps: ['$m = \\frac{-3 - 3}{2 - (-1)} = \\frac{-6}{3} = -2$.'],
    explanation: tip(
      'The slope is $m = -2$.',
      'Trap: Keep the minus on the whole fraction — do not drop it after simplifying.',
    ),
  }),
  card({
    id: 'sm-neg-3',
    topic: 'negative',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [0, 1],
      [3, -1],
    ],
    slope: slope(-2, 3),
    rule: 'NEGATIVE $m$',
    steps: ['$m = \\frac{-1 - 1}{3 - 0} = \\frac{-2}{3}$.'],
    explanation: tip(
      'The slope is $m = -\\frac{2}{3}$.',
      'Pro-Tip: Down 2, right 3 is the same as up 2, left 3.',
    ),
  }),
  card({
    id: 'sm-neg-4',
    topic: 'negative',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [-2, 5],
      [2, 1],
    ],
    slope: slope(-1, 1),
    rule: 'NEGATIVE $m$',
    steps: ['$m = \\frac{1 - 5}{2 - (-2)} = \\frac{-4}{4} = -1$.'],
    explanation: tip(
      'The slope is $m = -1$.',
      'Trap: $m = -1$ is not the same as $m = 1$ — the sign flips the tilt.',
    ),
  }),
  card({
    id: 'sm-neg-5',
    topic: 'negative',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [1, 2],
      [5, -4],
    ],
    slope: slope(-3, 2),
    rule: 'NEGATIVE $m$',
    steps: ['$m = \\frac{-4 - 2}{5 - 1} = \\frac{-6}{4} = -\\frac{3}{2}$.'],
    explanation: tip(
      'The slope is $m = -\\frac{3}{2}$.',
      'Pro-Tip: Simplify $-\\frac{6}{4}$ by dividing by $2$ to get $-\\frac{3}{2}$.',
    ),
  }),
  card({
    id: 'sm-sp-1',
    topic: 'special',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [-3, 2],
      [4, 2],
    ],
    slope: slope(0, 1),
    rule: 'SPECIAL $m$',
    steps: ['$y$ values match, so rise $= 0$.', '$m = \\frac{0}{7} = 0$ (horizontal line).'],
    explanation: tip(
      'The slope is $m = 0$.',
      'Pro-Tip: Horizontal lines are “flat stairs” — rise $0$, slope $0$.',
    ),
  }),
  card({
    id: 'sm-sp-2',
    topic: 'special',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [0, -3],
      [5, -3],
    ],
    slope: slope(0, 1),
    rule: 'SPECIAL $m$',
    steps: ['Same $y$ → horizontal → $m = 0$.'],
    explanation: tip(
      'The slope is $m = 0$.',
      'Trap: Slope $0$ is a real number — do not call it “undefined.” Undefined is for vertical lines.',
    ),
  }),
  card({
    id: 'sm-sp-3',
    topic: 'special',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [-2, -2],
      [4, 1],
    ],
    slope: slope(1, 2),
    rule: 'SPECIAL $m$',
    steps: ['$m = \\frac{1 - (-2)}{4 - (-2)} = \\frac{3}{6} = \\frac{1}{2}$.'],
    explanation: tip(
      'The slope is $m = \\frac{1}{2}$.',
      'Pro-Tip: Gentle uphill — rise $1$ for every run $2$.',
    ),
  }),
  card({
    id: 'sm-sp-4',
    topic: 'special',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [0, 0],
      [3, -2],
    ],
    slope: slope(-2, 3),
    rule: 'SPECIAL $m$',
    steps: ['$m = \\frac{-2 - 0}{3 - 0} = -\\frac{2}{3}$.'],
    explanation: tip(
      'The slope is $m = -\\frac{2}{3}$.',
      'Trap: Starting at the origin does not change the formula — still rise over run.',
    ),
  }),
  card({
    id: 'sm-sp-5',
    topic: 'special',
    mode: 'find-slope',
    question: 'Find the slope $m$ of the line through the two points.',
    shownPoints: [
      [-4, 3],
      [2, 3],
    ],
    slope: slope(0, 1),
    rule: 'SPECIAL $m$',
    steps: ['Constant $y = 3$ → $m = 0$.'],
    explanation: tip(
      'The slope is $m = 0$.',
      'Pro-Tip: Any two points with equal $y$ give a flat slope of zero.',
    ),
  }),
]

/* ---------- Trial 3: Graph from y = mx + b ---------- */

function graphCard(id, topic, m, b, tips) {
  const line = { m: slope(m.n ?? m, m.d ?? 1), b }
  return card({
    id,
    topic,
    mode: 'graph-line',
    question: `Graph the line by plotting two points on $y = ${formatInline(line)}$.`,
    line,
    equationLatex: formatInline(line),
    rule: 'GRAPH LINE',
    steps: [
      'Plot the $y$-intercept $(0, b)$.',
      'Use slope $m = \\frac{\\text{rise}}{\\text{run}}$ to step to a second lattice point.',
      'Any two distinct points on the line are correct.',
    ],
    explanation: tips,
  })
}

function formatInline(line) {
  const m = line.m
  const b = line.b
  if (m.n === 0) return String(b)
  let mPart
  if (m.n === 1 && m.d === 1) mPart = 'x'
  else if (m.n === -1 && m.d === 1) mPart = '-x'
  else if (m.d === 1) mPart = `${m.n}x`
  else {
    const body = `\\frac{${Math.abs(m.n)}}{${m.d}}x`
    mPart = m.n < 0 ? `-${body}` : body
  }
  if (b === 0) return mPart
  return b > 0 ? `${mPart} + ${b}` : `${mPart} - ${Math.abs(b)}`
}

export const slopeGraphYmbPracticePool = [
  graphCard('sg-int-1', 'integer-m', { n: 2, d: 1 }, 1, tip(
    'Any two points on $y = 2x + 1$ work (often $(0,1)$ and $(1,3)$).',
    'Pro-Tip: Start at $b$, then rise $2$, run $1$.',
  )),
  graphCard('sg-int-2', 'integer-m', { n: 1, d: 1 }, -2, tip(
    'Points on $y = x - 2$ are correct (e.g. $(0,-2)$ and $(2,0)$).',
    'Trap: $m = 1$ means rise $1$ run $1$ — not “do nothing.”',
  )),
  graphCard('sg-int-3', 'integer-m', { n: -1, d: 1 }, 3, tip(
    'Points on $y = -x + 3$ are correct (e.g. $(0,3)$ and $(1,2)$).',
    'Pro-Tip: Negative slope steps down as you run right.',
  )),
  graphCard('sg-int-4', 'integer-m', { n: 3, d: 1 }, -1, tip(
    'Points on $y = 3x - 1$ are correct (e.g. $(0,-1)$ and $(1,2)$).',
    'Trap: Do not stop after plotting $b$ — you need a second distinct point.',
  )),
  graphCard('sg-int-5', 'integer-m', { n: -2, d: 1 }, 2, tip(
    'Points on $y = -2x + 2$ are correct (e.g. $(0,2)$ and $(1,0)$).',
    'Pro-Tip: Down $2$, right $1$ matches $m = -2$.',
  )),
  graphCard('sg-frac-1', 'fraction-m', { n: 1, d: 2 }, 1, tip(
    'Points on $y = \\frac{1}{2}x + 1$ are correct (e.g. $(0,1)$ and $(2,2)$).',
    'Pro-Tip: For $\\frac{1}{2}$, rise $1$ and run $2$.',
  )),
  graphCard('sg-frac-2', 'fraction-m', { n: 2, d: 3 }, -1, tip(
    'Points on $y = \\frac{2}{3}x - 1$ are correct (e.g. $(0,-1)$ and $(3,1)$).',
    'Trap: Run is the denominator — move $3$ sideways, not $2$.',
  )),
  graphCard('sg-frac-3', 'fraction-m', { n: -1, d: 3 }, 2, tip(
    'Points on $y = -\\frac{1}{3}x + 2$ are correct (e.g. $(0,2)$ and $(3,1)$).',
    'Pro-Tip: Down $1$, right $3$ (or up $1$, left $3$) both encode $-\\frac{1}{3}$.',
  )),
  graphCard('sg-frac-4', 'fraction-m', { n: -2, d: 3 }, 1, tip(
    'Points on $y = -\\frac{2}{3}x + 1$ are correct (e.g. $(0,1)$ and $(3,-1)$).',
    'Trap: Keep the minus with the rise when you step right.',
  )),
  graphCard('sg-frac-5', 'fraction-m', { n: 3, d: 2 }, -2, tip(
    'Points on $y = \\frac{3}{2}x - 2$ are correct (e.g. $(0,-2)$ and $(2,1)$).',
    'Pro-Tip: Rise $3$, run $2$ lands on another integer lattice point.',
  )),
  graphCard('sg-sp-1', 'special-forms', { n: 0, d: 1 }, 3, tip(
    'Horizontal line $y = 3$: plot two points with $y = 3$ (e.g. $(0,3)$ and $(2,3)$).',
    'Pro-Tip: When $m = 0$, the graph is a flat line through $(0, b)$.',
  )),
  graphCard('sg-sp-2', 'special-forms', { n: 0, d: 1 }, -2, tip(
    'Horizontal line $y = -2$: any two points with $y = -2$ work.',
    'Trap: Do not tilt the line — slope zero stays flat.',
  )),
  graphCard('sg-sp-3', 'special-forms', { n: 2, d: 1 }, 0, tip(
    'Line $y = 2x$ through the origin (e.g. $(0,0)$ and $(1,2)$).',
    'Pro-Tip: $b = 0$ means the line crosses at the origin.',
  )),
  graphCard('sg-sp-4', 'special-forms', { n: -1, d: 1 }, 0, tip(
    'Line $y = -x$ (e.g. $(0,0)$ and $(2,-2)$).',
    'Trap: Through the origin still needs a second point to show the tilt.',
  )),
  graphCard('sg-sp-5', 'special-forms', { n: 1, d: 1 }, 0, tip(
    'Line $y = x$ (e.g. $(0,0)$ and $(3,3)$).',
    'Pro-Tip: $y = x$ is the perfect diagonal where every point has equal coordinates.',
  )),
]

/* ---------- Trial 4: Write y = mx + b ---------- */

function writeCard(id, topic, m, b, shownPoints, tips) {
  const line = { m: slope(m.n ?? m, m.d ?? 1), b }
  return card({
    id,
    topic,
    mode: 'write-equation',
    question: 'Write the equation of the graphed line in slope-intercept form $y = mx + b$.',
    line,
    shownPoints,
    showLine: true,
    rule: 'WRITE $y=mx+b$',
    steps: [
      'Read the $y$-intercept $b$ where the line crosses the $y$-axis at $(0, b)$.',
      'Pick two clear lattice points and compute $m = \\frac{\\text{rise}}{\\text{run}}$.',
      'Assemble $y = mx + b$ (watch special forms for $m = \\pm 1$ or $b = 0$).',
    ],
    explanation: tips,
  })
}

export const slopeWriteYmbPracticePool = [
  writeCard('sw-b-1', 'read-b-first', { n: 2, d: 1 }, 1, [[0, 1], [1, 3]], tip(
    'The equation is $y = 2x + 1$.',
    'Pro-Tip: Spot $b$ first at $(0,1)$, then confirm rise/run $= 2$.',
  )),
  writeCard('sw-b-2', 'read-b-first', { n: 1, d: 1 }, -3, [[0, -3], [2, -1]], tip(
    'The equation is $y = x - 3$.',
    'Trap: The intercept is $-3$, so the equation ends with $- 3$, not $+ 3$.',
  )),
  writeCard('sw-b-3', 'read-b-first', { n: -1, d: 1 }, 2, [[0, 2], [2, 0]], tip(
    'The equation is $y = -x + 2$.',
    'Pro-Tip: From $(0,2)$ to $(2,0)$ is down $2$, right $2$ → $m = -1$.',
  )),
  writeCard('sw-b-4', 'read-b-first', { n: 3, d: 1 }, -2, [[0, -2], [1, 1]], tip(
    'The equation is $y = 3x - 2$.',
    'Trap: Do not use a random point as $b$ — only $(0, b)$ is the intercept.',
  )),
  writeCard('sw-b-5', 'read-b-first', { n: -2, d: 1 }, 4, [[0, 4], [1, 2]], tip(
    'The equation is $y = -2x + 4$.',
    'Pro-Tip: Crosses at $4$, then down $2$ for each step right.',
  )),
  writeCard('sw-f-1', 'fraction-m', { n: 1, d: 2 }, 2, [[0, 2], [2, 3]], tip(
    'The equation is $y = \\frac{1}{2}x + 2$.',
    'Pro-Tip: Rise $1$, run $2$ → $m = \\frac{1}{2}$.',
  )),
  writeCard('sw-f-2', 'fraction-m', { n: 2, d: 3 }, -1, [[0, -1], [3, 1]], tip(
    'The equation is $y = \\frac{2}{3}x - 1$.',
    'Trap: Count the full run of $3$ — stopping early makes the slope too steep.',
  )),
  writeCard('sw-f-3', 'fraction-m', { n: -1, d: 2 }, 1, [[0, 1], [2, 0]], tip(
    'The equation is $y = -\\frac{1}{2}x + 1$.',
    'Pro-Tip: Down $1$, right $2$ encodes $-\\frac{1}{2}$.',
  )),
  writeCard('sw-f-4', 'fraction-m', { n: -3, d: 2 }, 2, [[0, 2], [2, -1]], tip(
    'The equation is $y = -\\frac{3}{2}x + 2$.',
    'Trap: Simplify $-\\frac{3}{2}$ — do not write $-1.5$ unless asked for decimals.',
  )),
  writeCard('sw-f-5', 'fraction-m', { n: 3, d: 2 }, -1, [[0, -1], [2, 2]], tip(
    'The equation is $y = \\frac{3}{2}x - 1$.',
    'Pro-Tip: From intercept, rise $3$ and run $2$ to check the second point.',
  )),
  writeCard('sw-sp-1', 'special-forms', { n: 0, d: 1 }, 4, [[-2, 4], [3, 4]], tip(
    'The equation is $y = 4$.',
    'Pro-Tip: Horizontal line → $m = 0$ → just $y = b$.',
  )),
  writeCard('sw-sp-2', 'special-forms', { n: 0, d: 1 }, -3, [[-1, -3], [4, -3]], tip(
    'The equation is $y = -3$.',
    'Trap: Write $y = -3$, not $y = -3x$.',
  )),
  writeCard('sw-sp-3', 'special-forms', { n: 2, d: 1 }, 0, [[0, 0], [2, 4]], tip(
    'The equation is $y = 2x$.',
    'Pro-Tip: Through the origin means $b = 0$, so drop the $+ 0$.',
  )),
  writeCard('sw-sp-4', 'special-forms', { n: -1, d: 1 }, 0, [[0, 0], [3, -3]], tip(
    'The equation is $y = -x$.',
    'Trap: $m = -1$ is written $-x$, not $-1x$ (both ok, but $-x$ is cleanest).',
  )),
  writeCard('sw-sp-5', 'special-forms', { n: 1, d: 1 }, 0, [[0, 0], [4, 4]], tip(
    'The equation is $y = x$.',
    'Pro-Tip: $m = 1$ and $b = 0$ collapse to the simplest line: $y = x$.',
  )),
]

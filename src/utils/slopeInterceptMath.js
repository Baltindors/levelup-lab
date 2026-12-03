/** Default mobile-friendly grid window (±6). */
export const DEFAULT_GRID = Object.freeze({
  xMin: -6,
  xMax: 6,
  yMin: -6,
  yMax: 6,
})

/**
 * @param {number} a
 * @param {number} b
 */
export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a))
  let y = Math.abs(Math.trunc(b))
  while (y) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

/**
 * Normalize a fraction. Sign lives on the numerator; denominator > 0.
 * @param {number} num
 * @param {number} den
 * @returns {{ n: number, d: number }}
 */
export function simplifyFraction(num, den = 1) {
  let n = Number(num)
  let d = Number(den)
  if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) {
    return { n: 0, d: 1 }
  }
  if (d < 0) {
    n = -n
    d = -d
  }
  n = Math.trunc(n)
  d = Math.trunc(d)
  const g = gcd(n, d)
  return { n: n / g, d: d / g }
}

/**
 * @param {{ n: number, d: number } | { num: number, den: number } | { sign?: number, num: number, den: number } | number} value
 * @returns {{ n: number, d: number }}
 */
export function toFraction(value) {
  if (typeof value === 'number') {
    return simplifyFraction(value, 1)
  }
  if (!value || typeof value !== 'object') {
    return { n: 0, d: 1 }
  }
  if ('n' in value && 'd' in value) {
    return simplifyFraction(value.n, value.d)
  }
  const sign = value.sign != null && Number(value.sign) < 0 ? -1 : 1
  const num = Number(value.num ?? value.n ?? 0)
  const den = Number(value.den ?? value.d ?? 1)
  return simplifyFraction(sign * Math.abs(num), den)
}

/**
 * @param {unknown} a
 * @param {unknown} b
 */
export function fractionsEqual(a, b) {
  const fa = toFraction(a)
  const fb = toFraction(b)
  return fa.n === fb.n && fa.d === fb.d
}

/**
 * Parse strings like "2", "-2/3", "1/-2", "+4".
 * @param {string|number} raw
 * @returns {{ n: number, d: number } | null}
 */
export function parseFraction(raw) {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return simplifyFraction(raw, 1)
  }
  const s = String(raw ?? '')
    .trim()
    .replace(/\s+/g, '')
  if (!s) return null
  const slash = s.indexOf('/')
  if (slash === -1) {
    const n = Number(s)
    if (!Number.isFinite(n)) return null
    return simplifyFraction(n, 1)
  }
  const left = s.slice(0, slash)
  const right = s.slice(slash + 1)
  const n = Number(left)
  const d = Number(right)
  if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null
  return simplifyFraction(n, d)
}

/**
 * Convert { sign, num, den } style student payload into a fraction.
 * @param {{ sign?: number, num?: number|string, den?: number|string } | null | undefined} payload
 */
export function fractionFromSignedParts(payload) {
  if (!payload) return null
  const num = Number(payload.num)
  const den = Number(payload.den ?? 1)
  if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null
  const sign = payload.sign != null && Number(payload.sign) < 0 ? -1 : 1
  // Zero slope is never negative.
  if (num === 0) return { n: 0, d: 1 }
  return simplifyFraction(sign * Math.abs(num), Math.abs(den))
}

/**
 * @param {{ n: number, d: number }} frac
 */
export function fractionToNumber(frac) {
  const f = toFraction(frac)
  return f.n / f.d
}

/**
 * Slope between two points as a simplified fraction. null if vertical.
 * @param {[number, number]} p1
 * @param {[number, number]} p2
 */
export function slopeFromPoints(p1, p2) {
  const [x1, y1] = p1
  const [x2, y2] = p2
  const run = x2 - x1
  const rise = y2 - y1
  if (run === 0) return null
  return simplifyFraction(rise, run)
}

/**
 * @param {{ n: number, d: number } | number} m
 * @param {number} b
 * @param {number} x
 */
export function yAt(m, b, x) {
  return fractionToNumber(m) * x + Number(b)
}

/**
 * True when (x, y) lies on y = mx + b (exact for rational m and integer coords).
 * @param {{ n: number, d: number } | number} m
 * @param {number} b
 * @param {number} x
 * @param {number} y
 */
export function pointOnLine(m, b, x, y) {
  const f = toFraction(m)
  // y = (n/d)x + b  =>  d(y - b) = n x
  return f.d * (y - b) === f.n * x
}

/**
 * Format slope-intercept as KaTeX (without outer $).
 * @param {{ m: { n: number, d: number } | number, b: number }} line
 */
export function formatYmxbLatex(line) {
  const m = toFraction(line.m)
  const b = Number(line.b) || 0

  let mPart = ''
  if (m.n === 0) {
    mPart = ''
  } else if (m.n === 1 && m.d === 1) {
    mPart = 'x'
  } else if (m.n === -1 && m.d === 1) {
    mPart = '-x'
  } else if (m.d === 1) {
    mPart = `${m.n}x`
  } else {
    const absN = Math.abs(m.n)
    const body = `\\frac{${absN}}{${m.d}}x`
    mPart = m.n < 0 ? `-${body}` : body
  }

  if (m.n === 0) {
    return `y = ${b}`
  }

  if (b === 0) {
    return `y = ${mPart}`
  }

  const bPart = b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`
  return `y = ${mPart}${bPart}`
}

/**
 * Format a fraction as KaTeX.
 * @param {{ n: number, d: number } | number} value
 */
export function formatFractionLatex(value) {
  const f = toFraction(value)
  if (f.d === 1) return String(f.n)
  const absN = Math.abs(f.n)
  const body = `\\frac{${absN}}{${f.d}}`
  return f.n < 0 ? `-${body}` : body
}

/**
 * @param {{ xMin?: number, xMax?: number, yMin?: number, yMax?: number } | null | undefined} bounds
 */
export function normalizeBounds(bounds) {
  if (!bounds) return { ...DEFAULT_GRID }
  return {
    xMin: bounds.xMin ?? DEFAULT_GRID.xMin,
    xMax: bounds.xMax ?? DEFAULT_GRID.xMax,
    yMin: bounds.yMin ?? DEFAULT_GRID.yMin,
    yMax: bounds.yMax ?? DEFAULT_GRID.yMax,
  }
}

/**
 * Integer lattice points on the line inside bounds.
 * @param {{ n: number, d: number } | number} m
 * @param {number} b
 * @param {{ xMin?: number, xMax?: number, yMin?: number, yMax?: number }} [bounds]
 * @returns {Array<[number, number]>}
 */
export function integerPointsOnLine(m, b, bounds) {
  const g = normalizeBounds(bounds)
  const f = toFraction(m)
  const points = []
  for (let x = g.xMin; x <= g.xMax; x += 1) {
    if ((f.n * x) % f.d !== 0) continue
    const y = (f.n * x) / f.d + b
    if (!Number.isInteger(y)) continue
    if (y < g.yMin || y > g.yMax) continue
    points.push([x, y])
  }
  return points
}

/**
 * Pick a second integer point from (0, b) using slope rise/run, staying in bounds.
 * Prefers stepping +run (or −run if needed). Returns null if none found.
 * @param {number} b
 * @param {{ n: number, d: number } | number} m
 * @param {{ xMin?: number, xMax?: number, yMin?: number, yMax?: number }} [bounds]
 * @returns {[number, number] | null}
 */
export function secondPointFromSlope(b, m, bounds) {
  const g = normalizeBounds(bounds)
  const f = toFraction(m)
  if (f.n === 0) {
    // Horizontal: any other x with same y
    for (const x of [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6]) {
      if (x >= g.xMin && x <= g.xMax && b >= g.yMin && b <= g.yMax) {
        return [x, b]
      }
    }
    return null
  }

  const candidates = [
    [f.d, f.n],
    [-f.d, -f.n],
    [2 * f.d, 2 * f.n],
    [-2 * f.d, -2 * f.n],
    [3 * f.d, 3 * f.n],
    [-3 * f.d, -3 * f.n],
  ]

  for (const [run, rise] of candidates) {
    const x = run
    const y = b + rise
    if (x >= g.xMin && x <= g.xMax && y >= g.yMin && y <= g.yMax) {
      return [x, y]
    }
  }

  const pts = integerPointsOnLine(f, b, g).filter(([x]) => x !== 0)
  return pts[0] ?? null
}

/**
 * Compare two point lists as multisets (order-independent).
 * @param {Array<[number, number]>} a
 * @param {Array<[number, number]>} b
 */
export function pointsMultisetEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false
  const key = (p) => `${p[0]},${p[1]}`
  const counts = new Map()
  for (const p of a) {
    const k = key(p)
    counts.set(k, (counts.get(k) || 0) + 1)
  }
  for (const p of b) {
    const k = key(p)
    const n = counts.get(k) || 0
    if (n <= 0) return false
    counts.set(k, n - 1)
  }
  return true
}

/**
 * True if two distinct points are equal as unordered pair.
 * @param {[number, number]} a
 * @param {[number, number]} b
 */
export function samePoint(a, b) {
  return a[0] === b[0] && a[1] === b[1]
}

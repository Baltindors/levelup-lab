import {
  fractionFromSignedParts,
  fractionsEqual,
  normalizeBounds,
  pointOnLine,
  pointsMultisetEqual,
  samePoint,
  simplifyFraction,
  slopeFromPoints,
  toFraction,
} from './slopeInterceptMath'

/**
 * Normalize line definition from a pool card.
 * @param {{ m?: unknown, b?: number, line?: { m?: unknown, b?: number } }} question
 */
export function resolveLine(question) {
  const raw = question?.line ?? question
  const m = toFraction(raw?.m ?? { n: 0, d: 1 })
  const b = Number(raw?.b ?? 0)
  return { m, b }
}

/**
 * Grade student answers for a slope-intercept drill card.
 * @param {object} question
 * @param {object} studentAnswers
 * @returns {{ correct: boolean, expected: object, details: object }}
 */
export function gradeSlopeAnswer(question, studentAnswers = {}) {
  const mode = question?.mode
  const bounds = normalizeBounds(question?.gridBounds)

  if (mode === 'identify-coords') {
    const target = question.targetPoint ?? question.shownPoints?.[0]
    const expected = target ? { x: target[0], y: target[1] } : null
    const x = Number(studentAnswers.x)
    const y = Number(studentAnswers.y)
    const correct =
      expected != null &&
      Number.isInteger(x) &&
      Number.isInteger(y) &&
      x === expected.x &&
      y === expected.y
    return {
      correct,
      expected,
      details: { xOk: correct, yOk: correct, bounds },
    }
  }

  if (mode === 'plot-points') {
    const expected = Array.isArray(question.targetPoints) ? question.targetPoints : []
    const points = Array.isArray(studentAnswers.points) ? studentAnswers.points : []
    const normalized = points
      .map((p) => [Number(p[0]), Number(p[1])])
      .filter((p) => Number.isInteger(p[0]) && Number.isInteger(p[1]))
    const correct = pointsMultisetEqual(normalized, expected)
    return {
      correct,
      expected: { points: expected },
      details: { plotted: normalized, bounds },
    }
  }

  if (mode === 'find-slope') {
    let expected = question.slope != null ? toFraction(question.slope) : null
    if (!expected && Array.isArray(question.shownPoints) && question.shownPoints.length >= 2) {
      expected = slopeFromPoints(question.shownPoints[0], question.shownPoints[1])
    }
    const got = fractionFromSignedParts(studentAnswers)
    const correct = expected != null && got != null && fractionsEqual(got, expected)
    return {
      correct,
      expected: { slope: expected },
      details: { student: got, bounds },
    }
  }

  if (mode === 'graph-line') {
    const line = resolveLine(question)
    const points = Array.isArray(studentAnswers.points) ? studentAnswers.points : []
    const normalized = points
      .map((p) => [Number(p[0]), Number(p[1])])
      .filter((p) => Number.isInteger(p[0]) && Number.isInteger(p[1]))

    const pair =
      normalized.length === 2 && !samePoint(normalized[0], normalized[1]) ? normalized : null

    const onLine =
      pair != null &&
      pointOnLine(line.m, line.b, pair[0][0], pair[0][1]) &&
      pointOnLine(line.m, line.b, pair[1][0], pair[1][1])

    return {
      correct: Boolean(onLine),
      expected: { line, intercept: [0, line.b] },
      details: {
        plotted: normalized,
        distinct: pair != null,
        bounds,
      },
    }
  }

  if (mode === 'write-equation') {
    const line = resolveLine(question)
    const mGot = fractionFromSignedParts(studentAnswers.m ?? studentAnswers)
    const bRaw = studentAnswers.b
    const bGot = Number(bRaw)
    const mOk = mGot != null && fractionsEqual(mGot, line.m)
    const bOk = Number.isInteger(bGot) && bGot === line.b
    return {
      correct: mOk && bOk,
      expected: { line },
      details: { mOk, bOk, studentM: mGot, studentB: bGot, bounds },
    }
  }

  return {
    correct: false,
    expected: null,
    details: { error: `Unknown mode: ${mode}` },
  }
}

/**
 * Helper for pool authors: build a slope object.
 * @param {number} n
 * @param {number} [d=1]
 */
export function slope(n, d = 1) {
  return simplifyFraction(n, d)
}

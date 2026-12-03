<script setup>
import { computed, ref, watch } from 'vue'
import {
  DEFAULT_GRID,
  fractionToNumber,
  normalizeBounds,
  toFraction,
} from '../../../utils/slopeInterceptMath'

const props = defineProps({
  xMin: { type: Number, default: DEFAULT_GRID.xMin },
  xMax: { type: Number, default: DEFAULT_GRID.xMax },
  yMin: { type: Number, default: DEFAULT_GRID.yMin },
  yMax: { type: Number, default: DEFAULT_GRID.yMax },
  /** readonly | plot | plot-max-2 | drag-existing | sandbox-mb */
  mode: { type: String, default: 'readonly' },
  points: { type: Array, default: () => [] },
  maxPoints: { type: Number, default: 8 },
  /** Draw line from y = mx + b */
  line: { type: Object, default: null },
  /** When true and ≥2 points, draw line through first two points */
  showLineFromPoints: { type: Boolean, default: true },
  /** Rise/run triangle anchored at a point */
  riseRunOrigin: { type: Array, default: null },
  riseRun: { type: Object, default: null },
  /** Highlight y-intercept at (0, b). Pass number b, or true to use line.b */
  highlightIntercept: { type: [Boolean, Number], default: false },
  ghostPoints: { type: Array, default: () => [] },
  ghostLine: { type: Object, default: null },
  showPointLabels: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  showControls: { type: Boolean, default: true },
  ariaLabel: { type: String, default: 'Coordinate plane' },
})

const emit = defineEmits(['update:points'])

const width = 390
const height = 390
const pad = 28

const bounds = computed(() =>
  normalizeBounds({
    xMin: props.xMin,
    xMax: props.xMax,
    yMin: props.yMin,
    yMax: props.yMax,
  }),
)

const interactive = computed(
  () =>
    !props.disabled &&
    (props.mode === 'plot' || props.mode === 'plot-max-2' || props.mode === 'drag-existing'),
)

const pointCap = computed(() => {
  if (props.mode === 'plot-max-2') return 2
  return props.maxPoints
})

function toSvgX(x) {
  const { xMin, xMax } = bounds.value
  return pad + ((x - xMin) / (xMax - xMin)) * (width - 2 * pad)
}

function toSvgY(y) {
  const { yMin, yMax } = bounds.value
  return pad + ((yMax - y) / (yMax - yMin)) * (height - 2 * pad)
}

function fromSvg(clientX, clientY, svgEl) {
  const rect = svgEl.getBoundingClientRect()
  const sx = ((clientX - rect.left) / rect.width) * width
  const sy = ((clientY - rect.top) / rect.height) * height
  const { xMin, xMax, yMin, yMax } = bounds.value
  const x = xMin + ((sx - pad) / (width - 2 * pad)) * (xMax - xMin)
  const y = yMax - ((sy - pad) / (height - 2 * pad)) * (yMax - yMin)
  return {
    x: Math.round(x),
    y: Math.round(y),
  }
}

function inBounds(x, y) {
  const g = bounds.value
  return x >= g.xMin && x <= g.xMax && y >= g.yMin && y <= g.yMax
}

const xTicks = computed(() => {
  const t = []
  for (let x = bounds.value.xMin; x <= bounds.value.xMax; x += 1) t.push(x)
  return t
})

const yTicks = computed(() => {
  const t = []
  for (let y = bounds.value.yMin; y <= bounds.value.yMax; y += 1) t.push(y)
  return t
})

const localPoints = ref(props.points.map((p) => [p[0], p[1]]))

watch(
  () => props.points,
  (next) => {
    const serialized = JSON.stringify(next)
    if (serialized !== JSON.stringify(localPoints.value)) {
      localPoints.value = (next || []).map((p) => [p[0], p[1]])
    }
  },
  { deep: true },
)

function commit(next) {
  localPoints.value = next
  emit('update:points', next.map((p) => [p[0], p[1]]))
}

const hud = ref(null)
const hoverLabel = ref(null)

const dragIndex = ref(-1)
const movedDuringDrag = ref(false)
const createdOnDown = ref(false)
const pointerId = ref(null)

function pointIndexAt(x, y) {
  return localPoints.value.findIndex((p) => p[0] === x && p[1] === y)
}

function lineEndpoints(mRaw, b) {
  const m = fractionToNumber(toFraction(mRaw))
  const g = bounds.value
  if (!Number.isFinite(m)) return null
  if (m === 0) {
    return [
      [g.xMin, b],
      [g.xMax, b],
    ]
  }
  const candidates = []
  // intersections with vertical bounds
  for (const x of [g.xMin, g.xMax]) {
    const y = m * x + b
    if (y >= g.yMin - 1e-9 && y <= g.yMax + 1e-9) candidates.push([x, y])
  }
  // intersections with horizontal bounds
  for (const y of [g.yMin, g.yMax]) {
    const x = (y - b) / m
    if (x >= g.xMin - 1e-9 && x <= g.xMax + 1e-9) candidates.push([x, y])
  }
  // dedupe near-duplicates
  const uniq = []
  for (const p of candidates) {
    if (!uniq.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6)) uniq.push(p)
  }
  if (uniq.length < 2) return null
  return [uniq[0], uniq[1]]
}

const primaryLine = computed(() => {
  if (props.line) {
    return lineEndpoints(props.line.m, Number(props.line.b) || 0)
  }
  if (
    props.showLineFromPoints &&
    (props.mode === 'plot-max-2' || props.mode === 'drag-existing' || props.mode === 'plot') &&
    localPoints.value.length >= 2
  ) {
    const [x1, y1] = localPoints.value[0]
    const [x2, y2] = localPoints.value[1]
    if (x1 === x2) {
      // vertical — draw within y bounds
      return [
        [x1, bounds.value.yMin],
        [x1, bounds.value.yMax],
      ]
    }
    const m = (y2 - y1) / (x2 - x1)
    const b = y1 - m * x1
    return lineEndpoints(m, b)
  }
  return null
})

const ghostLineSeg = computed(() => {
  if (!props.ghostLine) return null
  return lineEndpoints(props.ghostLine.m, Number(props.ghostLine.b) || 0)
})

const interceptB = computed(() => {
  if (props.highlightIntercept === false || props.highlightIntercept == null) return null
  if (props.highlightIntercept === true) {
    return props.line != null ? Number(props.line.b) || 0 : null
  }
  return Number(props.highlightIntercept)
})

const riseRunPoly = computed(() => {
  if (!props.riseRun || !props.riseRunOrigin) return null
  const [ox, oy] = props.riseRunOrigin
  const run = Number(props.riseRun.run) || 0
  const rise = Number(props.riseRun.rise) || 0
  if (run === 0 && rise === 0) return null
  return {
    origin: [ox, oy],
    corner: [ox + run, oy],
    end: [ox + run, oy + rise],
  }
})

function onPointerDown(event) {
  if (!interactive.value) return
  const svg = event.currentTarget
  const { x, y } = fromSvg(event.clientX, event.clientY, svg)
  hud.value = { x, y }
  hoverLabel.value = { x, y, sx: toSvgX(x), sy: toSvgY(y) - 18 }

  if (!inBounds(x, y)) return

  const idx = pointIndexAt(x, y)
  movedDuringDrag.value = false
  createdOnDown.value = false
  pointerId.value = event.pointerId
  svg.setPointerCapture?.(event.pointerId)

  if (idx >= 0) {
    dragIndex.value = idx
    return
  }

  // Empty cell: add if under cap (plot / plot-max-2)
  if (props.mode === 'plot' || props.mode === 'plot-max-2') {
    if (localPoints.value.length < pointCap.value) {
      const next = [...localPoints.value, [x, y]]
      commit(next)
      dragIndex.value = next.length - 1
      createdOnDown.value = true
    }
  }
}

function onPointerMove(event) {
  const svg = event.currentTarget
  const { x, y } = fromSvg(event.clientX, event.clientY, svg)
  if (inBounds(x, y)) {
    hud.value = { x, y }
    hoverLabel.value = { x, y, sx: toSvgX(x), sy: toSvgY(y) - 18 }
  }

  if (!interactive.value || dragIndex.value < 0) return
  if (pointerId.value != null && event.pointerId !== pointerId.value) return
  if (!inBounds(x, y)) return

  const cur = localPoints.value[dragIndex.value]
  if (!cur || (cur[0] === x && cur[1] === y)) return

  // Avoid landing on another existing point
  const clash = localPoints.value.findIndex(
    (p, i) => i !== dragIndex.value && p[0] === x && p[1] === y,
  )
  if (clash >= 0) return

  movedDuringDrag.value = true
  const next = localPoints.value.map((p, i) => (i === dragIndex.value ? [x, y] : p))
  commit(next)
}

function onPointerUp(event) {
  const svg = event.currentTarget
  if (pointerId.value != null) {
    try {
      svg.releasePointerCapture?.(pointerId.value)
    } catch {
      /* ignore */
    }
  }

  // Tap an already-existing point without drag → remove (plot / plot-max-2).
  // Skip when this pointerdown just created the point.
  if (
    interactive.value &&
    dragIndex.value >= 0 &&
    !movedDuringDrag.value &&
    !createdOnDown.value &&
    (props.mode === 'plot' || props.mode === 'plot-max-2')
  ) {
    const next = localPoints.value.filter((_, i) => i !== dragIndex.value)
    commit(next)
  }

  dragIndex.value = -1
  movedDuringDrag.value = false
  createdOnDown.value = false
  pointerId.value = null
}

function onPointerLeave() {
  if (dragIndex.value < 0) {
    hoverLabel.value = null
  }
}

function undoPoint() {
  if (!interactive.value || !localPoints.value.length) return
  commit(localPoints.value.slice(0, -1))
}

function clearPoints() {
  if (!interactive.value) return
  commit([])
}

function resetPoints() {
  clearPoints()
  hud.value = null
  hoverLabel.value = null
}
</script>

<template>
  <div class="coord-plane space-y-2">
    <div
      class="flex min-h-10 items-center justify-between gap-2 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-panel)] px-3 py-2"
      aria-live="polite"
    >
      <p class="text-sm font-semibold text-[var(--color-muted)]">Live coordinate</p>
      <p class="font-mono text-base font-bold text-[var(--color-accent)]">
        <template v-if="hud">({{ hud.x }}, {{ hud.y }})</template>
        <template v-else>—</template>
      </p>
    </div>

    <div
      class="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      <svg
        class="coord-plane__svg block h-auto w-full select-none"
        :viewBox="`0 0 ${width} ${height}`"
        role="img"
        :aria-label="ariaLabel"
        @pointerdown.prevent="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @pointerleave="onPointerLeave"
      >
        <!-- Grid -->
        <g stroke="var(--color-border)" stroke-width="1">
          <line
            v-for="x in xTicks"
            :key="`vx-${x}`"
            :x1="toSvgX(x)"
            :y1="toSvgY(bounds.yMin)"
            :x2="toSvgX(x)"
            :y2="toSvgY(bounds.yMax)"
          />
          <line
            v-for="y in yTicks"
            :key="`hy-${y}`"
            :x1="toSvgX(bounds.xMin)"
            :y1="toSvgY(y)"
            :x2="toSvgX(bounds.xMax)"
            :y2="toSvgY(y)"
          />
        </g>

        <!-- Axes -->
        <line
          :x1="toSvgX(bounds.xMin)"
          :y1="toSvgY(0)"
          :x2="toSvgX(bounds.xMax)"
          :y2="toSvgY(0)"
          stroke="var(--color-text)"
          stroke-width="2.5"
        />
        <line
          :x1="toSvgX(0)"
          :y1="toSvgY(bounds.yMin)"
          :x2="toSvgX(0)"
          :y2="toSvgY(bounds.yMax)"
          stroke="var(--color-text)"
          stroke-width="2.5"
        />

        <!-- Tick labels -->
        <g fill="var(--color-muted)" font-size="11" font-family="ui-monospace, monospace">
          <text
            v-for="x in xTicks"
            v-show="x !== 0"
            :key="`xl-${x}`"
            :x="toSvgX(x)"
            :y="toSvgY(0) + 14"
            text-anchor="middle"
          >
            {{ x }}
          </text>
          <text
            v-for="y in yTicks"
            v-show="y !== 0"
            :key="`yl-${y}`"
            :x="toSvgX(0) - 8"
            :y="toSvgY(y) + 4"
            text-anchor="end"
          >
            {{ y }}
          </text>
          <text :x="toSvgX(0) - 8" :y="toSvgY(0) + 14" text-anchor="end">0</text>
          <text
            :x="toSvgX(bounds.xMax) - 4"
            :y="toSvgY(0) - 8"
            fill="var(--color-text)"
            font-size="12"
            font-weight="700"
          >
            x
          </text>
          <text
            :x="toSvgX(0) + 10"
            :y="toSvgY(bounds.yMax) + 12"
            fill="var(--color-text)"
            font-size="12"
            font-weight="700"
          >
            y
          </text>
        </g>

        <!-- Ghost line -->
        <line
          v-if="ghostLineSeg"
          :x1="toSvgX(ghostLineSeg[0][0])"
          :y1="toSvgY(ghostLineSeg[0][1])"
          :x2="toSvgX(ghostLineSeg[1][0])"
          :y2="toSvgY(ghostLineSeg[1][1])"
          stroke="var(--color-muted)"
          stroke-width="2"
          stroke-dasharray="6 4"
          opacity="0.85"
        />

        <!-- Primary line -->
        <line
          v-if="primaryLine"
          :x1="toSvgX(primaryLine[0][0])"
          :y1="toSvgY(primaryLine[0][1])"
          :x2="toSvgX(primaryLine[1][0])"
          :y2="toSvgY(primaryLine[1][1])"
          stroke="var(--color-primary)"
          stroke-width="3"
          stroke-linecap="round"
        />

        <!-- Rise / run triangle -->
        <g v-if="riseRunPoly" fill="none" stroke="var(--color-accent)" stroke-width="2">
          <polyline
            :points="`
              ${toSvgX(riseRunPoly.origin[0])},${toSvgY(riseRunPoly.origin[1])}
              ${toSvgX(riseRunPoly.corner[0])},${toSvgY(riseRunPoly.corner[1])}
              ${toSvgX(riseRunPoly.end[0])},${toSvgY(riseRunPoly.end[1])}
            `"
          />
          <text
            :x="(toSvgX(riseRunPoly.origin[0]) + toSvgX(riseRunPoly.corner[0])) / 2"
            :y="toSvgY(riseRunPoly.corner[1]) + (riseRunPoly.end[1] >= riseRunPoly.corner[1] ? 14 : -6)"
            fill="var(--color-accent)"
            font-size="11"
            text-anchor="middle"
          >
            run {{ riseRun?.run }}
          </text>
          <text
            :x="toSvgX(riseRunPoly.corner[0]) + 8"
            :y="(toSvgY(riseRunPoly.corner[1]) + toSvgY(riseRunPoly.end[1])) / 2"
            fill="var(--color-accent)"
            font-size="11"
          >
            rise {{ riseRun?.rise }}
          </text>
        </g>

        <!-- Ghost points -->
        <g v-for="(p, i) in ghostPoints" :key="`gp-${i}`">
          <circle
            :cx="toSvgX(p[0])"
            :cy="toSvgY(p[1])"
            r="7"
            fill="transparent"
            stroke="var(--color-muted)"
            stroke-width="2"
            stroke-dasharray="3 2"
          />
        </g>

        <!-- Y-intercept marker -->
        <g v-if="interceptB != null && inBounds(0, interceptB)">
          <rect
            :x="toSvgX(0) - 8"
            :y="toSvgY(interceptB) - 8"
            width="16"
            height="16"
            rx="2"
            fill="var(--color-accent)"
            stroke="var(--color-text)"
            stroke-width="1.5"
          />
          <text
            :x="toSvgX(0) + 14"
            :y="toSvgY(interceptB) + 4"
            fill="var(--color-accent)"
            font-size="11"
            font-weight="700"
          >
            (0, {{ interceptB }})
          </text>
        </g>

        <!-- Plotted points -->
        <g v-for="(p, i) in localPoints" :key="`pt-${i}-${p[0]}-${p[1]}`">
          <circle
            :cx="toSvgX(p[0])"
            :cy="toSvgY(p[1])"
            r="10"
            fill="var(--color-primary)"
            stroke="var(--color-text)"
            stroke-width="2"
          />
          <text
            v-if="showPointLabels"
            :x="toSvgX(p[0])"
            :y="toSvgY(p[1]) - 14"
            fill="var(--color-text)"
            font-size="11"
            font-weight="700"
            text-anchor="middle"
          >
            ({{ p[0] }}, {{ p[1] }})
          </text>
        </g>

        <!-- Floating touch label -->
        <g v-if="hoverLabel && interactive">
          <rect
            :x="hoverLabel.sx - 28"
            :y="hoverLabel.sy - 14"
            width="56"
            height="18"
            rx="4"
            fill="var(--color-panel)"
            stroke="var(--color-accent)"
            stroke-width="1"
          />
          <text
            :x="hoverLabel.sx"
            :y="hoverLabel.sy"
            fill="var(--color-accent)"
            font-size="11"
            font-weight="700"
            text-anchor="middle"
          >
            ({{ hoverLabel.x }}, {{ hoverLabel.y }})
          </text>
        </g>
      </svg>
    </div>

    <div v-if="showControls && interactive" class="flex flex-wrap gap-2">
      <button type="button" class="math-btn math-btn--ghost" @click="undoPoint">Undo point</button>
      <button type="button" class="math-btn math-btn--ghost" @click="clearPoints">Clear graph</button>
      <button type="button" class="math-btn math-btn--ghost" @click="resetPoints">Reset</button>
    </div>
  </div>
</template>

<style scoped>
.coord-plane__svg {
  touch-action: none;
  cursor: crosshair;
}
</style>

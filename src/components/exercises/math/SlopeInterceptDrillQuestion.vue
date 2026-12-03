<script setup>
import { computed, ref, watch } from 'vue'
import { renderKatex } from '../../../utils/mathKatex'
import { formatYmxbLatex, normalizeBounds, toFraction } from '../../../utils/slopeInterceptMath'
import { resolveLine } from '../../../utils/slopeInterceptGrade'
import CoordinatePlane from '../common/CoordinatePlane.vue'
import SlopeFractionInput from './SlopeFractionInput.vue'

const props = defineProps({
  question: { type: Object, required: true },
  submit: { type: Function, required: true },
  feedback: { type: String, default: null },
})

const locked = computed(() => Boolean(props.feedback))
const bounds = computed(() => normalizeBounds(props.question.gridBounds))

const points = ref([])
const xSign = ref(1)
const xMag = ref(0)
const ySign = ref(1)
const yMag = ref(0)
const mSign = ref(1)
const mNum = ref('')
const mDen = ref(1)
const bSign = ref(1)
const bMag = ref('')

const mode = computed(() => props.question.mode)

function resetForm() {
  points.value = []
  xSign.value = 1
  xMag.value = 0
  ySign.value = 1
  yMag.value = 0
  mSign.value = 1
  mNum.value = ''
  mDen.value = 1
  bSign.value = 1
  bMag.value = ''
}

watch(
  () => props.question.id,
  () => resetForm(),
  { immediate: true },
)

const shownPoints = computed(() => props.question.shownPoints || [])
const line = computed(() => {
  if (props.question.line || props.question.mode === 'graph-line' || props.question.mode === 'write-equation') {
    try {
      return resolveLine(props.question)
    } catch {
      return null
    }
  }
  return null
})

const equationHtml = computed(() => {
  if (!line.value) return ''
  return renderKatex(`$${formatYmxbLatex(line.value)}$`, true)
})

const promptHtml = computed(() => renderKatex(props.question.question || ''))

const ghostLine = computed(() => {
  if (props.feedback !== 'incorrect') return null
  if (mode.value === 'graph-line' || mode.value === 'write-equation') return line.value
  return null
})

const ghostPoints = computed(() => {
  if (props.feedback !== 'incorrect') return []
  if (mode.value === 'plot-points') return props.question.targetPoints || []
  if (mode.value === 'identify-coords') {
    return props.question.targetPoint ? [props.question.targetPoint] : shownPoints.value
  }
  if (mode.value === 'find-slope') return shownPoints.value
  if (mode.value === 'graph-line' && line.value) {
    return [[0, line.value.b]]
  }
  return []
})

const riseRunOverlay = computed(() => {
  if (props.feedback !== 'incorrect') return null
  if (mode.value === 'find-slope' && shownPoints.value.length >= 2) {
    const [a, b] = shownPoints.value
    return {
      origin: a,
      riseRun: { rise: b[1] - a[1], run: b[0] - a[0] },
    }
  }
  if (mode.value === 'graph-line' && line.value) {
    const m = toFraction(line.value.m)
    return {
      origin: [0, line.value.b],
      riseRun: { rise: m.n, run: m.d === 0 ? 1 : m.d },
    }
  }
  return null
})

const canSubmit = computed(() => {
  if (locked.value) return false
  if (mode.value === 'identify-coords') return true
  if (mode.value === 'plot-points') {
    const need = props.question.maxPoints || (props.question.targetPoints || []).length || 1
    return points.value.length === need
  }
  if (mode.value === 'find-slope') {
    return String(mNum.value).trim() !== '' && Number(mDen.value) !== 0
  }
  if (mode.value === 'graph-line') {
    return points.value.length === 2
  }
  if (mode.value === 'write-equation') {
    return String(mNum.value).trim() !== '' && String(bMag.value).trim() !== ''
  }
  return false
})

function signedInt(sign, mag) {
  const n = Math.abs(Number(mag) || 0)
  return (Number(sign) < 0 ? -1 : 1) * n
}

function onSubmit() {
  if (!canSubmit.value) return
  if (mode.value === 'identify-coords') {
    props.submit({ x: signedInt(xSign.value, xMag.value), y: signedInt(ySign.value, yMag.value) })
    return
  }
  if (mode.value === 'plot-points') {
    props.submit({ points: points.value.map((p) => [p[0], p[1]]) })
    return
  }
  if (mode.value === 'find-slope') {
    props.submit({
      sign: Number(mSign.value) < 0 ? -1 : 1,
      num: Math.abs(Number(mNum.value) || 0),
      den: Math.abs(Number(mDen.value) || 1),
    })
    return
  }
  if (mode.value === 'graph-line') {
    props.submit({ points: points.value.map((p) => [p[0], p[1]]) })
    return
  }
  if (mode.value === 'write-equation') {
    props.submit({
      m: {
        sign: Number(mSign.value) < 0 ? -1 : 1,
        num: Math.abs(Number(mNum.value) || 0),
        den: Math.abs(Number(mDen.value) || 1),
      },
      b: signedInt(bSign.value, bMag.value),
    })
  }
}
</script>

<template>
  <div class="theme-card space-y-4 border border-[var(--color-border)] bg-[var(--color-panel)] p-4 shadow-sm sm:p-5">
    <p class="text-sm text-[var(--color-muted)]" v-html="promptHtml" />
    <div v-if="mode === 'graph-line'" class="overflow-x-auto max-w-full py-1" v-html="equationHtml" />

    <CoordinatePlane
      v-if="mode === 'identify-coords'"
      mode="readonly"
      :x-min="bounds.xMin"
      :x-max="bounds.xMax"
      :y-min="bounds.yMin"
      :y-max="bounds.yMax"
      :points="shownPoints"
      :ghost-points="ghostPoints"
      :show-controls="false"
      aria-label="Identify coordinates graph"
    />

    <CoordinatePlane
      v-else-if="mode === 'plot-points'"
      mode="plot"
      :x-min="bounds.xMin"
      :x-max="bounds.xMax"
      :y-min="bounds.yMin"
      :y-max="bounds.yMax"
      :points="points"
      :max-points="question.maxPoints || (question.targetPoints || []).length || 1"
      :ghost-points="ghostPoints"
      :disabled="locked"
      aria-label="Plot points graph"
      @update:points="points = $event"
    />

    <CoordinatePlane
      v-else-if="mode === 'find-slope'"
      mode="readonly"
      :x-min="bounds.xMin"
      :x-max="bounds.xMax"
      :y-min="bounds.yMin"
      :y-max="bounds.yMax"
      :points="shownPoints"
      :show-line-from-points="true"
      :rise-run-origin="riseRunOverlay?.origin || null"
      :rise-run="riseRunOverlay?.riseRun || null"
      :show-controls="false"
      aria-label="Find slope graph"
    />

    <CoordinatePlane
      v-else-if="mode === 'graph-line'"
      mode="plot-max-2"
      :x-min="bounds.xMin"
      :x-max="bounds.xMax"
      :y-min="bounds.yMin"
      :y-max="bounds.yMax"
      :points="points"
      :ghost-line="ghostLine"
      :ghost-points="ghostPoints"
      :highlight-intercept="feedback === 'incorrect' ? line?.b : false"
      :rise-run-origin="riseRunOverlay?.origin || null"
      :rise-run="riseRunOverlay?.riseRun || null"
      :disabled="locked"
      aria-label="Graph the line"
      @update:points="points = $event"
    />

    <CoordinatePlane
      v-else-if="mode === 'write-equation'"
      mode="readonly"
      :x-min="bounds.xMin"
      :x-max="bounds.xMax"
      :y-min="bounds.yMin"
      :y-max="bounds.yMax"
      :points="shownPoints"
      :line="question.showLine ? line : null"
      :show-line-from-points="!question.showLine"
      :highlight-intercept="line?.b"
      :ghost-line="ghostLine"
      :show-controls="false"
      aria-label="Write equation from graph"
    />

    <div v-if="mode === 'identify-coords'" class="grid gap-3 sm:grid-cols-2">
      <SlopeFractionInput
        label="x"
        :sign="xSign"
        :num="xMag"
        :den="1"
        :show-denominator="false"
        :disabled="locked"
        @update:sign="xSign = $event"
        @update:num="xMag = $event"
      />
      <SlopeFractionInput
        label="y"
        :sign="ySign"
        :num="yMag"
        :den="1"
        :show-denominator="false"
        :disabled="locked"
        @update:sign="ySign = $event"
        @update:num="yMag = $event"
      />
    </div>

    <div v-else-if="mode === 'find-slope'">
      <SlopeFractionInput
        label="Slope m"
        :sign="mSign"
        :num="mNum"
        :den="mDen"
        :disabled="locked"
        @update:sign="mSign = $event"
        @update:num="mNum = $event"
        @update:den="mDen = $event"
      />
    </div>

    <div v-else-if="mode === 'write-equation'" class="grid gap-3 sm:grid-cols-2">
      <SlopeFractionInput
        label="Slope m"
        :sign="mSign"
        :num="mNum"
        :den="mDen"
        :disabled="locked"
        @update:sign="mSign = $event"
        @update:num="mNum = $event"
        @update:den="mDen = $event"
      />
      <SlopeFractionInput
        label="Intercept b"
        :sign="bSign"
        :num="bMag"
        :den="1"
        :show-denominator="false"
        :disabled="locked"
        @update:sign="bSign = $event"
        @update:num="bMag = $event"
      />
    </div>

    <button
      type="button"
      class="math-btn math-btn--primary"
      :disabled="!canSubmit"
      @click="onSubmit"
    >
      Submit
    </button>
  </div>
</template>

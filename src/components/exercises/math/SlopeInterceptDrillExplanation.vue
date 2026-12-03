<script setup>
import { computed } from 'vue'
import { renderKatex } from '../../../utils/mathKatex'
import { formatYmxbLatex, normalizeBounds, toFraction } from '../../../utils/slopeInterceptMath'
import { resolveLine } from '../../../utils/slopeInterceptGrade'
import CoordinatePlane from '../common/CoordinatePlane.vue'

const props = defineProps({
  item: { type: Object, required: true },
})

const question = computed(() => props.item?.question || {})
const bounds = computed(() => normalizeBounds(question.value.gridBounds))

const line = computed(() => {
  if (question.value.line || question.value.mode === 'graph-line' || question.value.mode === 'write-equation') {
    return resolveLine(question.value)
  }
  return null
})

const reviewPoints = computed(() => {
  const q = question.value
  if (q.mode === 'plot-points') return q.targetPoints || []
  if (q.mode === 'identify-coords') return q.targetPoint ? [q.targetPoint] : q.shownPoints || []
  if (q.mode === 'find-slope') return q.shownPoints || []
  if (q.mode === 'write-equation') return q.shownPoints || []
  if (q.mode === 'graph-line' && line.value) {
    const m = toFraction(line.value.m)
    const second = [m.d, line.value.b + m.n]
    return [
      [0, line.value.b],
      second,
    ]
  }
  return []
})

const riseRun = computed(() => {
  if (question.value.mode === 'find-slope' && (question.value.shownPoints || []).length >= 2) {
    const [a, b] = question.value.shownPoints
    return { origin: a, rise: b[1] - a[1], run: b[0] - a[0] }
  }
  if (question.value.mode === 'graph-line' && line.value) {
    const m = toFraction(line.value.m)
    return { origin: [0, line.value.b], rise: m.n, run: m.d }
  }
  return null
})
</script>

<template>
  <div class="space-y-3 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
    <p
      v-if="question.rule"
      class="theme-pill inline-block bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]"
      v-html="renderKatex(question.rule)"
    />

    <p class="text-sm text-[var(--color-muted)]" v-html="renderKatex(question.question || '')" />

    <ol v-if="question.steps?.length" class="list-decimal space-y-1 pl-5 text-sm text-[var(--color-text)]">
      <li v-for="(step, i) in question.steps" :key="i" v-html="renderKatex(step)" />
    </ol>

    <p
      v-if="question.explanation"
      class="text-sm text-[var(--color-muted)]"
      v-html="renderKatex(question.explanation)"
    />

    <p v-if="line" class="overflow-x-auto max-w-full py-1 text-sm font-semibold" v-html="renderKatex(`$${formatYmxbLatex(line)}$`)" />

    <CoordinatePlane
      mode="readonly"
      :x-min="bounds.xMin"
      :x-max="bounds.xMax"
      :y-min="bounds.yMin"
      :y-max="bounds.yMax"
      :points="reviewPoints"
      :line="line"
      :show-line-from-points="!line && reviewPoints.length >= 2"
      :highlight-intercept="line ? line.b : false"
      :rise-run-origin="riseRun?.origin || null"
      :rise-run="riseRun ? { rise: riseRun.rise, run: riseRun.run } : null"
      :show-controls="false"
      aria-label="Review coordinate plane"
    />

    <p class="text-xs text-[var(--color-muted)]">
      Your answer was
      <span :class="item.isCorrect ? 'text-emerald-400' : 'text-amber-400'">
        {{ item.isCorrect ? 'correct' : 'incorrect' }}
      </span>.
    </p>
  </div>
</template>

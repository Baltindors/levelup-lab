<script setup>
import { computed, ref } from 'vue'
import { renderKatex } from '../../../utils/mathKatex'
import {
  formatFractionLatex,
  formatYmxbLatex,
  simplifyFraction,
  slopeFromPoints,
} from '../../../utils/slopeInterceptMath'
import CoordinatePlane from '../common/CoordinatePlane.vue'
import MathPresetChip from '../common/MathPresetChip.vue'
import MathSegmentedControl from '../common/MathSegmentedControl.vue'
import SlopeFractionInput from './SlopeFractionInput.vue'

const mode = ref('read-b')
const guessSign = ref(1)
const guessNum = ref(1)
const guessDen = ref(1)
const guessBSign = ref(1)
const guessBMag = ref(1)

const modes = [
  { id: 'read-b', label: 'Read b' },
  { id: 'read-m', label: 'Read m' },
  { id: 'build', label: 'Build eq' },
]

const presets = [
  {
    id: 'w1',
    label: 'Sample A',
    line: { m: { n: 2, d: 1 }, b: 1 },
    points: [
      [0, 1],
      [1, 3],
    ],
  },
  {
    id: 'w2',
    label: 'Sample B',
    line: { m: { n: -1, d: 2 }, b: 2 },
    points: [
      [0, 2],
      [2, 1],
    ],
  },
  {
    id: 'w3',
    label: 'Flat',
    line: { m: { n: 0, d: 1 }, b: -2 },
    points: [
      [-2, -2],
      [3, -2],
    ],
  },
  {
    id: 'w4',
    label: 'Through 0',
    line: { m: { n: 1, d: 1 }, b: 0 },
    points: [
      [0, 0],
      [3, 3],
    ],
  },
]

const activePreset = ref('w1')
const current = computed(() => presets.find((p) => p.id === activePreset.value) || presets[0])

const measuredM = computed(() => slopeFromPoints(current.value.points[0], current.value.points[1]))
const studentM = computed(() =>
  simplifyFraction(
    (Number(guessSign.value) < 0 ? -1 : 1) * Math.abs(Number(guessNum.value) || 0),
    Math.abs(Number(guessDen.value) || 1),
  ),
)
const studentB = computed(
  () => (Number(guessBSign.value) < 0 ? -1 : 1) * Math.abs(Number(guessBMag.value) || 0),
)

const builtHtml = computed(() =>
  renderKatex(`$${formatYmxbLatex({ m: studentM.value, b: studentB.value })}$`, true),
)

const truthHtml = computed(() =>
  renderKatex(`$${formatYmxbLatex(current.value.line)}$`, true),
)

const callout = computed(() => {
  if (mode.value === 'read-b') {
    return 'Pro-Tip: $b$ is the square marker on the $y$-axis — the point $(0, b)$.'
  }
  if (mode.value === 'read-m') {
    return 'Trap: Count lattice steps between two clear points; guessing from “looks steep” is unreliable.'
  }
  return 'Pro-Tip: Assemble $y = mx + b$ only after both pieces are solid — then check a third lattice point.'
})

function loadPreset(preset) {
  activePreset.value = preset.id
  guessSign.value = preset.line.m.n < 0 ? -1 : 1
  guessNum.value = Math.abs(preset.line.m.n)
  guessDen.value = preset.line.m.d
  guessBSign.value = preset.line.b < 0 ? -1 : 1
  guessBMag.value = Math.abs(preset.line.b)
}
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-[var(--color-muted)]">
      Reading a graph is the reverse of the graphing recipe: find where it crosses the $y$-axis ($b$),
      measure rise over run ($m$), then write $y = mx + b$. Same Input→Output line — now you name it.
    </p>

    <MathSegmentedControl
      :model-value="mode"
      :options="modes"
      aria-label="Write equation explorer modes"
      @update:model-value="mode = $event"
    />

    <div class="flex flex-wrap gap-2">
      <MathPresetChip
        v-for="preset in presets"
        :key="preset.id"
        :selected="activePreset === preset.id"
        @click="loadPreset(preset)"
      >
        {{ preset.label }}
      </MathPresetChip>
    </div>

    <CoordinatePlane
      mode="readonly"
      :points="current.points"
      :line="current.line"
      :highlight-intercept="current.line.b"
      :rise-run-origin="mode !== 'read-b' ? current.points[0] : null"
      :rise-run="
        mode !== 'read-b'
          ? {
              rise: current.points[1][1] - current.points[0][1],
              run: current.points[1][0] - current.points[0][0],
            }
          : null
      "
      :show-controls="false"
      aria-label="Write equation sample graph"
    />

    <div v-if="mode === 'read-b'" class="text-sm text-[var(--color-text)]">
      Highlighted square is the intercept. For this sample,
      <span class="font-mono font-bold text-[var(--color-accent)]">b = {{ current.line.b }}</span>.
    </div>

    <div v-else-if="mode === 'read-m'" class="text-sm text-[var(--color-text)]">
      Measured slope:
      <span
        class="font-semibold"
        v-html="renderKatex(`$m = ${formatFractionLatex(measuredM || { n: 0, d: 1 })}$`)"
      />
    </div>

    <div v-else class="space-y-3">
      <div class="grid gap-3 sm:grid-cols-2">
        <SlopeFractionInput
          label="Slope m"
          :sign="guessSign"
          :num="guessNum"
          :den="guessDen"
          @update:sign="guessSign = $event"
          @update:num="guessNum = $event"
          @update:den="guessDen = $event"
        />
        <SlopeFractionInput
          label="Intercept b"
          :sign="guessBSign"
          :num="guessBMag"
          :den="1"
          :show-denominator="false"
          @update:sign="guessBSign = $event"
          @update:num="guessBMag = $event"
        />
      </div>
      <div class="overflow-x-auto max-w-full py-1">
        <p class="text-sm text-[var(--color-muted)]">Your equation</p>
        <div v-html="builtHtml" />
        <p class="mt-2 text-sm text-[var(--color-muted)]">Target</p>
        <div v-html="truthHtml" />
      </div>
    </div>

    <div class="theme-card border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <p class="text-xs font-bold uppercase tracking-wide text-[var(--color-primary)]">
        Scroll Master’s Breakdown
      </p>
      <p class="mt-2 text-sm text-[var(--color-muted)]" v-html="renderKatex(callout)" />
    </div>
  </div>
</template>

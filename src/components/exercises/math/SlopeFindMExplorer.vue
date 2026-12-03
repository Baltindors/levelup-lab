<script setup>
import { computed, ref } from 'vue'
import { renderKatex } from '../../../utils/mathKatex'
import { formatFractionLatex, slopeFromPoints } from '../../../utils/slopeInterceptMath'
import CoordinatePlane from '../common/CoordinatePlane.vue'
import MathPresetChip from '../common/MathPresetChip.vue'
import MathSegmentedControl from '../common/MathSegmentedControl.vue'

const mode = ref('stairs')
const points = ref([
  [0, 1],
  [2, 5],
])

const modes = [
  { id: 'stairs', label: 'Stairs' },
  { id: 'rise-run', label: 'Rise / Run' },
  { id: 'signs', label: 'Signs' },
]

const presets = [
  { id: 'up', label: 'Steep up', points: [[0, 0], [1, 3]] },
  { id: 'gentle', label: 'Gentle up', points: [[0, 1], [2, 2]] },
  { id: 'down', label: 'Downhill', points: [[0, 4], [2, 0]] },
  { id: 'flat', label: 'Flat', points: [[-2, 2], [3, 2]] },
  { id: 'frac', label: 'Fraction', points: [[0, -1], [3, 1]] },
]

const activePreset = ref('up')

const slope = computed(() => {
  if (points.value.length < 2) return null
  return slopeFromPoints(points.value[0], points.value[1])
})

const riseRun = computed(() => {
  if (points.value.length < 2) return null
  const [x1, y1] = points.value[0]
  const [x2, y2] = points.value[1]
  return { rise: y2 - y1, run: x2 - x1 }
})

const slopeLatex = computed(() => {
  if (!slope.value) return 'undefined (vertical)'
  return formatFractionLatex(slope.value)
})

const callout = computed(() => {
  if (mode.value === 'stairs') {
    return 'Pro-Tip: Slope is stair steepness — taller steps (bigger rise) or shorter runs make a steeper climb.'
  }
  if (mode.value === 'rise-run') {
    return 'Trap: Flipping rise and run invents the reciprocal slope. Numerator is vertical change.'
  }
  return 'Pro-Tip: Negative slope falls left-to-right. Down $2$, right $3$ equals up $2$, left $3$ — same $m$.'
})

function loadPreset(preset) {
  activePreset.value = preset.id
  points.value = preset.points.map((p) => [...p])
}

const formulaHtml = computed(() =>
  renderKatex(
    `$m = \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{y_2 - y_1}{x_2 - x_1} = ${slopeLatex.value}$`,
  ),
)
</script>

<template>
  <div class="space-y-4">
    <p
      class="text-sm text-[var(--color-muted)]"
      v-html="
        renderKatex(
          'Slope $m$ measures how a line tilts. Remember the Input→Output idea: as $x$ runs sideways, $y$ rises or falls. The ratio of those changes is $m = \\frac{\\text{rise}}{\\text{run}}$. Drag the two dots and watch the triangle and fraction update live.',
        )
      "
    />

    <MathSegmentedControl
      :model-value="mode"
      :options="modes"
      aria-label="Slope explorer modes"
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

    <div class="overflow-x-auto max-w-full py-1 text-lg font-semibold text-[var(--color-text)]" v-html="formulaHtml" />

    <p v-if="mode === 'signs'" class="text-sm text-[var(--color-text)]">
      Positive $m$ climbs; negative $m$ descends; $m = 0$ stays flat. Try the Downhill and Flat presets.
    </p>

    <CoordinatePlane
      mode="drag-existing"
      :points="points"
      :max-points="2"
      :rise-run-origin="points[0]"
      :rise-run="riseRun"
      :show-line-from-points="true"
      :show-controls="false"
      aria-label="Slope rise run plane"
      @update:points="points = $event"
    />

    <div class="theme-card border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <p class="text-xs font-bold uppercase tracking-wide text-[var(--color-primary)]">
        Scroll Master’s Breakdown
      </p>
      <p class="mt-2 text-sm text-[var(--color-muted)]" v-html="renderKatex(callout)" />
      <p v-if="riseRun" class="mt-2 font-mono text-sm text-[var(--color-accent)]">
        rise {{ riseRun.rise }}, run {{ riseRun.run }}
        <span v-if="slope"> → m = {{ slope.d === 1 ? slope.n : `${slope.n}/${slope.d}` }}</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { renderKatex } from '../../../utils/mathKatex'
import {
  formatYmxbLatex,
  secondPointFromSlope,
  simplifyFraction,
} from '../../../utils/slopeInterceptMath'
import CoordinatePlane from '../common/CoordinatePlane.vue'
import MathPresetChip from '../common/MathPresetChip.vue'
import MathSegmentedControl from '../common/MathSegmentedControl.vue'

const mode = ref('tilt')
const mNum = ref(1)
const mDen = ref(1)
const b = ref(2)
const recipePoints = ref([])

const modes = [
  { id: 'tilt', label: 'Tilt m' },
  { id: 'shift', label: 'Shift b' },
  { id: 'recipe', label: 'Recipe' },
]

const presets = [
  { id: 'a', label: 'y=x+1', m: [1, 1], b: 1 },
  { id: 'b', label: 'y=2x-1', m: [2, 1], b: -1 },
  { id: 'c', label: 'y=-½x+3', m: [-1, 2], b: 3 },
  { id: 'd', label: 'y=3', m: [0, 1], b: 3 },
]

const activePreset = ref('a')

const mFrac = computed(() => simplifyFraction(mNum.value, mDen.value))
const line = computed(() => ({ m: mFrac.value, b: Number(b.value) || 0 }))
const equationHtml = computed(() =>
  renderKatex(`$${formatYmxbLatex(line.value)}$`, true),
)

const callout = computed(() => {
  if (mode.value === 'tilt') {
    return 'Pro-Tip: Changing $m$ rotates the line around the intercept — steeper $|m|$ means a sharper tilt.'
  }
  if (mode.value === 'shift') {
    return 'Trap: $b$ slides the whole line up/down. It does not change steepness.'
  }
  return 'Pro-Tip: Recipe — (1) plot $(0,b)$, (2) step rise/run from slope $m$, (3) connect. Any on-line pair works on trials.'
})

function loadPreset(preset) {
  activePreset.value = preset.id
  mNum.value = preset.m[0]
  mDen.value = preset.m[1]
  b.value = preset.b
  recipePoints.value = []
}

function startRecipe() {
  const intercept = [0, Number(b.value) || 0]
  const second = secondPointFromSlope(intercept[1], mFrac.value)
  recipePoints.value = second ? [intercept, second] : [intercept]
}

function clearRecipe() {
  recipePoints.value = []
}
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-[var(--color-muted)]">
      Slope-intercept form packages the story: $m$ is the tilt (rate of change from the Input→Output bridge)
      and $b$ is where the line starts on the $y$-axis at $(0, b)$. Adjust the steppers and watch the graph
      answer instantly.
    </p>

    <MathSegmentedControl
      :model-value="mode"
      :options="modes"
      aria-label="Slope intercept sandbox modes"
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

    <div class="overflow-x-auto max-w-full py-1" v-html="equationHtml" />

    <div class="grid gap-3 sm:grid-cols-2">
      <label class="text-sm">
        <span class="font-semibold text-[var(--color-primary)]">Slope m (numerator)</span>
        <input v-model.number="mNum" type="range" min="-3" max="3" step="1" class="mt-1 block w-full" />
        <span class="font-mono text-[var(--color-primary)]">{{ mNum }}</span>
      </label>
      <label class="text-sm">
        <span class="font-semibold text-[var(--color-primary)]">Slope m (denominator)</span>
        <input v-model.number="mDen" type="range" min="1" max="3" step="1" class="mt-1 block w-full" />
        <span class="font-mono text-[var(--color-primary)]">{{ mDen }}</span>
      </label>
      <label class="text-sm sm:col-span-2">
        <span class="font-semibold text-[var(--color-accent)]">Y-intercept b</span>
        <input v-model.number="b" type="range" min="-5" max="5" step="1" class="mt-1 block w-full" />
        <span class="font-mono text-[var(--color-accent)]">{{ b }}</span>
      </label>
    </div>

    <div v-if="mode === 'recipe'" class="flex flex-wrap gap-2">
      <button type="button" class="math-btn math-btn--primary" @click="startRecipe">
        Show 2-step recipe points
      </button>
      <button type="button" class="math-btn math-btn--ghost" @click="clearRecipe">Clear points</button>
    </div>

    <CoordinatePlane
      v-if="mode !== 'recipe'"
      mode="sandbox-mb"
      :line="line"
      :highlight-intercept="true"
      :points="[]"
      :show-controls="false"
      aria-label="Slope intercept sandbox"
    />
    <CoordinatePlane
      v-else
      mode="plot-max-2"
      :points="recipePoints"
      :line="line"
      :highlight-intercept="Number(b) || 0"
      :rise-run-origin="recipePoints[0] || [0, Number(b) || 0]"
      :rise-run="mFrac.n === 0 ? { rise: 0, run: 2 } : { rise: mFrac.n, run: mFrac.d }"
      aria-label="Graphing recipe plane"
      @update:points="recipePoints = $event"
    />

    <div class="theme-card border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <p class="text-xs font-bold uppercase tracking-wide text-[var(--color-primary)]">
        Scroll Master’s Breakdown
      </p>
      <p class="mt-2 text-sm text-[var(--color-muted)]" v-html="renderKatex(callout)" />
    </div>
  </div>
</template>

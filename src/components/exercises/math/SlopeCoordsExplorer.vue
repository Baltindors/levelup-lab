<script setup>
import { computed, ref, watch } from 'vue'
import { renderKatex } from '../../../utils/mathKatex'
import { yAt } from '../../../utils/slopeInterceptMath'
import CoordinatePlane from '../common/CoordinatePlane.vue'
import MathPresetChip from '../common/MathPresetChip.vue'
import MathSegmentedControl from '../common/MathSegmentedControl.vue'

const mode = ref('axes')
const points = ref([])
const ioX = ref(0)
const ioDots = ref([])
const showIoLine = ref(false)

const modes = [
  { id: 'axes', label: 'Axes' },
  { id: 'pairs', label: 'Ordered pairs' },
  { id: 'io-line', label: 'Input → Line' },
]

const pairPresets = [
  { id: 'p1', label: '$(3, 2)$', point: [3, 2] },
  { id: 'p2', label: '$(-2, 4)$', point: [-2, 4] },
  { id: 'p3', label: '$(-4, -1)$', point: [-4, -1] },
  { id: 'p4', label: '$(0, 3)$', point: [0, 3] },
]

const activePair = ref('p1')
const activePairPoint = computed(() => {
  const preset = pairPresets.find((p) => p.id === activePair.value)
  return preset ? [preset.point] : []
})

const ioRule = { m: { n: 2, d: 1 }, b: 1 }
const ioY = computed(() => yAt(ioRule.m, ioRule.b, Number(ioX.value) || 0))

const callout = computed(() => {
  if (mode.value === 'axes') {
    return 'Pro-Tip: The $x$-axis is the left-right street; the $y$-axis is the up-down elevator. They meet at the origin $(0,0)$.'
  }
  if (mode.value === 'pairs') {
    return 'Trap: Saying “up 3, right 2” for $(3, 2)$ swaps the order — always walk $x$ first, then $y$.'
  }
  return 'Pro-Tip: A line is every $(x, y)$ dot that makes the rule true — not just the two you happened to plot.'
})

watch(mode, () => {
  points.value = []
  ioDots.value = []
  showIoLine.value = false
  ioX.value = 0
})

function loadPair(preset) {
  activePair.value = preset.id
  points.value = [preset.point]
}

function dropIoDot() {
  const x = Number(ioX.value) || 0
  const y = ioY.value
  if (ioDots.value.some((p) => p[0] === x && p[1] === y)) return
  ioDots.value = [...ioDots.value, [x, y]].sort((a, b) => a[0] - b[0])
}

function revealIoLine() {
  showIoLine.value = true
}

function resetIo() {
  ioDots.value = []
  showIoLine.value = false
  ioX.value = 0
}
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-[var(--color-muted)]">
      Coordinates are addresses on a flat map. $x$ tells you left or right from the origin; $y$ tells you
      up or down. When a rule links each input $x$ to an output $y$, the dots line up into a straight path —
      that path is the graph of the rule.
    </p>

    <MathSegmentedControl
      :model-value="mode"
      :options="modes"
      aria-label="Coordinate plane tools"
      @update:model-value="mode = $event"
    />

    <div v-if="mode === 'axes'" class="space-y-3">
      <p class="text-sm text-[var(--color-text)]">
        Tap empty grid intersections to drop practice dots. Watch the live coordinate HUD — it reads
        $(x, y)$ so your finger never covers the address.
      </p>
      <CoordinatePlane
        mode="plot"
        :max-points="6"
        :points="points"
        aria-label="Practice coordinate plane"
        @update:points="points = $event"
      />
    </div>

    <div v-else-if="mode === 'pairs'" class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <MathPresetChip
          v-for="preset in pairPresets"
          :key="preset.id"
          :selected="activePair === preset.id"
          @click="loadPair(preset)"
        >
          <span v-html="renderKatex(preset.label)" />
        </MathPresetChip>
      </div>
      <p class="text-sm text-[var(--color-text)]">
        Load a target, then try plotting it yourself (Clear first). Match the preset address exactly.
      </p>
      <CoordinatePlane
        mode="plot"
        :max-points="1"
        :points="points"
        :ghost-points="activePairPoint"
        aria-label="Ordered pair practice plane"
        @update:points="points = $event"
      />
    </div>

    <div v-else class="space-y-3">
      <p class="text-sm text-[var(--color-text)]">
        Rule:
        <span class="font-semibold" v-html="renderKatex('$y = 2x + 1$')" />.
        Pick an input $x$, compute the output $y$, drop the dot, then reveal the connecting line.
      </p>
      <div class="flex flex-wrap items-end gap-3">
        <label class="text-sm">
          <span class="font-semibold text-[var(--color-muted)]">Input $x$</span>
          <input
            v-model.number="ioX"
            type="range"
            min="-3"
            max="3"
            step="1"
            class="mt-1 block w-40"
          />
          <span class="font-mono text-[var(--color-accent)]">{{ ioX }}</span>
        </label>
        <p class="text-sm text-[var(--color-text)]">
          Output
          <span class="font-mono font-bold text-[var(--color-primary)]">y = {{ ioY }}</span>
          → point
          <span class="font-mono">({{ ioX }}, {{ ioY }})</span>
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button type="button" class="math-btn math-btn--primary" @click="dropIoDot">Drop $(x, y)$ dot</button>
        <button type="button" class="math-btn math-btn--primary" @click="revealIoLine">Reveal line</button>
        <button type="button" class="math-btn math-btn--ghost" @click="resetIo">Reset kata</button>
      </div>
      <CoordinatePlane
        mode="readonly"
        :points="ioDots"
        :line="showIoLine ? ioRule : null"
        :show-controls="false"
        aria-label="Input output line bridge"
      />
    </div>

    <div class="theme-card border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <p class="text-xs font-bold uppercase tracking-wide text-[var(--color-primary)]">
        Scroll Master’s Breakdown
      </p>
      <p class="mt-2 text-sm text-[var(--color-muted)]" v-html="renderKatex(callout)" />
    </div>
  </div>
</template>

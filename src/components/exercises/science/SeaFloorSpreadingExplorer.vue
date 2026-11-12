<script setup>
import { computed, ref } from 'vue'
import MathSegmentedControl from '../common/MathSegmentedControl.vue'
import MathPresetChip from '../common/MathPresetChip.vue'

const modes = [
  { id: 'divergent', label: 'Divergent' },
  { id: 'convergent', label: 'Convergent' },
  { id: 'transform', label: 'Transform' },
]

const mode = ref('divergent')
const showMagneticStripes = ref(false)

const callout = computed(() => {
  if (mode.value === 'divergent') {
    return showMagneticStripes.value
      ? 'Newest rock at the ridge; oldest farther away. Magnetic stripes record normal and reversed polarity as crust spreads.'
      : 'Plates move apart. Magma rises at the mid-ocean ridge — newest rock at the center, oldest rock toward the edges.'
  }
  if (mode.value === 'convergent') {
    return 'Plates move together. One plate sinks in a subduction zone, carving a deep ocean trench.'
  }
  return 'Plates slide past each other along a transform boundary, often marked by fracture zones.'
})
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-[var(--color-muted)]">
      Switch boundary modes to compare how ocean floor forms, sinks, or slides.
    </p>

    <MathSegmentedControl
      v-model="mode"
      :options="modes"
      aria-label="Plate boundary mode"
    />

    <div v-if="mode === 'divergent'" class="flex flex-wrap items-center gap-2">
      <MathPresetChip
        :selected="showMagneticStripes"
        @click="showMagneticStripes = !showMagneticStripes"
      >
        Magnetic Stripes
      </MathPresetChip>
      <span class="text-xs text-[var(--color-muted)]">Toggle to reveal polarity bands</span>
    </div>

    <div class="overflow-x-auto max-w-full">
      <svg
        viewBox="0 0 640 320"
        class="w-full h-auto select-none rounded-[var(--radius-card)] border border-[var(--color-border)] bg-slate-950/50"
        role="img"
        :aria-label="`Sea floor: ${mode}`"
      >
        <defs>
          <marker
            id="sfArrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#67e8f9" />
          </marker>
          <linearGradient id="magmaGlow" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#ea580c" />
            <stop offset="100%" stop-color="#fbbf24" />
          </linearGradient>
        </defs>

        <!-- Divergent -->
        <g v-if="mode === 'divergent'">
          <!-- Water -->
          <rect x="0" y="0" width="640" height="120" fill="#0c4a6e" opacity="0.55" />
          <!-- Seafloor plates -->
          <path d="M0 160 L280 160 L300 140 L320 160 L340 140 L360 160 L640 160 L640 320 L0 320 Z" fill="#1e293b" />
          <path d="M0 160 L280 160 L300 180 L0 200 Z" fill="#334155" />
          <path d="M360 160 L640 160 L640 200 L340 180 Z" fill="#334155" />

          <!-- Magnetic stripes (optional) -->
          <g v-if="showMagneticStripes" opacity="0.85">
            <rect x="40" y="160" width="40" height="50" fill="#1e3a8a" />
            <rect x="80" y="160" width="40" height="55" fill="#fecaca" />
            <rect x="120" y="160" width="40" height="60" fill="#1e3a8a" />
            <rect x="160" y="160" width="40" height="65" fill="#fecaca" />
            <rect x="200" y="160" width="40" height="70" fill="#1e3a8a" />
            <rect x="240" y="160" width="40" height="75" fill="#fecaca" />

            <rect x="360" y="160" width="40" height="75" fill="#fecaca" />
            <rect x="400" y="160" width="40" height="70" fill="#1e3a8a" />
            <rect x="440" y="160" width="40" height="65" fill="#fecaca" />
            <rect x="480" y="160" width="40" height="60" fill="#1e3a8a" />
            <rect x="520" y="160" width="40" height="55" fill="#fecaca" />
            <rect x="560" y="160" width="40" height="50" fill="#1e3a8a" />

            <text x="100" y="145" fill="#93c5fd" font-size="10" font-weight="700">Reversed</text>
            <text x="200" y="145" fill="#fca5a5" font-size="10" font-weight="700">Normal</text>
            <text x="440" y="145" fill="#fca5a5" font-size="10" font-weight="700">Normal</text>
            <text x="540" y="145" fill="#93c5fd" font-size="10" font-weight="700">Reversed</text>
          </g>

          <!-- Ridge magma -->
          <path d="M300 160 L320 100 L340 160 Z" fill="url(#magmaGlow)" class="magma-rise" />
          <circle cx="320" cy="200" r="18" fill="#ea580c" class="magma-pool" />
          <text x="320" y="90" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="800">
            Mid-Ocean Ridge
          </text>

          <!-- Age labels -->
          <text x="320" y="250" text-anchor="middle" fill="#86efac" font-size="13" font-weight="800">
            Newest Rock
          </text>
          <text x="70" y="250" fill="#fde68a" font-size="12" font-weight="700">Oldest Rock</text>
          <text x="570" y="250" text-anchor="end" fill="#fde68a" font-size="12" font-weight="700">
            Oldest Rock
          </text>

          <!-- Spread arrows -->
          <g fill="none" stroke="#67e8f9" stroke-width="3" marker-end="url(#sfArrow)">
            <path d="M280 130 L200 130" />
            <path d="M360 130 L440 130" />
          </g>
        </g>

        <!-- Convergent -->
        <g v-else-if="mode === 'convergent'">
          <rect x="0" y="0" width="640" height="110" fill="#0c4a6e" opacity="0.55" />
          <!-- Overriding plate -->
          <path d="M0 140 L360 140 L360 280 L0 280 Z" fill="#475569" />
          <!-- Subducting plate -->
          <path d="M360 140 L640 140 L640 200 L420 280 L360 220 Z" fill="#334155" />
          <path
            d="M360 140 L420 200 L400 280"
            fill="none"
            stroke="#f97316"
            stroke-width="4"
            stroke-dasharray="8 5"
            class="subduct-path"
          />
          <!-- Trench -->
          <path d="M340 140 L360 190 L380 140" fill="#0ea5e9" opacity="0.7" />
          <text x="360" y="125" text-anchor="middle" fill="#7dd3fc" font-size="13" font-weight="800">
            Trench
          </text>
          <text x="180" y="200" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">
            Overriding plate
          </text>
          <text x="520" y="190" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="700">
            Subducting plate
          </text>
          <text x="320" y="300" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700">
            Subduction zone → deep ocean trench
          </text>
          <g fill="none" stroke="#67e8f9" stroke-width="3" marker-end="url(#sfArrow)">
            <path d="M480 120 L400 135" />
            <path d="M220 120 L300 135" />
          </g>
        </g>

        <!-- Transform -->
        <g v-else>
          <rect x="0" y="0" width="640" height="320" fill="#0f172a" />
          <rect x="0" y="100" width="640" height="90" fill="#1e293b" />
          <!-- Two plates sliding -->
          <rect x="40" y="80" width="260" height="50" rx="4" fill="#64748b" class="slide-left" />
          <rect x="340" y="160" width="260" height="50" rx="4" fill="#78716c" class="slide-right" />
          <!-- Fracture zone -->
          <line
            x1="40"
            y1="160"
            x2="600"
            y2="160"
            stroke="#fbbf24"
            stroke-width="3"
            stroke-dasharray="10 6"
          />
          <text x="320" y="155" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">
            Fracture Zone
          </text>
          <g fill="none" stroke="#67e8f9" stroke-width="3" marker-end="url(#sfArrow)">
            <path d="M120 70 L200 70" />
            <path d="M520 230 L440 230" />
          </g>
          <text x="320" y="280" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="700">
            Plates slide past — transform boundary
          </text>
        </g>
      </svg>
    </div>

    <div class="rounded-[var(--radius-card)] border border-amber-500/30 bg-amber-950/15 p-4">
      <p class="display text-lg tracking-wide text-amber-200">
        {{ modes.find((m) => m.id === mode)?.label }}
      </p>
      <p class="mt-2 text-sm text-amber-100/90">{{ callout }}</p>
    </div>
  </div>
</template>

<style scoped>
.magma-rise {
  animation: magmaPulse 1.8s ease-in-out infinite;
}
.magma-pool {
  animation: magmaPulse 1.8s ease-in-out infinite;
  animation-delay: 0.3s;
}
@keyframes magmaPulse {
  0%,
  100% {
    opacity: 0.85;
  }
  50% {
    opacity: 1;
    filter: drop-shadow(0 0 8px rgba(251, 146, 60, 0.8));
  }
}

.subduct-path {
  stroke-dashoffset: 0;
  animation: dashMove 1.6s linear infinite;
}
@keyframes dashMove {
  to {
    stroke-dashoffset: -26;
  }
}

.slide-left {
  animation: slideL 3.5s ease-in-out infinite alternate;
}
.slide-right {
  animation: slideR 3.5s ease-in-out infinite alternate;
}
@keyframes slideL {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(24px);
  }
}
@keyframes slideR {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-24px);
  }
}
</style>

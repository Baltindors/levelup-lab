<script setup>
import { ref } from 'vue'

const running = ref(false)

function toggleHeat() {
  running.value = !running.value
}
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-[var(--color-muted)]">
      Ignite core heat to watch mantle convection currents drift lithosphere plates above the
      asthenosphere.
    </p>

    <button
      type="button"
      class="math-btn"
      :class="running ? 'math-btn--ghost' : 'math-btn--primary'"
      @click="toggleHeat"
    >
      {{ running ? 'Cool the Core' : 'Ignite Core Heat' }}
    </button>

    <div class="overflow-x-auto max-w-full">
      <svg
        viewBox="0 0 640 360"
        class="w-full h-auto select-none rounded-[var(--radius-card)] border border-[var(--color-border)] bg-slate-950/50"
        role="img"
        :aria-label="
          running
            ? 'Earth cross-section with active mantle convection'
            : 'Earth cross-section showing core, mantle, and crust'
        "
      >
        <defs>
          <marker
            id="tectConvArrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#67e8f9" />
          </marker>
          <radialGradient id="tectCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fde047" />
            <stop offset="55%" stop-color="#f59e0b" />
            <stop offset="100%" stop-color="#b45309" />
          </radialGradient>
        </defs>

        <!-- Mantle (asthenosphere region) -->
        <ellipse cx="320" cy="210" rx="260" ry="130" fill="#7c2d12" />
        <ellipse cx="320" cy="210" rx="200" ry="100" fill="#9a3412" opacity="0.85" />
        <text x="90" y="210" fill="#fdba74" font-size="12" font-weight="700">
          Mantle
        </text>
        <text x="90" y="226" fill="#fed7aa" font-size="11">(Asthenosphere)</text>

        <!-- Core -->
        <circle
          cx="320"
          cy="210"
          r="55"
          :fill="running ? 'url(#tectCoreGlow)' : '#fbbf24'"
          :class="{ 'core-pulse': running }"
        />
        <text x="320" y="215" text-anchor="middle" fill="#78350f" font-size="13" font-weight="800">
          Core
        </text>

        <!-- Lithosphere plates (crust) -->
        <g :class="{ 'plates-drift': running }">
          <rect
            x="80"
            y="68"
            width="150"
            height="28"
            rx="4"
            fill="#64748b"
            stroke="#cbd5e1"
            stroke-width="2"
          />
          <rect
            x="245"
            y="68"
            width="150"
            height="28"
            rx="4"
            fill="#78716c"
            stroke="#cbd5e1"
            stroke-width="2"
          />
          <rect
            x="410"
            y="68"
            width="150"
            height="28"
            rx="4"
            fill="#64748b"
            stroke="#cbd5e1"
            stroke-width="2"
          />
        </g>
        <text x="320" y="55" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">
          Lithosphere (Tectonic Plates)
        </text>

        <!-- Convection currents (animate when running) -->
        <g
          class="convection-flow"
          :class="{ 'is-running': running }"
          fill="none"
          stroke="#67e8f9"
          stroke-width="3"
          stroke-linecap="round"
        >
          <path
            d="M220 250 Q180 210 220 160 Q260 130 300 150"
            marker-end="url(#tectConvArrow)"
          />
          <path
            d="M420 150 Q460 210 420 250 Q380 280 340 260"
            marker-end="url(#tectConvArrow)"
            class="convection-flow--delay"
          />
          <path
            d="M280 270 Q320 290 360 270"
            marker-end="url(#tectConvArrow)"
            class="convection-flow--delay2"
          />
        </g>

        <text
          v-if="running"
          x="320"
          y="340"
          text-anchor="middle"
          fill="#a5f3fc"
          font-size="12"
          font-weight="700"
        >
          Warm rises ↑ · Cool sinks ↓ · Plates drift ~2.5 cm/year
        </text>
        <text
          v-else
          x="320"
          y="340"
          text-anchor="middle"
          fill="#94a3b8"
          font-size="12"
          font-weight="600"
        >
          Press Ignite Core Heat to start mantle convection
        </text>
      </svg>
    </div>

    <div class="rounded-[var(--radius-card)] border border-amber-500/30 bg-amber-950/15 p-4">
      <p class="display text-lg tracking-wide text-amber-200">Convection Engine</p>
      <p class="mt-2 text-sm text-amber-100/90">
        Lithosphere = rigid plates. Asthenosphere = soft mantle they ride on. Core heat drives
        convection that moves plates a few centimeters each year.
      </p>
    </div>
  </div>
</template>

<style scoped>
.convection-flow path {
  stroke-dasharray: 8 8;
  animation: flowDash 1.4s linear infinite;
  animation-play-state: paused;
  opacity: 0.35;
}
.convection-flow.is-running path {
  animation-play-state: running;
  opacity: 1;
}
.convection-flow--delay {
  animation-delay: 0.45s;
}
.convection-flow--delay2 {
  animation-delay: 0.9s;
}
@keyframes flowDash {
  to {
    stroke-dashoffset: -32;
  }
}

.core-pulse {
  animation: corePulse 1.6s ease-in-out infinite;
}
@keyframes corePulse {
  0%,
  100% {
    filter: drop-shadow(0 0 4px rgba(253, 224, 71, 0.4));
  }
  50% {
    filter: drop-shadow(0 0 16px rgba(251, 191, 36, 0.9));
  }
}

.plates-drift rect:nth-child(1) {
  animation: driftLeft 6s ease-in-out infinite alternate;
}
.plates-drift rect:nth-child(2) {
  animation: driftRight 7s ease-in-out infinite alternate;
}
.plates-drift rect:nth-child(3) {
  animation: driftRight 5.5s ease-in-out infinite alternate;
}
@keyframes driftLeft {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-18px);
  }
}
@keyframes driftRight {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(18px);
  }
}
</style>

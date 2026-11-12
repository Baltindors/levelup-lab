<script setup>
import { computed, reactive } from 'vue'
import MathPresetChip from '../common/MathPresetChip.vue'

const evidenceTypes = [
  { id: 'puzzle', label: 'Puzzle Fit' },
  { id: 'fossils', label: 'Fossils' },
  { id: 'rocks', label: 'Rock/Mountains' },
  { id: 'climate', label: 'Climate' },
]

const active = reactive({
  puzzle: false,
  fossils: false,
  rocks: false,
  climate: false,
})

function toggle(id) {
  active[id] = !active[id]
}

const callout = computed(() => {
  const on = evidenceTypes.filter((e) => active[e.id]).map((e) => e.label)
  if (!on.length) {
    return 'Toggle clues to overlay Wegener’s evidence on the Pangaea breakup map.'
  }
  const tips = {
    puzzle: 'Coastlines fit like puzzle pieces (e.g. South America ↔ Africa).',
    fossils: 'Same land/freshwater fossils appear on continents now oceans apart.',
    rocks: 'Matching rock ages and mountain belts line up when continents join.',
    climate: 'Glacial scars in tropics and tropical fossils in cold lands show past positions.',
  }
  return evidenceTypes
    .filter((e) => active[e.id])
    .map((e) => tips[e.id])
    .join(' ')
})
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-[var(--color-muted)]">
      Toggle evidence chips to reveal why Wegener argued continents once formed Pangaea.
    </p>

    <div class="flex flex-wrap gap-1.5">
      <MathPresetChip
        v-for="item in evidenceTypes"
        :key="item.id"
        :selected="active[item.id]"
        @click="toggle(item.id)"
      >
        {{ item.label }}
      </MathPresetChip>
    </div>

    <div class="overflow-x-auto max-w-full">
      <svg
        viewBox="0 0 640 360"
        class="w-full h-auto select-none rounded-[var(--radius-card)] border border-[var(--color-border)] bg-slate-950/50"
        role="img"
        aria-label="Pangaea breaking apart with optional evidence overlays"
      >
        <!-- Ocean -->
        <rect x="0" y="0" width="640" height="360" fill="#0c4a6e" opacity="0.65" />
        <text x="320" y="28" text-anchor="middle" fill="#7dd3fc" font-size="14" font-weight="700">
          Pangaea → Breaking Apart
        </text>

        <!-- Supercontinent silhouette (simplified) -->
        <g class="pangaea-base">
          <path
            d="M220 80 L300 70 L360 95 L400 130 L390 190 L350 240 L280 260 L210 230 L180 170 L190 110 Z"
            fill="#3f6212"
            stroke="#a3e635"
            stroke-width="2"
            opacity="0.95"
          />
          <path
            d="M400 130 L470 120 L520 160 L510 220 L450 250 L400 210 Z"
            fill="#4d7c0f"
            stroke="#a3e635"
            stroke-width="2"
            opacity="0.9"
          />
          <path
            d="M180 230 L240 250 L260 300 L200 320 L150 280 Z"
            fill="#365314"
            stroke="#a3e635"
            stroke-width="2"
            opacity="0.9"
          />
        </g>

        <!-- Drift arrows (always subtle) -->
        <g fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 5" opacity="0.55">
          <path d="M360 160 L430 140" marker-end="url(#wegArrow)" />
          <path d="M260 250 L220 300" marker-end="url(#wegArrow)" />
          <path d="M300 100 L340 60" marker-end="url(#wegArrow)" />
        </g>
        <defs>
          <marker id="wegArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#38bdf8" />
          </marker>
        </defs>

        <!-- Puzzle fit overlay -->
        <g v-if="active.puzzle" pointer-events="none">
          <path
            d="M390 130 Q410 160 390 200"
            fill="none"
            stroke="#fbbf24"
            stroke-width="3"
            stroke-dasharray="4 3"
          />
          <path
            d="M400 130 Q380 160 400 200"
            fill="none"
            stroke="#fbbf24"
            stroke-width="3"
            stroke-dasharray="4 3"
          />
          <text x="430" y="175" fill="#fde68a" font-size="12" font-weight="700">Puzzle Fit</text>
          <circle cx="395" cy="165" r="6" fill="#fbbf24" class="pulse-dot" />
        </g>

        <!-- Fossils overlay -->
        <g v-if="active.fossils" pointer-events="none">
          <ellipse cx="250" cy="160" rx="14" ry="8" fill="#f472b6" opacity="0.9" />
          <ellipse cx="450" cy="180" rx="14" ry="8" fill="#f472b6" opacity="0.9" />
          <line
            x1="264"
            y1="160"
            x2="436"
            y2="180"
            stroke="#f9a8d4"
            stroke-width="2"
            stroke-dasharray="5 4"
          />
          <text x="340" y="145" text-anchor="middle" fill="#fbcfe8" font-size="12" font-weight="700">
            Same Fossils
          </text>
        </g>

        <!-- Rock / mountain overlay -->
        <g v-if="active.rocks" pointer-events="none">
          <path d="M230 200 L250 160 L270 200 Z" fill="#94a3b8" />
          <path d="M460 200 L480 155 L500 200 Z" fill="#94a3b8" />
          <path
            d="M270 180 Q360 150 460 175"
            fill="none"
            stroke="#cbd5e1"
            stroke-width="3"
            stroke-dasharray="6 4"
          />
          <text x="360" y="140" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">
            Matching Mountains
          </text>
        </g>

        <!-- Climate overlay -->
        <g v-if="active.climate" pointer-events="none">
          <g transform="translate(210,100)">
            <path d="M0 20 L8 0 L16 20" fill="none" stroke="#67e8f9" stroke-width="2" />
            <path d="M4 20 L12 4" fill="none" stroke="#67e8f9" stroke-width="2" />
            <text x="22" y="14" fill="#a5f3fc" font-size="11" font-weight="700">Glacial scars</text>
          </g>
          <g transform="translate(470,240)">
            <circle cx="8" cy="8" r="7" fill="#4ade80" />
            <text x="22" y="12" fill="#bbf7d0" font-size="11" font-weight="700">Tropical fossils</text>
          </g>
          <text x="320" y="330" text-anchor="middle" fill="#99f6e4" font-size="12" font-weight="600">
            Climate clues: ice where it is hot now · tropics where it is cold now
          </text>
        </g>

        <text x="60" y="340" fill="#94a3b8" font-size="11">~245 million years ago</text>
      </svg>
    </div>

    <div class="rounded-[var(--radius-card)] border border-amber-500/30 bg-amber-950/15 p-4">
      <p class="display text-lg tracking-wide text-amber-200">Evidence Board</p>
      <p class="mt-2 text-sm text-amber-100/90">{{ callout }}</p>
    </div>
  </div>
</template>

<style scoped>
.pulse-dot {
  animation: pulseDot 1.2s ease-in-out infinite;
}
@keyframes pulseDot {
  0%,
  100% {
    opacity: 0.7;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.25);
  }
}
</style>

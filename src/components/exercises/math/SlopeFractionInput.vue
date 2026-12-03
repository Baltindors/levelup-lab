<script setup>
import { computed } from 'vue'

const props = defineProps({
  sign: { type: Number, default: 1 },
  num: { type: [Number, String], default: '' },
  den: { type: [Number, String], default: 1 },
  disabled: { type: Boolean, default: false },
  showDenominator: { type: Boolean, default: true },
  label: { type: String, default: 'Value' },
})

const emit = defineEmits(['update:sign', 'update:num', 'update:den'])

const isNegative = computed(() => Number(props.sign) < 0)

function toggleSign() {
  if (props.disabled) return
  emit('update:sign', isNegative.value ? 1 : -1)
}
</script>

<template>
  <div class="slope-frac" :aria-label="label">
    <p class="mb-1 text-sm font-semibold text-[var(--color-muted)]">{{ label }}</p>
    <div class="flex flex-wrap items-center gap-2">
      <button
        type="button"
        class="math-btn math-btn--ghost min-w-14"
        :disabled="disabled"
        :aria-pressed="isNegative"
        @click="toggleSign"
      >
        {{ isNegative ? '−' : '+' }}
      </button>
      <label class="block text-sm">
        <span class="sr-only">Numerator</span>
        <input
          :value="num"
          type="text"
          inputmode="numeric"
          pattern="[0-9]*"
          class="w-16 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-2 text-center font-mono text-[var(--color-text)]"
          placeholder="0"
          :disabled="disabled"
          @input="emit('update:num', $event.target.value)"
        />
      </label>
      <template v-if="showDenominator">
        <span class="text-lg font-bold text-[var(--color-muted)]" aria-hidden="true">/</span>
        <label class="block text-sm">
          <span class="sr-only">Denominator</span>
          <input
            :value="den"
            type="text"
            inputmode="numeric"
            pattern="[0-9]*"
            class="w-16 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-2 text-center font-mono text-[var(--color-text)]"
            placeholder="1"
            :disabled="disabled"
            @input="emit('update:den', $event.target.value)"
          />
        </label>
      </template>
    </div>
  </div>
</template>

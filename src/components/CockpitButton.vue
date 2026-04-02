<script setup lang="ts">
import { computed, useSlots } from 'vue'

export type CockpitButtonVariant = 'primary' | 'ghost' | 'outline' | 'danger'

const props = withDefaults(
  defineProps<{
    /** @default 'primary' */
    variant?: CockpitButtonVariant
    disabled?: boolean
    /** Khi true: hiện spinner, chặn click (kết hợp với `disabled`). */
    loading?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    type: 'button',
    loading: false,
  },
)

const slots = useSlots()

const isBusy = computed(() => props.loading)
const isDisabled = computed(() => props.disabled || props.loading)

const hasIcon = computed(() => Boolean(slots.icon))
const hasIconRight = computed(() => Boolean(slots.iconRight))

/** Dim khi prop `disabled` (kể cả lúc loading); chỉ-loading vẫn giữ contrast. */
const stateClass = computed(() => (props.disabled ? 'opacity-40' : ''))

const buttonClass = computed(() => {
  const base = [
    'cockpit-button',
    'relative inline-flex min-h-11 select-none items-center justify-center gap-2',
    'rounded-xl px-5 py-2.5 text-sm font-semibold tracking-tight',
    'transition-all duration-200 ease-cockpit',
    'focus-visible:outline-none',
    'focus-visible:ring-2 focus-visible:ring-cockpit-primary/55',
    'focus-visible:ring-offset-2 focus-visible:ring-offset-cockpit-bg',
  ]

  const v = props.variant
  if (v === 'primary') {
    return [
      ...base,
      'z-10 isolate border border-cockpit-primary/45 text-cockpit-bg',
      'bg-[linear-gradient(135deg,#00A8FF,#A259FF)]',
      'shadow-[inset_0_1px_0_rgba(255,255,255,0.48),inset_0_-1px_0_rgba(0,0,0,0.22),0_0_28px_rgba(0,168,255,0.52),0_0_56px_rgba(0,168,255,0.22)]',
      'hover:-translate-y-0.5 hover:border-cockpit-primary/55 hover:bg-[linear-gradient(135deg,#0090FF,#7B3CFF)]',
      'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.52),inset_0_-1px_0_rgba(0,0,0,0.15),0_0_36px_rgba(0,168,255,0.62),0_0_80px_rgba(0,168,255,0.3)]',
      'enabled:active:translate-y-0 enabled:active:scale-[0.98] enabled:active:border-cockpit-primary/35 enabled:active:shadow-cockpit-inset enabled:active:brightness-[0.97]',
    ].join(' ')
  }

  if (v === 'ghost') {
    return [
      ...base,
      'bg-transparent text-cockpit-primary',
      'hover:bg-cockpit-surface/80 hover:shadow-[0_0_18px_rgba(0,168,255,0.28)]',
      'enabled:active:scale-[0.98] enabled:active:bg-cockpit-surface enabled:active:shadow-cockpit-inset',
    ].join(' ')
  }

  if (v === 'outline') {
    return [
      ...base,
      'border border-cockpit-primary/45 bg-transparent text-cockpit-primary',
      'hover:border-cockpit-primary hover:bg-cockpit-primary/10 hover:shadow-cockpit-glow',
      'enabled:active:scale-[0.98] enabled:active:border-cockpit-primary/80 enabled:active:bg-cockpit-primary/15 enabled:active:shadow-cockpit-inset',
    ].join(' ')
  }

  return [
    ...base,
    'bg-red-600 text-white',
    'shadow-cockpit-glow-danger',
    'hover:-translate-y-0.5 hover:bg-red-500 hover:shadow-[0_0_32px_rgba(220,38,38,0.5)]',
    'enabled:active:translate-y-0 enabled:active:scale-[0.98] enabled:active:shadow-cockpit-inset',
    'focus-visible:ring-red-400/60',
  ].join(' ')
})
</script>

<template>
  <button
    :type="type"
    :class="[buttonClass, stateClass]"
    :disabled="isDisabled"
    :aria-busy="isBusy"
    :aria-disabled="isDisabled ? true : undefined"
  >
    <span
      v-if="loading"
      class="inline-flex size-4 shrink-0 animate-spin"
      aria-hidden="true"
    >
      <svg
        class="size-4"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          class="opacity-30"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="3"
        />
        <path
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </span>
    <span v-else-if="hasIcon" class="inline-flex shrink-0 [&>svg]:size-4">
      <slot name="icon" />
    </span>

    <span class="min-w-0 truncate">
      <slot />
    </span>

    <span
      v-if="!loading && hasIconRight"
      class="inline-flex shrink-0 [&>svg]:size-4"
    >
      <slot name="iconRight" />
    </span>
  </button>
</template>

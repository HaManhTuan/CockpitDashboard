<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    /** Kiểu chìm (inset/pressed) */
    inset?: boolean
  }>(),
  {
    inset: false,
  },
)

const cardClass = computed(() => {
  const base = [
    'cockpit-card',
    'bg-cockpit-panel',
    'rounded-2xl',
    'p-6', // 24px
    'border border-white/[0.08]',
    'transition-shadow duration-300 ease-cockpit',
    'hover:brightness-110',
  ]

  if (props.inset) {
    return [
      ...base,
      'shadow-cockpit-inset',
      'hover:shadow-[inset_0_2px_10px_rgba(0,0,0,0.65),0_0_32px_rgba(0,168,255,0.32)]',
      'hover:border-cockpit-primary/20',
    ].join(' ')
  }

  return [
    ...base,
    'shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]',
    'hover:shadow-cockpit-glow-lg',
    'hover:border-cockpit-primary/25',
  ].join(' ')
})
</script>

<template>
  <div :class="cardClass">
    <slot />
  </div>
</template>

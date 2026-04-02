<script setup lang="ts">
import { computed, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    label?: string
    /** label nằm bên trái hoặc bên phải toggle */
    labelPosition?: 'left' | 'right'
    disabled?: boolean
    /**
     * Dùng khi bạn không truyền `label` để đảm bảo screen reader vẫn có tên control.
     * Ví dụ: "Notifications"
     */
    ariaLabel?: string
  }>(),
  {
    label: undefined,
    labelPosition: 'right',
    disabled: false,
    ariaLabel: undefined,
  },
)

const uid = useId()

const modelValue = defineModel<boolean>({ default: false })

const inputId = computed(() => `cockpit-toggle-${uid}`)

const effectiveAriaLabel = computed(() => {
  return props.ariaLabel ?? props.label ?? 'Toggle'
})

const onToggleChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  modelValue.value = target.checked
}
</script>

<template>
  <div
    class="cockpit-toggle inline-flex items-center gap-3"
    :class="disabled ? 'opacity-50' : ''"
  >
    <span
      v-if="label && labelPosition === 'left'"
      class="text-cockpit-textMuted text-xs font-semibold uppercase tracking-wider"
    >
      {{ label }}
    </span>

    <label
      class="group relative inline-flex h-8 w-14 cursor-pointer select-none"
    >
      <input
        :id="inputId"
        :checked="modelValue"
        type="checkbox"
        class="peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0"
        :disabled="disabled"
        role="switch"
        :aria-label="effectiveAriaLabel"
        :aria-checked="modelValue"
        @change="onToggleChange"
      />
      <span
        class="cockpit-toggle-track shadow-cockpit-inset ease-cockpit peer-checked:border-cockpit-primary/55 peer-checked:bg-cockpit-primary/15 peer-checked:shadow-cockpit-glow-lg relative inline-flex h-8 w-14 items-center justify-start rounded-full border border-white/[0.12] bg-white/[0.04] transition-all duration-300 motion-reduce:transition-none"
      >
        <span
          class="cockpit-toggle-knob bg-cockpit-surface/70 ease-cockpit group-has-[input:checked]:border-cockpit-primary/60 group-has-[input:checked]:bg-cockpit-primary/35 absolute h-7 w-7 rounded-full border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-transform duration-300 group-has-[input:checked]:translate-x-[28px] group-has-[input:checked]:shadow-[0_0_18px_rgba(0,168,255,0.35)] motion-reduce:transition-none"
        />
        <span
          class="pointer-events-none absolute inset-x-0 top-0 h-3 rounded-t-full bg-white/[0.06] opacity-70"
        />
      </span>
    </label>

    <span
      v-if="label && labelPosition === 'right'"
      class="text-cockpit-textMuted text-xs font-semibold uppercase tracking-wider"
    >
      {{ label }}
    </span>
  </div>
</template>

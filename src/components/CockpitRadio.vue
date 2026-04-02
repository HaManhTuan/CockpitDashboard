<script setup lang="ts">
import { computed, useId } from 'vue'

export type CockpitRadioValue = string | number

export type CockpitRadioOption = {
  label: string
  value: CockpitRadioValue
}

withDefaults(
  defineProps<{
    options: CockpitRadioOption[]
    groupLabel?: string
    disabled?: boolean
  }>(),
  {
    groupLabel: undefined,
    disabled: false,
  },
)

const modelValue = defineModel<CockpitRadioValue | null>({ default: null })

const uid = useId()
const groupName = computed(() => `cockpit-radio-${uid}`)
const legendId = computed(() => `cockpit-radio-legend-${uid}`)

const setValue = (value: CockpitRadioValue) => {
  modelValue.value = value
}
</script>

<template>
  <fieldset
    class="cockpit-radio flex flex-col gap-3 border border-white/[0.08] bg-cockpit-panel px-4 py-3 rounded-2xl"
    :disabled="disabled"
    :aria-labelledby="groupLabel ? legendId : undefined"
  >
    <legend
      v-if="groupLabel"
      :id="legendId"
      class="text-xs font-semibold uppercase tracking-wider text-cockpit-textMuted"
    >
      {{ groupLabel }}
    </legend>

    <div role="radiogroup" class="flex flex-col gap-2">
      <label
        v-for="(opt, idx) in options"
        :key="`${opt.value}-${idx}`"
        class="group flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.10] bg-cockpit-surface/40 px-3 py-2.5 transition-all duration-200 ease-cockpit hover:border-cockpit-primary/30"
        :class="disabled ? 'pointer-events-none opacity-60' : ''"
      >
        <input
          type="radio"
          class="sr-only peer"
          :name="groupName"
          :aria-label="opt.label"
          :value="opt.value"
          :checked="modelValue === opt.value"
          @change="setValue(opt.value)"
        />

        <!-- Radio visual -->
        <span
          class="relative inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/[0.16] bg-cockpit-bg shadow-cockpit-inset transition-all duration-200 ease-cockpit
            peer-focus-visible:ring-2 peer-focus-visible:ring-cockpit-primary/55 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-cockpit-bg
            peer-checked:border-cockpit-primary/80 peer-checked:bg-cockpit-primary/10
            peer-checked:shadow-[inset_0_0_18px_rgba(0,168,255,0.65),0_0_18px_rgba(0,168,255,0.18)]"
        >
          <!-- Inner neon glow -->
          <span
            class="absolute h-4 w-4 rounded-full bg-cockpit-primary/25 opacity-0 transition-opacity duration-200 peer-checked:opacity-100
              shadow-[0_0_22px_rgba(0,168,255,0.35),inset_0_0_12px_rgba(0,168,255,0.35)]"
          />

          <!-- Dark center -->
          <span
            class="absolute h-2 w-2 rounded-full bg-cockpit-bg opacity-0 transition-opacity duration-200 peer-checked:opacity-100 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]"
          />
        </span>

        <!-- Label on right -->
        <span class="text-sm text-cockpit-textSecondary group-hover:text-cockpit-textPrimary transition-colors duration-200">
          {{ opt.label }}
        </span>
      </label>
    </div>
  </fieldset>
</template>


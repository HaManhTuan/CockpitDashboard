<script setup lang="ts">
import { computed, ref, watch } from 'vue'

export type CockpitCheckboxValue = string | number

export type CockpitCheckboxOption = {
  label: string
  value: CockpitCheckboxValue
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    /** Label bên phải cho checkbox single */
    label?: string
    /** Label nhóm (tùy chọn) cho mode multiple */
    groupLabel?: string
    /** Danh sách option; nếu có -> component hoạt động ở mode multiple */
    options?: CockpitCheckboxOption[]
    disabled?: boolean

    /** Indeterminate cho mode single */
    indeterminate?: boolean
    /** Indeterminate cho mode multiple */
    indeterminateValues?: CockpitCheckboxValue[]
  }>(),
  {
    label: undefined,
    groupLabel: undefined,
    options: undefined,
    disabled: false,
    indeterminate: false,
    indeterminateValues: () => [],
  },
)

const modelValue = defineModel<boolean | CockpitCheckboxValue[]>({
  default: false,
})

const isMulti = computed(() => Array.isArray(props.options) && props.options.length > 0)

const singleChecked = computed(() => (typeof modelValue.value === 'boolean' ? modelValue.value : false))
const multiSelected = computed(() =>
  Array.isArray(modelValue.value) ? modelValue.value : ([] as CockpitCheckboxValue[]),
)

const indeterminateSet = computed(() => {
  return new Set(props.indeterminateValues ?? [])
})

const setSingleIndeterminate = (el: HTMLInputElement | null) => {
  if (!el) return
  el.indeterminate = Boolean(props.indeterminate)
}

const singleInputRef = ref<HTMLInputElement | null>(null)
watch(
  () => props.indeterminate,
  () => setSingleIndeterminate(singleInputRef.value),
  { immediate: true },
)

const itemRefMap = new Map<CockpitCheckboxValue, HTMLInputElement>()
const setItemRef = (value: CockpitCheckboxValue, el: HTMLInputElement | null) => {
  if (!el) {
    itemRefMap.delete(value)
    return
  }
  el.indeterminate = indeterminateSet.value.has(value)
  itemRefMap.set(value, el)
}

watch(
  () => [props.indeterminateValues, props.options],
  () => {
    if (!isMulti.value) return
    for (const [value, el] of itemRefMap.entries()) {
      el.indeterminate = indeterminateSet.value.has(value)
    }
  },
  { immediate: true },
)

const toggleSingle = (checked: boolean) => {
  modelValue.value = checked
}

const toggleMulti = (value: CockpitCheckboxValue, checked: boolean) => {
  const current = multiSelected.value
  const next = checked ? [...current, value] : current.filter((v) => v !== value)
  modelValue.value = next
}
</script>

<template>
  <fieldset
    class="cockpit-checkbox-fieldset border border-white/[0.08] bg-cockpit-panel rounded-2xl px-4 py-3"
    :disabled="disabled"
  >
    <legend
      v-if="groupLabel"
      class="text-xs font-semibold uppercase tracking-wider text-cockpit-textMuted"
    >
      {{ groupLabel }}
    </legend>

    <!-- Single -->
    <label
      v-if="!isMulti"
      class="group relative flex cursor-pointer select-none items-center gap-3 rounded-xl border border-white/[0.10] bg-cockpit-surface/40 px-3 py-2.5 transition-all duration-200 ease-cockpit"
      :class="disabled ? 'pointer-events-none opacity-60' : ''"
    >
      <input
        ref="singleInputRef"
        type="checkbox"
        class="absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0 peer"
        :checked="singleChecked"
        :disabled="disabled"
        role="checkbox"
        :aria-label="label ?? 'Checkbox'"
        :aria-checked="singleChecked"
        @change="toggleSingle(($event.target as HTMLInputElement).checked)"
      />

      <!-- Visual control -->
      <span
        class="relative inline-flex h-5 w-5 items-center justify-center rounded-lg border border-white/[0.16] bg-cockpit-bg shadow-cockpit-inset transition-all duration-200 ease-cockpit peer-focus-visible:ring-2 peer-focus-visible:ring-cockpit-primary/55 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-cockpit-bg peer-checked:border-cockpit-primary/80 peer-checked:bg-cockpit-primary/15 peer-checked:shadow-[inset_0_0_0_1px_rgba(0,168,255,0.35),0_0_18px_rgba(0,168,255,0.18)] peer-checked:scale-[1.05]"
        aria-hidden="true"
      >
        <!-- Checkmark -->
        <svg
          v-if="singleChecked && !indeterminate"
          class="h-3 w-3 text-cockpit-primary drop-shadow-[0_0_10px_rgba(0,168,255,0.35)] transition-transform duration-200"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M4 10.5l3.2 3.2L16 5.9" />
        </svg>

        <!-- Indeterminate dash -->
        <span
          v-else-if="indeterminate"
          class="h-[2px] w-3 rounded-full bg-cockpit-primary/90 shadow-[0_0_14px_rgba(0,168,255,0.35)] transition-all"
        />
      </span>

      <!-- Label on right -->
      <span
        v-if="label"
        class="text-sm font-medium text-cockpit-textSecondary group-hover:text-cockpit-textPrimary transition-colors duration-200"
      >
        {{ label }}
      </span>
    </label>

    <!-- Multiple -->
    <div v-else class="flex flex-col gap-2">
      <label
        v-for="(opt, idx) in options"
        :key="`${opt.value}-${idx}`"
        class="group relative flex cursor-pointer select-none items-center gap-3 rounded-xl border border-white/[0.10] bg-cockpit-surface/40 px-3 py-2.5 transition-all duration-200 ease-cockpit"
        :class="disabled || opt.disabled ? 'pointer-events-none opacity-60' : ''"
      >
        <input
          :ref="(el) => setItemRef(opt.value, el as HTMLInputElement | null)"
          type="checkbox"
          class="absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0 peer"
          :checked="multiSelected.includes(opt.value)"
          :disabled="disabled || opt.disabled"
          role="checkbox"
          :aria-label="opt.label"
          :aria-checked="multiSelected.includes(opt.value)"
          @change="
            toggleMulti(
              opt.value,
              ($event.target as HTMLInputElement).checked,
            )
          "
        />

        <span
          class="relative inline-flex h-5 w-5 items-center justify-center rounded-lg border border-white/[0.16] bg-cockpit-bg shadow-cockpit-inset transition-all duration-200 ease-cockpit peer-focus-visible:ring-2 peer-focus-visible:ring-cockpit-primary/55 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-cockpit-bg peer-checked:border-cockpit-primary/80 peer-checked:bg-cockpit-primary/15 peer-checked:shadow-[inset_0_0_0_1px_rgba(0,168,255,0.35),0_0_18px_rgba(0,168,255,0.18)] peer-checked:scale-[1.05]"
          aria-hidden="true"
          :data-indeterminate="indeterminateSet.has(opt.value) ? 'true' : 'false'"
        >
          <!-- Checkmark -->
          <svg
            v-if="multiSelected.includes(opt.value) && !indeterminateSet.has(opt.value)"
            class="h-3 w-3 text-cockpit-primary drop-shadow-[0_0_10px_rgba(0,168,255,0.35)] transition-transform duration-200"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M4 10.5l3.2 3.2L16 5.9" />
          </svg>

          <!-- Indeterminate dash -->
          <span
            v-else-if="indeterminateSet.has(opt.value)"
            class="h-[2px] w-3 rounded-full bg-cockpit-primary/90 shadow-[0_0_14px_rgba(0,168,255,0.35)] transition-all"
          />
        </span>

        <!-- Label on right -->
        <span
          class="text-sm font-medium text-cockpit-textSecondary group-hover:text-cockpit-textPrimary transition-colors duration-200"
        >
          {{ opt.label }}
        </span>
      </label>
    </div>
  </fieldset>
</template>


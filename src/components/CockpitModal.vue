<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, useSlots, watch } from 'vue'

type ModalMode = 'center' | 'right'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    mode?: ModalMode
    closeOnBackdrop?: boolean
  }>(),
  {
    title: undefined,
    mode: 'center',
    closeOnBackdrop: true,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
}>()

const slots = useSlots()

const titleId = useId()
const closeBtnRef = ref<HTMLButtonElement | null>(null)

const hasTitleSlot = computed(() => Boolean(slots.title))
const hasFooterSlot = computed(() => Boolean(slots.footer))

const close = () => {
  emit('update:modelValue', false)
  emit('close')
}

const onBackdropClick = () => {
  if (!props.closeOnBackdrop) return
  close()
}

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') close()
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      // Prevent background scroll when modal is open.
      document.body.style.overflow = 'hidden'
      await nextTick()
      closeBtnRef.value?.focus()
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeyDown)
})

const transitionConfig = computed(() => {
  if (props.mode === 'right') {
    return {
      enterFromClass: 'translate-x-full opacity-0',
      enterToClass: 'translate-x-0 opacity-100',
      leaveFromClass: 'translate-x-0 opacity-100',
      leaveToClass: 'translate-x-full opacity-0',
    }
  }

  return {
    enterFromClass: 'translate-y-3 scale-[0.98] opacity-0',
    enterToClass: 'translate-y-0 scale-100 opacity-100',
    leaveFromClass: 'translate-y-0 scale-100 opacity-100',
    leaveToClass: 'translate-y-3 scale-[0.98] opacity-0',
  }
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="fixed inset-0 z-50"
      aria-live="polite"
    >
      <!-- Backdrop -->
      <Transition
        enter-active-class="transition-opacity duration-300 ease-cockpit"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200 ease-cockpit"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="modelValue"
          class="absolute inset-0 bg-black/60 backdrop-blur-xl backdrop-saturate-150"
          @click="onBackdropClick"
        />
      </Transition>

      <!-- Panel positioning -->
      <div
        class="absolute inset-0"
        :class="mode === 'right' ? 'flex justify-end' : 'flex items-center justify-center p-4'"
      >
        <Transition
          enter-active-class="transition-transform duration-300 ease-cockpit"
          :enter-from-class="transitionConfig.enterFromClass"
          :enter-to-class="transitionConfig.enterToClass"
          leave-active-class="transition-transform duration-200 ease-cockpit"
          :leave-from-class="transitionConfig.leaveFromClass"
          :leave-to-class="transitionConfig.leaveToClass"
        >
          <section
            v-if="modelValue"
            :role="'dialog'"
            aria-modal="true"
            :aria-labelledby="hasTitleSlot || title ? titleId : undefined"
            class="relative bg-cockpit-panel/65 backdrop-blur-xl border border-white/[0.12] shadow-cockpit-glow-lg overflow-hidden"
            :class="
              mode === 'right'
                ? 'h-full w-full max-w-md rounded-l-2xl rounded-r-none'
                : 'w-full max-w-2xl rounded-2xl max-h-[calc(100vh-2rem)]'
            "
            @click.stop
          >
            <!-- Header -->
            <header
              class="flex items-start justify-between gap-4 p-5 border-b border-white/[0.08]"
            >
              <div class="min-w-0">
                <h3
                  v-if="hasTitleSlot || title"
                  :id="titleId"
                  class="truncate text-sm font-semibold uppercase tracking-wider text-cockpit-primary"
                >
                  <slot name="title">
                    {{ title }}
                  </slot>
                </h3>
              </div>

              <button
                ref="closeBtnRef"
                type="button"
                class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.10] bg-cockpit-surface/40 text-cockpit-textSecondary transition-all duration-200 ease-cockpit hover:text-cockpit-primary hover:shadow-cockpit-glow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cockpit-primary/55 focus-visible:ring-offset-2 focus-visible:ring-offset-cockpit-bg"
                aria-label="Close"
                @click="close"
              >
                <svg
                  class="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </svg>
              </button>
            </header>

            <!-- Body -->
            <div class="p-5 overflow-auto">
              <slot />
            </div>

            <!-- Footer -->
            <footer
              v-if="hasFooterSlot"
              class="p-5 border-t border-white/[0.08]"
            >
              <slot name="footer" />
            </footer>
          </section>
        </Transition>
      </div>
    </div>
  </Teleport>
</template>


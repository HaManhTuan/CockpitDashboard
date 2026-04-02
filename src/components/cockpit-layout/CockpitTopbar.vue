<script setup lang="ts">
defineProps<{
  notificationCount: number
}>()

const emit = defineEmits<{
  (e: 'open-mobile-sidebar'): void
}>()
</script>

<template>
  <header
    class="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#1C2430] bg-cockpit-panel/70 px-4 backdrop-blur-xl sm:px-6 lg:px-8"
  >
    <div class="flex items-center gap-3">
      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C2430] bg-cockpit-surface text-cockpit-textSecondary transition-all duration-200 ease-cockpit hover:border-cockpit-primary/45 hover:text-cockpit-primary hover:shadow-cockpit-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cockpit-primary/55 lg:hidden"
        @click="emit('open-mobile-sidebar')"
      >
        <svg viewBox="0 0 20 20" class="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M4 6h12M4 10h12M4 14h12"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <label class="relative block w-[280px] max-w-[58vw] sm:w-[360px]">
        <span class="sr-only">Search</span>
        <span
          class="pointer-events-none absolute inset-y-0 left-3 inline-flex items-center text-cockpit-textMuted"
        >
          <svg viewBox="0 0 20 20" class="h-4 w-4" fill="none" aria-hidden="true">
            <path
              d="M9 4a5 5 0 013.89 8.14L16 15.25 15.25 16l-3.11-3.11A5 5 0 119 4z"
              stroke="currentColor"
              stroke-width="1.4"
            />
          </svg>
        </span>
        <input
          type="search"
          placeholder="Search telemetry, users, reports..."
          class="h-10 w-full rounded-xl border border-[#1C2430] bg-cockpit-surface px-10 pr-3 text-sm text-cockpit-textPrimary shadow-cockpit-inset outline-none placeholder:text-cockpit-textMuted transition-all duration-200 ease-cockpit focus-visible:border-cockpit-primary/70 focus-visible:ring-2 focus-visible:ring-cockpit-primary/55"
        />
      </label>
    </div>

    <div class="flex items-center gap-3">
      <button
        type="button"
        class="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C2430] bg-cockpit-surface text-cockpit-textSecondary transition-all duration-200 ease-cockpit hover:border-cockpit-primary/45 hover:text-cockpit-primary hover:shadow-cockpit-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cockpit-primary/55"
      >
        <svg viewBox="0 0 20 20" class="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M10 3a4 4 0 00-4 4v2.4L4.7 11a1 1 0 00.7 1.7h9.2a1 1 0 00.7-1.7L14 9.4V7a4 4 0 00-4-4zM8.4 15a1.6 1.6 0 003.2 0"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span
          class="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-cockpit-accent px-1.5 py-0.5 text-[10px] font-semibold text-cockpit-bg shadow-cockpit-glow"
        >
          {{ notificationCount }}
        </span>
      </button>

      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-xl border border-[#1C2430] bg-cockpit-surface px-2.5 py-1.5 text-left transition-all duration-200 ease-cockpit hover:border-cockpit-primary/45 hover:shadow-cockpit-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cockpit-primary/55"
      >
        <span
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cockpit-primary/45 bg-[linear-gradient(135deg,#00A8FF,#A259FF)] text-xs font-semibold text-cockpit-bg"
        >
          MB
        </span>
        <span class="hidden sm:block">
          <span class="block text-xs text-cockpit-textMuted">Operator</span>
          <span class="block text-sm font-semibold text-cockpit-textPrimary">Admin One</span>
        </span>
        <svg
          viewBox="0 0 20 20"
          class="h-4 w-4 text-cockpit-textMuted"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 7.5l5 5 5-5"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>
  </header>
</template>

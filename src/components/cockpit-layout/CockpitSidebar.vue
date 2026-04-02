<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import type { CockpitNavItem } from '@/components/cockpit-layout/types'

const props = defineProps<{
  navItems: CockpitNavItem[]
  desktopCollapsed: boolean
  mobileSidebarOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle-desktop-collapse'): void
  (e: 'navigate'): void
}>()

const route = useRoute()
const sidebarClass = computed(() => (props.desktopCollapsed ? 'w-20' : 'w-72'))
const logoTextClass = computed(() =>
  props.desktopCollapsed ? 'opacity-0 -translate-x-2' : 'opacity-100 translate-x-0',
)
</script>

<template>
  <aside
    class="sidebar fixed inset-y-0 left-0 z-50 flex flex-col overflow-hidden border-r border-[#1C2430] bg-[#0A0E13] shadow-[0_0_30px_rgba(0,168,255,0.15)] transition-all duration-300 ease-cockpit"
    :class="[
      sidebarClass,
      mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full',
      'lg:translate-x-0',
    ]"
  >
    <div
      class="flex h-16 items-center justify-between border-b border-[#1C2430] px-4"
    >
      <div class="flex items-center gap-3">
        <div
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#1C2430] bg-[#0F141B] shadow-[0_0_22px_rgba(0,168,255,0.18)]"
        >
          <span
            class="bg-[linear-gradient(135deg,#00A8FF,#A259FF)] bg-clip-text text-lg font-bold text-transparent"
          >
            M
          </span>
        </div>
        <span
          class="text-sm font-semibold tracking-[0.18em] text-cockpit-textSecondary transition-all duration-300 ease-cockpit"
          :class="logoTextClass"
        >
          COCKPIT
        </span>
      </div>

      <button
        type="button"
        class="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#1C2430] bg-[#0F141B] text-cockpit-textSecondary transition-all duration-200 ease-cockpit hover:border-cockpit-primary/50 hover:text-cockpit-primary hover:shadow-cockpit-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cockpit-primary/55 lg:inline-flex"
        @click="emit('toggle-desktop-collapse')"
      >
        <svg viewBox="0 0 20 20" class="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M4 6h12M4 10h12M4 14h12"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </div>

    <nav class="flex-1 space-y-2 overflow-y-auto px-3 py-4">
      <RouterLink
        v-for="item in navItems"
        :key="item.id"
        :to="item.to"
        class="group relative flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-sm text-[#EAF2FF] transition-all duration-200 ease-cockpit hover:bg-[#0F141B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cockpit-primary/55"
        :class="
          route.path === item.to
            ? 'text-cockpit-textPrimary shadow-[inset_0_0_10px_rgba(0,168,255,0.2)] bg-[linear-gradient(90deg,rgba(0,168,255,0.12),transparent)]'
            : ''
        "
        @click="emit('navigate')"
      >
        <span
          v-if="route.path === item.to"
          class="absolute left-0 top-1/2 h-8 w-[2px] -translate-y-1/2 rounded-r-full bg-[#00A8FF] shadow-[0_0_18px_rgba(0,168,255,0.28)]"
        />
        <span
          class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-[#0F141B] transition-all duration-200 ease-cockpit"
          :class="
            route.path === item.to
              ? 'border-[#00A8FF]/35 text-[#00A8FF] shadow-[0_0_22px_rgba(0,168,255,0.25)]'
              : 'border-[#1C2430] text-[#6B7688] group-hover:text-cockpit-textSecondary group-hover:shadow-[0_0_18px_rgba(0,168,255,0.18)]'
          "
        >
          <svg viewBox="0 0 20 20" class="h-4 w-4" fill="none" aria-hidden="true">
            <path
              d="M4 10h12M10 4v12"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
            />
          </svg>
        </span>
        <span
          class="truncate transition-all duration-200 ease-cockpit"
          :class="desktopCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'"
        >
          {{ item.label }}
        </span>
      </RouterLink>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar::after {
  content: '';
  position: absolute;
  top: 0;
  right: -1px;
  width: 2px;
  height: 100%;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(0, 168, 255, 0.2),
    transparent
  );
  opacity: 0.4;
  pointer-events: none;
}
</style>

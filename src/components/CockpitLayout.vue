<script setup lang="ts">
import { shallowRef } from 'vue'
import { RouterView } from 'vue-router'

import CockpitSidebar from '@/components/cockpit-layout/CockpitSidebar.vue'
import CockpitTopbar from '@/components/cockpit-layout/CockpitTopbar.vue'
import type { CockpitNavItem } from '@/components/cockpit-layout/types'

const navItems: CockpitNavItem[] = [
  { id: 'home', label: 'Dashboard', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'component-showcase', label: 'Components', to: '/component' },
]

const desktopCollapsed = shallowRef(false)
const mobileSidebarOpen = shallowRef(false)
const notificationCount = shallowRef(3)
</script>

<template>
  <div class="text-cockpit-textPrimary bg-cockpit-bg relative min-h-screen">
    <div
      v-if="mobileSidebarOpen"
      class="fixed inset-0 z-40 bg-[#0B0F14]/70 backdrop-blur-sm lg:hidden"
      @click="mobileSidebarOpen = false"
    />

    <CockpitSidebar
      :nav-items="navItems"
      :desktop-collapsed="desktopCollapsed"
      :mobile-sidebar-open="mobileSidebarOpen"
      @navigate="mobileSidebarOpen = false"
      @toggle-desktop-collapse="desktopCollapsed = !desktopCollapsed"
    />

    <div
      class="relative flex min-h-screen flex-col lg:pl-72"
      :class="desktopCollapsed ? 'lg:pl-20' : ''"
    >
      <CockpitTopbar
        :notification-count="notificationCount"
        @open-mobile-sidebar="mobileSidebarOpen = true"
      />
      <main class="flex-1 overflow-y-auto px-4 py-8 sm:px-6 lg:px-8 lg:py-8">
        <RouterView v-slot="{ Component, route }">
          <Transition
            mode="out-in"
            enter-active-class="animate__animated animate__fadeInRight"
            leave-active-class="animate__animated animate__fadeOutLeft"
          >
            <div
              :key="route.fullPath"
              class="bg-cockpit-panel/35 shadow-cockpit-inset rounded-2xl p-8"
            >
              <component :is="Component" />
            </div>
          </Transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>

<style scoped></style>

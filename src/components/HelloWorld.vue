<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div
    class="animate__animated animate__fadeInUp flex max-w-md flex-col items-center gap-6 text-center"
  >
    <h1 class="text-3xl font-semibold tracking-tight text-white">
      Vue 3 + TypeScript + Tailwind + Animate.css
    </h1>
    <p class="text-slate-400">
      ESLint & Prettier đã cấu hình tại root project.
    </p>
    <button
      type="button"
      class="rounded-lg bg-violet-600 px-5 py-2.5 font-medium text-white shadow transition hover:bg-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
      @click="count++"
    >
      Đếm: {{ count }}
    </button>
  </div>
</template>

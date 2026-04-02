<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div
    class="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 bg-slate-950 p-8 text-slate-100"
  >
    <h1 class="text-4xl font-semibold">404</h1>
    <p class="text-slate-400">Trang không tồn tại.</p>
    <RouterLink
      to="/"
      class="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
    >
      Về trang chủ
    </RouterLink>
  </div>
</template>

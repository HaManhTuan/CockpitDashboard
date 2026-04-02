import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'Trang chủ' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: 'Giới thiệu' },
  },
  {
    path: '/component',
    name: 'component-showcase',
    component: () => import('@/views/ComponentShowcaseView.vue'),
    meta: { title: 'Component' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Không tìm thấy' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

/**
 * Guard async: luôn `await` và **return** (redirect / false / true).
 * Không dùng `next()` — Vue Router 4+ dùng return-based guards.
 * @see .agents/skills/vue-router-best-practices/reference/router-guard-async-await-pattern.md
 */
router.beforeEach(async () => {
  // Tham số (to, from) thêm khi cần guard auth / redirect.
  // Ví dụ khi có auth:
  // if (to.meta.requiresAuth) {
  //   try {
  //     const ok = await checkAuth()
  //     if (!ok) return { name: 'login', query: { redirect: to.fullPath } }
  //   } catch {
  //     return { name: 'error' }
  //   }
  // }
  return true
})

router.afterEach((to) => {
  const raw = to.meta.title
  const title = typeof raw === 'string' ? raw : undefined
  document.title = title ? `${title} · Admin` : 'Admin Dashboard'
})

export default router

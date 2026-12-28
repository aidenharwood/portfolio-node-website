import { nextTick } from 'vue'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Home from '@/pages/Home.vue'

declare module 'vue-router' {
  interface RouteMeta {
    /** Pages that load their own title, such as posts, leave this out */
    title?: string
  }
}

const routes: RouteRecordRaw[] = [
  { path: '/', component: Home, meta: { title: 'DevOps engineer' } },
  { path: '/projects', component: () => import('@/pages/Projects.vue'), meta: { title: 'Projects' } },
  { path: '/projects/:slug', component: () => import('@/pages/ProjectDetail.vue') },
  { path: '/blog', component: () => import('@/pages/BlogList.vue'), meta: { title: 'Writing' } },
  { path: '/blog/:slug', component: () => import('@/pages/BlogPost.vue') },
  { path: '/how-it-works', component: () => import('@/pages/HowItWorks.vue'), meta: { title: 'How it works' } },
  { path: '/terminal', component: () => import('@/pages/Terminal.vue'), meta: { title: 'Terminal' } },
  {
    path: '/bl4-save-editor',
    component: { render: () => null },
    beforeEnter() {
      window.location.href = 'https://bl4editor.aidenharwood.uk/'
      return false
    },
  },
  { path: '/:path(.*)*', component: () => import('@/pages/NotFound.vue'), meta: { title: 'Page not found' } },
]

export function setTitle(title: string) {
  document.title = `${title} | Aiden Harwood`
}

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash }
    return { top: 0, behavior: 'instant' }
  },
  routes,
})

router.afterEach(async (to, from, failure) => {
  if (failure) return
  if (to.meta.title) setTitle(to.meta.title)
  // Start keyboard and screen reader users at the new page, but leave the first load alone
  if (from.matched.length && to.path !== from.path) {
    await nextTick()
    document.getElementById('main')?.focus({ preventScroll: true })
  }
})

export default router

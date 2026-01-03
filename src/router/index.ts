import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AuthView from '@/views/AuthView.vue'
import IndexView from '@/views/IndexView.vue'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'index',
      component: IndexView,
    },
    {
      path: '/auth',
      name: 'auth',
      component: AuthView,
    },
  ],
})

router.beforeEach((to, from, next) => {
  if (to.name === 'auth')
    return next()

  const auth = useAuthStore()

  if (auth.activeIndex === null)
    return next({ name: 'auth' })

  if (auth.activeAuth === null)
    return next({ name: 'auth' })

  next()
})

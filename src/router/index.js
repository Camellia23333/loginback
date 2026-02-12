import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/layout/index.vue'

const routes = [
  { path: '/login', component: () => import('@/views/Login.vue') },
  {
    path: '/',
    component: Layout,
    children: [
      // 统计看板
      { path: 'stat/dashboard', component: () => import('@/views/stat/Dashboard.vue') },
      // 商品管理
      { path: 'product/list', component: () => import('@/views/product/List.vue') },
      // 用户管理
      { path: 'admin/user', component: () => import('@/views/admin/UserList.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 简单的路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
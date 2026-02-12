import { defineStore } from 'pinia'
import request from '@/utils/request'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    userInfo: JSON.parse(localStorage.getItem('userInfo') || '{}'),
    roles: [],
    permissions: [],
    menus: JSON.parse(localStorage.getItem('menus') || '[]')
  }),
  actions: {
    // 登录
    async login(loginForm) {
      const res = await request.post('/login', loginForm)
      const { token, userInfo, roles, permissions, menus } = res.data
      
      this.token = token
      this.userInfo = userInfo
      this.roles = roles
      this.permissions = permissions
      this.menus = menus

      // 持久化存储
      localStorage.setItem('token', token)
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
      localStorage.setItem('menus', JSON.stringify(menus))
      
      return res
    },
    // 登出
    logout() {
      this.token = ''
      this.userInfo = {}
      this.menus = []
      localStorage.clear()
    },
    // 检查权限 helper
    hasPerm(perm) {
      return this.permissions.includes('*:*:*') || this.permissions.includes(perm)
    }
  }
})
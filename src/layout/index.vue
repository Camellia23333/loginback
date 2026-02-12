<template>
  <el-container class="layout-container">
    <el-aside width="200px">
      <el-menu router :default-active="$route.path" background-color="#304156" text-color="#fff">
        <el-menu-item index="/">
          <span>首页</span>
        </el-menu-item>
        
        <template v-for="menu in userStore.menus" :key="menu.id">
           <el-sub-menu v-if="menu.type === 0" :index="String(menu.id)">
             <template #title><span>{{ menu.menuName }}</span></template>
             </el-sub-menu>
           
           <el-menu-item v-else :index="menu.path || ''">
             <span>{{ menu.menuName }}</span>
           </el-menu-item>
        </template>
        
        <el-menu-item v-if="userStore.hasPerm('stat:order')" index="/stat/dashboard">
          <span>统计报表</span>
        </el-menu-item>
        <el-menu-item v-if="userStore.hasPerm('product:update')" index="/product/list">
          <span>商品管理</span>
        </el-menu-item>
        <el-menu-item v-if="userStore.hasPerm('user:list')" index="/admin/user">
          <span>用户管理</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    
    <el-container>
      <el-header style="text-align: right; font-size: 12px">
        <span>{{ userStore.userInfo.username }}</span>
        <el-button link type="danger" @click="handleLogout">退出</el-button>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useUserStore } from '@/store/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}
</script>

<style>
.layout-container { height: 100vh; }
.el-header { background-color: #fff; line-height: 60px; border-bottom: 1px solid #eee; }
.el-aside { background-color: #304156; }
</style>
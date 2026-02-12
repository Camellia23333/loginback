<template>
  <div>
    <el-table :data="tableData" border>
      <el-table-column prop="id" label="ID" width="50" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="phone" label="手机号" />
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? '正常' : '冻结' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="300">
        <template #default="{ row }">
          <template v-if="userStore.hasPerm('user:assign')">
            <el-button 
              v-if="row.status === 1" 
              type="danger" 
              size="small" 
              @click="handleStatus(row, 0)">
              冻结
            </el-button>
            <el-button 
              v-else 
              type="success" 
              size="small" 
              @click="handleStatus(row, 1)">
              解冻
            </el-button>
            
            <el-button type="primary" size="small" @click="handleRole(row)">分配角色</el-button>
          </template>
          
          <el-button 
            v-if="userStore.hasPerm('user:reset')"
            type="warning" 
            size="small" 
            @click="handleReset(row)">
            重置密码
          </el-button>

          <el-button 
            v-if="userStore.hasPerm('user:reset')"
            type="warning" 
            size="small" 
            @click="handleChangePassword(row)">
            修改密码
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'
import { useUserStore } from '@/store/user'
import { ElMessage, ElMessageBox } from 'element-plus'

const userStore = useUserStore()
const tableData = ref([])

onMounted(async () => {
  const res = await request.get('/admin/user/list')
  tableData.value = res.data
})

// 冻结/解冻
const handleStatus = async (row, status) => {
  const action = status === 1 ? '解冻' : '冻结'
  await ElMessageBox.confirm(`确定要${action}用户 ${row.username} 吗?`, '提示', { type: 'warning' })
  
  await request.post('/admin/user/change-status', { userId: row.id, status })
  ElMessage.success('操作成功')
  row.status = status // 本地更新状态避免刷新
}

// 重置密码
const handleReset = async (row) => {
  await ElMessageBox.confirm(`确定重置 ${row.phone} 的密码为 123456 吗?`, '警告', { type: 'warning' })
  await request.post('/admin/user/reset-password', { phone: row.phone })
  ElMessage.success('重置成功')
}

// 修改密码
const handleChangePassword = async (row) => {
  await ElMessageBox.confirm(`确定修改 ${row.phone} 的密码吗`, '警告', { type: 'warning' })
  await request.post('/admin/user/change-password', { phone: row.phone })
  ElMessage.success('修改成功')
}

// 分配角色
const handleRole = async (row) => {
  ElMessageBox.prompt('请输入角色ID (1:管理, 2:运营, 3:会计, 4:客服)', '分配角色', {
    inputPattern: /^[1-5]$/,
    inputErrorMessage: '请输入 1-5 之间的数字'
  }).then(async ({ value }) => {  
    await request.post('/admin/user/assign-role', { userId: row.id, roleId: value })
    ElMessage.success('分配成功')
  })
}
</script>
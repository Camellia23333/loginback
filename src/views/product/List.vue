<template>
  <div>
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="商品名称" />
      <el-table-column prop="price" label="价格" />
      <el-table-column prop="totalStock" label="总库存" />
      <el-table-column label="操作">
        <template #default="scope">
          <el-button 
            v-if="userStore.hasPerm('product:update')"
            type="primary" 
            size="small" 
            @click="openEdit(scope.row)">
            改价
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" title="修改价格">
      <el-form :model="editForm">
        <el-form-item label="当前价格">¥ {{ currentPrice }}</el-form-item>
        <el-form-item label="新价格">
          <el-input-number v-model="editForm.price" :precision="2" :step="0.1" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEdit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import request from '@/utils/request'
import { useUserStore } from '@/store/user'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const tableData = ref([])
const dialogVisible = ref(false)
const currentPrice = ref(0)
const editForm = reactive({ id: null, price: 0 })

onMounted(() => loadData())

const loadData = async () => {
  const res = await request.get('/product/list')
  tableData.value = res.data
}

const openEdit = (row) => {
  editForm.id = row.id
  editForm.price = row.price
  currentPrice.value = row.price
  dialogVisible.value = true
}

const submitEdit = async () => {
  await request.post('/product/update-price', editForm)
  ElMessage.success('价格修改成功')
  dialogVisible.value = false
  loadData()
}
</script>
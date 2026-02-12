<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="12">
        <el-card header="每日订单统计">
          <div ref="orderChartRef" style="height: 300px"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card header="每日登录统计">
          <div ref="loginChartRef" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import request from '@/utils/request'

const orderChartRef = ref(null)
const loginChartRef = ref(null)

onMounted(async () => {
  initOrderChart()
  initLoginChart()
})

const initOrderChart = async () => {
  const res = await request.get('/stat/order')
  const data = res.data // [{date: '2026-02-09', count: 10, amount: 1000}, ...]
  
  const myChart = echarts.init(orderChartRef.value)
  myChart.setOption({
    xAxis: { type: 'category', data: data.map(i => i.date) },
    yAxis: { type: 'value' },
    series: [
      { data: data.map(i => i.count), type: 'bar', name: '订单量' },
      { data: data.map(i => i.amount), type: 'line', name: '销售额', yAxisIndex: 0 }
    ]
  })
}

const initLoginChart = async () => {
  const res = await request.get('/stat/login')
  const data = res.data
  
  const myChart = echarts.init(loginChartRef.value)
  myChart.setOption({
    xAxis: { type: 'category', data: data.map(i => i.date) },
    yAxis: { type: 'value' },
    series: [{ data: data.map(i => i.count), type: 'line', smooth: true }]
  })
}
</script>
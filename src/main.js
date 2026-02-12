import { createApp } from 'vue'
import { createPinia } from 'pinia' //引入 createPinia
import App from './App.vue'


//引入 Element Plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

//引入 路由
import router from './router'
//引入了全局样式
import './style.css'

const app = createApp(App)

//注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(createPinia()) //注册 Pinia
app.use(router) // 挂载路由
app.use(ElementPlus) // 挂载 UI 库
app.mount('#app')
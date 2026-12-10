import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import About from './views/AboutView.vue'
import router from './router'

// const app = createApp(App)
const app = createApp(About)

app.use(createPinia())
app.use(router)

app.mount('#app')

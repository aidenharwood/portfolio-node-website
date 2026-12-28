import { createApp } from 'vue'
import '@fontsource-variable/onest'
import '@fontsource-variable/tektur'
import '@fontsource-variable/jetbrains-mono'
import './style.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')

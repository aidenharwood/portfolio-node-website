import { createApp } from 'vue'
import '@fontsource-variable/onest'
import '@fontsource-variable/tektur'
import '@fontsource-variable/jetbrains-mono'
import './style.css'
import App from './App.vue'
import router from './router'

// Pages load on demand, and a deploy replaces their files. If someone still has the old
// version open, their next click asks for a file that's gone, so fetch the new version.
window.addEventListener('vite:preloadError', () => window.location.reload())

createApp(App).use(router).mount('#app')

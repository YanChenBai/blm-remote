import { autoAnimatePlugin } from '@formkit/auto-animate/vue'
import { PiniaColada } from '@pinia/colada'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { createApp } from 'vue'
import App from './App.vue'
import { hapticDirective } from './directives/haptic'
import { router } from './router'
import './assets/font.css'
import './assets/style.css'
import 'vue-sonner/style.css'

const app = createApp(App)
const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)

app.use(router)
app.use(pinia)
app.use(PiniaColada, {})
app.use(autoAnimatePlugin)

app.directive('haptic', hapticDirective)

app.mount('#app')

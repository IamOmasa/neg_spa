import { createApp } from 'vue'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')

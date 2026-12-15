import { createApp } from 'vue'
import '@fontsource-variable/inter'
import '@fortawesome/fontawesome-free/css/fontawesome.min.css'
import '@fortawesome/fontawesome-free/css/solid.min.css'
import '@fortawesome/fontawesome-free/css/brands.min.css'
import './style.css'
import App from './App.vue'
import router from './router'

const app = createApp(App).use(router)

// Tunggu halaman pertama siap supaya footer tidak sempat tampil sendirian
router.isReady().then(() => app.mount('#app'))

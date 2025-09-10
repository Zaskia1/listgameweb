import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from "./App.vue";       // <-- ubah di sini
import router from "./router"; 
import './assets/main.css' // <- penting

// pasang class "dark" dulu sebelum Vue jalan
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark')
  }
  
createApp(App).use(createPinia()).use(router).mount('#app')

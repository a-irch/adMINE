import './assets/main.css'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'
import { routes } from './routes'

const app = createApp(App)

const router = createRouter({
  routes: routes,
  history: createWebHistory()
})

router.beforeEach((to, _, next) => {
  const isAuthenticated = localStorage.getItem('accessToken') !== null;
    const allowed = ["/auth", "/change-password"];

  if (!isAuthenticated) {
    if (!allowed.includes(to.path)) {
      return next("/auth");
    }
  }

  if (isAuthenticated && allowed.includes(to.path)) {
    return next("/");
  }

  next();
})

app.use(router)
app.use(ui)

app.mount('#app')

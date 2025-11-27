import './assets/main.css'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'
import { routes } from './routes'
import { instanceAPI } from './services/api/instanceAPI'
import { serverAPI } from './services/api/serverAPI'

const app = createApp(App)

const router = createRouter({
  routes: routes,
  history: createWebHistory()
})

router.beforeEach(async (to, _, next) => {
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

  try {
    const data = await instanceAPI.getInstance();
    const status = await serverAPI.status();
    const instanceIsSelected = data && data.current !== null;

    if (!instanceIsSelected) {
      if (!to.path.startsWith('/instance')) {
        return next('/instance');
      }
    }

    if (status.status !== "offline") {
      if (to.path.startsWith('/instance')) {
        return next('/');
      }
    }

  } catch (error) {
    console.error("Erreur lors de la vérification de l'instance:", error);
  }

  next();
})

app.use(router)
app.use(ui)

app.mount('#app')

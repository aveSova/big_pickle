import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// Единственный маршрут — экран "Rooms" (каркас панели). Демо-маршруты удалены.
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'rooms',
      component: HomeView,
    },
  ],
})

export default router

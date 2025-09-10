import { createRouter, createWebHistory } from 'vue-router'

const GamesListView = () => import('@/views/GamesListView.vue')
const GameDetailView = () => import('@/views/GameDetailView.vue')
const FavoritesView = () => import('@/views/FavoritesView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: GamesListView },
    { path: '/games/:id', name: 'game-detail', component: GameDetailView, props: true },
    { path: '/favorites', name: 'favorites', component: FavoritesView },
  ],
})

export default router

<script setup lang="ts">
import { useFavoritesStore } from '@/stores/favorites'
import GameCard from '@/components/GameCard.vue'
const fav = useFavoritesStore()
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-gray-100 to-gray-50 p-6">
    <!-- Header -->
    <div class="max-w-6xl mx-auto mb-6 flex items-center justify-between">
      <RouterLink to="/" class="text-gray-600 hover:text-gray-900 font-semibold flex items-center gap-2">
        <span class="text-2xl">←</span> Kembali
      </RouterLink>
      <h1 class="text-3xl font-extrabold text-gray-800">Favoritmu</h1>
    </div>

    <!-- Empty State -->
    <div v-if="fav.list.length === 0" class="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow-md text-center text-gray-500 text-lg">
      Belum ada favorit. 😢
    </div>

    <!-- Grid List -->
    <div v-else class="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <GameCard 
        v-for="g in fav.list" 
        :key="g.id" 
        :game="g" 
        class="transform hover:scale-105 transition-transform duration-300"
      />
    </div>
  </div>
</template>

<style scoped>
/* Tambahan shadow/glow halus untuk card jika mau */
.game-card {
  @apply bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl;
}
</style>

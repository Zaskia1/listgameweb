<script setup lang="ts">
import type { Game } from '@/types/rawg'
import { useFavoritesStore } from '@/stores/favorites'

const props = defineProps<{ game: Game }>()
const fav = useFavoritesStore()
</script>

<template>
  <div
    class="bg-white dark:bg-zinc-800 rounded-lg shadow hover:shadow-lg 
           transition duration-300 flex flex-col"
  >
    <!-- Thumbnail dengan tinggi fix -->
    <div class="w-full h-32 overflow-hidden bg-gray-200 dark:bg-zinc-700">
      <img
        :src="game.background_image || ''"
        :alt="game.name"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Info -->
    <div class="p-4 flex-1 flex flex-col justify-between">
      <h3 class="font-semibold text-sm truncate mb-1">{{ game.name }}</h3>
      <p class="text-xs text-gray-500 dark:text-gray-400 mb-3">
        ⭐ {{ game.rating }} • 📅 {{ game.released || '-' }}
      </p>

      <!-- Action -->
      <div class="mt-auto flex gap-2">
        <RouterLink
  :to="`/games/${game.id}`"
  class="flex-1 inline-flex items-center justify-center gap-2 
         px-3 py-1.5 text-xs font-medium rounded-lg 
         bg-gradient-to-r from-pink-500 to-pink-600 
         text-white shadow hover:from-pink-600 hover:to-pink-700 
         active:scale-95 transition"
>
  🎮
  <span>Detail</span>
</RouterLink>

        <button
          @click="fav.toggle(game)"
          class="px-3 py-1.5 text-xs font-medium rounded-lg border 
                hover:bg-pink-50 dark:hover:bg-zinc-700 transition"
          :aria-pressed="fav.has(game.id)"
        >
          {{ fav.has(game.id) ? '★ Favorit' : '☆ Tambah Favorit' }}
        </button>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '@/lib/api'
import type { GameDetail } from '@/types/rawg'
import { useRoute } from 'vue-router'

const route = useRoute()
const game = ref<GameDetail | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    game.value = await api.gameById(route.params.id as string)
  } catch (e: any) {
    error.value = e?.message ?? 'Gagal memuat detail'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <div class="max-w-5xl mx-auto space-y-6">
      <!-- Back link -->
      <RouterLink to="/" class="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-semibold flex items-center gap-2">
        <span class="text-2xl">←</span> Kembali
      </RouterLink>

      <!-- Loading & Error -->
      <div v-if="loading" class="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md text-center text-gray-700 dark:text-gray-200">Loading...</div>
      <div v-else-if="error" class="p-4 bg-red-100 dark:bg-red-800 text-red-700 dark:text-red-200 rounded-lg">{{ error }}</div>

      <!-- Game Detail -->
      <div v-else-if="game" class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
        <!-- Hero Image -->
        <img 
          :src="game.background_image || ''" 
          :alt="game.name" 
          class="w-full max-h-[480px] object-cover"
        />

        <!-- Content -->
        <div class="p-6 space-y-4">
          <h1 class="text-3xl font-extrabold text-gray-800 dark:text-gray-100">{{ game.name }}</h1>
          <p class="text-gray-600 dark:text-gray-300">Rating: <span class="font-semibold">{{ game.rating }}</span> • Rilis: <span>{{ game.released || '-' }}</span></p>

          <div class="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-200">
            <p>{{ game.description_raw }}</p>
          </div>

          <!-- Genres -->
          <div class="flex flex-wrap gap-2">
            <span 
              v-for="g in game.genres" 
              :key="g.id" 
              class="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
            >
              #{{ g.name }}
            </span>
          </div>

          <!-- Website Link -->
          <a 
            v-if="game.website" 
            :href="game.website" 
            target="_blank" 
            class="inline-block mt-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            Website Resmi
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useGamesStore } from '@/stores/games'
import GameCard from '@/components/GameCard.vue'
import Pagination from '@/components/Pagination.vue'
import SearchBar from '@/components/SearchBar.vue'

const store = useGamesStore()
const search = ref(store.search)

onMounted(() => { store.fetch() })
watch(search, (v) => store.setSearch(v))
</script>

<!-- GamesListView.vue -->
<template>
  <div class="space-y-6">
    <!-- Search -->
    <div class="flex justify-center">
      <SearchBar v-model="search" class="w-full sm:w-96" />
    </div>

    <!-- Error -->
    <div v-if="store.error" class="p-3 bg-red-100 text-red-700 rounded shadow-sm text-center">
      {{ store.error }}
    </div>

    <!-- Loading -->
    <div v-if="store.isLoading" class="p-6 text-center text-lg font-medium text-gray-500">
      Loading...
    </div>

    <!-- Games Grid -->
    <div v-else class="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      <GameCard v-for="g in store.items" :key="g.id" :game="g" />
    </div>

    <!-- Pagination -->
    <Pagination
      :page="store.page"
      :total-pages="store.totalPages"
      :has-prev="store.hasPrev"
      :has-next="store.hasNext"
      @prev="store.prevPage()"
      @next="store.nextPage()"
      class="mt-6"
    />
  </div>
</template>

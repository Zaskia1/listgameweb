<script setup lang="ts">
import { onBeforeMount } from 'vue'
import ThemeToggle from '@/components/ThemeToggle.vue'

onBeforeMount(() => {
  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark')
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 dark:bg-zinc-900 dark:text-gray-100">
    <!-- Navbar -->
    <header class="sticky top-0 z-50 bg-white dark:bg-zinc-800 shadow">
      <div class="container mx-auto flex items-center justify-between p-4">
        <RouterLink to="/" class="text-xl font-bold text-pink-600">List Game</RouterLink>
        <nav class="flex items-center gap-4">
          <RouterLink 
            to="/favorites" 
            class="px-3 py-1 rounded hover:bg-pink-100 dark:hover:bg-zinc-700 transition"
          >
            ❤️ Favorit
          </RouterLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto p-6">
      <RouterView />
    </main>
  </div>
</template>

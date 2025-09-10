<script setup lang="ts">
import { onMounted, ref } from 'vue'

const dark = ref(false)

onMounted(() => {
  dark.value = localStorage.getItem('theme') === 'dark'
  document.documentElement.classList.toggle('dark', dark.value)
})

function toggle() {
  dark.value = !dark.value
  document.documentElement.classList.toggle('dark', dark.value)
  localStorage.setItem('theme', dark.value ? 'dark' : 'light')
}
</script>

<template>
  <button @click="toggle" class="px-3 py-1 rounded border">
    {{ dark ? '🌙 Dark' : '☀️ Light' }}
  </button>
</template>

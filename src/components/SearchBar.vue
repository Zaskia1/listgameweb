<script setup lang="ts">
import { ref, watch } from 'vue'
const model = defineModel<string>({ default: '' })

const input = ref(model.value)
let t: number | undefined

watch(input, (v) => {
  clearTimeout(t)
  // debounce 400ms
  // @ts-ignore
  t = setTimeout(() => { model.value = v }, 400)
})
</script>

<template>
  <input
    v-model="input"
    type="text"
    placeholder="Cari game..."
    class="w-full rounded-xl border px-4 py-2"
  />
</template>

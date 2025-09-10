<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number; hasPrev: boolean; hasNext: boolean }>()
const emit = defineEmits<{ (e:'prev'):void; (e:'next'):void }>()
</script>

<template>
  <div class="flex items-center justify-center gap-3">
    <button 
      :disabled="!props.hasPrev" 
      @click="emit('prev')" 
      class="px-3 py-1 rounded border disabled:opacity-50"
    >
      Prev
    </button>
    <span class="text-sm">Hal {{ props.page }} / {{ props.totalPages }}</span>
    <button 
      :disabled="!props.hasNext" 
      @click="emit('next')" 
      class="px-3 py-1 rounded border disabled:opacity-50"
    >
      Next
    </button>
  </div>
</template>

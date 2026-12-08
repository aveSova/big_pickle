<script setup>
// Иконка комнаты "Bedroom" (кровать).
defineProps({
  size: { type: [Number, String], default: 24 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 18V9m0 6h18M7 12h5a2 2 0 0 1 2 2v1H7a2 2 0 0 1-2-2v-1h2Zm14 6v-4"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

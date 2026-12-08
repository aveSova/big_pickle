<script setup>
// Иконка комнаты "Kitchen" (чашка).
defineProps({
  size: { type: [Number, String], default: 24 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 8h9v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8Zm9 1h1.5a2 2 0 1 1 0 4H14"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

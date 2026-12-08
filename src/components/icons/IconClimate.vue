<script setup>
// Иконка навигации "Climate" (термометр).
defineProps({
  size: { type: [Number, String], default: 20 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M10 14.5V5a2 2 0 1 1 4 0v9.5a3.5 3.5 0 1 1-4 0Z"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path d="M12 11v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
  </svg>
</template>

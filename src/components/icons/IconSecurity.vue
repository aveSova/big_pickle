<script setup>
// Иконка навигации "Security" (щит).
defineProps({
  size: { type: [Number, String], default: 20 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 3 20 6v5c0 5.25-3.4 8.5-8 10-4.6-1.5-8-4.75-8-10V6l8-3Z"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linejoin="round"
    />
  </svg>
</template>

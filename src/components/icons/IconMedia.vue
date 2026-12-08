<script setup>
// Иконка навигации "Media" (музыкальная нота).
defineProps({
  size: { type: [Number, String], default: 20 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M9 18V6l10-2v12"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle cx="7" cy="18" r="2" stroke="currentColor" stroke-width="1.6" />
    <circle cx="17" cy="16" r="2" stroke="currentColor" stroke-width="1.6" />
  </svg>
</template>

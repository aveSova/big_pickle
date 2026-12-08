<script setup>
// Иконка комнаты "Workspace" (монитор).
defineProps({
  size: { type: [Number, String], default: 24 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 6h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6Zm4 13h8"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

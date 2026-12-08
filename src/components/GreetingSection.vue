<script setup>
// Приветствие (ТЗ §2/§6): тексты дословно.
</script>

<template>
  <section class="greeting" aria-label="Greeting">
    <h1 class="greeting-title">Good evening, Alex.</h1>
    <p class="greeting-subtitle">Your home, just how you like it.</p>
  </section>
</template>

<style scoped>
.greeting {
  margin-bottom: 24px;
}

.greeting-title {
  /* ТЗ §1: 32px/700 desktop, 28px tablet, 26px mobile */
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-text);
  letter-spacing: -0.01em;
  margin-bottom: 8px;
}

.greeting-subtitle {
  /* ТЗ §1: 14px/400/#9CA3AF */
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
  color: var(--color-text-muted);
}

@media (max-width: 1439px) {
  .greeting-title {
    font-size: 28px;
  }
}

@media (max-width: 767px) {
  .greeting {
    margin-bottom: 20px;
  }

  .greeting-title {
    font-size: 26px;
  }
}
</style>

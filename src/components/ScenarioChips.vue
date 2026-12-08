<script setup>
import { ref } from 'vue'

// ТЗ §2: чипы-сценарии. "At home" — активный (белая пилюля).
const scenarios = ['At home', 'Away mode', 'Good night']
const activeScenario = ref('At home')

function selectScenario(name) {
  // Если чип уже активен (нажат), не реагируем на повторное нажатие.
  if (activeScenario.value === name) return
  activeScenario.value = name
}
</script>

<template>
  <!-- ТЗ §2: ряд чипов-сценариев. На mobile — горизонтальный скролл. -->
  <div class="scenario-chips" role="group" aria-label="Scenarios">
    <button
      v-for="name in scenarios"
      :key="name"
      type="button"
      class="chip"
      :class="{ 'is-active': activeScenario === name }"
      :aria-pressed="activeScenario === name"
      @click="selectScenario(name)"
    >
      {{ name }}
    </button>
  </div>
</template>

<style scoped>
.scenario-chips {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chip {
  /* ТЗ §2 desktop: высота чипа 44px, радиус 22px. */
  height: 44px;
  padding: 0 20px;
  border-radius: 22px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-muted);
  white-space: nowrap;
  flex: 0 0 auto;
  background: transparent;
  /* Ненажатое состояние: без тени (по уточнению). */
  box-shadow: none;
  transition: background-color 180ms ease-out, box-shadow 180ms ease-out, color 180ms ease-out;
}

/* Ненажатое + hover: слегка вдавливается (1/3 от полного нажатия). */
.chip:hover:not(.is-active) {
  color: var(--color-text);
  background: var(--color-bg);
  box-shadow: var(--shadow-pressed-soft);
}

.chip:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 2px;
}

/* Активный чип "At home": белая пилюля с неоморфной тенью (ТЗ §2). */
.chip.is-active {
  background: var(--color-surface);
  box-shadow: var(--shadow-convex);
  color: var(--color-text);
  font-weight: 600;
  cursor: default;
}

/* У активного (нажатого) пресета нет реакции на hover/active. */
.chip.is-active:hover,
.chip.is-active:active {
  box-shadow: var(--shadow-convex);
  color: var(--color-text);
  background: var(--color-surface);
}

/* Момент нажатия на ненажатый: полное вдавливание. */
.chip:active:not(.is-active) {
  box-shadow: var(--shadow-inset);
}

/* ТЗ §2 mobile: чип 36px высотой, горизонтальный скролл. */
@media (max-width: 767px) {
  .scenario-chips {
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    padding: 4px 2px;
    margin: -4px -2px;
    scrollbar-width: none;
  }

  .scenario-chips::-webkit-scrollbar {
    display: none;
  }

  .chip {
    height: 36px;
    padding: 0 16px;
    border-radius: 18px;
    font-size: 13px;
  }
}
</style>

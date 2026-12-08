<script setup>
import { computed, ref } from 'vue'
import BaseToggle from './BaseToggle.vue'
import MultiStateDial from './MultiStateDial.vue'

// ТЗ §3.3 Airflow card. Тексты: "Airflow", "Fresh air, quietly",
// "FAN SPEED", OFF LOW MED HIGH, "Auto · Medium", "Power".
const levels = ['OFF', 'LOW', 'MED', 'HIGH']
const fanLevel = ref('MED')
const powerOn = ref(true)

const autoLabel = computed(() => {
  if (!powerOn.value || fanLevel.value === 'OFF') return 'Auto · Off'
  const map = { LOW: 'Auto · Low', MED: 'Auto · Medium', HIGH: 'Auto · High' }
  return map[fanLevel.value] || 'Auto · Medium'
})
</script>

<template>
  <article class="card">
    <header class="card-header">
      <div>
        <h3 class="card-title">Airflow</h3>
        <p class="card-subtitle">Fresh air, quietly</p>
      </div>
      <span class="status-dot status-dot--blue" aria-label="Status: working"></span>
    </header>

    <!-- ТЗ §4.3: multi-state dial (интерактивный). -->
    <div class="dial-wrap">
      <MultiStateDial v-model="fanLevel" :options="levels" label="Fan speed" />
    </div>

    <p class="auto-status">
      <span class="auto-dot" aria-hidden="true"></span>
      <span>{{ autoLabel }}</span>
    </p>

    <div class="power-row">
      <span class="power-label">Power</span>
      <BaseToggle v-model="powerOn" label="Airflow power" />
    </div>
  </article>
</template>

<style scoped>
.card {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-convex);
  padding: 20px;
  min-height: 460px;
  display: flex;
  flex-direction: column;
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.card-title {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-text);
  margin-bottom: 4px;
}

.card-subtitle {
  font-size: 12px;
  font-weight: 400;
  line-height: 1.3;
  color: var(--color-text-muted);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 4px;
}
.status-dot--blue { background: var(--color-blue); }

.dial-wrap {
  margin: 8px 0 20px;
}

.auto-status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--color-text);
  margin-bottom: auto;
}

.auto-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-blue);
  flex-shrink: 0;
}

.power-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 20px;
}

.power-label {
  font-size: 13px;
  font-weight: 400;
  color: var(--color-text);
}

@media (max-width: 1439px) {
  .card { min-height: 440px; }
  .dial { width: 128px; height: 128px; }
}

@media (max-width: 767px) {
  .card { min-height: auto; }
  .dial { width: 120px; height: 120px; }
  .dial-value { font-size: 28px; }
}
</style>

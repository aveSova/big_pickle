<script setup>
import { computed, ref } from 'vue'
import LockWidget from './LockWidget.vue'

// ТЗ §3.4 Security card.
// Тексты: "Security", "Front door · Home mode", "Standby", "Drag 90° to unlock",
// "All sensors clear", "Press and turn to unlock", "Arm home".
const lockState = ref('Standby')

// Индикатор в углу по состоянию: Standby — жёлтый, Locked — красный, Unlocked — синий (working).
const statusClass = computed(() => {
  if (lockState.value === 'Locked') return 'status-dot--red'
  if (lockState.value === 'Unlocked') return 'status-dot--blue'
  return 'status-dot--yellow'
})

const statusLabel = computed(() => {
  if (lockState.value === 'Locked') return 'Status: locked'
  if (lockState.value === 'Unlocked') return 'Status: unlocked'
  return 'Status: standby'
})

function armHome() {
  lockState.value = 'Locked'
}
</script>

<template>
  <article class="card">
    <header class="card-header">
      <div>
        <h3 class="card-title">Security</h3>
        <p class="card-subtitle">Front door · Home mode</p>
      </div>
      <!-- ТЗ §3.4: точка статуса меняется вместе с состоянием замка. -->
      <span class="status-dot" :class="statusClass" :aria-label="statusLabel"></span>
    </header>

    <!-- ТЗ §4.6: Lock widget (интерактивный). -->
    <div class="lock-block">
      <LockWidget v-model="lockState" />
    </div>

    <p class="sensor-row">
      <span class="sensor-icon" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 3 20 6v5c0 5.25-3.4 8.5-8 10-4.6-1.5-8-4.75-8-10V6l8-3Z" stroke="#6B7280" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="m9 12 2 2 4-5" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="sensor-text">All sensors clear</span>
    </p>

    <p class="lock-note">Press and turn to unlock</p>

    <!-- ТЗ §4.7: кнопка "Arm home" пилюля. -->
    <button type="button" class="arm-button" aria-label="Arm home" @click="armHome">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3v7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M7.5 5.5a7 7 0 1 0 9 0" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </svg>
      <span>Arm home</span>
    </button>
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
.status-dot--yellow { background: var(--color-yellow); }
.status-dot--red { background: var(--color-red); }
.status-dot--blue { background: var(--color-blue); }

.lock-block {
  margin: 8px 0 18px;
}

.sensor-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text);
  margin-bottom: 10px;
}

.sensor-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sensor-text {
  font-size: 13px;
  font-weight: 400;
  color: var(--color-text);
}

.lock-note {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
  margin-bottom: auto;
}

.arm-button {
  /* ТЗ §4.7: пилюля 44px высотой, padding 0 20px, радиус 22px, белая, выпуклая */
  align-self: flex-start;
  height: 44px;
  padding: 0 20px;
  border-radius: 22px;
  background: var(--color-surface);
  box-shadow: var(--shadow-convex);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  margin-top: 20px;
  transition: box-shadow 150ms ease-out;
}

.arm-button:hover {
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 1),
    -6px -6px 14px rgba(255, 255, 255, 0.95),
    6px 6px 14px rgba(0, 0, 0, 0.08);
}

.arm-button:active {
  box-shadow: var(--shadow-inset);
}

.arm-button:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 3px;
}

@media (max-width: 1439px) {
  .card { min-height: 440px; }
}

@media (max-width: 767px) {
  .card { min-height: auto; }
  .lock-ring { width: 120px; height: 120px; }
  .lock-inner { width: 66px; height: 66px; }
}
</style>

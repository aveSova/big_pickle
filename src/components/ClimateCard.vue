<script setup>
import { ref } from 'vue'
import ThermostatKnob from './ThermostatKnob.vue'

// ТЗ §3.1 Climate card.
// Тексты дословно: "Climate", "Cooling to your comfort", "Living room",
// "TARGET TEMP", "Off", "Heat", "Cool", "Auto fan".
const modes = ['Off', 'Heat', 'Cool']
const activeMode = ref('Cool')
const targetTemp = ref(22)

function selectMode(mode) {
  if (activeMode.value === mode) return
  activeMode.value = mode
}
</script>

<template>
  <article class="card">
    <header class="card-header">
      <div>
        <h3 class="card-title">Climate</h3>
        <p class="card-subtitle">Cooling to your comfort</p>
      </div>
      <!-- ТЗ §3.1: точка синяя в углу. -->
      <span class="status-dot status-dot--blue" aria-label="Status: working"></span>
    </header>

    <p class="room-label">Living room</p>

    <!-- ТЗ §4.1: термостат-крутилка (интерактивная). -->
    <div class="knob-block">
      <ThermostatKnob
        v-model="targetTemp"
        :min="16"
        :max="30"
        :step="1"
        label="Target temperature"
        caption="TARGET TEMP"
        suffix="°"
      />
    </div>

    <!-- ТЗ §3.1: сегмент-переключатель Off | Heat | Cool, активный Cool. -->
    <div class="mode-segment" role="group" aria-label="Climate mode">
      <button
        v-for="mode in modes"
        :key="mode"
        type="button"
        class="mode-segment-btn"
        :class="{ 'is-active': mode === activeMode }"
        :aria-pressed="mode === activeMode"
        :aria-disabled="mode === activeMode"
        @click="selectMode(mode)"
      >
        {{ mode }}
      </button>
    </div>

    <div class="card-footer-row">
      <div class="auto-fan">
        <svg class="auto-fan-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 12c2-2 5-2 6 0s-1 5-3 5-3-2-3-5Z" stroke="currentColor" stroke-width="1.4"/>
          <path d="M12 12c-2 2-5 2-6 0s1-5 3-5 3 2 3 5Z" stroke="currentColor" stroke-width="1.4"/>
          <circle cx="12" cy="12" r="1.2" fill="currentColor"/>
        </svg>
        <span class="auto-fan-label">Auto fan</span>
      </div>
      <!-- ТЗ §3.1: мини-дуга (arc-слайдер 48px шириной). -->
      <svg class="mini-arc" width="48" height="30" viewBox="0 0 48 30" aria-label="Auto fan level" role="img">
        <path d="M6 24 A18 18 0 0 1 42 24" fill="none" stroke="#D1D5DB" stroke-width="3" stroke-linecap="round"/>
        <path d="M6 24 A18 18 0 0 1 28 8" fill="none" stroke="#3B82F6" stroke-width="3" stroke-linecap="round"/>
        <circle cx="28" cy="8" r="3" fill="#F8F8FA" stroke="#E5E7EB" stroke-width="1"/>
      </svg>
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
.status-dot--yellow { background: var(--color-yellow); }

.room-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 12px;
}

.knob-block {
  margin: 8px 0 18px;
}

.mode-segment {
  /* ТЗ §3.1: белая пилюля 44px высотой, радиус 22px, позиции ~64px */
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 44px;
  padding: 4px;
  border-radius: 22px;
  background: #F7F7F9;
  box-shadow: var(--shadow-inset);
  margin-bottom: auto;
}

.mode-segment-btn {
  min-width: 64px;
  height: 36px;
  padding: 0 12px;
  border-radius: 18px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: color 150ms ease-out, background-color 150ms ease-out, box-shadow 150ms ease-out;
}

.mode-segment-btn:hover:not(.is-active) {
  color: var(--color-text);
}

.mode-segment-btn:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 2px;
}

.mode-segment-btn.is-active {
  /* ТЗ §3.1: активная позиция Cool — синий текст 13px/600 */
  color: var(--color-blue);
  font-weight: 600;
  background: var(--color-surface);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  cursor: default;
}

/* Активная позиция не реагирует на повторное нажатие/hover. */
.mode-segment-btn.is-active:hover,
.mode-segment-btn.is-active:active {
  color: var(--color-blue);
}

.card-footer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 20px;
}

.auto-fan {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text-muted);
}

.auto-fan-icon {
  color: var(--color-text-muted);
}

.auto-fan-label {
  font-size: 13px;
  font-weight: 400;
  color: var(--color-text);
}

.mini-arc {
  display: block;
  flex-shrink: 0;
}

@media (max-width: 1439px) {
  .card { min-height: 440px; }
  .knob { width: 128px; height: 128px; }
}

@media (max-width: 767px) {
  .card { min-height: auto; }
  .knob { width: 112px; height: 112px; }
  .knob-value { font-size: 28px; }
  .mode-segment-btn { min-width: 56px; }
}
</style>

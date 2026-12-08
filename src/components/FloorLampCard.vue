<script setup>
import { ref } from 'vue'
import BaseToggle from './BaseToggle.vue'

// ТЗ §3.7 Device card "Floor lamp".
// Тексты: "Floor lamp", "Reading corner", "On · 65% brightness", "ON", "Lights on".
const isOn = ref(true)
</script>

<template>
  <article class="card">
    <header class="card-header">
      <h3 class="card-title">Floor lamp</h3>
      <!-- Иконка лампы в углу (синяя, если включено). -->
      <span class="corner-icon" :class="{ 'is-on': isOn }" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M9 18h6M10 22h4M8 14c-1.2-1-2-2.5-2-4.5a6 6 0 1 1 12 0c0 2-0.8 3.5-2 4.5-.7.6-1 1.2-1 2H9c0-.8-.3-1.4-1-2Z"
            stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </header>

    <div class="device-row">
      <!-- Слева круглый значок лампы 40px выпуклый. -->
      <div class="device-badge" :class="{ 'is-on': isOn }" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M9 18h6M10 22h4M8 14c-1.2-1-2-2.5-2-4.5a6 6 0 1 1 12 0c0 2-0.8 3.5-2 4.5-.7.6-1 1.2-1 2H9c0-.8-.3-1.4-1-2Z"
            stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="device-meta">
        <div class="device-name-row">
          <p class="device-name">Reading corner</p>
          <!-- Справа точка-статус синяя. -->
          <span class="status-dot" :class="isOn ? 'status-dot--blue' : 'status-dot--gray'" aria-hidden="true"></span>
        </div>
        <p class="device-state">On · 65% brightness</p>
      </div>
      <span class="state-label" :class="{ 'is-on': isOn }">{{ isOn ? 'ON' : 'OFF' }}</span>
    </div>

    <div class="card-footer">
      <span class="footer-label">Lights on</span>
      <BaseToggle v-model="isOn" label="Floor lamp" />
    </div>
  </article>
</template>

<style scoped>
.card {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-convex);
  padding: 20px;
  min-height: 300px;
  display: flex;
  flex-direction: column;
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.card-title {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-text);
}

.corner-icon {
  color: var(--color-text-muted);
  display: inline-flex;
}
.corner-icon.is-on { color: var(--color-blue); }

.device-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.device-badge {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-surface);
  box-shadow: var(--shadow-convex);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  flex-shrink: 0;
}
.device-badge.is-on { color: var(--color-blue); }

.device-meta {
  flex: 1;
  min-width: 0;
}

.device-name-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}

.device-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.2;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.status-dot--blue { background: var(--color-blue); }
.status-dot--gray { background: var(--color-gray); }

.device-state {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
}

.state-label {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-left: auto;
  padding-top: 4px;
}
.state-label.is-on { color: var(--color-text); }

.card-footer {
  margin-top: auto;
  padding-top: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.footer-label {
  font-size: 13px;
  font-weight: 400;
  color: var(--color-text);
}
</style>

<script setup>
import { ref } from 'vue'
import ThermostatKnob from './ThermostatKnob.vue'

// ТЗ §3.5 Media card.
// Тексты: "Media", "Evening acoustic", "Living room speaker", "VOLUME", "Playing · 42% volume".
const volume = ref(42)
</script>

<template>
  <article class="card">
    <header class="card-header">
      <h3 class="card-title">Media</h3>
      <!-- ТЗ §3.5: иконка динамика синяя в углу. -->
      <span class="corner-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M4 9v6h3l4 4V5L7 9H4Z" stroke="#3B82F6" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" stroke="#3B82F6" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      </span>
    </header>

    <div class="media-body">
      <p class="track-name">Evening acoustic</p>
      <p class="track-device">Living room speaker</p>

      <!-- ТЗ §3.5: volume-крутилка со значением "42" и подписью "VOLUME". -->
      <div class="volume-wrap">
        <ThermostatKnob
          v-model="volume"
          :min="0"
          :max="100"
          :step="1"
          label="Volume"
          caption="VOLUME"
          suffix=""
        />
      </div>
    </div>

    <p class="playback">
      <span class="playback-icon" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M8 6v12M16 6v12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </span>
      <span>Playing · {{ volume }}% volume</span>
    </p>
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
  margin-bottom: 8px;
}

.card-title {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-text);
}

.corner-icon {
  color: var(--color-blue);
  display: inline-flex;
}

.media-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin: auto 0;
  padding: 8px 0;
}

.track-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 4px;
}

.track-device {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
  margin-bottom: 18px;
}

.volume-wrap {
  display: flex;
  justify-content: center;
}

.playback {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
  margin-top: 10px;
}

.playback-icon {
  display: inline-flex;
  align-items: center;
  color: var(--color-text-muted);
}
</style>

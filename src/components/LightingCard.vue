<script setup>
import { ref } from 'vue'
import ArcSlider from './ArcSlider.vue'
import FiveChannelDimmer from './FiveChannelDimmer.vue'

// ТЗ §3.2 Lighting card.
// Тексты: "Lighting", "A little light, everywhere", "BRIGHTNESS",
// каналы: Main, Desk, Wall, LED, Art. Значения: 80,55,70,35,65.
const brightness = ref(65)
const channels = ref([
  { label: 'Main', value: 80 },
  { label: 'Desk', value: 55 },
  { label: 'Wall', value: 70 },
  { label: 'LED', value: 35 },
  { label: 'Art', value: 65 },
])
</script>

<template>
  <article class="card">
    <header class="card-header">
      <div>
        <h3 class="card-title">Lighting</h3>
        <p class="card-subtitle">A little light, everywhere</p>
      </div>
      <span class="status-dot status-dot--blue" aria-label="Status: working"></span>
    </header>

    <!-- ТЗ §4.2: дуговой слайдер (интерактивный). -->
    <ArcSlider v-model="brightness" label="Brightness" caption="BRIGHTNESS" />

    <!-- ТЗ §4.4: пятиканальный диммер (интерактивный). -->
    <div class="dimmer-wrap">
      <FiveChannelDimmer v-model="channels" />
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
  margin-bottom: 8px;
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

.dimmer-wrap {
  margin-top: auto;
  padding-top: 16px;
}

@media (max-width: 1439px) {
  .card { min-height: 440px; }
}

@media (max-width: 767px) {
  .card { min-height: auto; }
  .dimmer { gap: 6px; }
  .channel { width: 38px; }
}
</style>

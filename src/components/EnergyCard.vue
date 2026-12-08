<script setup>
// ТЗ §3.6 Energy card.
// Тексты: "Energy", "8.4", "kWh used today", "12% less than yesterday".
// Бар-чарт: ~14 столбиков, текущий час (14:00) — синий, остальные #D1D5DB.
const bars = [
  { h: 18 }, { h: 28 }, { h: 22 }, { h: 36 }, { h: 30 }, { h: 44 },
  { h: 64, active: true }, { h: 38 }, { h: 26 }, { h: 34 }, { h: 20 },
  { h: 42 }, { h: 24 }, { h: 16 },
]
</script>

<template>
  <article class="card">
    <header class="card-header">
      <h3 class="card-title">Energy</h3>
      <!-- ТЗ §3.6: иконка молнии синяя в углу. -->
      <span class="corner-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M13 2 4 14h7l-1 8 10-12h-7Z" stroke="#3B82F6" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
      </span>
    </header>

    <div class="energy-body">
      <p class="energy-value">8.4</p>
      <p class="energy-unit">kWh used today</p>

      <div class="chart" aria-label="Energy usage by hour">
        <div class="chart-bars">
          <span
            v-for="(bar, index) in bars"
            :key="index"
            class="bar"
            :class="{ 'bar--active': bar.active }"
            :style="{ height: `${bar.h}px` }"
          ></span>
        </div>
        <div class="chart-labels" aria-hidden="true">
          <span>08:00</span>
          <span>14:00</span>
          <span>20:00</span>
        </div>
      </div>
    </div>

    <p class="energy-note">12% less than yesterday</p>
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
  display: inline-flex;
}

.energy-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin: auto 0;
  padding: 8px 0;
}

.energy-value {
  font-size: 36px;
  font-weight: 500;
  line-height: 1;
  color: var(--color-text);
  margin-bottom: 8px;
}

.energy-unit {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
  margin-bottom: 20px;
}

.chart {
  width: 100%;
  max-width: 210px;
}

.chart-bars {
  height: 72px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 6px;
  margin-bottom: 10px;
}

.bar {
  width: 8px;
  border-radius: 4px;
  background: var(--color-gray);
  flex: 0 0 8px;
}

.bar--active {
  background: var(--color-blue);
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  font-weight: 400;
  color: var(--color-text-muted);
}

.energy-note {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
  margin-top: 10px;
}
</style>

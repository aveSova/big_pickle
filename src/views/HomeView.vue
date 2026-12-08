<script setup>
import TopBar from '../components/TopBar.vue'
import GreetingSection from '../components/GreetingSection.vue'
import RoomPucks from '../components/RoomPucks.vue'
import ClimateCard from '../components/ClimateCard.vue'
import LightingCard from '../components/LightingCard.vue'
import AirflowCard from '../components/AirflowCard.vue'
import SecurityCard from '../components/SecurityCard.vue'
import MediaCard from '../components/MediaCard.vue'
import EnergyCard from '../components/EnergyCard.vue'
import FloorLampCard from '../components/FloorLampCard.vue'
import AmbientLightCard from '../components/AmbientLightCard.vue'

// Экран "Rooms" (ТЗ §2). Каркас + сетка карточек устройств.
// Этап 2A: базовая вёрстка карточек по ТЗ §3 (без сложной drag-логики дайлов).
</script>

<template>
  <div class="home-view">
    <TopBar />

    <GreetingSection />

    <RoomPucks />

    <!-- ТЗ §2: заголовок секции "Living room" (24px/700) и справа "6 devices" (13px/#9CA3AF). -->
    <div class="section-header">
      <h2 class="section-title">Living room</h2>
      <span class="section-meta">6 devices</span>
    </div>

    <!-- ТЗ §2: сетка карточек 4 колонки desktop, 2 tablet, 1 mobile; зазор 24px (desktop). -->
    <div class="devices-grid">
      <ClimateCard />
      <LightingCard />
      <AirflowCard />
      <SecurityCard />
      <MediaCard />
      <EnergyCard />
      <FloorLampCard />
      <AmbientLightCard />
    </div>

    <!-- ТЗ §2: "All changes saved · Synced just now" (12px) с синей точкой. -->
    <footer class="sync-status">
      <span class="sync-dot" aria-hidden="true"></span>
      <p class="sync-text">All changes saved · Synced just now</p>
    </footer>
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.section-title {
  /* ТЗ §2: заголовок секции "Living room" 24px/700 */
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-text);
}

.section-meta {
  /* ТЗ §2: "6 devices" 13px/#9CA3AF */
  font-size: 13px;
  font-weight: 400;
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.devices-grid {
  /* ТЗ §2: 4 колонки, ширина колонки ~256px, зазор 24px. */
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  align-items: stretch;
}

@media (max-width: 1439px) {
  .devices-grid {
    /* ТЗ §2 tablet: 2 колонки, зазор 16px. */
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 767px) {
  .devices-grid {
    /* ТЗ §2 mobile: 1 колонка. */
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

.sync-status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  padding-bottom: 8px;
}

.sync-dot {
  /* ТЗ §2: точка синяя */
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-blue);
  flex-shrink: 0;
}

.sync-text {
  /* ТЗ §2: "All changes saved · Synced just now" 12px */
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  color: var(--color-text-muted);
}

@media (max-width: 767px) {
  .section-header {
    margin-bottom: 16px;
  }

  /* ТЗ §2 mobile: строка статуса над таб-баром (отступ даёт .app-main padding-bottom). */
  .sync-status {
    padding-bottom: 0;
  }
}
</style>

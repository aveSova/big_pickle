<script setup>
import TopBar from '../components/TopBar.vue'
import GreetingSection from '../components/GreetingSection.vue'
import RoomPucks from '../components/RoomPucks.vue'

// Экран "Rooms" (ТЗ §2). Каркас: верхняя панель, приветствие, puck-кнопки комнат,
// заголовок секции "Living room" и строка статуса синхронизации.
// Карточки устройств намеренно не создаются на этом этапе.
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

    <!-- Область под карточки устройств (пустая на этом этапе по заданию). -->
    <div class="devices-placeholder" aria-label="Devices area placeholder"></div>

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

.devices-placeholder {
  /* Резервируем место под сетку карточек (ТЗ §2: 4 колонки desktop, зазор 24px).
     Карточки не реализуются на этом этапе. */
  min-height: 120px;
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

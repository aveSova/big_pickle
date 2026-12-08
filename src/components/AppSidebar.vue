<script setup>
import { ref } from 'vue'
import IconRooms from './icons/IconRooms.vue'
import IconLighting from './icons/IconLighting.vue'
import IconClimate from './icons/IconClimate.vue'
import IconSecurity from './icons/IconSecurity.vue'
import IconMedia from './icons/IconMedia.vue'
import IconEnergy from './icons/IconEnergy.vue'

// Навигация ТЗ §2: Rooms (активный), Lighting, Climate, Security, Media, Energy.
const navItems = [
  { id: 'rooms', label: 'Rooms', icon: IconRooms },
  { id: 'lighting', label: 'Lighting', icon: IconLighting },
  { id: 'climate', label: 'Climate', icon: IconClimate },
  { id: 'security', label: 'Security', icon: IconSecurity },
  { id: 'media', label: 'Media', icon: IconMedia },
  { id: 'energy', label: 'Energy', icon: IconEnergy },
]

// Активный пункт меню (локальное состояние, чтобы навигация работала).
const activeId = ref('rooms')

function selectItem(id) {
  // Если пункт уже активен (нажат), не реагируем на повторное нажатие.
  if (activeId.value === id) return
  activeId.value = id
}
</script>

<template>
  <!-- ТЗ §2 Desktop: левый сайдбар 260px, фон страницы (без заливки). -->
  <aside class="sidebar" aria-label="Main navigation">
    <div class="sidebar-top">
      <!-- Логотип: "Haven" 24px/700, "Maple House" 12px/#9CA3AF (ТЗ §2). -->
      <div class="brand" aria-label="Haven, Maple House">
        <span class="brand-name">Haven</span>
        <span class="brand-house">Maple House</span>
      </div>

      <!-- Навигация: высота пункта 44px, иконка 20px + текст 14px (ТЗ §2). -->
      <nav class="nav" aria-label="Sections">
        <ul class="nav-list">
          <li v-for="item in navItems" :key="item.id">
            <button
              type="button"
              class="nav-item"
              :class="{ 'is-active': item.id === activeId }"
              :aria-current="item.id === activeId ? 'page' : undefined"
              @click="selectItem(item.id)"
            >
              <span class="nav-icon" aria-hidden="true">
                <component :is="item.icon" :size="20" />
              </span>
              <span class="nav-label">{{ item.label }}</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>

    <!-- Низ сайдбара: статус синхронизации (тексты дословно из ТЗ §6). -->
    <div class="sidebar-bottom">
      <p class="sync-caption">EVERYTHING IN SYNC</p>
      <p class="sync-devices">12 devices online</p>
      <p class="sync-time">Last synced just now</p>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  /* ТЗ §2: ширина 260px, фон страницы (без заливки). */
  width: 260px;
  min-width: 260px;
  min-height: 100vh;
  padding: 32px 24px;
  background: var(--color-bg);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  border-right: 1px solid rgba(0, 0, 0, 0.04);
}

.brand {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 40px;
}

.brand-name {
  /* ТЗ §2: логотип "Haven" 24px/700 */
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-text);
  letter-spacing: -0.01em;
}

.brand-house {
  /* ТЗ §2: "Maple House" 12px/#9CA3AF */
  font-size: 12px;
  font-weight: 400;
  line-height: 1.3;
  color: var(--color-text-muted);
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  /* ТЗ §2: пункт 44px высотой, иконка 20px + текст 14px */
  width: 100%;
  height: 44px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  border-radius: 22px;
  color: var(--color-text-muted);
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  background: transparent;
  /* Ненажатое состояние: без тени (по уточнению). */
  box-shadow: none;
  transition: background-color 180ms ease-out, box-shadow 180ms ease-out, color 180ms ease-out;
}

/* Ненажатое + hover: слегка вдавливается (1/3 от полного нажатия). */
.nav-item:hover:not(.is-active) {
  color: var(--color-text);
  background: var(--color-bg);
  box-shadow: var(--shadow-pressed-soft);
}

.nav-item:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 2px;
}

/* Активный пункт: белая "пилюля" с неоморфной тенью, иконка синяя (ТЗ §2).
   Оставляем выпуклой (это активный выбор навигации), с более явной тенью. */
.nav-item.is-active {
  background: var(--color-surface);
  box-shadow: var(--shadow-convex);
  color: var(--color-text);
  font-weight: 600;
  cursor: default;
}

/* У активного (нажатого) пункта нет реакции на hover/active. */
.nav-item.is-active:hover,
.nav-item.is-active:active {
  box-shadow: var(--shadow-convex);
  color: var(--color-text);
  background: var(--color-surface);
}

/* Момент нажатия на ненажатый: полное вдавливание. */
.nav-item:active:not(.is-active) {
  box-shadow: var(--shadow-inset);
}

.nav-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: var(--color-text-muted);
}

.nav-item.is-active .nav-icon {
  /* ТЗ §2: активная иконка синяя */
  color: var(--color-blue);
}

.nav-label {
  line-height: 1;
}

.sidebar-bottom {
  padding: 0 8px;
}

.sync-caption {
  /* ТЗ §2: "EVERYTHING IN SYNC" 10px/600/uppercase/#9CA3AF */
  font-size: 10px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: 10px;
}

.sync-devices {
  /* ТЗ §2: "12 devices online" 14px/600 */
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--color-text);
  margin-bottom: 4px;
}

.sync-time {
  /* ТЗ §2: "Last synced just now" 12px/#9CA3AF */
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  color: var(--color-text-muted);
}
</style>

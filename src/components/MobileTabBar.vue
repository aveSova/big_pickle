<script setup>
import { ref } from 'vue'
import IconRooms from './icons/IconRooms.vue'
import IconLighting from './icons/IconLighting.vue'
import IconClimate from './icons/IconClimate.vue'
import IconSecurity from './icons/IconSecurity.vue'
import IconMedia from './icons/IconMedia.vue'
import IconEnergy from './icons/IconEnergy.vue'

// ТЗ §2: таб-бар 6 пунктов. Rooms активный (иконка и текст синие).
const tabs = [
  { id: 'rooms', label: 'Rooms', icon: IconRooms },
  { id: 'lighting', label: 'Lighting', icon: IconLighting },
  { id: 'climate', label: 'Climate', icon: IconClimate },
  { id: 'security', label: 'Security', icon: IconSecurity },
  { id: 'media', label: 'Media', icon: IconMedia },
  { id: 'energy', label: 'Energy', icon: IconEnergy },
]

const activeId = ref('rooms')

function selectTab(id) {
  // Если вкладка уже активна, не реагируем на повторное нажатие.
  if (activeId.value === id) return
  activeId.value = id
}
</script>

<template>
  <!-- ТЗ §2: фиксированный таб-бар, высота 64px, фон #F4F4F6. -->
  <nav class="tab-bar" aria-label="Main navigation">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      class="tab-item"
      :class="{ 'is-active': tab.id === activeId }"
      :aria-current="tab.id === activeId ? 'page' : undefined"
      :aria-label="tab.label"
      @click="selectTab(tab.id)"
    >
      <span class="tab-icon" aria-hidden="true">
        <component :is="tab.icon" :size="22" />
      </span>
      <span class="tab-label">{{ tab.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.tab-bar {
  /* ТЗ §2: фиксированный, высота 64px, фон #F4F4F6. */
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 64px;
  background: var(--color-bg);
  border-top: 1px solid rgba(0, 0, 0, 0.04);
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  align-items: stretch;
  padding: 0 8px;
  z-index: 20;
  box-shadow: 0 -6px 16px rgba(0, 0, 0, 0.03);
}

.tab-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 0;
  color: var(--color-text-muted);
  padding: 8px 4px;
  border-radius: 12px;
  transition: color 150ms ease-out, box-shadow 150ms ease-out, background-color 150ms ease-out;
}

.tab-item:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: -2px;
  border-radius: 8px;
}

.tab-icon {
  /* ТЗ §2: иконка 22px */
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  border-radius: 10px;
  background: transparent;
  /* Ненажатое состояние: без тени (как у меню/пресетов). */
  box-shadow: none;
  transition: box-shadow 180ms ease-out, background-color 180ms ease-out, color 180ms ease-out;
}

/* Ненажатое + hover: слегка вдавливается (1/3 от полного нажатия). */
.tab-item:hover:not(.is-active) .tab-icon {
  background: var(--color-bg);
  box-shadow: var(--shadow-pressed-soft);
}

/* Момент нажатия на ненажатый: полное вдавливание. */
.tab-item:active:not(.is-active) .tab-icon {
  box-shadow: var(--shadow-inset);
}

.tab-label {
  /* ТЗ §2: подпись 10px */
  font-size: 10px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
}

/* ТЗ §2: Rooms активный — иконка и текст синие. */
.tab-item.is-active {
  color: var(--color-blue);
  cursor: default;
}

.tab-item.is-active .tab-icon {
  background: var(--color-surface);
  box-shadow: var(--shadow-convex);
}

/* У активной вкладки нет реакции на повторное нажатие/hover. */
.tab-item.is-active:hover .tab-icon,
.tab-item.is-active:active .tab-icon {
  box-shadow: var(--shadow-convex);
}

.tab-item.is-active .tab-label {
  font-weight: 600;
}
</style>

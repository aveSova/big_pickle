<script setup>
import { ref } from 'vue'
import IconRooms from './icons/IconRooms.vue'
import IconKitchen from './icons/IconKitchen.vue'
import IconBedroom from './icons/IconBedroom.vue'
import IconWorkspace from './icons/IconWorkspace.vue'
import IconAllRooms from './icons/IconAllRooms.vue'

// ТЗ §2/§6: комнаты — Living room, Kitchen, Bedroom, Workspace, All rooms.
// Living room — активная (иконка дома синяя, подпись 600).
const rooms = [
  { id: 'living', label: 'Living room', icon: IconRooms },
  { id: 'kitchen', label: 'Kitchen', icon: IconKitchen },
  { id: 'bedroom', label: 'Bedroom', icon: IconBedroom },
  { id: 'workspace', label: 'Workspace', icon: IconWorkspace },
  { id: 'all', label: 'All rooms', icon: IconAllRooms },
]

const activeRoom = ref('living')

function selectRoom(id) {
  // Если комната уже выбрана (кнопка вдавлена), не реагируем на повторное нажатие.
  if (activeRoom.value === id) return
  activeRoom.value = id
}
</script>

<template>
  <!-- ТЗ §2: ряд puck-кнопок комнат. Mobile — горизонтальный скролл. -->
  <div class="room-pucks" role="group" aria-label="Rooms">
    <button
      v-for="room in rooms"
      :key="room.id"
      type="button"
      class="puck"
      :class="{ 'is-active': activeRoom === room.id }"
      :aria-pressed="activeRoom === room.id"
      :aria-label="room.label"
      @click="selectRoom(room.id)"
    >
      <!-- Круглая puck-кнопка: выпуклая неоморфная тень (ТЗ §2). -->
      <span class="puck-circle">
        <component :is="room.icon" class="puck-icon" :size="24" />
      </span>
      <!-- Подпись под кнопкой: 12px (активная — 600) (ТЗ §2). -->
      <span class="puck-label">{{ room.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.room-pucks {
  display: flex;
  align-items: flex-start;
  gap: 28px;
  margin-bottom: 32px;
}

.puck {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
  color: var(--color-text-muted);
}

.puck:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 4px;
  border-radius: 16px;
}

.puck-circle {
  /* ТЗ §2 desktop: круг 72px, радиус 50%, выпуклая неоморфная тень. */
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--color-surface);
  /* Выпуклость: свет сверху-слева, тень снизу-справа (свет с левого верхнего угла). */
  box-shadow: var(--shadow-convex);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  /* Neumorphism: плавная смена тени без "подпрыгивания" (без translate). */
  transition: box-shadow 180ms ease-out, color 180ms ease-out, background-color 180ms ease-out;
}

/* Hover: лёгкое усиление выпуклости, без смещения по Y. */
.puck:hover:not(.is-active) .puck-circle {
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 1),
    -6px -6px 14px rgba(255, 255, 255, 0.95),
    6px 6px 14px rgba(0, 0, 0, 0.08);
}

/* Нажатое состояние — вдавленность (ТЗ §4 общее правило). */
.puck:active:not(.is-active) .puck-circle {
  box-shadow: var(--shadow-inset);
}

/* Выбранная комната остаётся вдавленной (pressed) — по уточнению пользователя.
   Иконка активной комнаты синяя (ТЗ §2). */
.puck.is-active .puck-circle {
  box-shadow: var(--shadow-inset);
  color: var(--color-blue);
  background: var(--color-surface);
}

.puck.is-active {
  cursor: default;
}

/* У уже выбранной (вдавленной) комнаты нет реакции на повторное нажатие/hover. */
.puck.is-active:hover .puck-circle,
.puck.is-active:active .puck-circle {
  box-shadow: var(--shadow-inset);
  color: var(--color-blue);
}

.puck-icon {
  width: 24px;
  height: 24px;
}

.puck-label {
  /* ТЗ §2: подпись под кнопкой 12px */
  font-size: 12px;
  font-weight: 400;
  line-height: 1.3;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.puck.is-active .puck-label {
  /* ТЗ §2: активная подпись — 600 */
  font-weight: 600;
  color: var(--color-text);
}

/* Tablet: диаметр 64px (ТЗ §2). */
@media (max-width: 1439px) {
  .room-pucks {
    gap: 24px;
  }

  .puck-circle {
    width: 64px;
    height: 64px;
  }
}

/* Mobile: горизонтальный скролл, диаметр 56px, подписи 11px (ТЗ §2). */
@media (max-width: 767px) {
  .room-pucks {
    gap: 20px;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    padding: 6px 2px;
    margin: -6px -2px 26px;
    scrollbar-width: none;
  }

  .room-pucks::-webkit-scrollbar {
    display: none;
  }

  .puck-circle {
    width: 56px;
    height: 56px;
  }

  .puck-icon {
    width: 22px;
    height: 22px;
  }

  .puck-label {
    font-size: 11px;
  }
}
</style>

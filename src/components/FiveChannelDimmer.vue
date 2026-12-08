<script setup>
import { ref } from 'vue'

// ТЗ §4.4: 5 вертикальных слайдеров 0-100%, шаг 5%. Drag вертикально.
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [
      { label: 'Main', value: 80 },
      { label: 'Desk', value: 55 },
      { label: 'Wall', value: 70 },
      { label: 'LED', value: 35 },
      { label: 'Art', value: 65 },
    ],
  },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const trackRefs = ref([])
const draggingIndex = ref(-1)

function clamp(v) { return Math.min(100, Math.max(0, v)) }
function roundToStep(v) { return clamp(Math.round(v / 5) * 5) }

function setValue(index, value) {
  if (props.disabled) return
  const next = props.modelValue.map((ch, i) => i === index ? { ...ch, value: roundToStep(value) } : { ...ch })
  emit('update:modelValue', next)
}

function updateFromPointer(index, clientY) {
  const el = trackRefs.value[index]
  if (!el || props.disabled) return
  const rect = el.getBoundingClientRect()
  const rel = 1 - (clientY - rect.top) / rect.height
  setValue(index, rel * 100)
}

function onPointerDown(index, event) {
  if (props.disabled) return
  draggingIndex.value = index
  event.currentTarget?.setPointerCapture?.(event.pointerId)
  // drag by handle, but compute relative to track
  updateFromPointer(index, event.clientY)
}
function onPointerMove(index, event) {
  if (draggingIndex.value !== index || props.disabled) return
  updateFromPointer(index, event.clientY)
}
function onPointerUp(index, event) {
  draggingIndex.value = -1
  event.currentTarget?.releasePointerCapture?.(event.pointerId)
}

function onTrackPointerDown(index, event) {
  if (props.disabled) return
  draggingIndex.value = index
  event.currentTarget?.setPointerCapture?.(event.pointerId)
  updateFromPointer(index, event.clientY)
}

function onKeydown(index, event) {
  if (props.disabled) return
  const current = props.modelValue[index].value
  if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
    event.preventDefault(); setValue(index, current + 5)
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
    event.preventDefault(); setValue(index, current - 5)
  }
}
</script>

<template>
  <div class="dimmer" aria-label="Lighting channels">
    <div v-for="(channel, index) in modelValue" :key="channel.label" class="channel">
      <span class="channel-value">{{ channel.value }}%</span>
      <div
        :ref="(el) => (trackRefs[index] = el)"
        class="channel-track"
        @pointerdown="onTrackPointerDown(index, $event)"
        @pointermove="onPointerMove(index, $event)"
        @pointerup="onPointerUp(index, $event)"
        @pointercancel="onPointerUp(index, $event)"
      >
        <div class="channel-fill" :style="{ height: `${channel.value}%` }"></div>
        <div
          class="channel-handle"
          :class="{ 'is-dragging': draggingIndex === index, 'is-disabled': disabled }"
          :style="{ bottom: `calc(${channel.value}% - 20px)` }"
          role="slider"
          :aria-label="`${channel.label} brightness`"
          :aria-valuemin="0"
          :aria-valuemax="100"
          :aria-valuenow="channel.value"
          :aria-valuetext="`${channel.value} percent`"
          :tabindex="disabled ? -1 : 0"
          @pointerdown.stop="onPointerDown(index, $event)"
          @keydown="onKeydown(index, $event)"
        >
          <span class="grip"></span>
          <span class="grip"></span>
          <span class="grip"></span>
        </div>
      </div>
      <span class="channel-label">{{ channel.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.dimmer {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.channel {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 44px;
}
.channel-value {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 10px;
  white-space: nowrap;
}
.channel-track {
  width: 28px;
  height: 120px;
  position: relative;
  display: flex;
  justify-content: center;
  touch-action: none;
  cursor: pointer;
}
.channel-track::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 4px;
  margin-left: -2px;
  background: var(--color-gray);
  border-radius: 2px;
}
.channel-fill {
  position: absolute;
  left: 50%;
  width: 4px;
  margin-left: -2px;
  bottom: 0;
  background: var(--color-blue);
  border-radius: 2px;
}
.channel-handle {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 28px;
  height: 40px;
  border-radius: 14px;
  background: var(--color-surface);
  box-shadow: var(--shadow-convex);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  cursor: grab;
  transition: box-shadow 150ms ease-out;
}
.channel-handle:hover:not(.is-disabled) {
  box-shadow: inset 1px 1px 0 rgba(255,255,255,1), -5px -5px 10px rgba(255,255,255,0.9), 5px 5px 10px rgba(0,0,0,0.08);
}
.channel-handle.is-dragging:not(.is-disabled) {
  cursor: grabbing;
  box-shadow: var(--shadow-inset);
}
.channel-handle:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 3px;
}
.channel-handle.is-disabled { opacity: 0.4; cursor: default; }
.grip {
  width: 10px;
  height: 1.5px;
  border-radius: 2px;
  background: #C9CDD3;
}
.channel-label {
  margin-top: 12px;
  font-size: 10px;
  font-weight: 400;
  color: var(--color-text-muted);
}
@media (max-width: 767px) {
  .dimmer { gap: 6px; }
  .channel { width: 38px; }
}
</style>

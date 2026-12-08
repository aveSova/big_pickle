<script setup>
import { computed, ref } from 'vue'

// ТЗ §4.6: Lock widget. Состояния: Locked (красный), Standby (жёлтый), Unlocked.
// Drag по кругу на 90° для смены состояния. Клавиатура: Enter/Space.
const props = defineProps({
  modelValue: { type: String, default: 'Standby' }, // Locked | Standby | Unlocked
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const ringRef = ref(null)
const dragging = ref(false)
const dragStart = ref(null)
const dragDelta = ref(0)

const states = ['Locked', 'Standby', 'Unlocked']

const stateMeta = computed(() => {
  if (props.modelValue === 'Locked') {
    return { color: 'var(--color-red)', label: 'Locked', hint: 'Drag 90° to unlock', icon: 'locked' }
  }
  if (props.modelValue === 'Unlocked') {
    return { color: 'var(--color-red)', label: 'Unlocked', hint: 'Drag 90° to lock', icon: 'unlocked' }
  }
  return { color: 'var(--color-yellow)', label: 'Standby', hint: 'Drag 90° to unlock', icon: 'standby' }
})

function setState(next) {
  if (props.disabled) return
  emit('update:modelValue', next)
}

function toggleByDirection(deltaDeg) {
  if (props.disabled) return
  if (props.modelValue === 'Locked' && deltaDeg > 0) setState('Standby')
  else if (props.modelValue === 'Standby' && deltaDeg > 0) setState('Unlocked')
  else if (props.modelValue === 'Standby' && deltaDeg < 0) setState('Locked')
  else if (props.modelValue === 'Unlocked' && deltaDeg < 0) setState('Standby')
}

function angleFromPointer(clientX, clientY) {
  if (!ringRef.value) return 0
  const rect = ringRef.value.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI
}

function onPointerDown(event) {
  if (props.disabled) return
  dragging.value = true
  dragStart.value = angleFromPointer(event.clientX, event.clientY)
  dragDelta.value = 0
  ringRef.value?.setPointerCapture?.(event.pointerId)
}
function onPointerMove(event) {
  if (!dragging.value || dragStart.value == null || props.disabled) return
  let delta = angleFromPointer(event.clientX, event.clientY) - dragStart.value
  if (delta > 180) delta -= 360
  if (delta < -180) delta += 360
  // ТЗ §4.6: drag по кругу на 90°.
  dragDelta.value = Math.max(-90, Math.min(90, delta))
}
function onPointerUp(event) {
  if (!dragging.value) return
  const delta = dragDelta.value
  dragging.value = false
  dragStart.value = null
  dragDelta.value = 0
  ringRef.value?.releasePointerCapture?.(event.pointerId)
  // Порог срабатывания — 90° поворота (по ТЗ).
  if (Math.abs(delta) >= 90) toggleByDirection(delta)
}

function onKeydown(event) {
  if (props.disabled) return
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    if (props.modelValue === 'Locked') setState('Standby')
    else if (props.modelValue === 'Standby') setState('Unlocked')
    else setState('Locked')
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault(); toggleByDirection(90)
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault(); toggleByDirection(-90)
  }
}

const ringStyle = computed(() => ({
  borderColor: stateMeta.value.color,
  // Визуальный поворот 1:1 с жестом, до 90° (ТЗ §4.6).
  transform: dragging.value ? `rotate(${dragDelta.value}deg)` : 'rotate(0deg)',
}))
</script>

<template>
  <div class="lock-wrap">
    <div
      ref="ringRef"
      class="lock-ring"
      :class="{ 'is-dragging': dragging, 'is-disabled': disabled }"
      role="slider"
      aria-label="Door lock"
      :aria-valuetext="modelValue"
      :tabindex="disabled ? -1 : 0"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeydown"
    >
      <div class="lock-ring-visual" :style="ringStyle" aria-hidden="true">
        <span class="lock-notch" :style="{ background: stateMeta.color }"></span>
      </div>
      <div class="lock-inner">
        <svg class="lock-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5" y="10" width="14" height="10" rx="2.2" :stroke="stateMeta.color" stroke-width="1.7"/>
          <path
            v-if="modelValue === 'Unlocked'"
            d="M8 10V7a4 4 0 0 1 7.7-1.5"
            :stroke="stateMeta.color"
            stroke-width="1.7"
            stroke-linecap="round"
          />
          <path
            v-else
            d="M8 10V7a4 4 0 1 1 8 0v3"
            :stroke="stateMeta.color"
            stroke-width="1.7"
            stroke-linecap="round"
          />
          <circle cx="12" cy="15" r="1" :fill="stateMeta.color"/>
        </svg>
      </div>
    </div>
    <p class="lock-state">{{ stateMeta.label }}</p>
    <p class="lock-hint">{{ stateMeta.hint }}</p>
  </div>
</template>

<style scoped>
.lock-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.lock-ring {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: var(--color-surface);
  box-shadow: var(--shadow-convex);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  touch-action: none;
  user-select: none;
  cursor: grab;
  transition: box-shadow 180ms ease-out;
}
.lock-ring:hover:not(.is-disabled) {
  box-shadow: inset 1px 1px 0 rgba(255,255,255,1), -6px -6px 14px rgba(255,255,255,0.95), 6px 6px 14px rgba(0,0,0,0.08);
}
.lock-ring.is-dragging:not(.is-disabled) { cursor: grabbing; }
.lock-ring:focus-visible { outline: 2px solid var(--color-blue); outline-offset: 4px; }
.lock-ring.is-disabled { opacity: 0.4; cursor: default; }
.lock-ring-visual {
  position: absolute;
  inset: 10px;
  border-radius: 50%;
  border: 3px solid var(--color-yellow);
  transition: border-color 300ms ease, transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.lock-ring.is-dragging .lock-ring-visual {
  transition: border-color 150ms ease-out, transform 0s;
}
.lock-inner {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: #FBFBFC;
  box-shadow: var(--shadow-inset);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
}
.lock-notch {
  position: absolute;
  top: -2px;
  left: 50%;
  width: 4px;
  height: 12px;
  margin-left: -2px;
  border-radius: 2px;
  background: var(--color-yellow);
}
.lock-state {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-text);
  margin-bottom: 6px;
}
.lock-hint {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
}
@media (max-width: 767px) {
  .lock-ring { width: 120px; height: 120px; }
  .lock-inner { width: 66px; height: 66px; }
}
</style>

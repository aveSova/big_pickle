<script setup>
import { computed, ref } from 'vue'

// ТЗ §4.1: круглая крутилка (термостат/volume).
// Диапазон/шаг задаются props, drag по кругу, клавиши ←/→.
const props = defineProps({
  modelValue: { type: Number, default: 22 },
  min: { type: Number, default: 16 },
  max: { type: Number, default: 30 },
  step: { type: Number, default: 1 },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: 'Target temperature' },
  caption: { type: String, default: 'TARGET TEMP' },
  suffix: { type: String, default: '°' },
})

const emit = defineEmits(['update:modelValue'])

const knobRef = ref(null)
const dragging = ref(false)
const active = ref(false)

const totalTicks = 28
const startAngle = -135
const endAngle = 135
const sweep = endAngle - startAngle

function clamp(value) {
  return Math.min(props.max, Math.max(props.min, value))
}

function roundToStep(value) {
  const stepped = Math.round((value - props.min) / props.step) * props.step + props.min
  return clamp(stepped)
}

const ratio = computed(() => (props.modelValue - props.min) / (props.max - props.min || 1))
const angle = computed(() => startAngle + ratio.value * sweep)
// Насечки должны совпадать с позицией бегунка: активны до текущего угла.
const activeTicks = computed(() => {
  const stepAngle = sweep / (totalTicks - 1)
  return Math.max(0, Math.floor((angle.value - startAngle + 0.001) / stepAngle) + 1)
})

function updateFromPointer(clientX, clientY) {
  if (!knobRef.value || props.disabled) return
  const rect = knobRef.value.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  const dx = clientX - cx
  const dy = clientY - cy
  let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90
  if (deg > 180) deg -= 360
  deg = Math.min(endAngle, Math.max(startAngle, deg))
  const nextRatio = (deg - startAngle) / sweep
  const value = roundToStep(props.min + nextRatio * (props.max - props.min))
  emit('update:modelValue', value)
}

function onPointerDown(event) {
  if (props.disabled) return
  dragging.value = true
  active.value = true
  knobRef.value?.setPointerCapture?.(event.pointerId)
  updateFromPointer(event.clientX, event.clientY)
}

function onPointerMove(event) {
  if (!dragging.value || props.disabled) return
  updateFromPointer(event.clientX, event.clientY)
}

function stopDrag(event) {
  dragging.value = false
  active.value = false
  if (event?.pointerId != null) {
    knobRef.value?.releasePointerCapture?.(event.pointerId)
  }
}

function onKeydown(event) {
  if (props.disabled) return
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault()
    emit('update:modelValue', clamp(props.modelValue + props.step))
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault()
    emit('update:modelValue', clamp(props.modelValue - props.step))
  }
}
</script>

<template>
  <div class="knob-wrap">
    <div
      ref="knobRef"
      class="knob"
      :class="{ 'is-dragging': dragging, 'is-active': active, 'is-disabled': disabled }"
      role="slider"
      :aria-label="label"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="modelValue"
      :aria-valuetext="`${modelValue} degrees`"
      :tabindex="disabled ? -1 : 0"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="stopDrag"
      @pointercancel="stopDrag"
      @keydown="onKeydown"
      @focus="active = true"
      @blur="active = false"
    >
      <div class="knob-ticks" aria-hidden="true">
        <span
          v-for="n in totalTicks"
          :key="n"
          class="tick"
          :class="{ 'tick--active': n <= activeTicks }"
          :style="{ transform: `rotate(${startAngle + ((n - 1) * sweep) / (totalTicks - 1)}deg) translateY(var(--tick-radius))` }"
        ></span>
      </div>
      <div class="knob-inner">
        <span class="knob-value">{{ modelValue }}{{ suffix }}</span>
        <span class="knob-caption">{{ caption }}</span>
      </div>
      <!-- Синяя точка-маркер 6px на активной позиции. -->
      <span class="marker-orbit" :class="{ 'is-snap': !dragging }" :style="{ transform: `rotate(${angle}deg)` }" aria-hidden="true">
        <span class="knob-marker"></span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.knob-wrap {
  display: flex;
  justify-content: center;
}

.knob {
  /* ТЗ §4.1: 140px desktop, 128px tablet, 112px mobile */
  --tick-radius: -58px;
  --marker-top: 12px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: var(--color-surface);
  box-shadow: var(--shadow-convex);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  user-select: none;
  cursor: grab;
  transition: box-shadow 180ms ease-out;
}

.knob.is-active:not(.is-disabled),
.knob:hover:not(.is-disabled) {
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 1),
    -6px -6px 14px rgba(255, 255, 255, 0.95),
    6px 6px 14px rgba(0, 0, 0, 0.08);
}

.knob.is-dragging:not(.is-disabled) {
  cursor: grabbing;
  box-shadow: var(--shadow-inset);
}

.knob:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 4px;
}

.knob.is-disabled {
  opacity: 0.4;
  cursor: default;
}

.knob-ticks {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.tick {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 6px;
  margin-left: -1.5px;
  margin-top: -3px;
  border-radius: 2px;
  background: var(--color-gray);
  transform-origin: center center;
}

.tick--active {
  background: var(--color-blue);
}

.knob-inner {
  position: relative;
  z-index: 1;
  text-align: center;
}

.knob-value {
  display: block;
  font-size: 32px;
  font-weight: 500;
  line-height: 1;
  color: var(--color-text);
  margin-bottom: 8px;
}

.knob-caption {
  display: block;
  font-size: 10px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.marker-orbit {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

/* ТЗ §5: дайлы — spring (лёгкий отскок). Во время drag переход отключён. */
.marker-orbit.is-snap {
  transition: transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.knob-marker {
  position: absolute;
  left: 50%;
  top: var(--marker-top);
  width: 6px;
  height: 6px;
  margin-left: -3px;
  border-radius: 50%;
  background: var(--color-blue);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
}

@media (max-width: 1439px) {
  .knob { width: 128px; height: 128px; --tick-radius: -52px; --marker-top: 10px; }
}
@media (max-width: 767px) {
  .knob { width: 112px; height: 112px; --tick-radius: -44px; --marker-top: 8px; }
  .knob-value { font-size: 28px; }
}
</style>

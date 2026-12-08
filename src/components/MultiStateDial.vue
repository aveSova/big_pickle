<script setup>
import { computed, ref } from 'vue'

// ТЗ §4.3: многопозиционный дайл. Позиции OFF/LOW/MED/HIGH.
// Переключение: клик (циклически) или drag до метки. Клавиши ←/→.
const props = defineProps({
  modelValue: { type: String, default: 'MED' },
  options: { type: Array, default: () => ['OFF', 'LOW', 'MED', 'HIGH'] },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: 'Fan speed' },
})

const emit = defineEmits(['update:modelValue'])
const knobRef = ref(null)
const dragging = ref(false)
const active = ref(false)

const totalTicks = 24
const startAngle = -135
const endAngle = 135
const sweep = endAngle - startAngle

const currentIndex = computed(() => {
  const idx = props.options.indexOf(props.modelValue)
  return idx >= 0 ? idx : 0
})

const ratio = computed(() => (props.options.length <= 1 ? 0 : currentIndex.value / (props.options.length - 1)))
const angle = computed(() => startAngle + ratio.value * sweep)
// Насечки должны совпадать с позицией бегунка.
const activeTicks = computed(() => {
  const stepAngle = sweep / (totalTicks - 1)
  return Math.max(0, Math.floor((angle.value - startAngle + 0.001) / stepAngle) + 1)
})

function setByIndex(index) {
  if (props.disabled) return
  const safe = Math.min(props.options.length - 1, Math.max(0, index))
  emit('update:modelValue', props.options[safe])
}

function cycle() {
  if (props.disabled) return
  const next = (currentIndex.value + 1) % props.options.length
  emit('update:modelValue', props.options[next])
}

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
  const r = (deg - startAngle) / sweep
  const idx = Math.round(r * (props.options.length - 1))
  setByIndex(idx)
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
function onPointerUp(event) {
  if (dragging.value) {
    dragging.value = false
  }
  active.value = false
  knobRef.value?.releasePointerCapture?.(event.pointerId)
}
function onClick() {
  // клик без drag-движения — циклическое переключение
  if (props.disabled) return
  // pointerdown уже выбрал позицию; цикл делаем только по keyboard/явному клику через key
}

function onKeydown(event) {
  if (props.disabled) return
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault(); setByIndex(currentIndex.value + 1)
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault(); setByIndex(currentIndex.value - 1)
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault(); cycle()
  }
}
</script>

<template>
  <div class="dial-block">
    <div
      ref="knobRef"
      class="dial"
      :class="{ 'is-dragging': dragging, 'is-active': active, 'is-disabled': disabled }"
      role="slider"
      :aria-label="label"
      :aria-valuemin="0"
      :aria-valuemax="options.length - 1"
      :aria-valuenow="currentIndex"
      :aria-valuetext="modelValue"
      :tabindex="disabled ? -1 : 0"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeydown"
      @focus="active = true"
      @blur="active = false"
    >
      <div class="dial-ticks" aria-hidden="true">
        <span
          v-for="n in totalTicks"
          :key="n"
          class="tick"
          :class="{ 'tick--active': n <= activeTicks }"
          :style="{ transform: `rotate(${startAngle + ((n - 1) * sweep) / (totalTicks - 1)}deg) translateY(var(--tick-radius))` }"
        ></span>
      </div>
      <div class="dial-inner">
        <span class="dial-value">{{ modelValue }}</span>
        <span class="dial-caption">FAN SPEED</span>
      </div>
      <span class="marker-orbit" :class="{ 'is-snap': !dragging }" :style="{ transform: `rotate(${angle}deg)` }" aria-hidden="true">
        <span class="dial-marker"></span>
      </span>
    </div>

    <div class="dial-labels" aria-hidden="true">
      <span
        v-for="option in options"
        :key="option"
        class="dial-label"
        :class="{ 'is-active': option === modelValue }"
      >{{ option }}</span>
    </div>
  </div>
</template>

<style scoped>
.dial-block { display: flex; flex-direction: column; align-items: center; }
.dial {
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
.dial:hover:not(.is-disabled),
.dial.is-active:not(.is-disabled) {
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 1),
    -6px -6px 14px rgba(255, 255, 255, 0.95),
    6px 6px 14px rgba(0, 0, 0, 0.08);
}
.dial.is-dragging:not(.is-disabled) { cursor: grabbing; box-shadow: var(--shadow-inset); }
.dial:focus-visible { outline: 2px solid var(--color-blue); outline-offset: 4px; }
.dial.is-disabled { opacity: 0.4; cursor: default; }
.dial-ticks { position: absolute; inset: 0; pointer-events: none; }
.tick {
  position: absolute; left: 50%; top: 50%; width: 3px; height: 6px;
  margin-left: -1.5px; margin-top: -3px; border-radius: 2px;
  background: var(--color-gray); transform-origin: center center;
}
.tick--active { background: var(--color-blue); }
.dial-inner { text-align: center; position: relative; z-index: 1; }
.dial-value { display: block; font-size: 32px; font-weight: 500; line-height: 1; color: var(--color-text); margin-bottom: 8px; }
.dial-caption { display: block; font-size: 10px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-text-muted); }
.marker-orbit { position: absolute; inset: 0; pointer-events: none; }
/* ТЗ §5: дайлы — spring (лёгкий отскок). */
.marker-orbit.is-snap { transition: transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1); }
.dial-marker {
  position: absolute; left: 50%; top: var(--marker-top); width: 6px; height: 6px; margin-left: -3px;
  border-radius: 50%; background: var(--color-blue); box-shadow: 0 0 0 3px rgba(59,130,246,0.12);
}
.dial-labels { display: flex; justify-content: space-between; gap: 8px; width: 100%; max-width: 180px; margin-top: 14px; padding: 0 4px; }
.dial-label { font-size: 11px; font-weight: 400; color: var(--color-text-muted); letter-spacing: 0.02em; }
.dial-label.is-active { font-weight: 600; color: var(--color-text); }
@media (max-width: 1439px) { .dial { width: 128px; height: 128px; --tick-radius: -52px; --marker-top: 10px; } }
@media (max-width: 767px) { .dial { width: 120px; height: 120px; --tick-radius: -44px; --marker-top: 8px; } .dial-value { font-size: 28px; } }
</style>

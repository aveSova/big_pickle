<script setup>
import { computed, ref } from 'vue'

// ТЗ §4.2: дуговой слайдер. Диапазон 0–100%, шаг 5%. Drag по дуге.
const props = defineProps({
  modelValue: { type: Number, default: 65 },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 5 },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: 'Brightness' },
  caption: { type: String, default: 'BRIGHTNESS' },
})

const emit = defineEmits(['update:modelValue'])
const svgRef = ref(null)
const dragging = ref(false)

const size = 200
const cx = 100
const cy = 100
const r = 75
const startAngle = -210
const endAngle = 30
const sweep = endAngle - startAngle

function clamp(v) { return Math.min(props.max, Math.max(props.min, v)) }
function roundToStep(v) { return clamp(Math.round((v - props.min) / props.step) * props.step + props.min) }

const ratio = computed(() => (props.modelValue - props.min) / (props.max - props.min || 1))
const valueAngle = computed(() => startAngle + ratio.value * sweep)

function polar(angleDeg) {
  const a = (angleDeg * Math.PI) / 180
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
}

function arcPath(a0, a1) {
  const p0 = polar(a0)
  const p1 = polar(a1)
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${large} 1 ${p1.x} ${p1.y}`
}

const trackPath = computed(() => arcPath(startAngle, endAngle))
const progressPath = computed(() => arcPath(startAngle, valueAngle.value))
const handlePos = computed(() => polar(valueAngle.value))

function updateFromPointer(clientX, clientY) {
  if (!svgRef.value || props.disabled) return
  const rect = svgRef.value.getBoundingClientRect()
  const x = ((clientX - rect.left) / rect.width) * size
  const y = ((clientY - rect.top) / rect.height) * size
  let deg = (Math.atan2(y - cy, x - cx) * 180) / Math.PI
  // normalize to range around arc
  while (deg < startAngle - 20) deg += 360
  while (deg > endAngle + 20) deg -= 360
  deg = Math.min(endAngle, Math.max(startAngle, deg))
  const next = props.min + ((deg - startAngle) / sweep) * (props.max - props.min)
  emit('update:modelValue', roundToStep(next))
}

function onPointerDown(event) {
  if (props.disabled) return
  dragging.value = true
  svgRef.value?.setPointerCapture?.(event.pointerId)
  updateFromPointer(event.clientX, event.clientY)
}
function onPointerMove(event) {
  if (!dragging.value || props.disabled) return
  updateFromPointer(event.clientX, event.clientY)
}
function stopDrag(event) {
  dragging.value = false
  svgRef.value?.releasePointerCapture?.(event.pointerId)
}

function onKeydown(event) {
  if (props.disabled) return
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault(); emit('update:modelValue', clamp(props.modelValue + props.step))
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault(); emit('update:modelValue', clamp(props.modelValue - props.step))
  }
}
</script>

<template>
  <div class="arc-block">
    <svg
      ref="svgRef"
      class="arc"
      :class="{ 'is-dragging': dragging, 'is-disabled': disabled }"
      width="200"
      height="120"
      viewBox="0 0 200 120"
      role="slider"
      :aria-label="label"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="modelValue"
      :aria-valuetext="`${modelValue} percent`"
      :tabindex="disabled ? -1 : 0"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="stopDrag"
      @pointercancel="stopDrag"
      @keydown="onKeydown"
    >
      <path :d="trackPath" fill="none" stroke="#D1D5DB" stroke-width="6" stroke-linecap="round" />
      <path :d="progressPath" fill="none" stroke="#3B82F6" stroke-width="6" stroke-linecap="round" />
      <!-- Ручка: круг 20px (поверхность) -->
      <circle :cx="handlePos.x" :cy="handlePos.y" r="10" fill="#F8F8FA" />
      <circle :cx="handlePos.x" :cy="handlePos.y" r="10" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1" />
      <circle :cx="handlePos.x" :cy="handlePos.y" r="10" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="1" />
    </svg>
    <div class="arc-value">
      <span class="arc-percent">{{ modelValue }}%</span>
      <span class="arc-caption">{{ caption }}</span>
    </div>
  </div>
</template>

<style scoped>
.arc-block {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.arc {
  display: block;
  max-width: 100%;
  touch-action: none;
  cursor: pointer;
}
.arc:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 4px;
  border-radius: 8px;
}
.arc.is-dragging { cursor: grabbing; }
.arc.is-disabled { opacity: 0.4; cursor: default; }
.arc-value {
  margin-top: -18px;
  text-align: center;
}
.arc-percent {
  display: block;
  font-size: 28px;
  font-weight: 600;
  line-height: 1.1;
  color: var(--color-text);
  margin-bottom: 6px;
}
.arc-caption {
  display: block;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}
</style>

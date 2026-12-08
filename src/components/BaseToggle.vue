<script setup>
// ТЗ §4.5: тумблер 44x24 (desktop/tablet), 40x22 (mobile).
// Состояния: OFF (вдавленный трек, ручка слева) / ON (ручка справа, синий намёк, метка "I").
// Переключение кликом или Space, анимация 150ms ease-out.
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: 'Toggle' },
})

const emit = defineEmits(['update:modelValue'])

function toggle() {
  if (props.disabled) return
  emit('update:modelValue', !props.modelValue)
}

function onKeydown(event) {
  if (props.disabled) return
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault()
    toggle()
  }
}
</script>

<template>
  <button
    type="button"
    class="toggle"
    :class="{ 'is-on': modelValue, 'is-disabled': disabled }"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="label"
    :disabled="disabled"
    @click="toggle"
    @keydown="onKeydown"
  >
    <span class="toggle-track" aria-hidden="true">
      <span class="toggle-thumb"></span>
      <span v-if="modelValue" class="toggle-mark">I</span>
    </span>
  </button>
</template>

<style scoped>
.toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  border-radius: 12px;
}

.toggle:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 3px;
}

.toggle-track {
  /* ТЗ §4.5: 44x24 desktop/tablet */
  width: 44px;
  height: 24px;
  border-radius: 12px;
  background: #E5E7EB;
  box-shadow: var(--shadow-inset);
  position: relative;
  display: block;
  transition: box-shadow 150ms ease-out, background-color 150ms ease-out;
}

.toggle-thumb {
  /* ТЗ §4.5: ручка белая 20px */
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--color-surface);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 150ms ease-out;
}

.toggle-mark {
  /* ТЗ §4.5: мини-метка "I" 10px */
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  color: var(--color-blue);
  pointer-events: none;
}

/* ON: ручка справа, синий намёк по краю */
.toggle.is-on .toggle-track {
  background: #EAF1FF;
  box-shadow: var(--shadow-inset), inset 0 0 0 1px rgba(59, 130, 246, 0.25);
}

.toggle.is-on .toggle-thumb {
  transform: translateX(20px);
}

.toggle:hover:not(.is-disabled):not(.is-on) .toggle-track {
  box-shadow: inset 3px 3px 7px rgba(0, 0, 0, 0.08), inset -3px -3px 7px rgba(255, 255, 255, 0.8);
}

.toggle.is-disabled {
  opacity: 0.4;
  cursor: default;
}

@media (max-width: 767px) {
  .toggle-track {
    /* ТЗ §4.5 mobile: 40x22 */
    width: 40px;
    height: 22px;
    border-radius: 11px;
  }

  .toggle-thumb {
    width: 18px;
    height: 18px;
  }

  .toggle.is-on .toggle-thumb {
    transform: translateX(18px);
  }

  .toggle-mark {
    right: 7px;
  }
}
</style>

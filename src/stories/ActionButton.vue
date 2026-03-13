<template>
  <button
    class="action-button"
    :class="[
      `action-button--${state}`,
      { 'action-button--disabled': disabled }
    ]"
    :disabled="disabled"
    :aria-label="label"
  >
    <span class="action-button__circle">
      <svg class="action-button__icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
    <span v-if="label" class="action-button__label">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
interface Props {
  label?: string
  state?: 'default' | 'hover' | 'active' | 'disabled' | 'focus'
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  label: 'Label',
  state: 'default',
  disabled: false,
})

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<style scoped>
.action-button {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: Roboto, -apple-system, Helvetica, sans-serif;
}

.action-button:disabled {
  cursor: not-allowed;
}

/* Circle */
.action-button__circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid #97C3F2;
  background: #FAFCFF;
  transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  position: relative;
}

/* Icon color */
.action-button__icon {
  width: 16px;
  height: 16px;
  color: #659AFF;
  transition: color 0.2s ease;
}

/* Label */
.action-button__label {
  font-size: 14px;
  font-weight: 400;
  line-height: 120%;
  color: #659AFF;
  transition: color 0.2s ease;
}

/* ---- States ---- */

/* Default */
.action-button--default .action-button__circle {
  border-color: #97C3F2;
  background: #FAFCFF;
}
.action-button--default .action-button__icon {
  color: #659AFF;
}
.action-button--default .action-button__label {
  color: #659AFF;
}

/* Hover */
.action-button--hover .action-button__circle {
  border-color: #659AFF;
  background: #CBE4FF;
}
.action-button--hover .action-button__icon {
  color: #659AFF;
}
.action-button--hover .action-button__label {
  color: #659AFF;
}

/* Active */
.action-button--active .action-button__circle {
  border-color: #1a3a6e;
  background: #1a3a6e;
}
.action-button--active .action-button__icon {
  color: #ffffff;
}
.action-button--active .action-button__label {
  color: #23272D;
}

/* Disabled */
.action-button--disabled .action-button__circle,
.action-button:disabled .action-button__circle {
  border-color: #C3CCDC;
  background: #F5F7FA;
}
.action-button--disabled .action-button__icon,
.action-button:disabled .action-button__icon {
  color: #C3CCDC;
}
.action-button--disabled .action-button__label,
.action-button:disabled .action-button__label {
  color: #C3CCDC;
}

/* Focus */
.action-button--focus .action-button__circle {
  border-color: #97C3F2;
  background: #FAFCFF;
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px #001133;
}
.action-button--focus .action-button__icon {
  color: #659AFF;
}
.action-button--focus .action-button__label {
  color: #659AFF;
}

/* Native interaction states */
.action-button:not(:disabled):hover .action-button__circle {
  border-color: #659AFF;
  background: #CBE4FF;
}
.action-button:not(:disabled):active .action-button__circle {
  border-color: #1a3a6e;
  background: #1a3a6e;
}
.action-button:not(:disabled):active .action-button__icon {
  color: #ffffff;
}
.action-button:not(:disabled):focus-visible .action-button__circle {
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px #001133;
  outline: none;
}

@media (max-width: 640px) {
  .action-button__circle {
    width: 40px;
    height: 40px;
  }
  .action-button__icon {
    width: 14px;
    height: 14px;
  }
  .action-button__label {
    font-size: 12px;
  }
}
</style>

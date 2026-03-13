<template>
  <div class="input-container">
    <div class="input-wrapper">
      <label v-if="label" class="input-label" :class="{ 'input-label--disabled': disabled || disabledFilled, 'input-label--error': state === 'error' || state === 'errorFilled' }">
        {{ label }}
      </label>

      <div class="input-field" :class="{
        'input-field--default': state === 'default',
        'input-field--hover': state === 'hover',
        'input-field--active': state === 'active',
        'input-field--filled': state === 'filled',
        'input-field--disabled': state === 'disabled',
        'input-field--disabled-filled': state === 'disabledFilled',
        'input-field--focus': state === 'focus',
        'input-field--error': state === 'error',
        'input-field--error-filled': state === 'errorFilled'
      }">
        <input
          class="input-element"
          :type="type"
          :placeholder="placeholder"
          :value="modelValue"
          :disabled="disabled || disabledFilled"
          @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
          @focus="isInputFocused = true"
          @blur="isInputFocused = false"
        />

        <svg v-if="showIconRight" class="input-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.1797 4.65886C18.6085 4.23 19.2729 4.19901 19.6634 4.58932C20.0539 4.97985 20.0228 5.64415 19.5939 6.07307L6.12701 19.5399C5.69809 19.9689 5.03379 20 4.64326 19.6095C4.25295 19.2189 4.28394 18.5546 4.7128 18.1257L18.1797 4.65886Z" fill="currentColor"/>
          <path d="M18.4807 10.0151C18.7473 9.74845 19.2801 9.84899 19.6706 10.2393C20.0611 10.6299 20.1615 11.1626 19.8949 11.4293L11.5228 19.8014C11.2561 20.0681 10.7234 19.9676 10.3328 19.5771C9.94248 19.1866 9.84195 18.6538 10.1086 18.3872L18.4807 10.0151Z" fill="currentColor"/>
          <path d="M12.9265 4.25552C13.2013 3.9807 13.7408 4.07458 14.1313 4.46493C14.5218 4.85546 14.6156 5.39487 14.3407 5.66974L5.71074 14.2997C5.43587 14.5746 4.89646 14.4808 4.50593 14.0903C4.11558 13.6998 4.0217 13.1603 4.29652 12.8855L12.9265 4.25552Z" fill="currentColor"/>
          <path d="M7.40803 4.117C7.51153 4.01351 7.9121 4.24628 8.30257 4.63669C8.69309 5.02721 8.92576 5.42771 8.82225 5.53122L5.57234 8.78113C5.46883 8.88464 5.06833 8.65197 4.67781 8.26144C4.2874 7.87098 4.05463 7.47041 4.15813 7.36691L7.40803 4.117Z" fill="currentColor"/>
          <path d="M18.5417 15.6105C18.637 15.5153 19.0309 15.7547 19.4213 16.1451C19.8119 16.5356 20.0512 16.9295 19.9559 17.0247L16.9647 20.016C16.8694 20.1113 16.4756 19.8719 16.085 19.4814C15.6946 19.091 15.4552 18.6971 15.5504 18.6018L18.5417 15.6105Z" fill="currentColor"/>
        </svg>
      </div>

      <div v-if="helperText || (state === 'error' || state === 'errorFilled')" class="input-support">
        <span v-if="helperText" class="input-helper-text">{{ helperText }}</span>
        <div v-if="state === 'error' || state === 'errorFilled'" class="input-error-message">
          <svg class="input-error-icon" width="24" height="24" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.75 0C15.1352 0 19.5 4.36479 19.5 9.75C19.5 15.1352 15.1352 19.5 9.75 19.5C4.36479 19.5 0 15.1352 0 9.75C0 4.36479 4.36479 0 9.75 0ZM9.75 1.5C5.19321 1.5 1.5 5.19321 1.5 9.75C1.5 14.3068 5.19321 18 9.75 18C14.3068 18 18 14.3068 18 9.75C18 5.19321 14.3068 1.5 9.75 1.5ZM9.85156 13.0049C10.355 13.0561 10.75 13.4806 10.75 14C10.75 14.5522 10.3022 15 9.75 15C9.2324 15 8.80623 14.6066 8.75488 14.1025L8.75 14C8.74892 13.445 9.19966 13 9.74902 13L9.85156 13.0049ZM9.75 4.5C10.1642 4.5 10.5 4.83579 10.5 5.25V10.25C10.5 10.6642 10.1642 11 9.75 11C9.33579 11 9 10.6642 9 10.25V5.25C9 4.83579 9.33579 4.5 9.75 4.5Z" fill="currentColor"/>
          </svg>
          <span class="input-error-text">{{ errorMessage }}</span>
        </div>
      </div>

      <div v-if="state === 'focus'" class="input-focus-ring"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  type?: string
  state?: 'default' | 'hover' | 'active' | 'filled' | 'disabled' | 'disabledFilled' | 'focus' | 'error' | 'errorFilled'
  disabled?: boolean
  disabledFilled?: boolean
  showIconRight?: boolean
}

defineProps<Props>()
defineEmits<{
  'update:modelValue': [value: string]
}>()

const isInputFocused = ref(false)
</script>

<style scoped>
:root {
  --color-neutral-neutral-900: #23272D;
  --spacing-margin-margin-xs: 8px;
  --color-text-text-darkest: #23272D;
  --typography-font-size-font-size-16: 16px;
  --typography-font-weight-font-weight-400: 400;
  --spacing-padding-padding-sm: 12px;
  --spacing-padding-padding-md: 16px;
  --spacing-padding-padding-xs: 8px;
  --border-corner-radius-corner-radius-sm: 6px;
  --border-stroke-width-border-stroke-width-default: 1px;
  --interactive-element-border-color-default: #97C3F2;
  --interactive-element-surface-color-default: #FAFCFF;
  --color-text-text-default: #636F82;
  --typography-font-size-font-size-14: 14px;
  --interactive-element-border-color-hover: #659AFF;
  --interactive-element-surface-color-hover: #CBE4FF;
  --border-stroke-width-border-stroke-width-strong: 2px;
  --typography-font-weight-font-weight-500: 500;
  --interactive-element-text-color-disabled: #C3CCDC;
  --interactive-element-border-color-disabled: #C3CCDC;
  --interactive-element-surface-color-disabled: #F5F7FA;
  --color-text-interactive-primary-on-light-disabled: #C3CCDC;
  --color-text-interactive-link-on-light-disabled: #C3CCDC;
  --link-link-border-stroke-width-strong: 2px;
  --link-focus-space-border-color: #FFF;
  --link-focus-border-color: #013;
  --color-text-text-ko: #C70026;
  --border-color-border-color-ko: #C70026;
  --color-surface-surface-ko-light: #FEF3F5;
  --color-icon-icon-ko: #C70026;
}

.input-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-margin-margin-xs);
}

.input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
}

.input-label {
  color: var(--color-text-text-darkest);
  font-family: Roboto, -apple-system, Helvetica, sans-serif;
  font-size: var(--typography-font-size-font-size-16);
  font-weight: var(--typography-font-weight-font-weight-400);
  line-height: 150%;
}

.input-label--disabled {
  color: var(--interactive-element-text-color-disabled);
}

.input-label--error {
  color: var(--color-text-text-ko);
}

.input-field {
  display: flex;
  height: 48px;
  padding: var(--spacing-padding-padding-sm) var(--spacing-padding-padding-md);
  align-items: center;
  gap: 8px;
  border-radius: var(--border-corner-radius-corner-radius-sm);
  border: var(--border-stroke-width-border-stroke-width-default) solid var(--interactive-element-border-color-default);
  background: var(--interactive-element-surface-color-default);
  transition: all 0.2s ease;
}

.input-field--default {
  border: var(--border-stroke-width-border-stroke-width-default) solid var(--interactive-element-border-color-default);
  background: var(--interactive-element-surface-color-default);
}

.input-field--hover {
  border: var(--border-stroke-width-border-stroke-width-default) solid var(--interactive-element-border-color-hover);
  background: var(--interactive-element-surface-color-hover);
}

.input-field--active {
  border: var(--border-stroke-width-border-stroke-width-strong) solid var(--interactive-element-border-color-default);
  background: var(--interactive-element-surface-color-default);
}

.input-field--filled {
  border: var(--border-stroke-width-border-stroke-width-strong) solid var(--interactive-element-border-color-default);
  background: var(--interactive-element-surface-color-default);
}

.input-field--disabled {
  border: var(--border-stroke-width-border-stroke-width-default) solid var(--interactive-element-border-color-disabled);
  background: var(--interactive-element-surface-color-disabled);
  padding: 7px var(--spacing-padding-padding-md);
}

.input-field--disabled-filled {
  border: var(--border-stroke-width-border-stroke-width-default) solid var(--interactive-element-border-color-disabled);
  background: var(--interactive-element-surface-color-disabled);
  padding: 7px var(--spacing-padding-padding-md);
}

.input-field--focus {
  border: var(--border-stroke-width-border-stroke-width-default) solid var(--interactive-element-border-color-default);
  background: var(--interactive-element-surface-color-default);
  box-shadow: inset 0 0 0 2px var(--link-focus-space-border-color), inset 0 0 0 4px var(--link-focus-border-color);
}

.input-field--error {
  border: var(--border-stroke-width-border-stroke-width-default) solid var(--border-color-border-color-ko);
  background: var(--color-surface-surface-ko-light);
  padding: 7px var(--spacing-padding-padding-md);
}

.input-field--error-filled {
  border: var(--border-stroke-width-border-stroke-width-default) solid var(--border-color-border-color-ko);
  background: var(--color-surface-surface-ko-light);
  padding: 7px var(--spacing-padding-padding-md);
}

.input-element {
  flex: 1 0 0;
  color: var(--color-text-text-default);
  font-family: Roboto, -apple-system, Helvetica, sans-serif;
  font-size: var(--typography-font-size-font-size-16);
  font-weight: var(--typography-font-weight-font-weight-400);
  line-height: 150%;
  border: none;
  background: transparent;
  outline: none;
  padding: 0;
  margin: 0;
}

.input-field--filled .input-element,
.input-field--error-filled .input-element {
  color: var(--color-text-text-darkest);
  font-weight: var(--typography-font-weight-font-weight-500);
}

.input-field--error-filled .input-element {
  color: var(--color-text-text-ko);
}

.input-field--disabled .input-element,
.input-field--disabled-filled .input-element {
  color: var(--interactive-element-text-color-disabled);
}

.input-element::placeholder {
  color: var(--color-text-text-default);
}

.input-field--disabled .input-element::placeholder,
.input-field--disabled-filled .input-element::placeholder {
  color: var(--interactive-element-text-color-disabled);
}

.input-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  color: var(--color-text-text-default);
  transition: color 0.2s ease;
}

.input-field--disabled .input-icon,
.input-field--disabled-filled .input-icon {
  color: var(--interactive-element-text-color-disabled);
}

.input-field--filled .input-icon {
  color: var(--color-text-text-darkest);
}

.input-field--error-filled .input-icon {
  color: var(--color-text-text-default);
}

.input-support {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-self: stretch;
}

.input-helper-text {
  color: var(--color-text-text-default);
  font-family: Roboto, -apple-system, Helvetica, sans-serif;
  font-size: var(--typography-font-size-font-size-14);
  font-weight: var(--typography-font-weight-font-weight-400);
  line-height: 120%;
}

.input-error-message {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  align-self: stretch;
}

.input-error-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  color: var(--color-text-text-ko);
}

.input-error-text {
  color: var(--color-text-text-ko);
  font-family: Roboto, -apple-system, Helvetica, sans-serif;
  font-size: var(--typography-font-size-font-size-14);
  font-weight: var(--typography-font-weight-font-weight-400);
  line-height: 150%;
}

.input-focus-ring {
  position: absolute;
  inset: -2px;
  border-radius: 6px;
  border: 2px solid var(--link-focus-border-color);
  pointer-events: none;
  z-index: 1;
}

@media (max-width: 640px) {
  .input-field {
    height: 44px;
    padding: var(--spacing-padding-padding-xs) var(--spacing-padding-padding-md);
  }

  .input-element {
    font-size: 16px;
  }
}
</style>

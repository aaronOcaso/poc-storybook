<template>
  <div class="dropdown-wrapper">
    <div class="dropdown-container">
      <div v-if="label" class="dropdown-label">
        {{ label }}
      </div>

      <button
        :class="dropdownButtonClasses"
        @click="toggleDropdown"
        @blur="closeDropdown"
        :disabled="disabled"
        type="button"
        :aria-expanded="isOpen"
        aria-haspopup="listbox"
      >
        <span class="dropdown-button-text">
          {{ selectedOption || placeholder }}
        </span>
        <svg
          class="dropdown-icon"
          :class="{ 'dropdown-icon--rotated': isOpen }"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15.5264 9.41857C15.8209 9.17827 16.2557 9.19573 16.5303 9.47033C16.8049 9.74494 16.8223 10.1797 16.582 10.4742L16.5303 10.5309L12.5303 14.5309C12.2557 14.8055 11.8209 14.8229 11.5264 14.5826L11.4697 14.5309L7.46972 10.5309L7.41796 10.4742C7.17765 10.1797 7.19512 9.74494 7.46972 9.47033C7.74433 9.19573 8.17905 9.17827 8.47363 9.41857L8.53027 9.47033L12 12.9401L15.4697 9.47033L15.5264 9.41857Z"
            :fill="iconColor"
          />
        </svg>
      </button>

      <div v-if="helperText" class="dropdown-helper-text">
        {{ helperText }}
      </div>
    </div>

    <transition name="dropdown-fade">
      <div
        v-if="isOpen"
        class="dropdown-options-wrapper"
        @mousedown.prevent
      >
        <div class="dropdown-options">
          <button
            v-for="(option, index) in options"
            :key="index"
            :class="optionItemClasses(option)"
            @click="selectOption(option)"
            type="button"
            role="option"
            :aria-selected="selectedOption === option"
          >
            <span>{{ option }}</span>
            <svg
              v-if="selectedOption === option"
              class="dropdown-check-icon"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16.2021 8.09536C16.4847 7.79275 16.9589 7.77667 17.2616 8.05923C17.5642 8.34188 17.5803 8.81606 17.2978 9.1188L10.9648 15.9049C10.823 16.0567 10.6245 16.1431 10.4169 16.1432C10.2091 16.1432 10.0099 16.0568 9.86807 15.9049L6.70206 12.5114C6.41945 12.2086 6.43544 11.7344 6.73819 11.4518C7.04088 11.1693 7.5151 11.1855 7.79776 11.4879L10.4159 14.2936L16.2021 8.09536Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import './dropdown.css';

type State = 'default' | 'hover' | 'error' | 'disabled' | 'focus' | 'filled';

const props = withDefaults(
  defineProps<{
    /**
     * Label for the dropdown
     */
    label?: string;
    /**
     * Placeholder text
     */
    placeholder?: string;
    /**
     * Helper text below the dropdown
     */
    helperText?: string;
    /**
     * List of available options
     */
    options?: string[];
    /**
     * Selected option value
     */
    modelValue?: string;
    /**
     * Disabled state
     */
    disabled?: boolean;
    /**
     * State of the dropdown
     */
    state?: State;
  }>(),
  {
    placeholder: 'Selecciona una opción',
    options: () => ['Option 1', 'Option 2', 'Option 3'],
    state: 'default',
  }
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'change', value: string): void;
}>();

const isOpen = ref(false);
const isHovered = ref(false);

const selectedOption = computed({
  get: () => props.modelValue,
  set: (value: string) => {
    emit('update:modelValue', value);
    emit('change', value);
  },
});

const dropdownButtonClasses = computed(() => ({
  'dropdown-button': true,
  'dropdown-button--open': isOpen.value,
  'dropdown-button--hover': isHovered.value && !props.disabled,
  'dropdown-button--disabled': props.disabled,
  'dropdown-button--error': props.state === 'error',
  'dropdown-button--focus': props.state === 'focus',
  'dropdown-button--filled': props.state === 'filled',
}));

const iconColor = computed(() => {
  if (props.disabled) return '#C3CCDC';
  if (props.state === 'error') return '#C70026';
  if (props.state === 'focus') return '#0045CC';
  if (isOpen.value) return '#0045CC';
  return '#0045CC';
});

const optionItemClasses = (option: string) => ({
  'dropdown-option-item': true,
  'dropdown-option-item--selected': selectedOption.value === option,
  'dropdown-option-item--hovered': false,
});

const toggleDropdown = () => {
  if (!props.disabled) {
    isOpen.value = !isOpen.value;
  }
};

const closeDropdown = () => {
  setTimeout(() => {
    isOpen.value = false;
  }, 200);
};

const selectOption = (option: string) => {
  selectedOption.value = option;
  isOpen.value = false;
};
</script>

<template>
  <button
    type="button"
    :class="classes"
    :disabled="disabled"
    @click="onClick"
  >
    {{ label }}
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import './button.css';

const props = withDefaults(
  defineProps<{
    /**
     * Button label text
     */
    label: string;
    /**
     * Primary (filled) or Secondary (outlined) button
     */
    primary?: boolean;
    /**
     * Size of the button
     */
    size?: 'medium' | 'large';
    /**
     * Disables the button
     */
    disabled?: boolean;
  }>(),
  {
    primary: false,
    size: 'large',
    disabled: false,
  }
);

const emit = defineEmits<{
  (e: 'click', id: number): void;
}>();

const classes = computed(() => ({
  btn: true,
  'btn--primary': props.primary,
  'btn--secondary': !props.primary,
  [`btn--${props.size}`]: true,
}));

const onClick = () => {
  emit('click', 1);
};
</script>

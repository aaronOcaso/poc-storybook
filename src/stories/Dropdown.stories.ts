import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { fn } from 'storybook/test';

import Dropdown from './Dropdown.vue';

const meta = {
  title: 'Componentes/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  argTypes: {
    state: {
      control: 'select',
      options: ['default', 'hover', 'error', 'disabled', 'focus', 'filled'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Label',
    placeholder: 'Selecciona una opción',
    helperText: 'Optional helper text',
    options: [
      'Option 1',
      'Option 2',
      'Option 3',
      'Option 4',
      'Option 5',
      'Option 6',
    ],
    state: 'default',
    disabled: false,
    'update:modelValue': fn(),
    change: fn(),
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Default',
  args: {
    label: 'Label',
    placeholder: 'Selecciona una opción',
    helperText: 'Optional helper text',
    state: 'default',
  },
};

export const Hover: Story = {
  name: 'Hover',
  args: {
    label: 'Label',
    placeholder: 'Selecciona una opción',
    helperText: 'Optional helper text',
    state: 'hover',
  },
};

export const Deployed: Story = {
  name: 'Deployed',
  args: {
    label: 'Label',
    placeholder: 'Selecciona una opción',
    helperText: 'Optional helper text',
    state: 'default',
    modelValue: '',
  },
  decorators: [
    () => ({
      template: `<div style="padding-bottom: 400px;"><story/></div>`,
    }),
  ],
};

export const DeployedHover: Story = {
  name: 'Deployed hover',
  args: {
    label: 'Label',
    placeholder: 'Selecciona una opción',
    helperText: 'Optional helper text',
    state: 'default',
  },
  decorators: [
    () => ({
      template: `<div style="padding-bottom: 400px;"><story/></div>`,
    }),
  ],
};

export const DeployedSelected: Story = {
  name: 'Deployed selected',
  args: {
    label: 'Label',
    placeholder: 'Selecciona una opción',
    helperText: 'Optional helper text',
    modelValue: 'Option 2',
    state: 'default',
  },
  decorators: [
    () => ({
      template: `<div style="padding-bottom: 400px;"><story/></div>`,
    }),
  ],
};

export const Filled: Story = {
  name: 'Filled',
  args: {
    label: 'Label',
    modelValue: 'Option',
    helperText: 'Optional helper text',
    state: 'filled',
  },
};

export const Error: Story = {
  name: 'Error',
  args: {
    label: 'Label',
    modelValue: 'Option',
    helperText: 'Optional helper text',
    state: 'error',
  },
};

export const Disabled: Story = {
  name: 'Disabled',
  args: {
    label: 'Label',
    placeholder: 'Selecciona una opción',
    helperText: 'Optional helper text',
    disabled: true,
  },
};

export const Focus: Story = {
  name: 'Focus',
  args: {
    label: 'Label',
    placeholder: 'Selecciona una opción',
    helperText: 'Optional helper text',
    state: 'focus',
  },
};

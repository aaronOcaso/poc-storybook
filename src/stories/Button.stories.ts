import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { fn } from 'storybook/test';

import Button from './Button.vue';

const meta = {
  title: 'Componentes/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['medium', 'large'] },
    primary: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    primary: false,
    size: 'large',
    disabled: false,
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    primary: true,
    label: 'Button text',
  },
};

export const Secondary: Story = {
  args: {
    primary: false,
    label: 'Button text',
  },
};

export const PrimaryMedium: Story = {
  name: 'Primary / Medium',
  args: {
    primary: true,
    label: 'Button text',
    size: 'medium',
  },
};

export const SecondaryMedium: Story = {
  name: 'Secondary / Medium',
  args: {
    primary: false,
    label: 'Button text',
    size: 'medium',
  },
};

export const PrimaryDisabled: Story = {
  name: 'Primary / Disabled',
  args: {
    primary: true,
    label: 'Button text',
    disabled: true,
  },
};

export const SecondaryDisabled: Story = {
  name: 'Secondary / Disabled',
  args: {
    primary: false,
    label: 'Button text',
    disabled: true,
  },
};

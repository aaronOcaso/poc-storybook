import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ActionButton from './ActionButton.vue'

const meta = {
  title: 'Components/ActionButton',
  component: ActionButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    state: {
      control: 'select',
      options: ['default', 'hover', 'active', 'disabled', 'focus'],
      description: 'Estado visual del botón',
    },
    label: {
      control: 'text',
      description: 'Etiqueta debajo del botón',
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilitar el botón',
    },
  },
} satisfies Meta<typeof ActionButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    state: 'default',
    label: 'Label',
    disabled: false,
  },
}

export const Hover: Story = {
  args: {
    state: 'hover',
    label: 'Label',
    disabled: false,
  },
}

export const Active: Story = {
  args: {
    state: 'active',
    label: 'Label',
    disabled: false,
  },
}

export const Disabled: Story = {
  args: {
    state: 'disabled',
    label: 'Label',
    disabled: true,
  },
}

export const Focus: Story = {
  args: {
    state: 'focus',
    label: 'Label',
    disabled: false,
  },
}

export const WithoutLabel: Story = {
  args: {
    state: 'default',
    label: '',
    disabled: false,
  },
}

export const AllStates: Story = {
  render: () => ({
    components: { ActionButton },
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px; align-items: flex-start; padding: 24px;">
        <div style="display: flex; align-items: center; gap: 48px;">
          <span style="width: 100px; font-family: Roboto, sans-serif; font-weight: 700; font-size: 14px; color: #23272D;">Default</span>
          <ActionButton state="default" label="Label" />
        </div>
        <div style="display: flex; align-items: center; gap: 48px;">
          <span style="width: 100px; font-family: Roboto, sans-serif; font-weight: 700; font-size: 14px; color: #23272D;">Hover</span>
          <ActionButton state="hover" label="Label" />
        </div>
        <div style="display: flex; align-items: center; gap: 48px;">
          <span style="width: 100px; font-family: Roboto, sans-serif; font-weight: 700; font-size: 14px; color: #23272D;">Active</span>
          <ActionButton state="active" label="Label" />
        </div>
        <div style="display: flex; align-items: center; gap: 48px;">
          <span style="width: 100px; font-family: Roboto, sans-serif; font-weight: 700; font-size: 14px; color: #23272D;">Disabled</span>
          <ActionButton state="disabled" label="Label" :disabled="true" />
        </div>
        <div style="display: flex; align-items: center; gap: 48px;">
          <span style="width: 100px; font-family: Roboto, sans-serif; font-weight: 700; font-size: 14px; color: #23272D;">Focus</span>
          <ActionButton state="focus" label="Label" />
        </div>
      </div>
    `,
  }),
}

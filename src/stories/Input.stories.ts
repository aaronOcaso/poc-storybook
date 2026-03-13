import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Input from './Input.vue'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    state: {
      control: 'select',
      options: ['default', 'hover', 'active', 'filled', 'disabled', 'disabledFilled', 'focus', 'error', 'errorFilled'],
      description: 'El estado visual del input',
    },
    label: {
      control: 'text',
      description: 'Etiqueta del input',
    },
    placeholder: {
      control: 'text',
      description: 'Texto placeholder del input',
    },
    helperText: {
      control: 'text',
      description: 'Texto auxiliar debajo del input',
    },
    errorMessage: {
      control: 'text',
      description: 'Mensaje de error',
    },
    type: {
      control: 'text',
      description: 'Tipo de input (text, email, password, etc)',
    },
    disabled: {
      control: 'boolean',
      description: 'Si el input está deshabilitado',
    },
    disabledFilled: {
      control: 'boolean',
      description: 'Si el input está deshabilitado pero con contenido',
    },
    showIconRight: {
      control: 'boolean',
      description: 'Mostrar icono en el lado derecho',
    },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    state: 'default',
    label: 'Label',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    showIconRight: true,
  },
}

export const Hover: Story = {
  args: {
    state: 'hover',
    label: 'Label',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    showIconRight: true,
  },
}

export const Active: Story = {
  args: {
    state: 'active',
    label: 'Label',
    modelValue: 'abc|',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    showIconRight: true,
  },
}

export const Filled: Story = {
  args: {
    state: 'filled',
    label: 'Label',
    modelValue: 'Lorem ipsum dolor sit amet',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    showIconRight: true,
  },
}

export const Disabled: Story = {
  args: {
    state: 'disabled',
    label: 'Label',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    disabled: true,
    showIconRight: true,
  },
}

export const DisabledFilled: Story = {
  args: {
    state: 'disabledFilled',
    label: 'Label',
    modelValue: 'Lorem ipsum dolor sit amet',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    disabledFilled: true,
    showIconRight: true,
  },
}

export const Focus: Story = {
  args: {
    state: 'focus',
    label: 'Label',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    showIconRight: true,
  },
}

export const Error: Story = {
  args: {
    state: 'error',
    label: 'Label',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    errorMessage: 'Mensaje de error',
    showIconRight: true,
  },
}

export const ErrorFilled: Story = {
  args: {
    state: 'errorFilled',
    label: 'Label',
    modelValue: 'Lorem ipsum dolor sit amet',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    errorMessage: 'Mensaje de error',
    showIconRight: true,
  },
}

export const WithoutIcon: Story = {
  args: {
    state: 'default',
    label: 'Label',
    placeholder: 'Placeholder text',
    helperText: 'Optional helper text',
    showIconRight: false,
  },
}

export const EmailInput: Story = {
  args: {
    state: 'default',
    label: 'Email',
    type: 'email',
    placeholder: 'correo@ejemplo.com',
    helperText: 'Ingresa tu correo electrónico',
    showIconRight: true,
  },
}

export const PasswordInput: Story = {
  args: {
    state: 'default',
    label: 'Contraseña',
    type: 'password',
    placeholder: '••••••••',
    helperText: 'Mínimo 8 caracteres',
    showIconRight: true,
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta = {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    placeholder: 'Наприклад: Ukraine, Poland...',
    invalid: false,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Filled: Story = {
  args: { defaultValue: 'Ukraine' },
};

export const Invalid: Story = {
  args: { invalid: true, defaultValue: 'Ukraine123' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Недоступно' },
};

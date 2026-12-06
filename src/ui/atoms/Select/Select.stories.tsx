import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const meta = {
  title: 'Atoms/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    options: [
      { value: 'all', label: 'Усі' },
      { value: 'europe', label: 'Європа' },
      { value: 'asia', label: 'Азія' },
    ],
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
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NumericValues: Story = {
  args: {
    options: [
      { value: 0, label: 'Усі показники' },
      { value: 100000, label: 'Більше 100 тис.' },
      { value: 1000000, label: 'Більше 1 млн' },
    ],
  },
};

export const Invalid: Story = {
  args: { invalid: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

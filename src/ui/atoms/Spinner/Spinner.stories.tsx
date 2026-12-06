import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner';
import { SPINNER_SIZES } from './spinner.styles';

const meta = {
  title: 'Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: {
    size: 'md',
    label: 'Завантаження',
  },
  argTypes: {
    size: { control: 'inline-radio', options: SPINNER_SIZES },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      {SPINNER_SIZES.map((size) => (
        <Spinner key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';
import { TEXT_SIZES, TEXT_TONES, TEXT_WEIGHTS } from './typography.styles';

const meta = {
  title: 'Atoms/Typography/Text',
  component: Text,
  tags: ['autodocs'],
  args: {
    children: 'Знайдено країн у вибірці: 231',
    as: 'p',
    size: 'sm',
    tone: 'default',
    weight: 'normal',
    mono: false,
  },
  argTypes: {
    as: { control: 'inline-radio', options: ['p', 'span'] },
    size: { control: 'inline-radio', options: TEXT_SIZES },
    tone: { control: 'select', options: TEXT_TONES },
    weight: { control: 'inline-radio', options: TEXT_WEIGHTS },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: (args) => (
    <div className="space-y-2">
      {TEXT_TONES.map((tone) => (
        <Text key={tone} {...args} tone={tone}>
          tone: {tone}
        </Text>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="space-y-2">
      {TEXT_SIZES.map((size) => (
        <Text key={size} {...args} size={size}>
          size: {size}
        </Text>
      ))}
    </div>
  ),
};

export const Numeric: Story = {
  args: { mono: true, weight: 'bold', size: 'base', children: '676 609 955' },
};

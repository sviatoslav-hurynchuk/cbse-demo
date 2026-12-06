import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import { BADGE_TONES } from './badge.styles';

const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'UA',
    tone: 'neutral',
    mono: false,
  },
  argTypes: {
    tone: { control: 'inline-radio', options: BADGE_TONES },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {BADGE_TONES.map((tone) => (
        <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>
      ))}
    </div>
  ),
};

export const Monospace: Story = {
  args: { mono: true, tone: 'primary', children: '1 024' },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stat } from './Stat';
import { STAT_CAPTION_TONES, STAT_SIZES, STAT_VALUE_TONES } from './stat.styles';

const meta = {
  title: 'Molecules/Stat',
  component: Stat,
  tags: ['autodocs'],
  args: {
    label: 'Населення',
    value: '37 000 000',
    valueTone: 'default',
    captionTone: 'muted',
    size: 'md',
  },
  argTypes: {
    valueTone: { control: 'inline-radio', options: STAT_VALUE_TONES },
    captionTone: { control: 'inline-radio', options: STAT_CAPTION_TONES },
    size: { control: 'inline-radio', options: STAT_SIZES },
  },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ValueTones: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
      {STAT_VALUE_TONES.map((tone) => (
        <Stat key={tone} {...args} label={tone} valueTone={tone} />
      ))}
    </div>
  ),
};

export const WithCaption: Story = {
  args: { caption: '+1 204 за добу', captionTone: 'warning' },
};

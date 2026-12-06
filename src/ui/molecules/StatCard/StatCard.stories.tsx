import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatCard } from './StatCard';
import { STAT_CAPTION_TONES, STAT_SIZES, STAT_VALUE_TONES } from '../Stat/stat.styles';
import { CARD_VARIANTS } from '../../atoms/Card/card.styles';

const meta = {
  title: 'Molecules/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  args: {
    label: 'Усього випадків',
    value: '676 609 955',
    caption: '+14 820 за добу',
    valueTone: 'default',
    captionTone: 'muted',
    variant: 'surface',
    size: 'md',
  },
  argTypes: {
    valueTone: { control: 'inline-radio', options: STAT_VALUE_TONES },
    captionTone: { control: 'inline-radio', options: STAT_CAPTION_TONES },
    variant: { control: 'inline-radio', options: CARD_VARIANTS },
    size: { control: 'inline-radio', options: STAT_SIZES },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const KpiRow: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-none">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Усього випадків" value="676 609 955" caption="+14 820 за добу" captionTone="warning" />
      <StatCard label="Одужало" value="649 158 432" valueTone="success" caption="+22 140 за добу" captionTone="success" />
      <StatCard label="Смерті" value="6 881 802" valueTone="danger" caption="+112 за добу" captionTone="danger" />
      <StatCard label="Активні" value="20 569 721" valueTone="primary" caption="Критичних: 36 401" />
    </div>
  ),
};

export const MutedTile: Story = {
  args: { variant: 'muted', size: 'sm', label: 'Тестів на 1 млн', value: '2 474 102', caption: undefined },
};

export const WithoutCaption: Story = {
  args: { caption: undefined },
};

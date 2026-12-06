import type { Meta, StoryObj } from '@storybook/react-vite';
import { Panel } from './Panel';
import { Button } from '../../atoms/Button/Button';
import { Text } from '../../atoms/Typography/Text';
import { SegmentedControl } from '../../molecules/SegmentedControl/SegmentedControl';

const meta = {
  title: 'Organisms/Panel',
  component: Panel,
  tags: ['autodocs'],
  args: {
    title: 'Розширена статистика',
    titleLevel: 3,
    children: <Text tone="muted">Будь-який вміст панелі передається через children.</Text>,
  },
  argTypes: {
    titleLevel: { control: 'inline-radio', options: [2, 3] },
    actions: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const WithDescription: Story = {
  args: { description: 'Знайдено записів у вибірці: 231' },
};

export const WithButtonAction: Story = {
  args: {
    title: 'Фільтри та параметри пошуку',
    actions: (
      <Button variant="outline" size="sm">
        Скинути фільтри
      </Button>
    ),
  },
};

export const WithSegmentedControl: Story = {
  args: {
    title: 'Порівняльний аналіз',
    actions: (
      <SegmentedControl
        aria-label="Тип графіка"
        value="grouped"
        onChange={() => undefined}
        options={[
          { value: 'grouped', label: 'Grouped' },
          { value: 'stacked', label: 'Stacked' },
        ]}
      />
    ),
  },
};

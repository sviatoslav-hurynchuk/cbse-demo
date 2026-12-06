import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { CARD_PADDINGS, CARD_VARIANTS } from './card.styles';

const meta = {
  title: 'Atoms/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    variant: 'surface',
    padding: 'md',
    children: 'Вміст картки: будь-які дочірні елементи через children.',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: CARD_VARIANTS },
    padding: { control: 'inline-radio', options: CARD_PADDINGS },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {CARD_VARIANTS.map((variant) => (
        <Card key={variant} {...args} variant={variant}>
          variant: {variant}
        </Card>
      ))}
    </div>
  ),
};

export const Paddings: Story = {
  render: (args) => (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
      {CARD_PADDINGS.map((padding) => (
        <Card key={padding} {...args} padding={padding}>
          padding: {padding}
        </Card>
      ))}
    </div>
  ),
};

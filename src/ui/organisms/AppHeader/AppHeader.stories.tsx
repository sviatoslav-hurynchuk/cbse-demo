import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader } from './AppHeader';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';

const meta = {
  title: 'Organisms/AppHeader',
  component: AppHeader,
  tags: ['autodocs'],
  args: {
    title: 'disease.sh dashboard',
  },
  argTypes: {
    badge: { control: false },
    actions: { control: false },
  },
} satisfies Meta<typeof AppHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TitleOnly: Story = {};

export const WithBadgeAndActions: Story = {
  args: {
    badge: (
      <Badge tone="primary" mono>
        Lab06
      </Badge>
    ),
    actions: (
      <Button variant="outline" size="sm">
        Темна тема
      </Button>
    ),
  },
};

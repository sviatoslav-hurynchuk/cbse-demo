import type { Meta, StoryObj } from '@storybook/react-vite';
import { StateMessage } from './StateMessage';
import { STATE_MESSAGE_VARIANTS } from './stateMessage.styles';
import { Button } from '../../atoms/Button/Button';
import { Card } from '../../atoms/Card/Card';

const meta = {
  title: 'Molecules/StateMessage',
  component: StateMessage,
  tags: ['autodocs'],
  args: {
    variant: 'loading',
    title: 'Завантаження даних',
    description: 'Отримуємо актуальну статистику...',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: STATE_MESSAGE_VARIANTS },
    action: { control: false },
  },
  decorators: [
    (Story) => (
      <Card padding="none">
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof StateMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = {};

export const Empty: Story = {
  args: {
    variant: 'empty',
    title: 'Нічого не знайдено',
    description: 'Жоден запис не відповідає активним фільтрам.',
  },
};

export const ErrorState: Story = {
  args: {
    variant: 'error',
    title: 'Сталася помилка під час запиту',
    description: 'Failed to fetch',
    action: <Button variant="outline">Спробувати знову</Button>,
  },
};

export const ErrorWithSeveralActions: Story = {
  args: {
    variant: 'error',
    title: 'Запис не знайдено (404)',
    description: 'Запит не повернув результатів.',
    action: (
      <>
        <Button>Повернутися до списку</Button>
        <Button variant="outline">Спробувати знову</Button>
      </>
    ),
  },
};

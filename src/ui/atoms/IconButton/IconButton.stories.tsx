import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { IconButton } from './IconButton';
import type { IconButtonProps } from './IconButton';

const meta = {
  title: 'Atoms/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Додати в обране',
    children: '☆',
    pressed: false,
    disabled: false,
    onClick: fn(),
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Pressed: Story = {
  args: { pressed: true, children: '★', 'aria-label': 'Видалити з обраного' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

const FavoriteToggle = (args: IconButtonProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <IconButton
      {...args}
      pressed={isFavorite}
      aria-label={isFavorite ? 'Видалити з обраного' : 'Додати в обране'}
      onClick={(event) => {
        setIsFavorite((prev) => !prev);
        args.onClick?.(event);
      }}
    >
      {isFavorite ? '★' : '☆'}
    </IconButton>
  );
};

export const AsToggle: Story = {
  render: (args) => <FavoriteToggle {...args} />,
};

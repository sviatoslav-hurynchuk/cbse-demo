import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Pagination } from './Pagination';
import type { PaginationProps } from './Pagination';

const meta = {
  title: 'Molecules/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: {
    currentPage: 1,
    totalPages: 16,
    pageSize: 15,
    totalItems: 231,
    onPageChange: fn(),
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

const ControlledPagination = (args: PaginationProps) => {
  const [page, setPage] = useState(args.currentPage);

  return (
    <Pagination
      {...args}
      currentPage={page}
      onPageChange={(next) => {
        setPage(next);
        args.onPageChange(next);
      }}
    />
  );
};

export const Playground: Story = {
  render: (args) => <ControlledPagination {...args} />,
};

export const FirstPage: Story = {};

export const LastPage: Story = {
  args: { currentPage: 16 },
};

export const SinglePage: Story = {
  args: { currentPage: 1, totalPages: 1, totalItems: 7 },
};

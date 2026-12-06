import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SegmentedControl } from './SegmentedControl';
import type { SegmentedControlProps } from './SegmentedControl';

const meta = {
  title: 'Molecules/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Тип графіка',
    options: [
      { value: 'grouped', label: 'Grouped' },
      { value: 'stacked', label: 'Stacked' },
    ],
    value: 'grouped',
    onChange: fn(),
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

// The component is controlled, so the story keeps the state a real parent (Redux, useState) would own.
const ControlledSegmentedControl = (args: SegmentedControlProps<string>) => {
  const [value, setValue] = useState(args.value);

  return (
    <SegmentedControl
      {...args}
      value={value}
      onChange={(next) => {
        setValue(next);
        args.onChange(next);
      }}
    />
  );
};

export const Playground: Story = {
  render: (args) => <ControlledSegmentedControl {...args} />,
};

export const ThreeOptions: Story = {
  args: {
    'aria-label': 'Формат даних',
    options: [
      { value: 'absolute', label: 'Абсолютні' },
      { value: 'per-million', label: 'На 1 млн' },
      { value: 'percent', label: 'Відсотки' },
    ],
    value: 'absolute',
  },
  render: (args) => <ControlledSegmentedControl {...args} />,
};

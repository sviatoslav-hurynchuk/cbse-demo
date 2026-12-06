import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from './Heading';
import { HEADING_LEVELS, HEADING_SIZES } from './typography.styles';

const meta = {
  title: 'Atoms/Typography/Heading',
  component: Heading,
  tags: ['autodocs'],
  args: {
    level: 2,
    children: 'Глобальні показники',
  },
  argTypes: {
    level: { control: 'inline-radio', options: HEADING_LEVELS },
    size: { control: 'inline-radio', options: HEADING_SIZES },
  },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Levels: Story = {
  render: (args) => (
    <div className="space-y-3">
      {HEADING_LEVELS.map((level) => (
        <Heading key={level} {...args} level={level}>
          h{level}: {args.children}
        </Heading>
      ))}
    </div>
  ),
};

export const SizeIndependentFromLevel: Story = {
  args: { level: 3, size: 'xl', children: 'Семантично h3, візуально xl' },
};

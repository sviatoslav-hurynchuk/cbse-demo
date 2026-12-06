import type { Meta, StoryObj } from '@storybook/react-vite';
import { Thumbnail } from './Thumbnail';
import { THUMBNAIL_SIZES } from './thumbnail.styles';

const meta = {
  title: 'Atoms/Thumbnail',
  component: Thumbnail,
  tags: ['autodocs'],
  args: {
    src: 'https://disease.sh/assets/img/flags/ua.png',
    alt: 'Прапор',
    size: 'sm',
  },
  argTypes: {
    size: { control: 'inline-radio', options: THUMBNAIL_SIZES },
  },
} satisfies Meta<typeof Thumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      {THUMBNAIL_SIZES.map((size) => (
        <Thumbnail key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { TEXT_LINK_VARIANTS, textLinkClassName } from './textLink.styles';
import { buttonClassName } from '../Button/button.styles';

/**
 * `textLinkClassName()` and `buttonClassName()` style any anchor, including react-router's <Link>,
 * without the design system importing the router.
 */
const meta = {
  title: 'Atoms/TextLink',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3 text-sm">
      {TEXT_LINK_VARIANTS.map((variant) => (
        <a key={variant} href="#" onClick={(event) => event.preventDefault()} className={textLinkClassName(variant)}>
          textLinkClassName('{variant}')
        </a>
      ))}
    </div>
  ),
};

export const LinkStyledAsButton: Story = {
  render: () => (
    <a href="#" onClick={(event) => event.preventDefault()} className={buttonClassName({ variant: 'primary' })}>
      Повернутися на дашборд
    </a>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from './FormField';
import { getFieldMessageId } from './formField.utils';
import { Input } from '../../atoms/Input/Input';
import { Select } from '../../atoms/Select/Select';

const meta = {
  title: 'Molecules/FormField',
  component: FormField,
  tags: ['autodocs'],
  args: {
    label: 'Пошук за назвою країни',
    htmlFor: 'story-search',
    children: null,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithInput: Story = {
  render: (args) => (
    <FormField {...args}>
      <Input id={args.htmlFor} placeholder="Наприклад: Ukraine" />
    </FormField>
  ),
};

export const WithHint: Story = {
  args: { hint: 'Латиниця або кирилиця, до 50 символів' },
  render: (args) => (
    <FormField {...args}>
      <Input id={args.htmlFor} aria-describedby={getFieldMessageId(args.htmlFor)} />
    </FormField>
  ),
};

export const WithError: Story = {
  args: { error: 'Допустимі лише літери, пробіли, дефіс, апостроф і крапка' },
  render: (args) => (
    <FormField {...args}>
      <Input
        id={args.htmlFor}
        invalid
        defaultValue="Ukraine123"
        aria-describedby={getFieldMessageId(args.htmlFor)}
      />
    </FormField>
  ),
};

export const WithSeveralControls: Story = {
  args: { label: 'Сортування', htmlFor: 'story-sort' },
  render: (args) => (
    <FormField {...args}>
      <div className="grid grid-cols-2 gap-2">
        <Select
          id={args.htmlFor}
          options={[
            { value: 'cases', label: 'Випадки' },
            { value: 'deaths', label: 'Смерті' },
          ]}
        />
        <Select
          aria-label="Напрям сортування"
          options={[
            { value: 'desc', label: 'Спадання' },
            { value: 'asc', label: 'Зростання' },
          ]}
        />
      </div>
    </FormField>
  ),
};

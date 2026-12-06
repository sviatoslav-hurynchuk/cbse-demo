import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { FilterPanel } from './FilterPanel';
import { FormField } from '../../molecules/FormField/FormField';
import { Input } from '../../atoms/Input/Input';
import { Select } from '../../atoms/Select/Select';

const meta = {
  title: 'Organisms/FilterPanel',
  component: FilterPanel,
  tags: ['autodocs'],
  args: {
    title: 'Фільтри та параметри пошуку',
    onReset: fn(),
    children: null,
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof FilterPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithFields: Story = {
  render: (args) => (
    <FilterPanel {...args}>
      <FormField label="Пошук" htmlFor="story-filter-search">
        <Input id="story-filter-search" name="search" placeholder="Назва..." />
      </FormField>
      <FormField label="Регіон" htmlFor="story-filter-region">
        <Select
          id="story-filter-region"
          name="region"
          options={[
            { value: 'all', label: 'Усі' },
            { value: 'europe', label: 'Європа' },
          ]}
        />
      </FormField>
      <FormField label="Поріг" htmlFor="story-filter-min">
        <Select
          id="story-filter-min"
          name="min"
          options={[
            { value: 0, label: 'Без порогу' },
            { value: 1000, label: 'Більше 1 тис.' },
          ]}
        />
      </FormField>
      <FormField label="Статус" htmlFor="story-filter-status" error="Оберіть хоча б один статус">
        <Select
          id="story-filter-status"
          name="status"
          invalid
          options={[{ value: '', label: 'Не обрано' }]}
        />
      </FormField>
    </FilterPanel>
  ),
};

export const CustomResetLabel: Story = {
  args: { resetLabel: 'Очистити' },
  render: (args) => (
    <FilterPanel {...args}>
      <FormField label="Пошук" htmlFor="story-filter-search-2">
        <Input id="story-filter-search-2" name="search" />
      </FormField>
    </FilterPanel>
  ),
};

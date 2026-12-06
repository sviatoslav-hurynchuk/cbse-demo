import { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DataTable } from './DataTable';
import type { DataTableColumn, DataTableSort } from './DataTable';
import { IconButton } from '../../atoms/IconButton/IconButton';
import { Text } from '../../atoms/Typography/Text';
import { Card } from '../../atoms/Card/Card';
import { textLinkClassName } from '../../atoms/TextLink/textLink.styles';

// Deliberately unrelated to COVID data: the organism must work with any row shape.
interface City {
  id: string;
  name: string;
  region: string;
  population: number;
  area: number;
}

type CitySortKey = 'name' | 'population' | 'area';

const cities: City[] = [
  { id: 'kyiv', name: 'Київ', region: 'Київська', population: 2952301, area: 839 },
  { id: 'lviv', name: 'Львів', region: 'Львівська', population: 717273, area: 182 },
  { id: 'odesa', name: 'Одеса', region: 'Одеська', population: 1010537, area: 236 },
  { id: 'zhytomyr', name: 'Житомир', region: 'Житомирська', population: 261624, area: 65 },
  { id: 'kharkiv', name: 'Харків', region: 'Харківська', population: 1421125, area: 350 },
];

const baseColumns: DataTableColumn<City, CitySortKey>[] = [
  {
    id: 'name',
    header: 'Місто',
    sortKey: 'name',
    render: (city) => (
      <a href="#" onClick={(event) => event.preventDefault()} className={textLinkClassName('subtle')}>
        {city.name}
      </a>
    ),
  },
  {
    id: 'region',
    header: 'Область',
    render: (city) => <Text as="span" tone="muted">{city.region}</Text>,
  },
  {
    id: 'population',
    header: 'Населення',
    sortKey: 'population',
    align: 'right',
    render: (city) => <Text as="span" mono weight="medium">{city.population.toLocaleString()}</Text>,
  },
  {
    id: 'area',
    header: 'Площа, км²',
    sortKey: 'area',
    align: 'right',
    render: (city) => <Text as="span" mono tone="success">{city.area.toLocaleString()}</Text>,
  },
];

const meta = {
  title: 'Organisms/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  args: {
    caption: 'Міста України',
    columns: baseColumns as DataTableColumn<unknown>[],
    rows: cities,
    getRowKey: (row) => (row as City).id,
    onRowClick: fn(),
  },
  argTypes: {
    columns: { control: false },
    rows: { control: false },
  },
  decorators: [
    (Story) => (
      <Card padding="sm">
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

// Sorting is controlled: the table only reports clicks, the owner (here useState, in the app Redux) sorts.
const SortableCityTable = ({ onRowClick }: { onRowClick?: (row: City) => void }) => {
  const [sort, setSort] = useState<DataTableSort<CitySortKey>>({ key: 'population', direction: 'desc' });
  const [favorites, setFavorites] = useState<string[]>(['zhytomyr']);

  const sortedRows = useMemo(() => {
    const factor = sort.direction === 'asc' ? 1 : -1;
    return [...cities].sort((a, b) =>
      sort.key === 'name' ? a.name.localeCompare(b.name) * factor : (a[sort.key] - b[sort.key]) * factor,
    );
  }, [sort]);

  const columns: DataTableColumn<City, CitySortKey>[] = [
    {
      id: 'favorite',
      header: '★',
      width: 'narrow',
      align: 'center',
      render: (city) => {
        const isFavorite = favorites.includes(city.id);
        return (
          <IconButton
            pressed={isFavorite}
            aria-label={isFavorite ? 'Видалити з обраного' : 'Додати в обране'}
            onClick={() =>
              setFavorites((prev) => (isFavorite ? prev.filter((id) => id !== city.id) : [...prev, city.id]))
            }
          >
            {isFavorite ? '★' : '☆'}
          </IconButton>
        );
      },
    },
    ...baseColumns,
  ];

  return (
    <DataTable
      caption="Міста України"
      columns={columns}
      rows={sortedRows}
      getRowKey={(city) => city.id}
      sort={sort}
      onSortChange={(key) =>
        setSort((prev) => ({
          key,
          direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
        }))
      }
      onRowClick={onRowClick}
    />
  );
};

/**
 * Clicking a star toggles it without firing `onRowClick` (see the Actions panel): the table skips
 * clicks that start on interactive elements, so the cell renderer has no stopPropagation().
 */
export const SortableWithInteractiveCells: Story = {
  render: (args) => <SortableCityTable onRowClick={args.onRowClick as (row: City) => void} />,
};

export const Empty: Story = {
  args: { rows: [], emptyMessage: 'Жоден запис не відповідає фільтрам' },
};

export const WithoutRowClick: Story = {
  args: { onRowClick: undefined },
};

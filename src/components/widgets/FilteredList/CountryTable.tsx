import { Link, useNavigate } from 'react-router';
import type { CountryTableProps, SortField } from './types';
import type { CountryEpidemicStat } from '../../../types/dashboard';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { selectFavorites, toggleFavorite } from '../../../store/slices/dashboardSlice';
import { DataTable, IconButton, Text, Thumbnail, textLinkClassName } from '../../../ui';
import type { DataTableColumn } from '../../../ui';

const countryPath = (id: string) => `/country/${encodeURIComponent(id)}`;

export const CountryTable = ({
  countries,
  sortField,
  sortDirection,
  onSort,
  favorites: propFavorites,
  onToggleFavorite: propOnToggleFavorite,
}: CountryTableProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const reduxFavorites = useAppSelector(selectFavorites);

  const favorites = propFavorites ?? reduxFavorites;
  const handleToggleFavorite = propOnToggleFavorite ?? ((id: string) => dispatch(toggleFavorite(id)));

  const columns: DataTableColumn<CountryEpidemicStat, SortField>[] = [
    {
      id: 'favorite',
      header: '★',
      width: 'narrow',
      align: 'center',
      render: (country) => {
        const isFavorite = favorites.includes(country.id);
        return (
          <IconButton
            pressed={isFavorite}
            aria-label={isFavorite ? 'Видалити з обраного' : 'Додати в обране'}
            onClick={() => handleToggleFavorite(country.id)}
          >
            {isFavorite ? '★' : '☆'}
          </IconButton>
        );
      },
    },
    {
      id: 'country',
      header: 'Країна',
      sortKey: 'country',
      render: (country) => (
        <span className="flex items-center gap-2">
          {country.flag && <Thumbnail src={country.flag} alt="" />}
          <Link to={countryPath(country.id)} className={textLinkClassName('subtle')}>
            {country.country}
          </Link>
        </span>
      ),
    },
    {
      id: 'continent',
      header: 'Континент',
      render: (country) => (
        <Text as="span" tone="muted">
          {country.continent}
        </Text>
      ),
    },
    {
      id: 'cases',
      header: 'Випадки',
      sortKey: 'cases',
      align: 'right',
      render: (country) => (
        <Text as="span" mono weight="medium">
          {country.cases.toLocaleString()}
        </Text>
      ),
    },
    {
      id: 'recovered',
      header: 'Одужало',
      sortKey: 'recovered',
      align: 'right',
      render: (country) => (
        <Text as="span" mono tone="success">
          {country.recovered.toLocaleString()}
        </Text>
      ),
    },
    {
      id: 'deaths',
      header: 'Смерті',
      sortKey: 'deaths',
      align: 'right',
      render: (country) => (
        <Text as="span" mono tone="danger">
          {country.deaths.toLocaleString()}
        </Text>
      ),
    },
    {
      id: 'details',
      header: 'Деталі',
      align: 'center',
      render: (country) => (
        <Link to={countryPath(country.id)} className={textLinkClassName('primary')}>
          Клік →
        </Link>
      ),
    },
  ];

  return (
    <DataTable
      caption="Статистика COVID-19 по країнах"
      columns={columns}
      rows={countries}
      getRowKey={(country) => country.id}
      sort={{ key: sortField, direction: sortDirection }}
      onSortChange={onSort}
      onRowClick={(country) => navigate(countryPath(country.id))}
      emptyMessage="Країн не знайдено за поточними критеріями фільтрації"
    />
  );
};

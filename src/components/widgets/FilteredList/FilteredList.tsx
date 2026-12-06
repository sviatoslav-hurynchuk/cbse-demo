import { useState } from 'react';
import type { FilteredListProps, SortField } from './types';
import { CountryTable } from './CountryTable';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  selectFilteredCountries,
  selectIsLoading,
  selectError,
  selectFilters,
  selectFavorites,
  selectOnlyFavorites,
  setTableSort,
  toggleFavorite,
  setOnlyFavorites,
  fetchCountriesThunk,
} from '../../../store/slices/dashboardSlice';
import { Badge, Button, Pagination, Panel, StateMessage } from '../../../ui';

const PAGE_SIZE = 15;

export const FilteredList = ({
  title = 'Статистика по країнах (disease.sh)',
  countries: propCountries,
  isLoading: propIsLoading,
  error: propError,
  onRetry: propOnRetry,
  sortField: propSortField,
  sortDirection: propSortDirection,
  onSort: propOnSort,
  favorites: propFavorites,
  onToggleFavorite: propOnToggleFavorite,
  onlyFavorites: propOnlyFavorites,
  onToggleOnlyFavorites: propOnToggleOnlyFavorites,
}: Partial<FilteredListProps> = {}) => {
  const dispatch = useAppDispatch();

  const reduxCountries = useAppSelector(selectFilteredCountries);
  const reduxIsLoading = useAppSelector(selectIsLoading);
  const reduxError = useAppSelector(selectError);
  const reduxFilters = useAppSelector(selectFilters);
  const reduxFavorites = useAppSelector(selectFavorites);
  const reduxOnlyFavorites = useAppSelector(selectOnlyFavorites);

  const countries = propCountries ?? reduxCountries;
  const isLoading = propIsLoading ?? reduxIsLoading;
  const error = propError ?? reduxError;
  const onRetry = propOnRetry ?? (() => dispatch(fetchCountriesThunk()));
  const sortField = propSortField ?? reduxFilters.sortBy;
  const sortDirection = propSortDirection ?? reduxFilters.sortDirection;
  const favorites = propFavorites ?? reduxFavorites;
  const onlyFavorites = propOnlyFavorites ?? reduxOnlyFavorites;

  const handleToggleFavorite = propOnToggleFavorite ?? ((id: string) => dispatch(toggleFavorite(id)));
  const handleToggleOnlyFavorites = propOnToggleOnlyFavorites
    ? () => propOnToggleOnlyFavorites(!onlyFavorites)
    : () => dispatch(setOnlyFavorites(!onlyFavorites));

  const [currentPage, setCurrentPage] = useState<number>(1);

  const handleSort = (field: SortField) => {
    if (propOnSort) {
      propOnSort(field);
    } else {
      dispatch(setTableSort(field));
    }
    setCurrentPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(countries.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedCountries = countries.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <Panel
      title={title}
      description={`Знайдено країн у вибірці: ${countries.length}`}
      actions={
        <Button
          variant={onlyFavorites ? 'primary' : 'outline'}
          size="sm"
          aria-pressed={onlyFavorites}
          onClick={handleToggleOnlyFavorites}
        >
          <span aria-hidden="true">{onlyFavorites ? '★' : '☆'}</span>
          Лише обрані
          {favorites.length > 0 && (
            <Badge tone={onlyFavorites ? 'primary' : 'warning'} mono>
              {favorites.length}
            </Badge>
          )}
        </Button>
      }
    >
      {isLoading && <StateMessage variant="loading" description="Завантаження реальних даних з disease.sh..." />}

      {!isLoading && error && (
        <StateMessage
          variant="error"
          title="Сталася помилка під час запиту"
          description={error}
          action={
            <Button variant="outline" onClick={onRetry}>
              Спробувати знову
            </Button>
          }
        />
      )}

      {!isLoading && !error && countries.length === 0 && (
        <StateMessage
          variant="empty"
          description={
            onlyFavorites
              ? 'Список обраних порожній або жодна країна не відповідає активним фільтрам.'
              : 'Дані відсутні або список країн порожній.'
          }
        />
      )}

      {!isLoading && !error && countries.length > 0 && (
        <>
          <CountryTable
            countries={paginatedCountries}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
          <Pagination
            className="mt-4"
            currentPage={safePage}
            totalPages={totalPages}
            pageSize={PAGE_SIZE}
            totalItems={countries.length}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </Panel>
  );
};

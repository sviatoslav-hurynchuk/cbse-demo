import type { CountryEpidemicStat } from '../../../types/dashboard';

export type SortField = 'country' | 'cases' | 'deaths' | 'recovered';
export type SortDirection = 'asc' | 'desc';

export interface FilteredListProps {
  title?: string;
  countries?: CountryEpidemicStat[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  sortField?: SortField;
  sortDirection?: SortDirection;
  onSort?: (field: SortField) => void;
  favorites?: string[];
  onToggleFavorite?: (id: string) => void;
  onlyFavorites?: boolean;
  onToggleOnlyFavorites?: (val: boolean) => void;
}

export interface CountryTableProps {
  countries: CountryEpidemicStat[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
  favorites?: string[];
  onToggleFavorite?: (id: string) => void;
}

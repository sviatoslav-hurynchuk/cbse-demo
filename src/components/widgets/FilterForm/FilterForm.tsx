import type { ChangeEvent } from 'react';
import type { FilterFormProps, FilterFormValues, FilterFormErrors } from './types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  selectFilters,
  selectValidationErrors,
  selectAvailableContinents,
  setFilter,
  resetFilters,
} from '../../../store/slices/dashboardSlice';
import { FilterPanel, FormField, Input, Select, getFieldMessageId } from '../../../ui';

const SORT_FIELD_OPTIONS = [
  { value: 'cases', label: 'Випадки' },
  { value: 'recovered', label: 'Одужало' },
  { value: 'deaths', label: 'Смерті' },
  { value: 'country', label: 'Країна' },
] as const;

const SORT_DIRECTION_OPTIONS = [
  { value: 'desc', label: 'Спадання ↓' },
  { value: 'asc', label: 'Зростання ↑' },
] as const;

const MIN_CASES_OPTIONS = [
  { value: 0, label: 'Усі показники' },
  { value: 100000, label: 'Більше 100 тис.' },
  { value: 1000000, label: 'Більше 1 млн' },
  { value: 10000000, label: 'Більше 10 млн' },
] as const;

export const FilterForm = ({
  values: propValues,
  errors: propErrors,
  continents: propContinents,
  onChange: propOnChange,
  onReset: propOnReset,
}: Partial<FilterFormProps> = {}) => {
  const dispatch = useAppDispatch();

  const reduxValues = useAppSelector(selectFilters);
  const reduxErrors = useAppSelector(selectValidationErrors);
  const reduxContinents = useAppSelector(selectAvailableContinents);

  const values = propValues ?? reduxValues;
  const errors: FilterFormErrors | undefined = propErrors ?? reduxErrors;
  const continents = propContinents ?? reduxContinents;

  const handleFieldChange = <K extends keyof FilterFormValues>(field: K, value: FilterFormValues[K]) => {
    if (propOnChange) {
      propOnChange(field, value);
    } else {
      dispatch(setFilter({ field, value }));
    }
  };

  const handleReset = () => {
    if (propOnReset) {
      propOnReset();
    } else {
      dispatch(resetFilters());
    }
  };

  function handleInputChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    const parsed = type === 'number' || name === 'minCases' ? Number(value) : value;
    handleFieldChange(name as keyof FilterFormValues, parsed);
  }

  return (
    <FilterPanel title="Фільтри та параметри пошуку" onReset={handleReset}>
      <FormField label="Пошук за назвою країни" htmlFor="filter-search" error={errors?.search}>
        <Input
          id="filter-search"
          name="search"
          type="text"
          value={values.search}
          onChange={handleInputChange}
          placeholder="Наприклад: Ukraine, Poland..."
          invalid={Boolean(errors?.search)}
          aria-describedby={errors?.search ? getFieldMessageId('filter-search') : undefined}
        />
      </FormField>

      <FormField label="Континент" htmlFor="filter-continent">
        <Select
          id="filter-continent"
          name="continent"
          value={values.continent}
          onChange={handleInputChange}
          options={continents.map((continent) => ({ value: continent, label: continent }))}
        />
      </FormField>

      <FormField label="Сортування" htmlFor="filter-sortBy">
        <div className="grid grid-cols-2 gap-2">
          <Select
            id="filter-sortBy"
            name="sortBy"
            value={values.sortBy}
            onChange={handleInputChange}
            options={SORT_FIELD_OPTIONS}
          />
          <Select
            id="filter-sortDirection"
            name="sortDirection"
            aria-label="Напрям сортування"
            value={values.sortDirection}
            onChange={handleInputChange}
            options={SORT_DIRECTION_OPTIONS}
          />
        </div>
      </FormField>

      <FormField label="Поріг захворюваності" htmlFor="filter-minCases">
        <Select
          id="filter-minCases"
          name="minCases"
          value={values.minCases}
          onChange={handleInputChange}
          options={MIN_CASES_OPTIONS}
        />
      </FormField>
    </FilterPanel>
  );
};

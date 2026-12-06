import { useEffect } from 'react';
import { Counter, FilteredList, FilterForm, Toggle, EpidemicChart } from '../components/widgets';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchCountriesThunk,
  selectCountries,
  selectFilters,
  selectKpiCards,
  selectOnlyFavorites,
} from '../store/slices/dashboardSlice';
import type { MetricType } from '../types/dashboard';
import { Heading, StatCard } from '../ui';
import type { StatValueTone } from '../ui';

// Domain meaning of a metric lives in the app; the design system only knows neutral tones.
const metricValueTone: Record<MetricType, StatValueTone> = {
  cases: 'default',
  recovered: 'success',
  deaths: 'danger',
  active: 'primary',
};

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const countries = useAppSelector(selectCountries);
  const kpiCards = useAppSelector(selectKpiCards);
  const filters = useAppSelector(selectFilters);
  const onlyFavorites = useAppSelector(selectOnlyFavorites);

  useEffect(() => {
    if (countries.length === 0) {
      const promise = dispatch(fetchCountriesThunk());
      return () => {
        promise.abort();
      };
    }
  }, [dispatch, countries.length]);

  const isFiltered =
    filters.continent !== 'Всі' ||
    filters.minCases > 0 ||
    filters.search.trim() !== '' ||
    onlyFavorites;

  return (
    <>
      <section>
        <Heading level={2} className="mb-3">
          {isFiltered ? 'Показники за поточною вибіркою' : 'Глобальні показники'}
        </Heading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((kpi) => (
            <StatCard
              key={kpi.id}
              label={kpi.title}
              value={kpi.value}
              valueTone={metricValueTone[kpi.type]}
              caption={kpi.change}
              captionTone={kpi.isPositive ? 'success' : 'danger'}
            />
          ))}
        </div>
      </section>

      <section>
        <FilterForm />
      </section>

      <section>
        <Heading level={2} className="mb-3">
          Візуалізація розподілу показників
        </Heading>
        <EpidemicChart />
      </section>

      <section>
        <Heading level={2} className="mb-3">
          Деталізація за регіонами
        </Heading>
        <FilteredList />
      </section>

      <section>
        <Heading level={2} className="mb-3">
          Параметри аналітики
        </Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Counter
            title="Період історичної динаміки"
            initialValue={14}
            step={7}
            unit="днів"
            min={7}
            max={90}
          />
          <Toggle label="Формат числових даних" optionA="Абсолютні значення" optionB="На 1 млн населення" />
        </div>
      </section>
    </>
  );
}

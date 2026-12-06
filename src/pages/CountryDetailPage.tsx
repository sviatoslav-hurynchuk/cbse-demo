import { useCallback, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { fetchCountryDetails } from '../services/diseaseApi';
import { useFetch } from '../hooks/useFetch';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectFavorites, toggleFavorite } from '../store/slices/dashboardSlice';
import {
  Badge,
  Button,
  Card,
  Heading,
  Panel,
  Stat,
  StatCard,
  StateMessage,
  Text,
  Thumbnail,
  buttonClassName,
  textLinkClassName,
} from '../ui';

// The API returns signed decimal degrees; the hemisphere letter carries the sign instead.
const formatCoordinate = (value: number, positiveHemisphere: string, negativeHemisphere: string) =>
  `${Math.abs(value).toFixed(1)}°${value < 0 ? negativeHemisphere : positiveHemisphere}`;

export function CountryDetailPage() {
  const { code } = useParams<{ code: string }>();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);

  const fetcher = useCallback(async (signal?: AbortSignal) => {
    if (!code) {
      throw new Error('Код країни не вказано в маршруті');
    }
    return fetchCountryDetails(code, signal);
  }, [code]);

  const { data: country, loading, error, refetch } = useFetch(fetcher);
  const isFavorite = country ? favorites.includes(country.id) : false;

  useEffect(() => {
    if (country) {
      document.title = `${country.country} · disease.sh`;
    } else {
      document.title = 'Деталі країни · disease.sh';
    }
    return () => {
      document.title = 'disease.sh dashboard';
    };
  }, [country]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className={textLinkClassName('primary')}>
          ← Назад до дашборду
        </Link>

        {country && (
          <Button
            variant={isFavorite ? 'primary' : 'outline'}
            size="sm"
            aria-pressed={isFavorite}
            onClick={() => dispatch(toggleFavorite(country.id))}
          >
            <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
            {isFavorite ? 'В обраному' : 'Додати в обране'}
          </Button>
        )}
      </div>

      {loading && (
        <Card padding="none">
          <StateMessage variant="loading" description={`Завантаження розширеної аналітики для ${code}...`} />
        </Card>
      )}

      {!loading && (error || !country) && (
        <Card padding="none">
          <StateMessage
            variant="error"
            title="Країну не знайдено (404)"
            description={
              error ?? `Запит для ідентифікатора "${code}" не повернув результатів у базі даних disease.sh.`
            }
            action={
              <>
                <Link to="/" className={buttonClassName({ variant: 'primary' })}>
                  ← Повернутися до списку
                </Link>
                <Button variant="outline" onClick={refetch}>
                  Спробувати знову
                </Button>
              </>
            }
          />
        </Card>
      )}

      {!loading && !error && country && (
        <div className="space-y-6">
          <Card padding="lg" className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {country.flag && <Thumbnail src={country.flag} alt={`Прапор: ${country.country}`} size="lg" />}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Heading level={2} size="lg">
                    {country.country}
                  </Heading>
                  {country.iso2 && (
                    <Badge tone="primary" mono>
                      {country.iso2}
                    </Badge>
                  )}
                  {country.iso3 && <Badge mono>{country.iso3}</Badge>}
                </div>
                <Text tone="muted" className="mt-0.5">
                  Регіон:{' '}
                  <Text as="span" weight="medium">
                    {country.continent}
                  </Text>
                  {country.lat !== undefined && country.long !== undefined && (
                    <Text as="span" size="xs" tone="subtle" className="ml-3">
                      Координати: {formatCoordinate(country.lat, 'N', 'S')}, {formatCoordinate(country.long, 'E', 'W')}
                    </Text>
                  )}
                </Text>
              </div>
            </div>

            <Stat
              label="Населення"
              value={country.population ? country.population.toLocaleString() : 'Невідомо'}
              className="sm:text-right"
            />
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Усього випадків"
              value={country.cases.toLocaleString()}
              caption={`+${country.todayCases.toLocaleString()} нових за добу`}
              captionTone="warning"
            />
            <StatCard
              label="Одужало"
              value={country.recovered.toLocaleString()}
              valueTone="success"
              caption={`+${country.todayRecovered.toLocaleString()} за добу`}
              captionTone="success"
            />
            <StatCard
              label="Летальні випадки"
              value={country.deaths.toLocaleString()}
              valueTone="danger"
              caption={`+${country.todayDeaths.toLocaleString()} за добу`}
              captionTone="danger"
            />
            <StatCard
              label="Активні / Критичні"
              value={country.active.toLocaleString()}
              valueTone="primary"
              caption={
                <>
                  Критичних:{' '}
                  <Text as="span" size="xs" tone="danger" weight="semibold">
                    {country.critical.toLocaleString()}
                  </Text>
                </>
              }
            />
          </div>

          <Panel title="Розширена статистика тестування та відносні показники">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                variant="muted"
                size="sm"
                label="Проведено тестів"
                value={country.tests ? country.tests.toLocaleString() : 'Немає даних'}
              />
              <StatCard
                variant="muted"
                size="sm"
                label="Тестів на 1 млн населення"
                value={country.testsPerOneMillion ? country.testsPerOneMillion.toLocaleString() : '0'}
              />
              <StatCard
                variant="muted"
                size="sm"
                label="Випадків на 1 млн"
                valueTone="warning"
                value={country.casesPerOneMillion ? country.casesPerOneMillion.toLocaleString() : '0'}
              />
              <StatCard
                variant="muted"
                size="sm"
                label="Смертей на 1 млн"
                valueTone="danger"
                value={country.deathsPerOneMillion ? country.deathsPerOneMillion.toLocaleString() : '0'}
              />
            </div>
          </Panel>
        </div>
      )}
    </div>
  );
}

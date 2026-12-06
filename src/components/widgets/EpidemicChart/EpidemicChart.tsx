import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import type { EpidemicChartProps } from './types';
import type { ChartType } from '../../../store/slices/dashboardSlice';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  selectChartData,
  selectChartType,
  selectIsLoading,
  setChartType,
} from '../../../store/slices/dashboardSlice';
import { Panel, SegmentedControl, StateMessage } from '../../../ui';

const CHART_TYPE_OPTIONS = [
  { value: 'grouped', label: 'Grouped' },
  { value: 'stacked', label: 'Stacked' },
] as const;

// SVG presentation attributes and inline styles resolve CSS variables at paint time, so the chart
// follows the light/dark token values without reading the theme from Redux.
const SERIES_COLORS = {
  cases: 'var(--color-chart-1)',
  recovered: 'var(--color-chart-2)',
  active: 'var(--color-chart-3)',
  deaths: 'var(--color-chart-4)',
} as const;

const AXIS_TICK = { fill: 'var(--color-chart-axis)', fontSize: 'var(--text-xs)' };

const TOOLTIP_STYLE = {
  backgroundColor: 'var(--color-surface)',
  borderColor: 'var(--color-border)',
  borderRadius: 'var(--radius-control)',
  boxShadow: 'var(--shadow-popover)',
  color: 'var(--color-fg)',
  fontSize: 'var(--text-sm)',
};

// Recharts lays out SVG geometry in plain pixel numbers; these are chart layout, not design tokens.
const CHART_MARGIN = { top: 10, right: 10, left: 0, bottom: 25 };
const BAR_TOP_RADIUS: [number, number, number, number] = [4, 4, 0, 0];

const formatYAxis = (val: number): string => {
  if (val >= 1_000_000) {
    return `${(val / 1_000_000).toFixed(1)}M`;
  }
  if (val >= 1_000) {
    return `${(val / 1_000).toFixed(0)}k`;
  }
  return val.toString();
};

export const EpidemicChart = ({
  title = 'Recharts',
  data: propData,
  chartType: propChartType,
  onChartTypeChange: propOnChartTypeChange,
  isLoading: propIsLoading,
}: Partial<EpidemicChartProps> = {}) => {
  const dispatch = useAppDispatch();

  const reduxData = useAppSelector(selectChartData);
  const reduxChartType = useAppSelector(selectChartType);
  const reduxIsLoading = useAppSelector(selectIsLoading);

  const data = propData ?? reduxData;
  const currentChartType = propChartType ?? reduxChartType;
  const isLoading = propIsLoading ?? reduxIsLoading;

  const handleChartTypeChange = (type: ChartType) => {
    if (propOnChartTypeChange) {
      propOnChartTypeChange(type);
    } else {
      dispatch(setChartType(type));
    }
  };

  return (
    <Panel
      title={title}
      actions={
        <SegmentedControl
          aria-label="Тип графіка"
          options={CHART_TYPE_OPTIONS}
          value={currentChartType}
          onChange={handleChartTypeChange}
        />
      }
    >
      {isLoading && (
        <StateMessage variant="loading" description="Оновлення графічних показників..." className="h-80" />
      )}

      {!isLoading && data.length === 0 && (
        <StateMessage
          variant="empty"
          description="Немає даних для побудови графіка за вибраними фільтрами"
          className="h-80"
        />
      )}

      {!isLoading && data.length > 0 && (
        <div className="w-full h-80 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={CHART_MARGIN}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-chart-grid)" />
              <XAxis dataKey="name" tick={AXIS_TICK} angle={-20} textAnchor="end" height={45} />
              <YAxis tick={AXIS_TICK} tickFormatter={formatYAxis} />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                itemStyle={{ color: 'var(--color-fg)' }}
                cursor={{ fill: 'var(--color-surface-hover)' }}
                formatter={(value: unknown, name: unknown) => [
                  typeof value === 'number' ? value.toLocaleString() : String(value ?? ''),
                  String(name ?? ''),
                ]}
              />
              <Legend wrapperStyle={{ paddingTop: 'calc(var(--spacing) * 2.5)', fontSize: 'var(--text-xs)' }} />

              {currentChartType === 'grouped' ? (
                <>
                  <Bar dataKey="cases" name="Усього випадків" fill={SERIES_COLORS.cases} radius={BAR_TOP_RADIUS} />
                  <Bar dataKey="recovered" name="Одужало" fill={SERIES_COLORS.recovered} radius={BAR_TOP_RADIUS} />
                  <Bar dataKey="deaths" name="Смерті" fill={SERIES_COLORS.deaths} radius={BAR_TOP_RADIUS} />
                </>
              ) : (
                <>
                  <Bar dataKey="recovered" name="Одужало" stackId="epidemic" fill={SERIES_COLORS.recovered} />
                  <Bar dataKey="active" name="Активні" stackId="epidemic" fill={SERIES_COLORS.active} />
                  <Bar
                    dataKey="deaths"
                    name="Смерті"
                    stackId="epidemic"
                    fill={SERIES_COLORS.deaths}
                    radius={BAR_TOP_RADIUS}
                  />
                </>
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
};

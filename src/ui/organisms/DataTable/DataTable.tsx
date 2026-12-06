import type { MouseEvent, ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type SortDirection = 'asc' | 'desc';
type ColumnAlign = 'left' | 'center' | 'right';

export interface DataTableColumn<T, K extends string = string> {
  id: string;
  header: ReactNode;
  render: (row: T) => ReactNode;
  align?: ColumnAlign;
  /** Presence makes the header a sort button; the value is what `onSortChange` receives. */
  sortKey?: K;
  width?: 'auto' | 'narrow';
}

export interface DataTableSort<K extends string> {
  key: K;
  direction: SortDirection;
}

export interface DataTableProps<T, K extends string = string> {
  columns: readonly DataTableColumn<T, K>[];
  rows: readonly T[];
  getRowKey: (row: T) => string;
  /** Accessible name of the table, rendered as a visually hidden <caption>. */
  caption: string;
  sort?: DataTableSort<K>;
  onSortChange?: (key: K) => void;
  /**
   * Mouse convenience only: keyboard users reach the same target through a link inside a cell.
   * Clicks that start on an interactive element inside the row (link, button, form control,
   * [role="button"]) are ignored, so cells never need `stopPropagation()`.
   */
  onRowClick?: (row: T) => void;
  emptyMessage?: ReactNode;
}

const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, label, [role="button"]';

const alignClasses: Record<ColumnAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const SortIndicator = ({ isActive, direction }: { isActive: boolean; direction?: SortDirection }) => (
  <span aria-hidden="true" className={cx('text-xs', isActive ? 'text-primary-fg font-bold' : 'text-fg-subtle')}>
    {isActive ? (direction === 'asc' ? '▲' : '▼') : '↕'}
  </span>
);

export const DataTable = <T, K extends string = string>({
  columns,
  rows,
  getRowKey,
  caption,
  sort,
  onSortChange,
  onRowClick,
  emptyMessage = 'Немає даних',
}: DataTableProps<T, K>) => {
  const handleRowClick = (event: MouseEvent<HTMLTableRowElement>, row: T) => {
    const interactive = (event.target as Element).closest(INTERACTIVE_SELECTOR);
    if (interactive && event.currentTarget.contains(interactive)) {
      return;
    }
    onRowClick?.(row);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border">
            {columns.map((column) => {
              const { sortKey } = column;
              const isSorted = sortKey !== undefined && sort?.key === sortKey;
              let ariaSort: 'ascending' | 'descending' | 'none' | undefined;
              if (sortKey !== undefined) {
                ariaSort = isSorted ? (sort?.direction === 'asc' ? 'ascending' : 'descending') : 'none';
              }

              return (
                <th
                  key={column.id}
                  scope="col"
                  aria-sort={ariaSort}
                  className={cx(
                    'py-3 text-xs font-semibold uppercase tracking-wider text-fg-muted',
                    alignClasses[column.align ?? 'left'],
                    column.width === 'narrow' ? 'w-12 px-3' : 'px-4',
                  )}
                >
                  {sortKey !== undefined && onSortChange ? (
                    <button
                      type="button"
                      onClick={() => onSortChange(sortKey)}
                      className="inline-flex items-center gap-1 uppercase tracking-wider font-semibold cursor-pointer rounded-control hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {column.header}
                      <SortIndicator isActive={isSorted} direction={sort?.direction} />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-sm text-fg">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-6 text-center text-fg-subtle">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={getRowKey(row)}
                onClick={onRowClick ? (event) => handleRowClick(event, row) : undefined}
                className={cx('transition-colors', onRowClick && 'cursor-pointer hover:bg-surface-hover')}
              >
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cx(
                      'py-3',
                      alignClasses[column.align ?? 'left'],
                      column.width === 'narrow' ? 'px-3' : 'px-4',
                    )}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

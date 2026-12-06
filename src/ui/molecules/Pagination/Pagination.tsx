import { cx } from '../../lib/cx';
import { Button } from '../../atoms/Button/Button';
import { Text } from '../../atoms/Typography/Text';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  className,
}: PaginationProps) => {
  if (totalItems === 0) {
    return null;
  }

  const rangeStart = (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, totalItems);

  return (
    <nav
      aria-label="Пагінація"
      className={cx('flex flex-col sm:flex-row items-center justify-between gap-3', className)}
    >
      <Text size="xs" tone="muted">
        Показано{' '}
        <Text as="span" size="xs" weight="semibold">
          {rangeStart}–{rangeEnd}
        </Text>{' '}
        з{' '}
        <Text as="span" size="xs" weight="semibold">
          {totalItems}
        </Text>
      </Text>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          ← Назад
        </Button>
        <Text as="span" size="xs" weight="medium" tone="muted" className="px-2">
          {currentPage} / {totalPages}
        </Text>
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Вперед →
        </Button>
      </div>
    </nav>
  );
};

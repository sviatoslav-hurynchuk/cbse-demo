import { Link } from 'react-router';
import { Badge, Heading, Text, buttonClassName } from '../ui';

export function NotFoundPage() {
  return (
    <div className="py-16 max-w-md mx-auto flex flex-col items-center gap-4 text-center">
      <Badge tone="primary" mono>
        404
      </Badge>
      <Heading level={2} size="lg">
        Сторінку не знайдено
      </Heading>
      <Text tone="muted">Шлях, який ви намагаєтеся відкрити, не існує або був переміщений.</Text>
      <Link to="/" className={buttonClassName({ variant: 'primary', className: 'mt-2' })}>
        Повернутися на дашборд
      </Link>
    </div>
  );
}

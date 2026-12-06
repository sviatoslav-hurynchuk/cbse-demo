import type { CounterProps } from './types';
import { useState } from 'react';
import { Button, Card, Heading, Text } from '../../../ui';

export const Counter = ({
  title = 'Період аналізу динаміки',
  initialValue = 14,
  step = 7,
  unit = 'днів',
  min = 1,
  max = 90,
}: CounterProps) => {
  const [count, setCount] = useState(initialValue);

  function handleDecrease() {
    setCount((prev) => prev - step);
  }

  function handleIncrease() {
    setCount((prev) => prev + step);
  }

  function handleReset() {
    setCount(initialValue);
  }

  return (
    <Card>
      <Heading level={3} size="sm">
        {title}
      </Heading>
      <p className="my-3 text-3xl font-bold text-fg">
        {count}{' '}
        <Text as="span" size="base" tone="muted">
          {unit}
        </Text>
      </p>
      <Text size="xs" tone="subtle">
        Крок: ±{step} {unit} (діапазон: {min}–{max})
      </Text>
      <div className="flex flex-wrap gap-2 mt-4">
        <Button variant="secondary" onClick={handleDecrease} disabled={count <= min}>
          − {step} {unit}
        </Button>
        <Button variant="primary" onClick={handleIncrease} disabled={count >= max}>
          + {step} {unit}
        </Button>
        <Button variant="outline" onClick={handleReset} disabled={count === initialValue}>
          Скинути
        </Button>
      </div>
    </Card>
  );
};

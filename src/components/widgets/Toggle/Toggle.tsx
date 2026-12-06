import type { ToggleProps } from './types';
import { useState } from 'react';
import { Card, Heading, SegmentedControl, Text } from '../../../ui';

type ToggleOption = 'a' | 'b';

export const Toggle = ({
  label = 'Режим відображення показників',
  optionA = 'Загальна кількість',
  optionB = 'На 1 млн населення',
  initialActive = false,
}: ToggleProps) => {
  const [selected, setSelected] = useState<ToggleOption>(initialActive ? 'b' : 'a');

  return (
    <Card>
      <Heading level={3} size="sm">
        {label}
      </Heading>
      <SegmentedControl
        className="mt-3"
        aria-label={label}
        options={[
          { value: 'a', label: optionA },
          { value: 'b', label: optionB },
        ]}
        value={selected}
        onChange={setSelected}
      />
      <Card variant="muted" padding="sm" className="mt-3">
        <Text size="xs" tone="muted">
          {selected === 'b'
            ? 'відносні показники (розраховано на 1,000,000 населення).'
            : 'точні абсолютні значення за весь час спостережень.'}
        </Text>
      </Card>
    </Card>
  );
};

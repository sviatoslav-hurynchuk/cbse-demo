import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleTheme } from '../../store/slices/themeSlice';
import { AppHeader, Badge, Button } from '../../ui';

export interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export const Header = ({ title = 'disease.sh dashboard', subtitle = 'Lab06' }: HeaderProps) => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.theme);

  return (
    <AppHeader
      title={title}
      badge={
        <Badge tone="primary" mono>
          {subtitle}
        </Badge>
      }
      actions={
        <Button variant="outline" size="sm" onClick={() => dispatch(toggleTheme())} aria-label="Перемкнути тему">
          {theme === 'dark' ? 'Світла тема' : 'Темна тема'}
        </Button>
      }
    />
  );
};

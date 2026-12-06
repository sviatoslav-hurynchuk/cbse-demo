import type { ReactNode } from 'react';
import { Outlet } from 'react-router';
import { Header } from './Header';

export interface DashboardLayoutProps {
  title?: string;
  subtitle?: string;
  children?: ReactNode;
}

export const DashboardLayout = ({
  title = 'disease.sh dashboard',
  subtitle = 'Lab06',
  children,
}: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-fg font-sans transition-colors">
      <Header title={title} subtitle={subtitle} />
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 space-y-6">
        {children ?? <Outlet />}
      </main>
    </div>
  );
};

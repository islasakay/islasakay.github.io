import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Breadcrumbs from './Breadcrumbs';
import { LoadingIndicator } from './LoadingIndicator';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

const Layout = ({ children, className }: LayoutProps) => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <LoadingIndicator />
      <Sidebar />
      <main className={cn("flex-1 overflow-auto")}>
        <div className={cn("p-6 lg:ml-0", className)}>
          <Breadcrumbs />
          <div className="animate-fadeIn">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
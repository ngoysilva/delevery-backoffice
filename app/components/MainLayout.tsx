'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar, { DRAWER_WIDTH } from './Sidebar';
import Navbar from './Navbar';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  if (!mounted) {
    return <div className="min-h-screen bg-gray-50" suppressHydrationWarning />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Navbar - Mobile */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleDrawerToggle}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Menu"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
            <div className="w-10" />
          </div>
        </div>
      </div>
      {/* Navbar - Desktop */}
      <div className="hidden md:block">
        <Navbar drawerWidth={DRAWER_WIDTH} />
      </div>
      {/* Sidebar */}
      <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />
      {/* Main Content */}
      <main className={`flex-1 ${pathname === '/support' ? 'px-0 pt-[50px]' : 'px-3 pt-[65px]'}`}>
        <div className="md:ml-[280px]">
          {children}
        </div>
      </main>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MainLayout from '../components/MainLayout';
import {
  Home,
  List,
  Users,
  Shield,
  UserCheck,
  History,
  DollarSign,
  Forward,
  Zap,
  Wrench,
  Radio,
  GitBranch,
  Settings as SettingsIcon,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path: string;
  hasSubmenu?: boolean;
  submenu?: MenuItem[];
}

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['login-history', 'gprs-sms']);

  const toggleSubmenu = (menuId: string) => {
    setExpandedMenus(prev =>
      prev.includes(menuId)
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const menuItems: MenuItem[] = [
    {
      id: 'reseller-overview',
      label: 'Roles',
      icon: Home,
      path: '/settings',
    },
    {
      id: 'client-list',
      label: 'Permissions',
      icon: List,
      path: '/settings/permissions',
    }
  ];

  return (
    <MainLayout>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar Menu */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          {/* Header avec dropdown */}
          <div className="p-4 border-b border-gray-200">
            <button className="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl text-blue-600 font-semibold text-lg flex items-center justify-between hover:bg-blue-50 transition-all">
              <span>Asyst Resources.</span>
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              const isExpanded = expandedMenus.includes(item.id);

              return (
                <div key={item.id}>
                  {item.hasSubmenu ? (
                    <button
                      onClick={() => toggleSubmenu(item.id)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                        isActive
                          ? 'bg-gray-200 text-gray-900 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-gray-500" />
                        <span className="text-base">{item.label}</span>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  ) : (
                    <Link
                      href={item.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? 'bg-gray-200 text-gray-900 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5 text-gray-500" />
                      <span className="text-base">{item.label}</span>
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </MainLayout>
  );
}

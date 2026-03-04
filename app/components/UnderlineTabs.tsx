'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface UnderlineTab {
  id: number;
  label: string;
  icon?: LucideIcon;
  badge?: number | string;
}

interface UnderlineTabsProps {
  tabs: UnderlineTab[];
  activeTab: number;
  onTabChange: (tabIndex: number) => void;
}

export const UnderlineTabs: React.FC<UnderlineTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="flex gap-4">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center  gap-3 px-10 py-3 font-bold text-base tracking-wider transition-all
              ${
                isActive
                  ? 'bg-white text-gray-800'
                  : 'bg-transparent text-gray-500'
              }
            `}
          >
            {Icon && (
              <Icon 
                className={`w-7 h-7 ${isActive ? 'text-red-500' : 'text-red-400'}`} 
                strokeWidth={2.5} 
              />
            )}
            <span className='text-xs'>{tab.label}</span>
            <div className='bg-red-500'>
            </div>
          </button>
        );
      })}
    </div>
  );
};

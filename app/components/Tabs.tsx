'use client';

import React, { useState, ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

export interface Tab {
  id: string;
  label: string;
  icon?: LucideIcon;
  content?: ReactNode;
  badge?: number | string;
}

interface TabsProps {
  tabs: Tab[];
  defaultActiveTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
  renderContent?: (activeTab: string) => ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultActiveTab,
  onTabChange,
  className = '',
  renderContent,
}) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || tabs[0]?.id);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Tabs Container */}
      <div className="w-full border-b border-gray-300">
        <div className="flex justify-evenly gap-0 w-full">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`
                  flex items-center gap-3 px-8 py-3 font-bold text-base tracking-wider transition-all border-b-2
                  ${
                    isActive
                      ? 'bg-[#3356c111] text-gray-900 border-primary'
                      : 'bg-transparent text-gray-500 border-transparent hover:bg-gray-50'
                  }
                `}
              >
                {Icon && (
                  <Icon 
                    className={`w-4 h-4 ${isActive ? 'text-gray-900' : 'text-gray-500'}`} 
                    strokeWidth={2.5} 
                  />
                )}
                <span className='text-xs whitespace-nowrap'>{tab.label}</span>
                {tab.badge !== undefined && tab.badge !== 0 && (
                  <span className="ml-2 inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-bold text-white bg-primary rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
          {/* Espace flexible pour étendre jusqu'à la fin */}
          <div className="flex-1 border-b-2 border-transparent"></div>
        </div>
      </div>

      {/* Content Area */}
      <div className="mt-0 w-full">
        <div className="bg-white p-0">
          {renderContent ? (
            renderContent(activeTab)
          ) : (
            <>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                {tabs.find(t => t.id === activeTab)?.label} Content
              </h2>
              <p className="text-gray-600">
                {tabs.find(t => t.id === activeTab)?.content || 
                  `This is the content area for the ${tabs.find(t => t.id === activeTab)?.label.toLowerCase()} tab.`}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

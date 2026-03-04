'use client';

import React from 'react';
import { MainLayout, Tabs } from '../components';
import { Plane, Calendar, Gift, Coffee, Settings } from 'lucide-react';

export default function Page() {
  const tabs = [
    { id: 'airline', label: 'AIRLINE', icon: Plane },
    { id: 'schedule', label: 'SCHEDULE', icon: Calendar },
    { id: 'deals', label: 'DEALS', icon: Gift },
  ];

  return (
    <MainLayout>
      <Tabs 
        tabs={tabs} 
        defaultActiveTab="schedule"
        onTabChange={(tabId) => console.log('Active tab:', tabId)}
      />
    </MainLayout>
  );
}

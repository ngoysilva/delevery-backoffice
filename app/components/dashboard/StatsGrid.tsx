'use client';

import { StatCard } from '@/app/types';
import { 
  Eye, 
  FileText, 
  Music, 
  Share2, 
  Wifi, 
  MessageSquare, 
  RotateCcw, 
  ShoppingCart 
} from 'lucide-react';

interface StatsGridProps {
  stats: StatCard[];
}

const iconMap: Record<string, any> = {
  eye: Eye,
  music: Music,
  share2: Share2,
  wifi: Wifi,
  fileText: FileText,
  messageSquare: MessageSquare,
  rotateCcw: RotateCcw,
  shoppingCart: ShoppingCart,
};

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = iconMap[stat.icon];
        const isFirstRow = index < 4;
        const isFirstCol = index % 4 === 0;
        
        return (
          <div
            key={stat.id}
            className={`bg-white p-5 ${
              isFirstRow ? 'border-b-[1px]' : ''
            } ${
              !isFirstCol ? 'border-l-[1px]' : ''
            } border-gray-100`}
          >
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-full ${stat.iconBg} flex items-center justify-center`}>
                {Icon && <Icon className={`w-5 h-5 ${stat.iconColor}`} />}
              </div>
              <div className="text-right">
                <p className="text-md font-bold text-gray-900">{stat.value}</p>
                <p className="text-[8px] text-gray-400 uppercase">{stat.label}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

'use client';

import { Cloud, TrendingUp, Sun } from 'lucide-react';

export default function WeatherCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
      {/* Weather Card 1 */}
      <div className="bg-white rounded-md p-4 shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs text-gray-600">New York, NY</p>
            <p className="text-[10px] text-gray-400">Monday 2:20 PM</p>
          </div>
          <Cloud className="w-6 h-6 text-gray-400" />
        </div>
        <div className="flex items-center gap-2">
          <p className="text-4xl font-bold text-gray-900">23°</p>
          <div className="text-[10px] text-gray-500">
            <p>°C</p>
            <p>°F</p>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-1">Partly Cloudy</p>
      </div>

      {/* Overdue Tasks */}
      <div className="bg-white rounded-md p-4 shadow-sm">
        <h3 className="text-[10px] font-semibold text-gray-500 uppercase mb-3">Overdue tasks</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-green-500" />
            <p className="text-3xl font-bold text-gray-900">4</p>
          </div>
          <div className="text-right">
            <p className="text-green-500 text-xs font-bold">15%</p>
            <p className="text-[10px] text-gray-400">Last Months</p>
          </div>
        </div>
      </div>

      {/* Weather Card 2 - Blue */}
      <div className="bg-primary rounded-md p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-4xl font-bold">19°</p>
            <p className="text-xs mt-1">Sunny</p>
          </div>
          <Sun className="w-10 h-10" />
        </div>
        <p className="text-xs">New York, NY</p>
      </div>
    </div>
  );
}

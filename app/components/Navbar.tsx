'use client';

import { Search, SlidersHorizontal, Radio, Languages, Bell, Maximize2, Settings } from 'lucide-react';

interface NavbarProps {
  drawerWidth: number;
}

export default function Navbar({ drawerWidth }: NavbarProps) {
  return (
    <nav
      className="fixed top-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-30"
      style={{
        width: `calc(100% - ${drawerWidth}px)`,
        left: `${drawerWidth}px`,
      }}
    >
      <div className="px-6 py-2">
        <div className="flex items-center justify-end gap-6">
          <div className="flex items-center gap-2">
            {/* Languages */}
            <button className="p-2 bg-blue-50 rounded-full transition-all">
              <Languages className="w-4 h-4 text-blue-600" />
            </button>

            {/* Notifications */}
            <button className="p-2 bg-blue-50 rounded-full transition-all  relative">
              <Bell className="w-4 h-4 text-yellow-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>

      <div className='bg-primary ml-5 px-1 rounded-full flex items-center justify-center'>
            <button className="w-9 h-9 rounded-full overflow-hidden  transition-all">
              <div className="w-full h-full bg-blue-50 flex items-center justify-center">
                <span className="text-gray-700 font-bold text-sm">TB</span>
              </div>
            </button>
            {/* Settings */}
            <button className="p-3 hover:bg-gray-100 rounded-full transition-all">
              <Settings className="w-4 h-4 text-gray-200" />
            </button>
          </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

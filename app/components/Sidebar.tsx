'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { FiChevronDown, FiX } from 'react-icons/fi';
import { MdDashboard, MdSettings, MdGridOn, MdRestaurant, MdList, MdLocalOffer, MdCreditCard, MdLocalShipping } from 'react-icons/md';

const DRAWER_WIDTH = 280;

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { text: 'Dashboard', icon: MdDashboard, href: '/dashboard' },
  { text: 'Catégories', icon: MdGridOn, href: '/categories' },
  { text: 'Plats', icon: MdRestaurant, href: '/foods' },
  // { text: 'Panier', icon: MdShoppingCart, href: '/cart' },
  { text: 'Commandes', icon: MdList, href: '/orders' },
  { text: 'Livreurs', icon: MdLocalShipping, href: '/livreurs' },
  { text: 'Promotions', icon: MdLocalOffer, href: '/promos' },
  { text: 'Paiements', icon: MdCreditCard, href: '/payment' },
];

function SidebarContent({ onItemClick }: { onItemClick?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMuted, setIsMuted] = useState(false);

  const handleNavigation = (href: string) => {
    router.push(href);
    if (onItemClick) onItemClick();
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#3F66E0] via-[#3558C9] to-[#2E4DAA]">
      {/* Logo */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-2xl px-6 py-4 shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#3F66E0] rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-full border-2 border-[#3F66E0]" />
            </div>
            <span className="text-xl font-bold">
              <span className="text-gray-800">YOUR</span>
              <span className="text-gray-400">LOGO</span>
            </span>
          </div>
        </div>
      </div>

      {/* Client Selector */}
      <div className="px-4 mb-6">
        <button className="w-full bg-[#5A7FE8]/30 hover:bg-[#5A7FE8]/40 rounded-xl px-4 py-3 flex items-center justify-between transition-all backdrop-blur-sm border border-white/10">
          <span className="text-white/90 font-medium text-sm tracking-wide uppercase">
            EXAMPLE CLIENT - ASYST I
          </span>
          <FiChevronDown className="w-5 h-5 text-white/70" />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <li key={item.text}>
                <button
                  onClick={() => handleNavigation(item.href)}
                  className={`
                    w-full flex cursor-pointer items-center gap-4 px-4 py-3.5 rounded-xl
                    transition-all duration-200 group
                    ${isActive 
                      ? 'bg-[#5A7FE8]/40 shadow-lg shadow-black/10 border border-white/10' 
                      : 'hover:bg-white/5'
                    }
                  `}
                >
                  <Icon 
                    className={`w-4 h-4 transition-all ${
                      isActive ? 'text-white' : 'text-white/80 group-hover:text-white'
                    }`} 
                  />
                  <span className={`text-[0.8rem] transition-all  ${
                    isActive ? 'text-white font-medium' : 'text-white/80 group-hover:text-white'
                  }`}>
                    {item.text}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer - Mute/Unmute */}
      <div className="px-4 py-3 border-t border-white/10">
        <button
          onClick={() => router.push('/setting')}
          className="w-full flex items-center cursor-pointer gap-4 px-4 py-3 hover:bg-white/5 rounded-xl transition-all"
        >
           <MdSettings className="w-4 h-4 text-white/80" />
          <span className="text-white/80 text-[0.8rem]">
         Administration
          </span>
        </button>
      </div>

      {/* Footer - User Profile */}
      <div className="px-4 pb-6 border-t border-white/10">
        <div className="flex items-center gap-3 pt-4">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
            <span className="text-white font-semibold text-lg">TB</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-base truncate">
              Josh Doe
            </p>
            <p className="text-white/70 text-sm truncate">
              joshdoe@gmail.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`
          fixed top-0 left-0 h-full z-50 transform transition-transform duration-300 ease-in-out w-
          md:hidden
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{ width: DRAWER_WIDTH }}
      >
        <div className="relative h-full">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 transition-colors z-10"
          >
            <FiX className="w-5 h-5 text-white" />
          </button>
          <SidebarContent onItemClick={onClose} />
        </div>
      </div>

      {/* Desktop Drawer */}
      <div
        className="hidden md:block fixed top-0 left-0 h-full"
        style={{ width: DRAWER_WIDTH }}
      >
        <SidebarContent />
      </div>
    </>
  );
}

export { DRAWER_WIDTH };

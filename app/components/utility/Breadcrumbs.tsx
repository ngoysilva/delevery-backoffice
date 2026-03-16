'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IoHomeOutline } from 'react-icons/io5';
import { FiChevronRight } from 'react-icons/fi';

export default function Breadcrumb() {
  const pathname = usePathname();

  // Générer les breadcrumbs à partir du pathname
  const generateBreadcrumbs = () => {
    const paths = pathname.split('/').filter(path => path);
    
    const breadcrumbs = [
      { name: 'Dashboard', href: '/dashboard' }
    ];

    let currentPath = '';
    paths.forEach((path) => {
      currentPath += `/${path}`;
      
      // Formatter le nom (capitaliser et remplacer les tirets)
      const formattedName = path
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      // Ne pas ajouter si c'est déjà dashboard
      if (path !== 'dashboard') {
        breadcrumbs.push({
          name: formattedName,
          href: currentPath
        });
      }
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();
  const currentPage = breadcrumbs[breadcrumbs.length - 1];

  return (
    <div className="mb-1 px-3 rounded-md mt-1 py-1">
      <div className="flex items-center justify-between">
        {/* Page Title */}
        <div>
          <h1 className="text-md font-bold text-gray-900">{currentPage.name}</h1>
        </div>

        {/* Breadcrumbs Navigation */}
        <nav className="flex items-center space-x-2 text-sm">
          <Link 
            href="/dashboard" 
            className="flex items-center gap-1.5 text-gray-500 hover:text-primary transition-colors"
          >
            <IoHomeOutline className="w-3 h-3" />
            <span className="font-medium text-xs">App</span>
          </Link>

          {breadcrumbs.length > 1 && (
            <>
              {breadcrumbs.slice(1).map((breadcrumb, index) => (
                <React.Fragment key={breadcrumb.href}>
                  <FiChevronRight className="w-4 h-4 text-gray-400" />
                  {index === breadcrumbs.length - 2 ? (
                    // Dernier élément (page actuelle)
                    <span className="text-primary font-semibold">
                      {breadcrumb.name}
                    </span>
                  ) : (
                    // Éléments intermédiaires
                    <Link
                      href={breadcrumb.href}
                      className="text-gray-500 hover:text-primary transition-colors font-medium"
                    >
                      {breadcrumb.name}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </>
          )}
        </nav>
      </div>
    </div>
  );
}

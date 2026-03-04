'use client';

import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T, index: number) => React.ReactNode;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchable?: boolean;
  searchPlaceholder?: string;
  selectable?: boolean;
  onSelectionChange?: (selectedRows: T[]) => void;
  onRowClick?: (row: T) => void;
  className?: string;
}

export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  searchable = false,
  searchPlaceholder = 'Rechercher...',
  selectable = false,
  onSelectionChange,
  onRowClick,
  className = '',
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Filter data based on search
  const filteredData = useMemo(() => {
    if (!searchQuery) return data;

    return data.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [data, searchQuery]);

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortColumn, sortDirection]);

  // Handle sort
  const handleSort = (columnKey: string) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnKey);
      setSortDirection('asc');
    }
  };

  // Handle row selection
  const toggleRowSelection = (index: number) => {
    const newSelection = new Set(selectedRows);
    if (newSelection.has(index)) {
      newSelection.delete(index);
    } else {
      newSelection.add(index);
    }
    setSelectedRows(newSelection);
    
    if (onSelectionChange) {
      const selected = Array.from(newSelection).map(i => sortedData[i]);
      onSelectionChange(selected);
    }
  };

  // Handle select all
  const toggleSelectAll = () => {
    if (selectedRows.size === sortedData.length) {
      setSelectedRows(new Set());
      onSelectionChange?.([]);
    } else {
      const allIndices = new Set(sortedData.map((_, i) => i));
      setSelectedRows(allIndices);
      onSelectionChange?.(sortedData);
    }
  };

  const isAllSelected = selectedRows.size === sortedData.length && sortedData.length > 0;
  const isSomeSelected = selectedRows.size > 0 && selectedRows.size < sortedData.length;

  return (
    <div className={`w-full ${className}`}>
      {/* Table Container */}
      <div className="bg-white shadow-xl overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full min-w-max">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-50/50 border-b border-gray-200">
                {selectable && (
                  <th className="w-12 px-4 py-3.5 text-left">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        ref={(input) => {
                          if (input) input.indeterminate = isSomeSelected;
                        }}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 text-primary border-gray-300 rounded transition-all
                                 focus:ring-2 focus:ring-primary/20 cursor-pointer
                                 hover:border-primary"
                      />
                    </div>
                  </th>
                )}
                {columns.map((column) => {
                  const align = column.align ?? (column.key === 'actions' ? 'center' : undefined);
                  return (
                  <th
                    key={column.key}
                    className={`px-4 py-3.5 text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider
                              ${column.sortable ? 'cursor-pointer hover:bg-gray-100/80 select-none transition-colors' : ''}
                              ${column.width ? column.width : ''}`}
                    onClick={() => column.sortable && handleSort(column.key)}
                  >
                    <div className={`flex items-center gap-2 ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : ''}`}>
                      <span className="font-bold">{column.header}</span>
                      {column.sortable && (
                        <div className="flex flex-col">
                          <ChevronUp 
                            className={`w-3 h-3 -mb-1 transition-all ${
                              sortColumn === column.key && sortDirection === 'asc'
                                ? 'text-primary scale-110' 
                                : 'text-gray-300'
                            }`}
                          />
                          <ChevronDown 
                            className={`w-3 h-3 transition-all ${
                              sortColumn === column.key && sortDirection === 'desc'
                                ? 'text-primary scale-110' 
                                : 'text-gray-300'
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  </th>
                );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedData.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    className="px-4 py-12 text-center"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                        <Search className="w-8 h-8 text-gray-300" />
                      </div>
                      <p className="text-sm font-medium text-gray-900">Aucune donnée disponible</p>
                      <p className="text-xs text-gray-500 mt-1">Essayez de modifier vos critères de recherche</p>
                    </div>
                  </td>
                </tr>
              ) : (
                sortedData.map((row, index) => (
                  <tr
                    key={index}
                    onClick={() => onRowClick?.(row)}
                    className={`
                      group transition-all duration-150
                      ${onRowClick ? 'cursor-pointer' : ''}
                      ${selectedRows.has(index) 
                        ? 'bg-gradient-to-r from-primary/5 to-primary/10 border-l-2 border-l-primary' 
                        : 'bg-white hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent'
                      }
                    `}
                  >
                    {selectable && (
                      <td className="w-12 px-4 py-3.5">
                        <div className="flex items-center justify-center">
                          <input
                            type="checkbox"
                            checked={selectedRows.has(index)}
                            onChange={() => toggleRowSelection(index)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-4 h-4 text-primary border-gray-300 rounded transition-all
                                     focus:ring-2 focus:ring-primary/20 cursor-pointer
                                     hover:border-primary"
                          />
                        </div>
                      </td>
                    )}
                    {columns.map((column) => {
                      const align = column.align ?? (column.key === 'actions' ? 'center' : undefined);
                      return (
                      <td 
                        key={column.key} 
                        className={`px-4 py-3.5 text-xs text-gray-700 font-medium whitespace-nowrap
                                  ${align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left'}`}
                      >
                        {column.render ? column.render(row, index) : row[column.key]}
                      </td>
                    );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer with count */}
        {sortedData.length > 0 && (
          <div className="px-6 py-3 bg-gradient-to-r from-gray-50 to-gray-50/50 border-t border-gray-200">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span className="font-medium">
                {selectedRows.size > 0 && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold mr-3">
                    {selectedRows.size} sélectionné{selectedRows.size > 1 ? 's' : ''}
                  </span>
                )}
                Total: <span className="font-bold text-gray-900">{sortedData.length}</span> {sortedData.length > 1 ? 'résultats' : 'résultat'}
              </span>
              {searchQuery && (
                <span className="text-gray-500">
                  Filtré de <span className="font-semibold text-gray-700">{data.length}</span>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Status Badge Component - Version Magnifique
export function StatusBadge({ 
  status, 
  variant = 'default' 
}: { 
  status: string; 
  variant?: 'success' | 'warning' | 'danger' | 'default' 
}) {
  const variants = {
    success: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30',
    warning: 'bg-gradient-to-r from-amber-400 to-yellow-400 text-gray-900 shadow-lg shadow-amber-400/30',
    danger: 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg shadow-red-500/30',
    default: 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 shadow-sm',
  };

  return (
    <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide
                    ${variants[variant]} transition-all hover:scale-105`}>
      {status}
    </span>
  );
}

// Action Buttons Component - Version Magnifique
export function ActionButtons({ 
  onItemClick, 
  onActionsClick 
}: { 
  onItemClick?: () => void; 
  onActionsClick?: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onItemClick?.();
        }}
        className="px-4 py-1.5 border-2 border-gray-200 text-gray-700 text-[11px] font-semibold rounded-lg
                 hover:border-primary hover:text-primary hover:bg-primary/5
                 active:scale-95 transition-all duration-150 shadow-sm hover:shadow"
      >
        Item
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onActionsClick?.();
        }}
        className="px-4 py-1.5 bg-gradient-to-r from-primary to-primary/90 text-white text-[11px] font-semibold rounded-lg
                 hover:from-primary/90 hover:to-primary hover:shadow-lg hover:shadow-primary/30
                 active:scale-95 transition-all duration-150 shadow-md"
      >
        Actions
      </button>
    </div>
  );
}

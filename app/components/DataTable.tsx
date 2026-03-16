'use client';

import { useState } from 'react';
import { FiSearch, FiChevronDown, FiChevronUp, FiTrash2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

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
  selectable?: boolean;
  paginated?: boolean;
  defaultPageSize?: number;
  showRowNumbers?: boolean;
  onSelectionChange?: (selectedRows: T[]) => void;
  onBulkDelete?: (selectedRows: T[]) => void;
  onRowClick?: (row: T) => void;
  className?: string;
  rowKey?: (row: T) => string;
}

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50, 100];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  selectable = false,
  paginated = true,
  defaultPageSize = 10,
  showRowNumbers = false,
  onSelectionChange,
  onBulkDelete,
  onRowClick,
  className = '',
  rowKey,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const getId = (row: T): string => rowKey ? rowKey(row) : (row._id ?? row.id ?? '');

  // --- Filter ---
  const filteredData = searchQuery
    ? data.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : data;

  // --- Sort ---
  const sortedData = sortColumn
    ? [...filteredData].sort((a, b) => {
        const aVal = a[sortColumn];
        const bVal = b[sortColumn];
        if (aVal == null && bVal == null) return 0;
        if (aVal == null) return 1;
        if (bVal == null) return -1;
        const aStr = typeof aVal === 'string' ? aVal.toLowerCase() : aVal;
        const bStr = typeof bVal === 'string' ? (bVal as string).toLowerCase() : bVal;
        if (aStr < bStr) return sortDirection === 'asc' ? -1 : 1;
        if (aStr > bStr) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      })
    : filteredData;

  // --- Pagination ---
  const totalPages = paginated ? Math.max(1, Math.ceil(sortedData.length / pageSize)) : 1;
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = paginated
    ? sortedData.slice((safePage - 1) * pageSize, safePage * pageSize)
    : sortedData;
  const startIndex = paginated ? (safePage - 1) * pageSize : 0;

  // --- Selection ---
  const selectedCount = paginatedData.filter((row) => selectedIds.has(getId(row))).length;
  const allPageSelected = paginatedData.length > 0 && selectedCount === paginatedData.length;
  const somePageSelected = selectedCount > 0 && !allPageSelected;
  const totalSelected = sortedData.filter((row) => selectedIds.has(getId(row))).length;

  const toggleRowSelection = (row: T) => {
    const id = getId(row);
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedIds(next);
    onSelectionChange?.(sortedData.filter((r) => next.has(getId(r))));
  };

  const toggleSelectPage = () => {
    const next = new Set(selectedIds);
    if (allPageSelected) {
      paginatedData.forEach((r) => next.delete(getId(r)));
    } else {
      paginatedData.forEach((r) => next.add(getId(r)));
    }
    setSelectedIds(next);
    onSelectionChange?.(sortedData.filter((r) => next.has(getId(r))));
  };

  const selectAll = () => {
    const allIds = new Set(sortedData.map((r) => getId(r)));
    setSelectedIds(allIds);
    onSelectionChange?.(sortedData);
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
    onSelectionChange?.([]);
  };

  // --- Sort ---
  const handleSort = (key: string) => {
    if (sortColumn === key) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(key);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  // --- Page numbers ---
  const getPageNumbers = () => {
    const pages: (number | '...')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push('...');
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safePage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const colSpan = columns.length + (selectable ? 1 : 0) + (showRowNumbers ? 1 : 0);

  return (
    <div className={`w-full ${className}`}>
      <div className="bg-white overflow-hidden border border-gray-100 rounded-lg">

        {/* ========== SELECTION BAR (visible only when items selected) ========== */}
        {selectable && totalSelected > 0 && (
          <div className="px-4 py-2.5 border-b border-blue-100 bg-blue-50/50 flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center px-2.5 py-1 rounded-xl bg-blue-100 text-blue-700 text-[11px] font-semibold">
              {totalSelected} sélectionné{totalSelected > 1 ? 's' : ''}
            </span>
            {totalSelected < sortedData.length && (
              <button onClick={selectAll} className="text-[11px] text-blue-600 hover:underline cursor-pointer">
                Tout sélectionner ({sortedData.length})
              </button>
            )}
            <button onClick={clearSelection} className="text-[11px] text-gray-500 hover:underline cursor-pointer">
              Désélectionner
            </button>
            {onBulkDelete && (
              <button
                onClick={() => {
                  const selected = sortedData.filter((r) => selectedIds.has(getId(r)));
                  if (confirm(`Supprimer ${selected.length} élément${selected.length > 1 ? 's' : ''} ?`)) {
                    onBulkDelete(selected);
                    setSelectedIds(new Set());
                  }
                }}
                className="inline-flex items-center gap-1 px-2.5 py-2 bg-red-50 border border-red-200 text-red-700 text-[11px] font-semibold rounded-md hover:bg-red-100 active:scale-95 transition-all cursor-pointer"
              >
                <FiTrash2 className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        {/* ========== TABLE ========== */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-max">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200">
                {selectable && (
                  <th className="w-12 px-4 py-3">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={allPageSelected}
                        ref={(input) => { if (input) input.indeterminate = somePageSelected; }}
                        onChange={toggleSelectPage}
                        className="w-4 h-4 border-gray-300 rounded cursor-pointer accent-blue-600"
                      />
                    </div>
                  </th>
                )}
                {showRowNumbers && (
                  <th className="w-12 px-3 py-3 text-center text-[10px] font-bold text-gray-500 uppercase tracking-wider">#</th>
                )}
                {columns.map((column) => {
                  const align = column.align ?? (column.key === 'actions' ? 'center' : undefined);
                  return (
                    <th
                      key={column.key}
                      className={`px-4 py-3 text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider
                                ${column.sortable ? 'cursor-pointer hover:bg-gray-100/80 select-none transition-colors' : ''}
                                ${column.width ?? ''}`}
                      onClick={() => column.sortable && handleSort(column.key)}
                    >
                      <div className={`flex items-center gap-1.5 ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : ''}`}>
                        <span className="font-bold">{column.header}</span>
                        {column.sortable && (
                          <div className="flex flex-col">
                            <FiChevronUp
                              className={`w-3 h-3 -mb-1 transition-all ${
                                sortColumn === column.key && sortDirection === 'asc' ? 'text-blue-600 scale-110' : 'text-gray-300'
                              }`}
                            />
                            <FiChevronDown
                              className={`w-3 h-3 transition-all ${
                                sortColumn === column.key && sortDirection === 'desc' ? 'text-blue-600 scale-110' : 'text-gray-300'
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
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={colSpan} className="px-4 py-16 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-14 h-14 mb-3 rounded-full bg-gray-100 flex items-center justify-center">
                        <FiSearch className="w-7 h-7 text-gray-300" />
                      </div>
                      <p className="text-sm font-medium text-gray-900">Aucune donnée</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {searchQuery ? 'Aucun résultat pour cette recherche' : 'Le tableau est vide'}
                      </p>
                      {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="mt-3 text-xs text-blue-600 hover:underline cursor-pointer">
                          Effacer la recherche
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedData.map((row, index) => (
                  <tr
                    key={getId(row) || index}
                    onClick={() => onRowClick?.(row)}
                    className={`
                      group transition-all duration-100
                      ${onRowClick ? 'cursor-pointer' : ''}
                      ${selectedIds.has(getId(row))
                        ? 'bg-blue-50/60 border-l-2 border-l-blue-500'
                        : 'bg-white hover:bg-gray-50/70'
                      }
                    `}
                  >
                    {selectable && (
                      <td className="w-12 px-4 py-0">
                        <div className="flex items-center justify-center">
                          <input
                            type="checkbox"
                            checked={selectedIds.has(getId(row))}
                            onChange={() => toggleRowSelection(row)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-4 h-4 border-gray-300 rounded cursor-pointer accent-blue-600"
                          />
                        </div>
                      </td>
                    )}
                    {showRowNumbers && (
                      <td className="w-12 px-3 py-3 text-center text-[11px] text-gray-400 font-mono">
                        {startIndex + index + 1}
                      </td>
                    )}
                    {columns.map((column) => {
                      const align = column.align ?? (column.key === 'actions' ? 'center' : undefined);
                      return (
                        <td
                          key={column.key}
                          className={`px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap
                                    ${align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left'}`}
                        >
                          {column.render ? column.render(row, startIndex + index) : String(row[column.key] ?? '')}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ========== FOOTER ========== */}
        <div className="px-5 py-3 border-t border-gray-200 bg-white flex items-center justify-between flex-wrap gap-3">
          {/* Left: Show page size */}
          <div className='flex items-center gap-3'>
            {paginated && (
              <div className="flex items-center gap-1.5">
                <span className="text-[12px] text-gray-500">Show:</span>
                <select
                  value={pageSize}
                  onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
                  className="text-[12px] font-medium text-gray-700 border border-gray-300 rounded-full px-2.5 py-[5px] outline-none focus:border-blue-400 cursor-pointer bg-white"
                >
                  {PAGE_SIZE_OPTIONS.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Center: Result count */}
            <div className="text-[12px] text-gray-500">
              {paginated && sortedData.length > 0 ? (
                <>
                  Result: <span className="font-medium text-gray-700">{startIndex + 1} - {Math.min(startIndex + pageSize, sortedData.length)}</span>
                  {' '}of{' '}
                  <span className="font-medium text-gray-700">{sortedData.length}</span>
                </>
              ) : sortedData.length > 0 ? (
                <>
                  Result: <span className="font-medium text-gray-700">{sortedData.length}</span>
                </>
              ) : null}
            </div>
          </div>
         

          {/* Right: Pagination */}
          {paginated && totalPages > 1 ? (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-gray-600 border border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <FiChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>

              <div className="flex items-center gap-0.5 mx-1">
                {getPageNumbers().map((page, i) =>
                  page === '...' ? (
                    <span key={`dots-${i}`} className="px-1.5 text-[12px] text-gray-400">...</span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`min-w-[32px] h-8 text-[12px] font-medium rounded-full cursor-pointer transition-colors ${
                        safePage === page
                          ? 'bg-primary text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-gray-600 border border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                Next
                <FiChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}

export function StatusBadge({
  status,
  variant = 'default',
}: {
  status: string;
  variant?: 'success' | 'warning' | 'danger' | 'default';
}) {
  const variants = {
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    default: 'bg-gray-100 text-gray-700',
  };

  return (
    <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${variants[variant]}`}>
      {status}
    </span>
  );
}

export function ActionButtons({
  onItemClick,
  onActionsClick,
}: {
  onItemClick?: () => void;
  onActionsClick?: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={(e) => { e.stopPropagation(); onItemClick?.(); }}
        className="px-4 py-1.5 border border-gray-200 text-gray-700 text-[11px] font-semibold rounded-md
                 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50
                 active:scale-95 transition-all cursor-pointer"
      >
        Item
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onActionsClick?.(); }}
        className="px-4 py-1.5 bg-[#071F43] text-white text-[11px] font-semibold rounded-md
                 hover:bg-[#0a2d5e] active:scale-95 transition-all cursor-pointer"
      >
        Actions
      </button>
    </div>
  );
}

'use client';

import React from 'react';

export interface Transaction {
  id: number;
  date: string;
  amount: string;
  name: string;
  method: string;
  category: string;
  status: string;
  icon: string;
  iconBg: string;
}

export interface TransactionTableProps {
  transactions: Transaction[];
  selectedRows: Set<number>;
  onToggleRow: (id: number) => void;
  onToggleAll: () => void;
  showCheckboxes?: boolean;
}

export default function TransactionTable({
  transactions,
  selectedRows,
  onToggleRow,
  onToggleAll,
  showCheckboxes = true,
}: TransactionTableProps) {
  const isAllSelected = selectedRows.size === transactions.length && transactions.length > 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-max">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-200">
              {showCheckboxes && (
                <th className="w-10 px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={onToggleAll}
                    className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-2 focus:ring-primary cursor-pointer"
                  />
                </th>
              )}
              <th className="px-4 py-3 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                Payment Name
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                Method
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-4 py-3 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="w-10 px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan={showCheckboxes ? 8 : 7}
                  className="px-4 py-12 text-center text-sm text-gray-500"
                >
                  Aucune transaction disponible
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => {
                const isSelected = selectedRows.has(transaction.id);

                return (
                  <tr
                    key={transaction.id}
                    className={`transition-colors ${
                      isSelected ? 'bg-primary/5' : 'hover:bg-gray-50/50'
                    }`}
                  >
                    {showCheckboxes && (
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleRow(transaction.id)}
                          className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-2 focus:ring-primary cursor-pointer"
                        />
                      </td>
                    )}
                    <td className="px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap">
                      {transaction.date}
                    </td>
                    <td className="px-4 py-3 text-xs font-bold text-green-500 whitespace-nowrap">
                      {transaction.amount}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-8 h-8 rounded-full ${transaction.iconBg} flex items-center justify-center`}
                        >
                          <span className="text-white text-xs font-bold">
                            {transaction.icon}
                          </span>
                        </div>
                        <span className="text-xs text-gray-700 font-medium">
                          {transaction.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">
                      {transaction.method}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">
                      {transaction.category}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-green-50 text-green-600">
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button className="text-gray-400 hover:text-gray-600 transition-colors">
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <circle cx="8" cy="2" r="1.5" />
                          <circle cx="8" cy="8" r="1.5" />
                          <circle cx="8" cy="14" r="1.5" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

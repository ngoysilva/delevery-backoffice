'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import TransactionTable, { Transaction } from '../components/TransactionTable';
import { Calendar, Filter, Download, Plus, X, RotateCcw } from 'lucide-react';

export default function Page() {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set([4, 8, 9]));
  const [activeFilters, setActiveFilters] = useState(['Income']);

  const transactions: Transaction[] = [
    { id: 1, date: '02 Jun 11:30', amount: '+$25', name: 'Cashback rewards', method: 'VISA **3254', category: 'Cashback', status: 'Successful', icon: '●', iconBg: 'bg-black' },
    { id: 2, date: '05 Jun 9:00', amount: '+$75', name: 'Refund from XYZ Store', method: 'VISA **3254', category: 'Refund', status: 'Successful', icon: '↺', iconBg: 'bg-gray-900' },
    { id: 3, date: '10 Jun 10:15', amount: '+$100', name: 'Investment dividends', method: 'Mastercard **2154', category: 'Investment', status: 'Successful', icon: 'T', iconBg: 'bg-gray-800' },
    { id: 4, date: '12 Jun 10:00', amount: '+$390', name: 'Freelance project payment', method: 'PayPal', category: 'Salary', status: 'Successful', icon: '💼', iconBg: 'bg-purple-100' },
    { id: 5, date: '13 Jun 12:30', amount: '+$410', name: 'Investment dividends', method: 'VISA **3254', category: 'Investment', status: 'Successful', icon: '📈', iconBg: 'bg-green-100' },
    { id: 6, date: '15 Jun 18:00', amount: '+$420', name: 'Transfer from Mira May', method: 'Mastercard **2154', category: 'Money transfer', status: 'Successful', icon: '💸', iconBg: 'bg-purple-100' },
    { id: 7, date: '16 Jun 18:55', amount: '+$450', name: 'Rental income from Booking', method: 'VISA **3254', category: 'Rent', status: 'Successful', icon: 'B', iconBg: 'bg-blue-600' },
    { id: 8, date: '17 Jun 11:05', amount: '+$550', name: 'Freelance project payment', method: 'PayPal', category: 'Salary', status: 'Successful', icon: '💼', iconBg: 'bg-purple-100' },
    { id: 9, date: '19 Jun 10:00', amount: '+$600', name: 'Freelance project payment', method: 'PayPal', category: 'Salary', status: 'Successful', icon: '💼', iconBg: 'bg-purple-100' },
    { id: 10, date: '20 Jun 18:00', amount: '+$850', name: 'Transfer from Nellie Boyer', method: 'Mastercard **2154', category: 'Money transfer', status: 'Successful', icon: '💸', iconBg: 'bg-purple-100' },
    { id: 11, date: '20 Jun 18:45', amount: '+$1,250', name: 'Transfer from Chris Goodwin', method: 'Mastercard **2154', category: 'Money transfer', status: 'Successful', icon: '💸', iconBg: 'bg-purple-100' },
    { id: 12, date: '25 Jun 10:00', amount: '+$1,500', name: 'Paycheck from ABC Company', method: 'VISA **3254', category: 'Salary', status: 'Successful', icon: 'A', iconBg: 'bg-gray-900' },
  ];

  const toggleRowSelection = (id: number) => {
    const newSelection = new Set(selectedRows);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedRows(newSelection);
  };

  const toggleSelectAll = () => {
    if (selectedRows.size === transactions.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(transactions.map(t => t.id)));
    }
  };

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter(f => f !== filter));
  };

  return (
    <MainLayout>
      <Breadcrumb />

      <div className="space-y-4">
        {/* Top Actions Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Date Range Picker */}
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              <Calendar className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">01 Jun - 01 Jul 2024</span>
            </button>

            {/* Filter Button */}
            <button className="flex items-center justify-center w-11 h-11 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Export CSV */}
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Export CSV</span>
            </button>

            {/* Add New */}
            <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-sm">
              <Plus className="w-4 h-4" />
              <span className="text-sm font-semibold">Add new</span>
            </button>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Active Filters */}
          {activeFilters.map((filter) => (
            <div
              key={filter}
              className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full"
            >
              <span className="text-sm font-medium text-primary">{filter}</span>
              <button
                onClick={() => removeFilter(filter)}
                className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
              >
                <X className="w-3.5 h-3.5 text-primary" />
              </button>
            </div>
          ))}

          {/* Filter Dropdowns */}
          <select className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            <option>Amount</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            <option>Currency</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            <option>Method</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            <option>Category</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            <option>Status</option>
          </select>

          {/* Reset All */}
          <button className="flex items-center gap-2 px-3 py-1.5 text-primary hover:bg-primary/5 rounded-full transition-colors">
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="text-sm font-medium">Reset all</span>
          </button>
        </div>

        {/* Items Count */}
        <div className="text-sm text-gray-500">
          {transactions.length} items
        </div>

        {/* Transactions Table - Composant Réutilisable */}
        <TransactionTable
          transactions={transactions}
          selectedRows={selectedRows}
          onToggleRow={toggleRowSelection}
          onToggleAll={toggleSelectAll}
        />
      </div>
    </MainLayout>
  );
}

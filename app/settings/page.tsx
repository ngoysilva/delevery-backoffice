'use client';

import React, { useState } from 'react';
import { Copy, Plus, Search, ChevronDown } from 'lucide-react';
import DataTable, { Column } from '../components/DataTable';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useUsers } from '@/app/hooks';
import { User } from '@/app/types';

export default function SettingsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedPlan, setSelectedPlan] = useState('all');

  const { users, roleCards } = useUsers();

  const columns: Column<User>[] = [
    {
      key: 'name',
      header: 'USER',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-lg">
            {row.avatar}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{row.name}</p>
            <p className="text-xs text-gray-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'ROLE',
      sortable: true,
      render: (row) => (
        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold">
          {row.role}
        </span>
      ),
    },
    {
      key: 'plan',
      header: 'PLAN',
      sortable: true,
      render: (row) => (
        <span className="text-gray-700 font-medium">{row.plan}</span>
      ),
    },
    {
      key: 'billing',
      header: 'BILLING',
      sortable: true,
      render: (row) => (
        <span className="text-gray-600 text-sm">{row.billing}</span>
      ),
    },
    {
      key: 'status',
      header: 'STATUS',
      sortable: true,
      align: 'center',
      render: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold ${
            row.status === 'Active'
              ? 'bg-green-100 text-green-700'
              : row.status === 'Inactive'
              ? 'bg-red-100 text-red-700'
              : 'bg-amber-100 text-amber-700'
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'ACTIONS',
      align: 'center',
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-white min-h-full">
      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {roleCards.map((card, index) => (
          <div
            key={index}
            className={`relative ${card.color} border-2 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total {card.totalUsers} users</p>
              </div>
              <div className="flex items-center -space-x-2">
                {card.avatars.slice(0, 3).map((avatar, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white border-2 border-white shadow-md"
                  >
                    {avatar}
                  </div>
                ))}
                {card.totalUsers > 3 && (
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-sm border-2 border-white shadow-md">
                    +{card.totalUsers - 3}
                  </div>
                )}
              </div>
            </div>

            {/* Title and Action */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{card.title}</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 hover:underline">
                  Edit Role
                </button>
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-lg transition-all">
                <Copy className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}

        {/* Add New Role Card */}
        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 group cursor-pointer">
          <div className="w-32 h-32 mb-4">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <circle cx="100" cy="60" r="30" fill="#E0E7FF" />
              <path d="M100 90 Q85 100, 70 120 L70 150 Q70 160, 80 160 L120 160 Q130 160, 130 150 L130 120 Q115 100, 100 90" fill="#818CF8" />
              <circle cx="100" cy="130" r="15" fill="#4F46E5" />
            </svg>
          </div>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              bgcolor: '#6366F1',
              '&:hover': {
                bgcolor: '#4F46E5',
                transform: 'translateY(-2px)',
              },
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: '12px',
              px: 3,
              py: 1.5,
              mb: 2,
              transition: 'all 0.3s ease',
            }}
          >
            Add New Role
          </Button>
          <p className="text-sm text-gray-500 text-center">
            Add new role,<br />if it doesn&apos;t exist.
          </p>
        </div>
      </div>

      {/* Total Users Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Total users with their roles
        </h2>
        <p className="text-gray-600">
          Find all of your company&apos;s administrator accounts and their associate roles.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>

          <div className="flex-1 flex items-center gap-4">
            <div className="flex-1 max-w-sm relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search User"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="relative">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 border border-gray-300 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">Select Role</option>
                <option value="Administrator">Administrator</option>
                <option value="Manager">Manager</option>
                <option value="Users">Users</option>
                <option value="Support">Support</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 border border-gray-300 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">Select Plan</option>
                <option value="Enterprise">Enterprise</option>
                <option value="Professional">Professional</option>
                <option value="Basic">Basic</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* DataTable */}
      <DataTable
        data={users}
        columns={columns}
        selectable={true}
      />
    </div>
  );
}

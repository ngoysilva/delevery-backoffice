'use client';

import React, { useState } from 'react';
import { Search, MoreVertical, Edit2 } from 'lucide-react';
import DataTable, { Column } from '../../components/DataTable';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

interface Permission {
  id: string;
  name: string;
  assignedTo: string[];
  createdDate: string;
}

export default function PermissionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [pageSize, setPageSize] = useState('10');

  const permissionsData: Permission[] = [
    {
      id: '1',
      name: 'Management',
      assignedTo: ['Administrator'],
      createdDate: '14 Apr 2021, 8:43 PM',
    },
    {
      id: '2',
      name: 'Manage Billing & Roles',
      assignedTo: ['Administrator'],
      createdDate: '16 Sep 2021, 5:20 PM',
    },
    {
      id: '3',
      name: 'Add & Remove Users',
      assignedTo: ['Administrator', 'Manager'],
      createdDate: '14 Oct 2021, 10:20 AM',
    },
    {
      id: '4',
      name: 'Project Planning',
      assignedTo: ['Administrator', 'Users', 'Support'],
      createdDate: '14 Oct 2021, 10:20 AM',
    },
    {
      id: '5',
      name: 'Manage Email Sequences',
      assignedTo: ['Administrator', 'Users', 'Support'],
      createdDate: '23 Aug 2021, 2:00 PM',
    },
    {
      id: '6',
      name: 'Client Communication',
      assignedTo: ['Administrator', 'Manager'],
      createdDate: '15 Apr 2021, 11:30 AM',
    },
    {
      id: '7',
      name: 'Only View',
      assignedTo: ['Administrator', 'Restricted User'],
      createdDate: '04 Dec 2021, 8:15 PM',
    },
    {
      id: '8',
      name: 'Financial Management',
      assignedTo: ['Administrator', 'Manager'],
      createdDate: '25 Feb 2021, 10:30 AM',
    },
    {
      id: '9',
      name: "Manage Others' Tasks",
      assignedTo: ['Administrator', 'Support'],
      createdDate: '04 Nov 2021, 11:45 AM',
    },
  ];

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Administrator':
        return 'bg-indigo-100 text-indigo-700';
      case 'Manager':
        return 'bg-amber-100 text-amber-700';
      case 'Users':
        return 'bg-green-100 text-green-700';
      case 'Support':
        return 'bg-cyan-100 text-cyan-700';
      case 'Restricted User':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const columns: Column<Permission>[] = [
    {
      key: 'name',
      header: 'NAME',
      sortable: true,
      render: (row) => (
        <span className="font-medium text-gray-900">{row.name}</span>
      ),
    },
    {
      key: 'assignedTo',
      header: 'ASSIGNED TO',
      render: (row) => (
        <div className="flex flex-wrap gap-2">
          {row.assignedTo.map((role, index) => (
            <span
              key={index}
              className={`px-3 py-1 rounded-lg text-sm font-semibold ${getRoleBadgeColor(role)}`}
            >
              {role}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: 'createdDate',
      header: 'CREATED DATE',
      sortable: true,
      render: (row) => (
        <span className="text-gray-600">{row.createdDate}</span>
      ),
    },
    {
      key: 'actions',
      header: 'ACTIONS',
      align: 'center',
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            <Edit2 className="w-4 h-4" />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const filteredData = permissionsData.filter(
    (permission) =>
      permission.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      permission.assignedTo.some((role) =>
        role.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-white min-h-full">
      {/* Header Controls */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          {/* Show entries dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-gray-700 font-medium">Show</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>

          {/* Search and Add button */}
          <div className="flex items-center gap-4 flex-1 justify-end">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search Permission"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                bgcolor: '#6366F1',
                '&:hover': {
                  bgcolor: '#4F46E5',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)',
                },
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: '12px',
                px: 3,
                py: 1.5,
                fontSize: '15px',
                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.2)',
                transition: 'all 0.3s ease',
                whiteSpace: 'nowrap',
              }}
            >
              Add Permission
            </Button>
          </div>
        </div>
      </div>

      {/* DataTable */}
      <DataTable
        data={filteredData}
        columns={columns}
        selectable={false}
      />
    </div>
  );
}

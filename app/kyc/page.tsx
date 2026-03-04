'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column, StatusBadge } from '../components/DataTable';
import { Calendar, Filter, Download, Plus, X, RotateCcw, Eye, Trash2 } from 'lucide-react';
import { AiOutlineDashboard } from 'react-icons/ai';
import { IoFilterSharp } from 'react-icons/io5';
import { Button, MenuItem, Select, SelectChangeEvent, Typography } from '@mui/material';
import { FiSearch } from 'react-icons/fi';
import { IoMdAdd, IoMdRefresh } from 'react-icons/io';
import { CgEyeAlt } from 'react-icons/cg';

interface KYCData {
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

export default function Page() {
  const router = useRouter();
  const [activeFilters, setActiveFilters] = useState(['Income']);
   const [age, setAge] = useState("");
  const [transactionsList, setTransactionsList] = useState<KYCData[]>([]);

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  const handleViewDetails = (transaction: KYCData) => {
    router.push(`/kyc/${transaction.id}`);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette transaction ?')) {
      setTransactionsList(transactionsList.filter(t => t.id !== id));
      console.log('Transaction supprimée:', id);
    }
  };


  const transactions: KYCData[] = [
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

  // Initialiser la liste des transactions au premier rendu
  React.useEffect(() => {
    setTransactionsList(transactions);
  }, []);

  const overviewStats = [
  {
    value: "85%",
    label: "Target Hits",
    description: "Total Today",
    bgColor: "bg-gray-800",
    textColor: "text-gray-100",
    iconColor: "text-slate-600",
  },
  {
    value: "77%",
    label: "Completed",
    description: "Total Today",
    bgColor: "bg-blue-900",
    textColor: "text-gray-100",
    iconColor: "text-blue-600",
  },
  {
    value: "91",
    label: "Unique Users",
    description: "Total Today",
    bgColor: "bg-emerald-900",
    textColor: "text-gray-100",
    iconColor: "text-emerald-600",
  },
  {
    value: "126",
    label: "Total Users",
    description: "Total Today",
    bgColor: "bg-amber-900",
    textColor: "text-gray-100",
    iconColor: "text-amber-600",
  },
];

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter(f => f !== filter));
  };

  // Définition des colonnes pour DataTable
  const columns: Column<KYCData>[] = [
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full ${row.iconBg} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
            {row.icon}
          </div>
          <span className="text-xs text-gray-900 font-medium">{row.date}</span>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      sortable: true,
      render: (row) => (
        <span className="text-xs font-bold text-emerald-600">{row.amount}</span>
      ),
    },
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-semibold text-gray-900">{row.name}</div>
          <div className="text-[11px] text-gray-500 mt-0.5">{row.method}</div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-700">
          {row.category}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} variant="success" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewDetails(row);
            }}
            className="p-1.5 hover:bg-blue-50 cursor-pointer rounded-md transition-colors group"
            title="Voir les détails"
          >
            <CgEyeAlt className="w-4 h-4 text-primary" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(row.id);
            }}
            className="p-1.5 hover:bg-red-50 rounded-md transition-colors group"
            title="Supprimer"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <MainLayout>
      <Breadcrumb />
      <div className="space-y-4">
          <div className="mb-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {overviewStats.map((stat, index) => (
                <div
                  key={index}
                  className={` rounded px-3 py-5 bg-white transition-shadow border border-gray-100`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-md font-bold mb-1 ${stat.iconColor}`}>
                        {stat.value}
                      </p>
                      <p
                        className={`text-[0.6rem] ${stat.iconColor} opacity-70`}
                      >
                        {stat.label}
                      </p>
                    </div>
                    <div className={`${stat.bgColor} rounded-full p-2`}>
                      <AiOutlineDashboard className={`w-5 h-5 text-white`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* //////////////////// */}

          <div className="rounded px-1 mb-2">
            <div className="pt-4">
              <div className="">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-xs">Show as</span>
                      <button className="p-1 hover:bg-gray-300 rounded transition-colors">
                        <IoFilterSharp size={18} />
                      </button>
                    </div>

                    <Select
                      value={age}
                      onChange={handleChange}
                      size="small"
                      displayEmpty
                      inputProps={{ "aria-label": "Without label" }}
                      sx={{
                        minWidth: 150,
                        height: 28,
                        fontSize: "0.8rem",
                        "& .MuiSelect-select": {
                          paddingY: 0.5,
                          fontSize: "0.8rem",
                        },
                      }}
                    >
                      <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                        None
                      </MenuItem>
                      <MenuItem value={10} sx={{ fontSize: "0.8rem" }}>
                        Ten
                      </MenuItem>
                      <MenuItem value={20} sx={{ fontSize: "0.8rem" }}>
                        Twenty
                      </MenuItem>
                      <MenuItem value={30} sx={{ fontSize: "0.8rem" }}>
                        Thirty
                      </MenuItem>
                    </Select>
                    <Select
                      value={age}
                      onChange={handleChange}
                      size="small"
                      displayEmpty
                      inputProps={{ "aria-label": "Without label" }}
                      sx={{
                        minWidth: 150,
                        height: 28,
                        fontSize: "0.8rem",
                        "& .MuiSelect-select": {
                          paddingY: 0.5,
                          fontSize: "0.8rem",
                        },
                      }}
                    >
                      <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                        All status
                      </MenuItem>
                      <MenuItem value={10} sx={{ fontSize: "0.8rem" }}>
                        Ten
                      </MenuItem>
                      <MenuItem value={20} sx={{ fontSize: "0.8rem" }}>
                        Twenty
                      </MenuItem>
                      <MenuItem value={30} sx={{ fontSize: "0.8rem" }}>
                        Thirty
                      </MenuItem>
                    </Select>
                  </div>
                  <div className="flex items-center gap-3">
                    <Select
                      value={age}
                      onChange={handleChange}
                      size="small"
                      displayEmpty
                      inputProps={{ "aria-label": "Without label" }}
                      sx={{
                        height: 28,
                        fontSize: "0.8rem",
                        "& .MuiSelect-select": {
                          paddingY: 0.5,
                          fontSize: "0.8rem",
                        },
                      }}
                    >
                      <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                        <span>
                          Sort by:{" "}
                          <span className="font-medium">Recently Updated</span>
                        </span>
                      </MenuItem>
                      <MenuItem value={10} sx={{ fontSize: "0.8rem" }}>
                        Filter ASC
                      </MenuItem>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 mb-5 flex justify-between items-center flex-wrap gap-3">
              <div className="flex items-center gap-x-5 w-[400px]">
                <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[6px]">
                  <FiSearch className="text-gray-900 mt-0" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="placeholder:text-xs w-full outline-none text-xs bg-transparent text-gray-900"
                  />
                </div>
                <div>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<FiSearch size={14} />}
                    sx={{
                      background: "#071F43",
                    }}
                  >
                    <Typography
                      sx={{
                        textTransform: "capitalize",
                        fontSize: "0.7rem",
                        padding: "2px",
                      }}
                    >
                      Rechercher…
                    </Typography>
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-x-3">
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<IoMdRefresh />}
                >
                  <Typography
                    sx={{
                      textTransform: "capitalize",
                      fontSize: "0.7rem",
                      padding: "2px",
                    }}
                  >
                    Actualiser
                  </Typography>
                </Button>

                <Button
                  size="small"
                  variant="contained"
                  startIcon={<IoMdAdd />}
                  sx={{
                    background: "#071F43",
                  }}
                >
                  <Typography
                    sx={{
                      textTransform: "capitalize",
                      fontSize: "0.7rem",
                      padding: "2px",
                    }}
                  >
                    Add new
                  </Typography>
                </Button>
              </div>
            </div>
          </div>
          



          
        {/* DataTable - Composant Réutilisable */}
        <DataTable
          data={transactionsList}
          columns={columns}
          selectable={true}
          onRowClick={(row) => console.log('Row clicked:', row)}
          onSelectionChange={(selectedRows) => console.log('Selected:', selectedRows)}
        />
      </div>
    </MainLayout>
  );
}

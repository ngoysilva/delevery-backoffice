'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { Tabs} from '../components';
import { 
  Eye, 
  RotateCcw, 
  Smartphone, 
  Phone,
  CalendarClock,
  CheckCircle,
  XCircle,
  List
} from 'lucide-react';
import { AiOutlineDashboard } from 'react-icons/ai';
import { FiSearch } from 'react-icons/fi';
import { IoMdRefresh, IoMdAdd } from 'react-icons/io';
import { Select, MenuItem, Button, Typography } from '@mui/material';
import { IoFilterSharp } from 'react-icons/io5';

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  customer: string;
  customerEmail: string;
  package: string;
  packageData: string;
  simType: 'eSIM' | 'Physical';
  basePrice: number;
  tax: number;
  total: number;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'pending_payment' | 'paid' | 'esim_generated' | 'delivered' | 'expired' | 'cancelled';
  proofOfPayment?: string;
  qrCodeGenerated: boolean;
  dataUsed: number;
  dataTotal: number;
  country: string;
}

export default function CommandesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recently');
  const [showAsFilter, setShowAsFilter] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [activeTab, setActiveTab] = useState('all');


  const overviewStats = [
  {
    value: "23",
    label: "Total Commandes",
    description: "Total Today",
    bgColor: "bg-gray-800",
    textColor: "text-gray-100",
    iconColor: "text-slate-600",
  },
  {
    value: "12",
    label: "Paiements en attente",
    description: "Total Today",
    bgColor: "bg-blue-900",
    textColor: "text-gray-100",
    iconColor: "text-blue-600",
  },
  {
    value: "2",
    label: "Paiements échoués",
    description: "Total Today",
    bgColor: "bg-emerald-900",
    textColor: "text-gray-100",
    iconColor: "text-red-600",
  },
  {
    value: "126.000.000",
    label: "Revenu total",
    description: "Total Today",
    bgColor: "bg-amber-900",
    textColor: "text-gray-100",
    iconColor: "text-amber-600",
  },
];

  // Données fictives
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      orderNumber: 'ORD-2026-001',
      date: '2026-02-04 10:30',
      customer: 'Jean Dupont',
      customerEmail: 'jean.dupont@email.com',
      package: 'Premium',
      packageData: '20GB',
      simType: 'eSIM',
      basePrice: 35000,
      tax: 6300,
      total: 41300,
      paymentMethod: 'Mobile Money',
      paymentStatus: 'paid',
      orderStatus: 'esim_generated',
      qrCodeGenerated: true,
      dataUsed: 12.5,
      dataTotal: 20,
      country: 'Burundi',
    },
    {
      id: '2',
      orderNumber: 'ORD-2026-002',
      date: '2026-02-03 15:45',
      customer: 'Marie Martin',
      customerEmail: 'marie.m@email.com',
      package: 'Starter',
      packageData: '5GB',
      simType: 'Physical',
      basePrice: 15000,
      tax: 2700,
      total: 17700,
      paymentMethod: 'Bank Transfer',
      paymentStatus: 'pending',
      orderStatus: 'pending_payment',
      proofOfPayment: 'proof_12345.pdf',
      qrCodeGenerated: false,
      dataUsed: 0,
      dataTotal: 5,
      country: 'Burundi',
    },
    {
      id: '3',
      orderNumber: 'ORD-2026-003',
      date: '2026-02-02 09:15',
      customer: 'Pierre Dubois',
      customerEmail: 'p.dubois@email.com',
      package: 'Premium',
      packageData: '20GB',
      simType: 'eSIM',
      basePrice: 35000,
      tax: 6300,
      total: 41300,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      orderStatus: 'delivered',
      qrCodeGenerated: true,
      dataUsed: 18.2,
      dataTotal: 20,
      country: 'France',
    },
    {
      id: '4',
      orderNumber: 'ORD-2026-004',
      date: '2026-02-01 14:20',
      customer: 'Sophie Bernard',
      customerEmail: 'sophie.b@email.com',
      package: 'Starter',
      packageData: '5GB',
      simType: 'eSIM',
      basePrice: 15000,
      tax: 2700,
      total: 17700,
      paymentMethod: 'Mobile Money',
      paymentStatus: 'failed',
      orderStatus: 'pending_payment',
      qrCodeGenerated: false,
      dataUsed: 0,
      dataTotal: 5,
      country: 'Burundi',
    },
    {
      id: '5',
      orderNumber: 'ORD-2026-005',
      date: '2026-01-28 11:00',
      customer: 'Luc Petit',
      customerEmail: 'luc.petit@email.com',
      package: 'Premium',
      packageData: '20GB',
      simType: 'eSIM',
      basePrice: 35000,
      tax: 6300,
      total: 41300,
      paymentMethod: 'Mobile Money',
      paymentStatus: 'refunded',
      orderStatus: 'cancelled',
      qrCodeGenerated: false,
      dataUsed: 3.5,
      dataTotal: 20,
      country: 'Burundi',
    },
  ]);

  // Statistiques
  const stats = {
    totalOrders: orders.length,
    pendingPayments: orders.filter(o => o.paymentStatus === 'pending').length,
    failedPayments: orders.filter(o => o.paymentStatus === 'failed').length,
    totalRevenue: orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.total, 0),
  };

  // Filtrage basé sur le tab actif
  const getFilteredOrdersByTab = () => {
    switch (activeTab) {
      case 'pending':
        return orders.filter(o => o.paymentStatus === 'pending');
      case 'paid':
        return orders.filter(o => o.paymentStatus === 'paid');
      case 'failed':
        return orders.filter(o => o.paymentStatus === 'failed');
      case 'all':
      default:
        return orders;
    }
  };

  // Filtrage additionnel par recherche et type
  const filteredOrders = getFilteredOrdersByTab().filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === 'all' || order.simType === typeFilter;

    return matchesSearch && matchesType;
  });

  // Helpers
  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      pending_payment: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      paid: { bg: 'bg-green-100', text: 'text-green-800' },
      esim_generated: { bg: 'bg-blue-100', text: 'text-blue-800' },
      delivered: { bg: 'bg-green-100', text: 'text-green-800' },
      expired: { bg: 'bg-red-100', text: 'text-red-800' },
      cancelled: { bg: 'bg-gray-100', text: 'text-gray-800' },
    };
    return colors[status] || colors.pending_payment;
  };

  const getPaymentStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      paid: { bg: 'bg-green-100', text: 'text-green-800' },
      failed: { bg: 'bg-red-100', text: 'text-red-800' },
      refunded: { bg: 'bg-purple-100', text: 'text-purple-800' },
    };
    return colors[status] || colors.pending;
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending_payment: 'En attente paiement',
      paid: 'Payé',
      esim_generated: 'eSIM générée',
      delivered: 'Livrée',
      expired: 'Expirée',
      cancelled: 'Annulée',
    };
    return labels[status] || status;
  };

  const getPaymentStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'En attente',
      paid: 'Payé',
      failed: 'Échoué',
      refunded: 'Remboursé',
    };
    return labels[status] || status;
  };

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setOpenDetailsDialog(true);
  };

  const handleRetryPayment = (orderId: string) => {
    console.log('Relancer le paiement pour:', orderId);
  };

  const handleRefund = (orderId: string) => {
    console.log('Rembourser la commande:', orderId);
  };

  const handleRegenerateQR = (orderId: string) => {
    console.log('Régénérer QR Code pour:', orderId);
  };

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  // Configuration des tabs avec badges dynamiques
  const tabs = [
    { 
      id: 'all', 
      label: 'Toutes les commandes', 
      icon: List,
      badge: orders.length
    },
    { 
      id: 'pending', 
      label: 'Commandes En attente', 
      icon: CalendarClock,
      badge: stats.pendingPayments
    },
    { 
      id: 'paid', 
      label: 'Commandes payées', 
      icon: CheckCircle,
      badge: orders.filter(o => o.paymentStatus === 'paid').length
    },
    { 
      id: 'failed', 
      label: 'Paiements échoués', 
      icon: XCircle,
      badge: stats.failedPayments
    },
  ];

  // Définition des colonnes pour DataTable
  const columns: Column<Order>[] = [
    {
      key: 'orderNumber',
      header: 'N° Commande',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-bold text-[#101936]">{row.orderNumber}</div>
          <div className="text-[11px] text-gray-500">{row.date}</div>
        </div>
      ),
    },
    {
      key: 'customer',
      header: 'Client',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-semibold text-[#101936]">{row.customer}</div>
          <div className="text-[11px] text-gray-500">{row.customerEmail}</div>
        </div>
      ),
    },
    {
      key: 'package',
      header: 'Forfait',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-semibold text-[#101936]">{row.package}</div>
          <div className="text-[11px] text-gray-500">{row.packageData} • {row.country}</div>
        </div>
      ),
    },
    {
      key: 'simType',
      header: 'Type',
      sortable: true,
      render: (row) => (
        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
          row.simType === 'eSIM' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
        }`}>
          {row.simType === 'eSIM' ? <Smartphone className="w-3 h-3" /> : <Phone className="w-3 h-3" />}
          {row.simType}
        </span>
      ),
    },
    {
      key: 'total',
      header: 'Montant',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-bold text-[#101936]">{row.total.toLocaleString()} BIF</div>
          <div className="text-[11px] text-gray-500">{row.paymentMethod}</div>
        </div>
      ),
    },
    {
      key: 'paymentStatus',
      header: 'Paiement',
      sortable: true,
      render: (row) => {
        const colors = getPaymentStatusColor(row.paymentStatus);
        return (
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${colors.bg} ${colors.text}`}>
            {getPaymentStatusLabel(row.paymentStatus)}
          </span>
        );
      },
    },
    {
      key: 'orderStatus',
      header: 'Statut',
      sortable: true,
      render: (row) => {
        const colors = getStatusColor(row.orderStatus);
        return (
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${colors.bg} ${colors.text}`}>
            {getStatusLabel(row.orderStatus)}
          </span>
        );
      },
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
            className="p-1.5 hover:bg-blue-50 rounded-md transition-colors"
            title="Voir les détails"
          >
            <Eye className="w-4 h-4 text-primary" />
          </button>
          {(row.paymentStatus === 'pending' || row.paymentStatus === 'failed') && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRetryPayment(row.id);
              }}
              className="p-1.5 hover:bg-yellow-50 rounded-md transition-colors"
              title="Relancer le paiement"
            >
              <RotateCcw className="w-4 h-4 text-yellow-600" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <MainLayout>
      <Breadcrumb />
      
      <div className="">
        {/* Statistiques */}
        <div className="mb-4">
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
                        className={`text-[0.8rem] font-bold ${stat.iconColor} opacity-70`}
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

        {/* Section de recherche et filtres */}
        <div className="rounded px-1 mb-11">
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
                    value={showAsFilter}
                    onChange={(e) => setShowAsFilter(e.target.value)}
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
                      Tous
                    </MenuItem>
                    <MenuItem value="esim" sx={{ fontSize: "0.8rem" }}>
                      eSIM uniquement
                    </MenuItem>
                    <MenuItem value="physical" sx={{ fontSize: "0.8rem" }}>
                      SIM physique
                    </MenuItem>
                  </Select>

                  <Select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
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
                    <MenuItem value="all" sx={{ fontSize: "0.8rem" }}>
                      All status
                    </MenuItem>
                    <MenuItem value="pending" sx={{ fontSize: "0.8rem" }}>
                      En attente
                    </MenuItem>
                    <MenuItem value="paid" sx={{ fontSize: "0.8rem" }}>
                      Payé
                    </MenuItem>
                    <MenuItem value="failed" sx={{ fontSize: "0.8rem" }}>
                      Échoué
                    </MenuItem>
                  </Select>
                </div>
                <div className="flex items-center gap-3">
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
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
                    <MenuItem value="recently" sx={{ fontSize: "0.8rem" }}>
                      <span>
                        Sort by:{" "}
                        <span className="font-medium">Recently Updated</span>
                      </span>
                    </MenuItem>
                    <MenuItem value="oldest" sx={{ fontSize: "0.8rem" }}>
                      Plus ancien
                    </MenuItem>
                    <MenuItem value="amount_asc" sx={{ fontSize: "0.8rem" }}>
                      Montant croissant
                    </MenuItem>
                    <MenuItem value="amount_desc" sx={{ fontSize: "0.8rem" }}>
                      Montant décroissant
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
                  placeholder="Rechercher par commande, client, email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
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
                    Rechercher
                  </Typography>
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-x-3">
              <Button
                size="small"
                variant="outlined"
                startIcon={<IoMdRefresh />}
                onClick={() => {
                  setSearchQuery('');
                  setTypeFilter('all');
                  setShowAsFilter('');
                  setSortBy('recently');
                }}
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
            </div>
          </div>
        </div>

        {/* Tabs avec DataTable */}
        <Tabs 
          tabs={tabs} 
          defaultActiveTab="all"
          onTabChange={handleTabChange}
          renderContent={(activeTabId) => (
            <DataTable
              data={filteredOrders}
              columns={columns}
              searchable={true}
              searchPlaceholder="Rechercher par numéro, client ou email..."
              selectable={false}
              onRowClick={(order) => handleViewDetails(order)}
            />
          )}
        />
      </div>
    </MainLayout>
  );
}

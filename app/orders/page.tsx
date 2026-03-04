'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { Tabs } from '../components';
import { FoodOrder } from '@/app/types';
import { useFoodOrders } from '@/app/hooks';
import {
  Eye,
  List,
  Clock,
  CheckCircle,
  ChefHat,
  Truck,
  MapPin,
  Phone,
  Loader2,
} from 'lucide-react';
import { AiOutlineDashboard } from 'react-icons/ai';
import { FiSearch } from 'react-icons/fi';
import { IoMdRefresh } from 'react-icons/io';
import { Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Chip } from '@mui/material';
import ThreeDotsLoader from '../components/ThreeDotsLoader';

export default function OrdersPage() {
  const { orders, loading, stats, confirmDelivery, refetch } = useFoodOrders();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<FoodOrder | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const overviewStats = [
    { value: stats.total.toString(), label: 'Total Commandes', iconColor: 'text-slate-600', bgColor: 'bg-gray-800' },
    { value: stats.pending.toString(), label: 'En attente', iconColor: 'text-yellow-600', bgColor: 'bg-yellow-900' },
    { value: stats.preparing.toString(), label: 'En préparation', iconColor: 'text-blue-600', bgColor: 'bg-blue-900' },
    { value: `${stats.totalRevenue.toLocaleString()} FC`, label: 'Revenu (livrées)', iconColor: 'text-green-600', bgColor: 'bg-emerald-900' },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      confirmed: { bg: 'bg-blue-100', text: 'text-blue-800' },
      preparing: { bg: 'bg-orange-100', text: 'text-orange-800' },
      delivered: { bg: 'bg-green-100', text: 'text-green-800' },
    };
    return colors[status] || colors.pending;
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'En attente',
      confirmed: 'Confirmée',
      preparing: 'En préparation',
      delivered: 'Livrée',
    };
    return labels[status] || status;
  };

  const getFilteredByTab = () => {
    switch (activeTab) {
      case 'pending': return orders.filter(o => o.status === 'pending');
      case 'confirmed': return orders.filter(o => o.status === 'confirmed');
      case 'preparing': return orders.filter(o => o.status === 'preparing');
      case 'delivered': return orders.filter(o => o.status === 'delivered');
      default: return orders;
    }
  };

  const filteredOrders = getFilteredByTab().filter(order => {
    const matchesSearch =
      order._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.phoneNumber.includes(searchQuery) ||
      order.deliveryAddress.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.paymentMethod.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handleViewDetails = (order: FoodOrder) => {
    setSelectedOrder(order);
    setDetailsOpen(true);
  };

  const tabs = [
    { id: 'all', label: 'Toutes', icon: List, badge: orders.length },
    { id: 'pending', label: 'En attente', icon: Clock, badge: stats.pending },
    { id: 'confirmed', label: 'Confirmées', icon: CheckCircle, badge: stats.confirmed },
    { id: 'preparing', label: 'En préparation', icon: ChefHat, badge: stats.preparing },
    { id: 'delivered', label: 'Livrées', icon: Truck, badge: stats.delivered },
  ];

  const columns: Column<FoodOrder>[] = [
    {
      key: '_id',
      header: 'ID Commande',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-bold text-[#101936]">#{row._id.slice(-6).toUpperCase()}</div>
          <div className="text-[11px] text-gray-500">{row.createdAt ? new Date(row.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-'}</div>
        </div>
      ),
    },
    {
      key: 'items',
      header: 'Articles',
      sortable: false,
      render: (row) => (
        <div>
          <div className="text-xs font-semibold text-[#101936]">{row.items.length} article{row.items.length > 1 ? 's' : ''}</div>
          <div className="text-[11px] text-gray-500">{row.items.map(i => i.nom).join(', ').substring(0, 40)}...</div>
        </div>
      ),
    },
    {
      key: 'total',
      header: 'Total',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-bold text-[#101936]">{row.total.toLocaleString()} FC</div>
          <div className="text-[11px] text-gray-500">{row.paymentMethod}</div>
        </div>
      ),
    },
    {
      key: 'phoneNumber',
      header: 'Téléphone',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1">
          <Phone className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-[#101936]">{row.phoneNumber}</span>
        </div>
      ),
    },
    {
      key: 'deliveryAddress',
      header: 'Adresse',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-1 max-w-[200px]">
          <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
          <span className="text-[11px] text-gray-600 truncate">{row.deliveryAddress.address}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Statut',
      sortable: true,
      render: (row) => {
        const colors = getStatusColor(row.status);
        return (
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${colors.bg} ${colors.text}`}>
            {getStatusLabel(row.status)}
          </span>
        );
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      sortable: false,
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <button onClick={(e) => { e.stopPropagation(); handleViewDetails(row); }} className="px-[10px] py-2 cursor-pointer border border-blue-300 hover:bg-blue-50 rounded-md transition-colors" title="Détails">
            <Eye className="w-[14px] h-[14px] text-blue-600" />
          </button>
          {row.status !== 'delivered' && (
            <button onClick={(e) => { e.stopPropagation(); confirmDelivery(row._id); }} className="px-[10px] py-2 cursor-pointer border border-green-300 hover:bg-green-50 rounded-md transition-colors" title="Confirmer livraison">
              <CheckCircle className="w-[14px] h-[14px] text-green-600" />
            </button>
          )}
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <MainLayout>
        <Breadcrumb />
        <ThreeDotsLoader open={loading} message="Chargement ..." />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Breadcrumb />
      <div>
        <div className="mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {overviewStats.map((stat, index) => (
              <div key={index} className="rounded px-3 py-5 bg-white transition-shadow border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-md font-bold mb-1 ${stat.iconColor}`}>{stat.value}</p>
                    <p className={`text-[0.8rem] font-bold ${stat.iconColor} opacity-70`}>{stat.label}</p>
                  </div>
                  <div className={`${stat.bgColor} rounded-full p-2`}>
                    <AiOutlineDashboard className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-1 mb-8 border-b border-gray-300">
          <div className="mt-4 mb-5 flex justify-between items-center flex-wrap gap-3">
            <div className="flex items-center gap-x-5 w-[400px]">
              <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[10px]">
                <FiSearch className="text-gray-900" />
                <input type="text" placeholder="Rechercher par ID, téléphone, adresse..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
              </div>
              <Button size="small" variant="contained" startIcon={<FiSearch size={14} />} sx={{ background: '#071F43', padding: '8px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Rechercher</Typography>
              </Button>
            </div>
            <div className="flex items-center gap-x-3">
              <Button size="small" variant="outlined" startIcon={<IoMdRefresh />} onClick={() => { setSearchQuery(''); refetch(); }} sx={{ padding: '7px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Actualiser</Typography>
              </Button>
            </div>
          </div>
        </div>

        <Tabs
          tabs={tabs}
          defaultActiveTab="all"
          onTabChange={(tabId) => setActiveTab(tabId)}
          renderContent={() => (
            <DataTable data={filteredOrders} columns={columns} searchable={false} selectable={false} onRowClick={(order) => handleViewDetails(order)} />
          )}
        />
      </div>

      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700 }}>
          Détails de la commande #{selectedOrder?._id.slice(-6).toUpperCase()}
        </DialogTitle>
        <DialogContent>
          {selectedOrder && (
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Statut</p>
                  <Chip label={getStatusLabel(selectedOrder.status)} size="small" color={selectedOrder.status === 'delivered' ? 'success' : selectedOrder.status === 'pending' ? 'warning' : 'info'} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Total</p>
                  <p className="text-sm font-bold">{selectedOrder.total.toLocaleString()} FC</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Paiement</p>
                  <p className="text-sm">{selectedOrder.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Téléphone</p>
                  <p className="text-sm">{selectedOrder.phoneNumber}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Adresse de livraison</p>
                <p className="text-sm">{selectedOrder.deliveryAddress.address}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-2">Articles commandés</p>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 py-2 text-left font-semibold">Plat</th>
                        <th className="px-3 py-2 text-left font-semibold">Taille</th>
                        <th className="px-3 py-2 text-right font-semibold">Prix</th>
                        <th className="px-3 py-2 text-right font-semibold">Qté</th>
                        <th className="px-3 py-2 text-right font-semibold">Sous-total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {selectedOrder.items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-3 py-2 font-medium">{item.nom}</td>
                          <td className="px-3 py-2">{item.size}</td>
                          <td className="px-3 py-2 text-right">{item.prix.toLocaleString()} FC</td>
                          <td className="px-3 py-2 text-right">{item.quantity}</td>
                          <td className="px-3 py-2 text-right font-semibold">{(item.prix * item.quantity).toLocaleString()} FC</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)} size="small">Fermer</Button>
          {selectedOrder && selectedOrder.status !== 'delivered' && (
            <Button onClick={() => { confirmDelivery(selectedOrder._id); setDetailsOpen(false); }} variant="contained" size="small" color="success">
              Confirmer la livraison
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </MainLayout>
  );
}

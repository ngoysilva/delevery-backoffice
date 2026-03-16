'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { Tabs } from '../components';
import { FoodOrder, Livreur } from '@/app/types';
import { useFoodOrders, useLivreurs } from '@/app/hooks';
import { FiSearch, FiEye, FiClock, FiCheckCircle, FiTruck, FiMapPin, FiPhone, FiArrowRight, FiUserPlus } from 'react-icons/fi';
import { MdRestaurant, MdInventory } from 'react-icons/md';
import { IoMdRefresh, IoMdClose } from 'react-icons/io';
import { Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Chip, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import ConfirmDialog from '../components/ConfirmDialog';
import { CheckCircle, ChefHat, Clock, List, PackageCheck, Truck } from 'lucide-react';

const STATUS_FLOW: Record<string, string> = {
  pending: 'confirmed',
  confirmed: 'preparing',
  preparing: 'en_route',
  en_route: 'delivered',
};

const STATUS_CONFIG: Record<string, { label: string; nextLabel: string; color: string; chipColor: 'warning' | 'info' | 'secondary' | 'primary' | 'success' }> = {
  pending: { label: 'En attente', nextLabel: 'Confirmer', color: '#FF9800', chipColor: 'warning' },
  confirmed: { label: 'Confirmée', nextLabel: 'En préparation', color: '#2196F3', chipColor: 'info' },
  preparing: { label: 'En préparation', nextLabel: 'En route', color: '#9C27B0', chipColor: 'secondary' },
  en_route: { label: 'En route', nextLabel: 'Livrée', color: '#00BCD4', chipColor: 'primary' },
  delivered: { label: 'Livrée', nextLabel: '', color: '#4CAF50', chipColor: 'success' },
};

const getDeliveryPersonName = (order: FoodOrder): string | null => {
  if (!order.deliveryPersonId) return null;
  if (typeof order.deliveryPersonId === 'object') return order.deliveryPersonId.name;
  return null;
};

export default function OrdersPage() {
  const { orders, loading, stats, updateStatus, assignDelivery, refetch } = useFoodOrders();
  const { livreurs } = useLivreurs();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<FoodOrder | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<() => void>(() => { });
  const [confirmMsg, setConfirmMsg] = useState({ title: '', message: '' });

  const overviewStats = [
    { value: stats.pending.toString(), label: 'En attente', icon: FiClock, iconBg: 'bg-amber-100', iconColor: 'text-amber-600', cardBg: 'bg-amber-100/60' },
    { value: stats.preparing.toString(), label: 'En préparation', icon: MdRestaurant, iconBg: 'bg-purple-100', iconColor: 'text-purple-600', cardBg: 'bg-purple-100/60' },
    { value: stats.en_route.toString(), label: 'En route', icon: FiTruck, iconBg: 'bg-cyan-100', iconColor: 'text-cyan-600', cardBg: 'bg-cyan-100/60' },
    { value: `${stats.totalRevenue.toLocaleString()} FC`, label: 'Revenu (livrées)', icon: MdInventory, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', cardBg: 'bg-emerald-100/60' },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      confirmed: { bg: 'bg-blue-100', text: 'text-blue-800' },
      preparing: { bg: 'bg-purple-100', text: 'text-purple-800' },
      en_route: { bg: 'bg-cyan-100', text: 'text-cyan-800' },
      delivered: { bg: 'bg-green-100', text: 'text-green-800' },
    };
    return colors[status] || colors.pending;
  };

  const getStatusLabel = (status: string) => STATUS_CONFIG[status]?.label || status;

  const getFilteredByTab = () => {
    if (activeTab === 'all') return orders;
    return orders.filter(o => o.status === activeTab);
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

  const handleNextStatus = (orderId: string) => {
    const order = orders.find(o => o._id === orderId) || selectedOrder;
    const nextStatus = order ? STATUS_FLOW[order.status] : '';
    const nextLabel = nextStatus ? STATUS_CONFIG[nextStatus]?.label : 'suivant';
    setConfirmMsg({
      title: 'Changer le statut',
      message: `Passer cette commande en "${nextLabel}" ?`,
    });
    setConfirmAction(() => async () => {
      await updateStatus(orderId);
      if (selectedOrder && selectedOrder._id === orderId && nextStatus) {
        setSelectedOrder({ ...selectedOrder, status: nextStatus as FoodOrder['status'] });
      }
    });
    setConfirmOpen(true);
  };

  const tabs = [
    { id: 'all', label: 'Toutes', icon: List, badge: orders.length },
    { id: 'pending', label: 'En attente', icon: Clock, badge: stats.pending },
    { id: 'confirmed', label: 'Confirmées', icon: CheckCircle, badge: stats.confirmed },
    { id: 'preparing', label: 'Préparation', icon: ChefHat, badge: stats.preparing },
    { id: 'en_route', label: 'En route', icon: Truck, badge: stats.en_route },
    { id: 'delivered', label: 'Livrées', icon: PackageCheck, badge: stats.delivered },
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
          <FiPhone className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-[#101936]">{row.phoneNumber}</span>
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
      key: 'deliveryPersonId',
      header: 'Livreur',
      sortable: false,
      render: (row) => {
        const name = getDeliveryPersonName(row);
        return name ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-indigo-100 text-indigo-700">
            <Truck className="w-3 h-3" />
            {name}
          </span>
        ) : (
          <span className="text-[10px] text-gray-400 italic">Non assigné</span>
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
            <FiEye className="w-[14px] h-[14px] text-blue-600" />
          </button>
          {row.status !== 'delivered' && (
            <button
              onClick={(e) => { e.stopPropagation(); handleNextStatus(row._id); }}
              className="px-[10px] py-2 cursor-pointer border border-green-300 hover:bg-green-50 rounded-md transition-colors flex items-center gap-1"
              title={STATUS_CONFIG[row.status]?.nextLabel || 'Suivant'}
            >
              <FiArrowRight className="w-[14px] h-[14px] text-green-600" />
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

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
          {overviewStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className={`rounded-sm px-5 py-2 ${stat.cardBg}`}>
                <div className="flex items-center justify-between mb-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                  </div>
                </div>
                <div className="px-2">
                  <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-[10px] text-gray-500 mt-1">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-1 mb-8 border-b border-gray-300">
          <div className="mt-4 mb-5 flex justify-between items-center flex-wrap gap-3">
            <div className="flex items-center gap-x-5 w-[600px]">
              <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[10px]">
                <FiSearch className="text-gray-900" />
                <input type="text" placeholder="Rechercher par ID, téléphone, adresse..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
              </div>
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
            <DataTable data={filteredOrders} columns={columns} selectable={false} onRowClick={(order) => handleViewDetails(order)} />
          )}
        />
      </div>

      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth sx={{ padding: '10px', borderRadius: 'none' }}>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'capitalize', color: '#101936', backgroundColor: '#f9f9f9', marginBottom: '20px', borderBottom: '1px solid #f7f7f7', paddingTop: '10px', paddingBottom: '10px' }}>
          <div className='flex items-center justify-between'>
            Détails de la commande #{selectedOrder?._id.slice(-6).toUpperCase()}
            <div className='hover:bg-gray-100 p-2 rounded-full cursor-pointer' onClick={() => setDetailsOpen(false)}>
              <IoMdClose className="w-4 h-4 text-gray-500 cursor-pointer" />
            </div>
          </div>
        </DialogTitle>
        <DialogContent sx={{ padding: '20px' }}>
          {selectedOrder && (
            <div className="space-y-4 pt-2">
              {/* Status progression */}
              <div className="flex items-center gap-1 py-3 overflow-x-auto">
                {['pending', 'confirmed', 'preparing', 'en_route', 'delivered'].map((s, i, arr) => {
                  const cfg = STATUS_CONFIG[s];
                  const isActive = s === selectedOrder.status;
                  const isPast = arr.indexOf(selectedOrder.status) > i;
                  return (
                    <React.Fragment key={s}>
                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${isPast ? 'bg-green-100 text-green-700' : isActive ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-300' : 'bg-gray-100 text-gray-400'}`}>
                        {isPast ? <CheckCircle className="w-3 h-3" /> : null}
                        {cfg.label}
                      </div>
                      {i < arr.length - 1 && <FiArrowRight className={`w-3.5 h-3.5 shrink-0 ${isPast ? 'text-green-400' : 'text-gray-300'}`} />}
                    </React.Fragment>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Statut actuel</p>
                  <Chip label={getStatusLabel(selectedOrder.status)} size="small" color={STATUS_CONFIG[selectedOrder.status]?.chipColor || 'default'} />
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
                {selectedOrder.qrCode && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">QR Code</p>
                    <p className="text-xs font-mono bg-gray-100 px-2 py-1 rounded inline-block">{selectedOrder.qrCode}</p>
                  </div>
                )}
              </div>

              {/* Assignation livreur */}
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-2 font-semibold flex items-center gap-1.5">
                  <FiUserPlus className="w-3.5 h-3.5" /> Livreur assigné
                </p>
                {getDeliveryPersonName(selectedOrder) ? (
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
                      <Truck className="w-3.5 h-3.5" />
                      {getDeliveryPersonName(selectedOrder)}
                    </span>
                    {selectedOrder.status !== 'delivered' && (
                      <FormControl size="small" sx={{ minWidth: 180 }}>
                        <InputLabel sx={{ fontSize: '0.75rem' }}>Réassigner</InputLabel>
                        <Select
                          label="Réassigner"
                          value=""
                          onChange={(e) => {
                            if (e.target.value) {
                              assignDelivery(selectedOrder._id, e.target.value);
                              const livreur = livreurs.find(l => l._id === e.target.value);
                              if (livreur) {
                                setSelectedOrder({
                                  ...selectedOrder,
                                  deliveryPersonId: { _id: livreur._id, name: livreur.name, phone: livreur.phone },
                                });
                              }
                            }
                          }}
                          sx={{ fontSize: '0.75rem' }}
                        >
                          {livreurs.map(l => (
                            <MenuItem key={l._id} value={l._id} sx={{ fontSize: '0.75rem' }}>{l.name} — {l.phone}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}
                  </div>
                ) : selectedOrder.status !== 'delivered' ? (
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.75rem' }}>Choisir un livreur</InputLabel>
                    <Select
                      label="Choisir un livreur"
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          assignDelivery(selectedOrder._id, e.target.value);
                          const livreur = livreurs.find(l => l._id === e.target.value);
                          if (livreur) {
                            setSelectedOrder({
                              ...selectedOrder,
                              deliveryPersonId: { _id: livreur._id, name: livreur.name, phone: livreur.phone },
                            });
                          }
                        }
                      }}
                      sx={{ fontSize: '0.75rem' }}
                    >
                      {livreurs.map(l => (
                        <MenuItem key={l._id} value={l._id} sx={{ fontSize: '0.75rem' }}>{l.name} — {l.phone}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                ) : (
                  <span className="text-xs text-gray-400 italic">Aucun livreur assigné</span>
                )}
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
            <Button
              onClick={() => handleNextStatus(selectedOrder._id)}
              variant="contained"
              size="small"
              startIcon={<FiArrowRight className="w-4 h-4" />}
              sx={{ background: STATUS_CONFIG[STATUS_FLOW[selectedOrder.status]]?.color || '#4CAF50' }}
            >
              {STATUS_CONFIG[selectedOrder.status]?.nextLabel}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => { confirmAction(); setConfirmOpen(false); }}
        title={confirmMsg.title}
        message={confirmMsg.message}
        variant="info"
        confirmText="Confirmer"
      />
    </MainLayout>
  );
}

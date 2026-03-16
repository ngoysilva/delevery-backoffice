'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { CartItem } from '@/app/types';
import { useCartItems } from '@/app/hooks';
import { Trash2, Image, Minus, Plus, ShoppingCart, Loader2 } from 'lucide-react';
import { AiOutlineDashboard } from 'react-icons/ai';
import { FiSearch } from 'react-icons/fi';
import { IoMdRefresh } from 'react-icons/io';
import { Button, Typography } from '@mui/material';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import ConfirmDialog from '../components/ConfirmDialog';

export default function CartPage() {
  const { cartItems, loading, cartTotal, updateQuantity, removeItem, clearCart, refetch } = useCartItems();
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<() => void>(() => {});
  const [confirmMsg, setConfirmMsg] = useState({ title: '', message: '' });

  const overviewStats = [
    { value: cartItems.length.toString(), label: 'Articles dans le panier', iconColor: 'text-slate-600', bgColor: 'bg-gray-800' },
    { value: cartItems.reduce((sum, item) => sum + item.quantity, 0).toString(), label: 'Quantité totale', iconColor: 'text-blue-600', bgColor: 'bg-blue-900' },
    { value: `${cartTotal.toLocaleString()} FC`, label: 'Total panier', iconColor: 'text-amber-600', bgColor: 'bg-amber-900' },
  ];

  const filteredItems = cartItems.filter(item =>
    item.nom.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openConfirm = (title: string, message: string, action: () => void) => {
    setConfirmMsg({ title, message });
    setConfirmAction(() => action);
    setConfirmOpen(true);
  };

  const handleRemove = (id: string) => {
    openConfirm('Supprimer l\'article', 'Supprimer cet article du panier ?', () => removeItem(id));
  };

  const columns: Column<CartItem>[] = [
    {
      key: 'image',
      header: 'Image',
      sortable: false,
      render: (row) => (
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
          {row.image ? (
            <img src={row.image} alt={row.nom} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          ) : <Image className="w-5 h-5 text-gray-400" />}
        </div>
      ),
    },
    {
      key: 'nom',
      header: 'Article',
      sortable: true,
      render: (row) => <span className="text-xs font-bold text-[#101936]">{row.nom}</span>,
    },
    {
      key: 'size',
      header: 'Taille',
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-700">
          {row.size}
        </span>
      ),
    },
    {
      key: 'prix',
      header: 'Prix unitaire',
      sortable: true,
      render: (row) => <span className="text-xs font-bold text-[#101936]">{row.prix.toLocaleString()} FC</span>,
    },
    {
      key: 'quantity',
      header: 'Quantité',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2">
          <button onClick={(e) => { e.stopPropagation(); if (row.quantity > 1) updateQuantity(row._id, row.quantity - 1); }} className="p-1 hover:bg-gray-100 rounded-md transition-colors border border-gray-200">
            <Minus className="w-3 h-3 text-gray-600" />
          </button>
          <span className="text-xs font-bold text-[#101936] w-6 text-center">{row.quantity}</span>
          <button onClick={(e) => { e.stopPropagation(); updateQuantity(row._id, row.quantity + 1); }} className="p-1 hover:bg-gray-100 rounded-md transition-colors border border-gray-200">
            <Plus className="w-3 h-3 text-gray-600" />
          </button>
        </div>
      ),
    },
    {
      key: 'total',
      header: 'Sous-total',
      sortable: false,
      render: (row) => <span className="text-xs font-bold text-green-700">{(row.prix * row.quantity).toLocaleString()} FC</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      sortable: false,
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <button onClick={(e) => { e.stopPropagation(); handleRemove(row._id); }} className="px-[10px] py-2 cursor-pointer hover:bg-red-50 border border-red-300 rounded-md transition-colors" title="Supprimer">
            <Trash2 className="w-[14px] h-[14px] text-red-600" />
          </button>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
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
                <input type="text" placeholder="Rechercher un article..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
              </div>
            </div>
            <div className="flex items-center gap-x-3">
              <Button size="small" variant="outlined" startIcon={<IoMdRefresh />} onClick={() => { setSearchQuery(''); refetch(); }} sx={{ padding: '7px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Actualiser</Typography>
              </Button>
              {cartItems.length > 0 && (
                <Button size="small" variant="contained" color="error" startIcon={<Trash2 size={14} />} onClick={() => openConfirm('Vider le panier', 'Êtes-vous sûr de vouloir vider tout le panier ? Cette action est irréversible.', () => clearCart())} sx={{ padding: '8px 17px' }}>
                  <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Vider le panier</Typography>
                </Button>
              )}
            </div>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow-xl border border-gray-100 p-12 text-center">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-sm font-medium text-gray-900">Le panier est vide</p>
            <p className="text-xs text-gray-500 mt-1">Aucun article dans le panier</p>
          </div>
        ) : (
          <DataTable data={filteredItems} columns={columns} selectable={false} />
        )}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => { confirmAction(); setConfirmOpen(false); }}
        title={confirmMsg.title}
        message={confirmMsg.message}
        variant="danger"
        confirmText="Supprimer"
      />
    </MainLayout>
  );
}

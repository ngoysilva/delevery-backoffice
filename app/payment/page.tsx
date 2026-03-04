'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { PaymentMethod } from '@/app/types';
import { usePaymentMethods } from '@/app/hooks';
import { Plus, Pencil, Trash2, Power, Loader2 } from 'lucide-react';
import { AiOutlineDashboard } from 'react-icons/ai';
import { FiSearch } from 'react-icons/fi';
import { IoMdRefresh } from 'react-icons/io';
import { Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Switch, FormControlLabel, Select as MuiSelect, MenuItem } from '@mui/material';
import ThreeDotsLoader from '../components/ThreeDotsLoader';

export default function PaymentPage() {
  const { paymentMethods, loading, addPaymentMethod, updatePaymentMethod, deletePaymentMethod, toggleActive, refetch } = usePaymentMethods();
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPm, setEditingPm] = useState<PaymentMethod | null>(null);
  const [formData, setFormData] = useState({ name: '', color: '#4CAF50', type: 'mobile_money', isActive: true });

  const overviewStats = [
    { value: paymentMethods.length.toString(), label: 'Total Méthodes', iconColor: 'text-slate-600', bgColor: 'bg-gray-800' },
    { value: paymentMethods.filter(p => p.isActive).length.toString(), label: 'Actives', iconColor: 'text-green-600', bgColor: 'bg-emerald-900' },
    { value: paymentMethods.filter(p => !p.isActive).length.toString(), label: 'Inactives', iconColor: 'text-red-600', bgColor: 'bg-red-900' },
  ];

  const filteredMethods = paymentMethods.filter(pm =>
    pm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pm.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenDialog = (pm?: PaymentMethod) => {
    if (pm) {
      setEditingPm(pm);
      setFormData({ name: pm.name, color: pm.color, type: pm.type, isActive: pm.isActive });
    } else {
      setEditingPm(null);
      setFormData({ name: '', color: '#4CAF50', type: 'mobile_money', isActive: true });
    }
    setOpenDialog(true);
  };

  const handleSave = () => {
    if (editingPm) {
      updatePaymentMethod(editingPm._id, formData);
    } else {
      addPaymentMethod(formData as Omit<PaymentMethod, '_id'>);
    }
    setOpenDialog(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce moyen de paiement ?')) deletePaymentMethod(id);
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      mobile_money: 'Mobile Money',
      card: 'Carte bancaire',
      cash: 'Espèces',
      bank_transfer: 'Virement bancaire',
    };
    return labels[type] || type;
  };

  const columns: Column<PaymentMethod>[] = [
    {
      key: 'color',
      header: 'Couleur',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg border border-gray-200" style={{ backgroundColor: row.color }} />
          <span className="text-[11px] text-gray-500 font-mono">{row.color}</span>
        </div>
      ),
    },
    {
      key: 'name',
      header: 'Nom',
      sortable: true,
      render: (row) => <span className="text-xs font-bold text-[#101936]">{row.name}</span>,
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-700">
          {getTypeLabel(row.type)}
        </span>
      ),
    },
    {
      key: 'isActive',
      header: 'Statut',
      sortable: true,
      render: (row) => (
        <button onClick={(e) => { e.stopPropagation(); toggleActive(row._id); }} className="cursor-pointer">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${row.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            <Power className="w-3 h-3" />
            {row.isActive ? 'Actif' : 'Inactif'}
          </span>
        </button>
      ),
    },
    {
      key: 'createdAt',
      header: 'Date de création',
      sortable: true,
      render: (row) => (
        <span className="text-xs text-gray-500">
          {row.createdAt ? new Date(row.createdAt).toLocaleDateString('fr-FR') : '-'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      sortable: false,
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <button onClick={(e) => { e.stopPropagation(); handleOpenDialog(row); }} className="px-[10px] py-2 cursor-pointer border border-blue-300 hover:bg-blue-50 rounded-md transition-colors" title="Modifier">
            <Pencil className="w-[14px] h-[14px] text-blue-600" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }} className="px-[10px] py-2 cursor-pointer hover:bg-red-50 border border-red-300 rounded-md transition-colors" title="Supprimer">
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
                <input type="text" placeholder="Rechercher un moyen de paiement..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
              </div>
            </div>
            <div className="flex items-center gap-x-3">
              <Button size="small" variant="outlined" startIcon={<IoMdRefresh />} onClick={() => { setSearchQuery(''); refetch(); }} sx={{ padding: '7px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Actualiser</Typography>
              </Button>
              <Button size="small" variant="contained" startIcon={<Plus size={14} />} onClick={() => handleOpenDialog()} sx={{ background: '#071F43', padding: '8px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Ajouter</Typography>
              </Button>
            </div>
          </div>
        </div>

        <DataTable data={filteredMethods} columns={columns} searchable={false} selectable={false} />
      </div>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700 }}>
          {editingPm ? 'Modifier le moyen de paiement' : 'Ajouter un moyen de paiement'}
        </DialogTitle>
        <DialogContent>
          <div className="space-y-3 pt-2">
            <TextField label="Nom" fullWidth size="small" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <div className="flex items-center gap-3">
              <TextField label="Couleur" fullWidth size="small" value={formData.color} onChange={(e) => setFormData({ ...formData, color: e.target.value })} />
              <input type="color" value={formData.color} onChange={(e) => setFormData({ ...formData, color: e.target.value })} className="w-10 h-10 rounded cursor-pointer border border-gray-200" />
            </div>
            <TextField label="Type" fullWidth size="small" select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
              <MenuItem value="mobile_money">Mobile Money</MenuItem>
              <MenuItem value="card">Carte bancaire</MenuItem>
              <MenuItem value="cash">Espèces</MenuItem>
              <MenuItem value="bank_transfer">Virement bancaire</MenuItem>
            </TextField>
            <FormControlLabel control={<Switch checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} />} label="Actif" />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small">Annuler</Button>
          <Button onClick={handleSave} variant="contained" size="small" sx={{ background: '#071F43' }}>
            {editingPm ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    </MainLayout>
  );
}

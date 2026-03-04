'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { Promo } from '@/app/types';
import { usePromos } from '@/app/hooks';
import { Plus, Pencil, Trash2, Eye, Power, Loader2 } from 'lucide-react';
import { AiOutlineDashboard } from 'react-icons/ai';
import { FiSearch } from 'react-icons/fi';
import { IoMdRefresh } from 'react-icons/io';
import { Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Switch, FormControlLabel } from '@mui/material';
import ThreeDotsLoader from '../components/ThreeDotsLoader';

export default function PromosPage() {
  const { promos, loading, addPromo, updatePromo, deletePromo, toggleActive, refetch } = usePromos();
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Promo | null>(null);
  const [formData, setFormData] = useState({
    badge: '', title: '', subtitle: '', note: '', colors: ['#E8453C', '#F5A623'], image: '', isActive: true, startDate: '', endDate: ''
  });

  const overviewStats = [
    { value: promos.length.toString(), label: 'Total Promotions', iconColor: 'text-slate-600', bgColor: 'bg-gray-800' },
    { value: promos.filter(p => p.isActive).length.toString(), label: 'Actives', iconColor: 'text-green-600', bgColor: 'bg-emerald-900' },
    { value: promos.filter(p => !p.isActive).length.toString(), label: 'Inactives', iconColor: 'text-red-600', bgColor: 'bg-red-900' },
  ];

  const filteredPromos = promos.filter(promo =>
    promo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    promo.badge.toLowerCase().includes(searchQuery.toLowerCase()) ||
    promo.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenDialog = (promo?: Promo) => {
    if (promo) {
      setEditingPromo(promo);
      setFormData({
        badge: promo.badge, title: promo.title, subtitle: promo.subtitle,
        note: promo.note || '', colors: promo.colors, image: promo.image || '',
        isActive: promo.isActive, startDate: promo.startDate.split('T')[0], endDate: promo.endDate.split('T')[0],
      });
    } else {
      setEditingPromo(null);
      setFormData({ badge: '', title: '', subtitle: '', note: '', colors: ['#E8453C', '#F5A623'], image: '', isActive: true, startDate: '', endDate: '' });
    }
    setOpenDialog(true);
  };

  const handleSave = () => {
    const data = {
      badge: formData.badge, title: formData.title, subtitle: formData.subtitle,
      note: formData.note || null, colors: formData.colors, image: formData.image || null,
      isActive: formData.isActive,
      startDate: new Date(formData.startDate).toISOString(),
      endDate: new Date(formData.endDate).toISOString(),
    };
    if (editingPromo) {
      updatePromo(editingPromo._id, data);
    } else {
      addPromo(data as Omit<Promo, '_id'>);
    }
    setOpenDialog(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette promotion ?')) deletePromo(id);
  };

  const columns: Column<Promo>[] = [
    {
      key: 'badge',
      header: 'Badge',
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold" style={{ background: `linear-gradient(135deg, ${row.colors[0]}20, ${row.colors[1]}20)`, color: row.colors[0] }}>
          {row.badge}
        </span>
      ),
    },
    {
      key: 'title',
      header: 'Titre',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-bold text-[#101936]">{row.title}</div>
          <div className="text-[11px] text-gray-500">{row.subtitle}</div>
        </div>
      ),
    },
    {
      key: 'colors',
      header: 'Couleurs',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-1">
          {row.colors.map((color, idx) => (
            <div key={idx} className="w-5 h-5 rounded-full border border-gray-200" style={{ backgroundColor: color }} title={color} />
          ))}
        </div>
      ),
    },
    {
      key: 'startDate',
      header: 'Période',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs text-[#101936]">{new Date(row.startDate).toLocaleDateString('fr-FR')}</div>
          <div className="text-[11px] text-gray-500">→ {new Date(row.endDate).toLocaleDateString('fr-FR')}</div>
        </div>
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
            {row.isActive ? 'Active' : 'Inactive'}
          </span>
        </button>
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
                <input type="text" placeholder="Rechercher une promotion..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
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

        <DataTable data={filteredPromos} columns={columns} searchable={false} selectable={false} />
      </div>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700 }}>
          {editingPromo ? 'Modifier la promotion' : 'Ajouter une promotion'}
        </DialogTitle>
        <DialogContent>
          <div className="space-y-3 pt-2">
            <TextField label="Badge" fullWidth size="small" value={formData.badge} onChange={(e) => setFormData({ ...formData, badge: e.target.value })} />
            <TextField label="Titre" fullWidth size="small" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            <TextField label="Sous-titre" fullWidth size="small" value={formData.subtitle} onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })} />
            <TextField label="Note (optionnel)" fullWidth size="small" value={formData.note} onChange={(e) => setFormData({ ...formData, note: e.target.value })} />
            <TextField label="URL image (optionnel)" fullWidth size="small" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <TextField label="Date début" type="date" fullWidth size="small" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} InputLabelProps={{ shrink: true }} />
              <TextField label="Date fin" type="date" fullWidth size="small" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} InputLabelProps={{ shrink: true }} />
            </div>
            <FormControlLabel control={<Switch checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} />} label="Active" />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small">Annuler</Button>
          <Button onClick={handleSave} variant="contained" size="small" sx={{ background: '#071F43' }}>
            {editingPromo ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    </MainLayout>
  );
}

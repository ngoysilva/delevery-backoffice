'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { Promo } from '@/app/types';
import { usePromos } from '@/app/hooks';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiPower, FiList, FiCheckCircle, FiXCircle, FiDownload } from 'react-icons/fi';
import { MdViewColumn } from 'react-icons/md';
import { IoMdRefresh, IoMdClose } from 'react-icons/io';
import { Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Switch, FormControlLabel } from '@mui/material';
import { Input } from '../components/ui/input';
import ImageUpload from '../components/ImageUpload';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import ConfirmDialog from '../components/ConfirmDialog';
import { toast } from 'react-toastify';
import { getFirstMissingRequired, createKeyDownHandler } from '../lib/validation';

export default function PromosPage() {
  const { promos, loading, addPromo, updatePromo, deletePromo, toggleActive, refetch } = usePromos();
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Promo | null>(null);
  const [formData, setFormData] = useState({
    badge: '', title: '', subtitle: '', note: '', colors: ['#E8453C', '#F5A623'], image: '', isActive: true, startDate: '', endDate: ''
  });
  const [showColumnPicker, setShowColumnPicker] = useState(false);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<() => void>(() => { });
  const [confirmMsg, setConfirmMsg] = useState({ title: '', message: '', variant: 'warning' as 'danger' | 'warning' });

  const now = new Date();
  const expiredCount = promos.filter(p => new Date(p.endDate) < now).length;
  const overviewStats = [
    { value: promos.length.toString(), label: 'Total Promotions', icon: FiList, iconBg: 'bg-slate-100', iconColor: 'text-slate-600', cardBg: 'bg-slate-100/60' },
    { value: promos.filter(p => p.isActive && new Date(p.endDate) >= now).length.toString(), label: 'Actives', icon: FiCheckCircle, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', cardBg: 'bg-emerald-100/60' },
    { value: promos.filter(p => !p.isActive).length.toString(), label: 'Inactives', icon: FiXCircle, iconBg: 'bg-red-100', iconColor: 'text-red-600', cardBg: 'bg-red-100/60' },
    { value: expiredCount.toString(), label: 'Expirées', icon: FiXCircle, iconBg: 'bg-amber-100', iconColor: 'text-amber-600', cardBg: 'bg-amber-100/60' },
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
        badge: promo.badge,
        title: promo.title,
        subtitle: promo.subtitle,
        note: promo.note || '',
        colors: promo.colors ?? ['#E8453C', '#F5A623'],
        image: promo.image || '',
        isActive: promo.isActive,
        startDate: promo.startDate ? promo.startDate.toString().split('T')[0] : '',
        endDate: promo.endDate ? promo.endDate.toString().split('T')[0] : '',
      });
    } else {
      setEditingPromo(null);
      setFormData({ badge: '', title: '', subtitle: '', note: '', colors: ['#E8453C', '#F5A623'], image: '', isActive: true, startDate: '', endDate: '' });
    }
    setOpenDialog(true);
  };

  const openConfirm = (title: string, message: string, action: () => void, variant: 'danger' | 'warning' = 'warning') => {
    setConfirmMsg({ title, message, variant });
    setConfirmAction(() => action);
    setConfirmOpen(true);
  };

  const handleSave = () => {
    const missing = getFirstMissingRequired([
      { value: formData.badge?.trim(), label: 'Badge' },
      { value: formData.title?.trim(), label: 'Titre' },
      { value: formData.subtitle?.trim(), label: 'Sous-titre' },
      { value: formData.startDate, label: 'Date début' },
      { value: formData.endDate, label: 'Date fin' },
    ]);
    if (missing) {
      toast.warning(`Le champ « ${missing} » est obligatoire.`);
      return;
    }
    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      toast.warning('La date de fin doit être après la date de début.');
      return;
    }
    const data = {
      badge: formData.badge,
      title: formData.title,
      subtitle: formData.subtitle,
      note: formData.note || null,
      colors: formData.colors,
      image: formData.image || null,
      isActive: formData.isActive,
      startDate: new Date(formData.startDate).toISOString(),
      endDate: new Date(formData.endDate).toISOString(),
    };
    const isEdit = !!editingPromo;
    openConfirm(
      isEdit ? 'Modifier la promotion' : 'Ajouter une promotion',
      isEdit ? 'Confirmer la modification de cette promotion ?' : 'Confirmer l\'ajout de cette nouvelle promotion ?',
      () => {
        if (editingPromo) {
          updatePromo(editingPromo._id, data);
        } else {
          addPromo(data as Omit<Promo, '_id'>);
        }
        setOpenDialog(false);
      },
    );
  };

  const handleDelete = (id: string) => {
    openConfirm('Supprimer la promotion', 'Êtes-vous sûr de vouloir supprimer cette promotion ? Cette action est irréversible.', () => deletePromo(id), 'danger');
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
      render: (row) => {
        const isExpired = new Date(row.endDate) < new Date();
        return (
          <div>
            <div className="text-xs text-[#101936]">{new Date(row.startDate).toLocaleDateString('fr-FR')} → {new Date(row.endDate).toLocaleDateString('fr-FR')}</div>
            {isExpired && <span className="text-[10px] text-amber-600 font-medium">Expirée</span>}
          </div>
        );
      },
    },
    {
      key: 'isActive',
      header: 'Statut',
      sortable: true,
      render: (row) => (
        <button onClick={(e) => { e.stopPropagation(); toggleActive(row._id); }} className="cursor-pointer">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${row.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            <FiPower className="w-3 h-3" />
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
            <FiEdit2 className="w-[14px] h-[14px] text-blue-600" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }} className="px-[10px] py-2 cursor-pointer hover:bg-red-50 border border-red-300 rounded-md transition-colors" title="Supprimer">
            <FiTrash2 className="w-[14px] h-[14px] text-red-600" />
          </button>
        </div>
      ),
    },
  ];

  const visibleColumns = columns.filter((col) => !hiddenColumns.has(col.key));

  const handleExport = () => {
    const exportCols = columns.filter((c) => c.key !== 'actions' && !hiddenColumns.has(c.key));
    const header = exportCols.map((c) => c.header).join(',');
    const rows = filteredPromos.map((row) =>
      exportCols.map((col) => {
        const val = row[col.key as keyof Promo];
        if (val == null) return '';
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `promos_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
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
              <Button size="small" variant="contained" startIcon={<FiPlus size={14} />} onClick={() => handleOpenDialog()} sx={{ padding: '8px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Ajouter</Typography>
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 mb-4">
          <div className="relative">
            <button onClick={() => setShowColumnPicker(!showColumnPicker)} className={`inline-flex items-center gap-1.5 px-3 py-[7px] text-[11px] font-medium border rounded-md cursor-pointer transition-colors ${showColumnPicker ? 'border-blue-400 text-blue-600 bg-blue-50' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
              <MdViewColumn className="w-3.5 h-3.5" />Colonnes
            </button>
            {showColumnPicker && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowColumnPicker(false)} />
                <div className="absolute left-0 top-full mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[180px]">
                  {columns.map((col) => col.key !== 'actions' && (
                    <label key={col.key} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 cursor-pointer text-xs text-gray-700">
                      <input type="checkbox" checked={!hiddenColumns.has(col.key)} onChange={() => { const n = new Set(hiddenColumns); if (n.has(col.key)) n.delete(col.key); else n.add(col.key); setHiddenColumns(n); }} className="w-3.5 h-3.5 rounded border-gray-300 cursor-pointer" />
                      {col.header}
                    </label>
                  ))}
                </div>
              </>
            )}
          </div>
          <button onClick={handleExport} className="inline-flex items-center gap-1.5 px-3 py-[7px] text-[11px] font-medium border border-gray-300 text-gray-600 rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
            <FiDownload className="w-3.5 h-3.5" />Exporter
          </button>
        </div>

        <DataTable
          data={filteredPromos}
          columns={visibleColumns}
          selectable
          paginated
          defaultPageSize={10}
          onBulkDelete={(selected) => {
            openConfirm('Suppression multiple', `Supprimer ${selected.length} promotion(s) ? Cette action est irréversible.`, () => selected.forEach((promo) => deletePromo(promo._id)), 'danger');
          }}
        />
      </div>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth
        sx={{
          padding: '10px',
          borderRadius: 'none',
          '& .MuiDialog-paper': { maxWidth: 800, width: '100%' },
        }}>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'capitalize', color: '#101936', backgroundColor: '#f9f9f9', marginBottom: '20px', borderBottom: '1px solid #f7f7f7', paddingTop: '10px', paddingBottom: '10px' }}>
          <div className='flex items-center justify-between'>
            {editingPromo ? 'Modifier la promotion' : 'Ajouter une promotion'}
            <div className='hover:bg-gray-100 p-2 rounded-full cursor-pointer' onClick={() => setOpenDialog(false)}>
              <IoMdClose className="w-4 h-4 text-gray-500 cursor-pointer" />
            </div>
          </div>
        </DialogTitle>
        <DialogContent sx={{ padding: '20px' }}>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <Input label="Badge" value={formData.badge} onChange={(e) => setFormData({ ...formData, badge: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} placeholder="Ex: Nouveau" />
            <Input label="Titre" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} placeholder="Ex: Première commande" />
            <Input label="Sous-titre" value={formData.subtitle} onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} placeholder="Ex: -15% pour vous" />
            <Input label="Note (optionnel)" value={formData.note} onChange={(e) => setFormData({ ...formData, note: e.target.value })} placeholder="Ex: * Valable au-dessus de 150€" />

            <ImageUpload value={formData.image} onChange={(url) => setFormData({ ...formData, image: url })} folder="promos" label="Image de la promotion (optionnel)" className="col-span-2" />
            <Input label="Date début" type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} required />
            <Input label="Date fin" type="date" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} required />
            {formData.startDate && formData.endDate && new Date(formData.endDate) < new Date(formData.startDate) && (
              <p className="col-span-2 text-xs text-amber-600">La date de fin doit être après la date de début.</p>
            )}

            <div className='col-span-2 flex items-center justify-between'>
              <FormControlLabel control={<Switch checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} />} label="Active" className="col-span-2" />
              <div className="col-span-2 flex items-end gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">Couleur 1</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={formData.colors[0] || '#E8453C'} onChange={(e) => setFormData({ ...formData, colors: [e.target.value, formData.colors[1] || '#F5A623'] })} className="w-10 h-10 rounded border border-gray-300 cursor-pointer p-0" />
                    <span className="text-xs text-gray-500">{formData.colors[0] || '#E8453C'}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">Couleur 2</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={formData.colors[1] || '#F5A623'} onChange={(e) => setFormData({ ...formData, colors: [formData.colors[0] || '#E8453C', e.target.value] })} className="w-10 h-10 rounded border border-gray-300 cursor-pointer p-0" />
                    <span className="text-xs text-gray-500">{formData.colors[1] || '#F5A623'}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small" sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}>Annuler</Button>
          <Button size="small" variant="contained" onClick={handleSave} sx={{ padding: '8px 17px' }}>
            <Typography sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}> {editingPromo ? 'Modifier' : 'Ajouter'}</Typography>
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => { confirmAction(); setConfirmOpen(false); }}
        title={confirmMsg.title}
        message={confirmMsg.message}
        variant={confirmMsg.variant}
        confirmText={confirmMsg.variant === 'danger' ? 'Supprimer' : 'Confirmer'}
      />
    </MainLayout>
  );
}

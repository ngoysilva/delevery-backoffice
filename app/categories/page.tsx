'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { FoodCategory } from '@/app/types';
import { useCategories } from '@/app/hooks';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiImage, FiDownload, FiCheckCircle, FiXCircle, FiRefreshCw } from 'react-icons/fi';
import { IoMdClose, IoMdRefresh } from 'react-icons/io';
import { MdGridOn, MdRestaurant, MdPauseCircle, MdViewColumn } from 'react-icons/md';
import {
  Button, Typography, Dialog, DialogTitle,
  DialogContent, DialogActions,
} from '@mui/material';
import { Input } from '../components/ui/input';
import ImageUpload from '../components/ImageUpload';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import ConfirmDialog from '../components/ConfirmDialog';
import { toast } from 'react-toastify';
import { getFirstMissingRequired, createKeyDownHandler } from '../lib/validation';
import '../styles/dialog.css';

const STATUS_CONFIG = {
  active: { label: 'Active', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  inactive: { label: 'Inactive', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', dot: 'bg-amber-500' },
  suspended: { label: 'Suspendue', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-500' },
};

export default function CategoriesPage() {
  const {
    categories, stats, loading, addCategory,
    updateCategory, deleteCategory, toggleStatus,
    syncFoodCounts, refetch,
  } = useCategories();

  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState<FoodCategory | null>(null);
  const [formData, setFormData] = useState({ nom: '', image: '' });
  const [showColumnPicker, setShowColumnPicker] = useState(false);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<() => void>(() => { });
  const [confirmMsg, setConfirmMsg] = useState({ title: '', message: '', variant: 'warning' as 'danger' | 'warning' | 'success' | 'info' });

  const filteredCategories = categories.filter((cat) => {
    const matchSearch = cat.nom.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || cat.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleOpenDialog = (category?: FoodCategory) => {
    if (category) {
      setEditingCategory(category);
      setFormData({ nom: category.nom, image: category.image });
    } else {
      setEditingCategory(null);
      setFormData({ nom: '', image: '' });
    }
    setOpenDialog(true);
  };

  const openConfirm = (title: string, message: string, action: () => void, variant: 'danger' | 'warning' | 'success' | 'info' = 'warning') => {
    setConfirmMsg({ title, message, variant });
    setConfirmAction(() => action);
    setConfirmOpen(true);
  };

  const handleSave = () => {
    const missing = getFirstMissingRequired([
      { value: formData.nom?.trim(), label: 'Nom de la catégorie' },
      { value: formData.image?.trim(), label: 'Image' },
    ]);
    if (missing) {
      toast.warning(`Le champ « ${missing} » est obligatoire.`);
      return;
    }
    const isEdit = !!editingCategory;
    openConfirm(
      isEdit ? 'Modifier la catégorie' : 'Ajouter une catégorie',
      isEdit ? 'Confirmer la modification de cette catégorie ?' : 'Confirmer l\'ajout de cette nouvelle catégorie ?',
      () => {
        if (editingCategory) {
          updateCategory(editingCategory._id, formData);
        } else {
          addCategory({ nom: formData.nom, image: formData.image });
        }
        setOpenDialog(false);
      },
    );
  };

  const handleDelete = (id: string) => {
    openConfirm('Supprimer la catégorie', 'Êtes-vous sûr de vouloir supprimer cette catégorie ? Cette action est irréversible.', () => deleteCategory(id), 'danger');
  };

  const handleToggleStatus = (cat: FoodCategory) => {
    const isSuspended = cat.status === 'suspended';
    openConfirm(
      isSuspended ? 'Réactiver la catégorie' : 'Suspendre la catégorie',
      isSuspended ? `Réactiver la catégorie "${cat.nom}" ?` : `Suspendre la catégorie "${cat.nom}" ?`,
      () => toggleStatus(cat._id, isSuspended ? 'active' : 'suspended'),
      isSuspended ? 'success' : 'warning',
    );
  };

  const statCards = [
    {
      value: stats.total,
      label: 'Total Catégories',
      icon: MdGridOn,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      cardBg: 'bg-blue-100/60',
      pct: stats.total > 0 ? '+100%' : '0%',
      pctUp: true,
    },
    {
      value: stats.active,
      label: 'Actives',
      icon: FiCheckCircle,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      cardBg: 'bg-emerald-100/60',
      pct: stats.total > 0 ? `${((stats.active / stats.total) * 100).toFixed(1)}%` : '0%',
      pctUp: true,
    },
    {
      value: stats.inactive,
      label: 'Inactives',
      icon: FiXCircle,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      cardBg: 'bg-amber-100/60',
      pct: stats.total > 0 ? `${((stats.inactive / stats.total) * 100).toFixed(1)}%` : '0%',
      pctUp: false,
    },
    {
      value: stats.totalFoods,
      label: 'Total Plats',
      icon: MdRestaurant,
      iconBg: 'bg-cyan-100',
      iconColor: 'text-cyan-600',
      cardBg: 'bg-cyan-100/60',
      pct: stats.suspended > 0 ? `${stats.suspended} susp.` : '0 susp.',
      pctUp: false,
    },
  ];

  const columns: Column<FoodCategory>[] = [
    {
      key: 'image',
      header: 'Image',
      sortable: false,
      render: (row) => (
        <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
          {row.image ? (
            <img src={row.image} alt={row.nom} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden'); }} />
          ) : null}
          <FiImage className={`w-5 h-5 text-gray-400 ${row.image ? 'hidden' : ''}`} />
        </div>
      ),
    },
    {
      key: 'nom',
      header: 'Nom',
      sortable: true,
      render: (row) => <span className="text-xs font-bold text-[#101936]">{row.nom}</span>,
    },
    {
      key: 'status',
      header: 'Statut',
      sortable: true,
      render: (row) => {
        const cfg = STATUS_CONFIG[row.status] || STATUS_CONFIG.inactive;
        return (
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${cfg.bg} ${cfg.color} ${cfg.border} border`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {cfg.label}
          </span>
        );
      },
    },
    {
      key: 'foodCount',
      header: 'Plats',
      sortable: true,
      align: 'center',
      render: (row) => (
        <span className={`text-xs font-semibold ${(row.foodCount || 0) > 0 ? 'text-emerald-600' : 'text-gray-400'}`}>
          {row.foodCount || 0}
        </span>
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
      align: 'center',
      render: (row) => (
        <div className="flex items-center justify-center gap-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); handleToggleStatus(row); }}
            className={`px-[8px] py-1.5 cursor-pointer border rounded-md transition-colors text-[11px] font-medium ${row.status === 'suspended'
              ? 'border-emerald-300 text-emerald-600 hover:bg-emerald-50'
              : 'border-orange-300 text-orange-600 hover:bg-orange-50'
              }`}
            title={row.status === 'suspended' ? 'Réactiver' : 'Suspendre'}
          >
            {row.status === 'suspended' ? <FiCheckCircle className="w-3.5 h-3.5" /> : <MdPauseCircle className="w-3.5 h-3.5" />}
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleOpenDialog(row); }} className="px-[8px] py-1.5 cursor-pointer border border-blue-300 hover:bg-blue-50 rounded-md transition-colors" title="Modifier">
            <FiEdit2 className="w-3.5 h-3.5 text-blue-600" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }} className="px-[8px] py-1.5 cursor-pointer hover:bg-red-50 border border-red-300 rounded-md transition-colors" title="Supprimer">
            <FiTrash2 className="w-3.5 h-3.5 text-red-600" />
          </button>
        </div>
      ),
    },
  ];

  const visibleColumns = columns.filter((col) => !hiddenColumns.has(col.key));

  const handleExport = () => {
    const exportCols = columns.filter((c) => c.key !== 'actions' && !hiddenColumns.has(c.key));
    const header = exportCols.map((c) => c.header).join(',');
    const rows = filteredCategories.map((row) =>
      exportCols.map((col) => {
        const val = row[col.key as keyof FoodCategory];
        if (val == null) return '';
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `categories_${new Date().toISOString().slice(0, 10)}.csv`;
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className={`rounded-sm px-5 py-2 ${card.cardBg}`}>
              <div className="flex items-center justify-between mb-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <span className={`text-[12px] font-semibold ${card.pctUp ? 'text-emerald-600' : 'text-red-500'}`}>
                  {card.pctUp ? '↑' : '↓'} {card.pct}
                </span>
              </div>
              <div className='px-2'>
                <p className="text-xl font-bold text-gray-900">{card.value}</p>
                <p className="text-[10px] text-gray-500 mt-1">{card.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-8">
        <div className="px-1 mb-4 border-b border-gray-300">
          <div className="mt-4 mb-5 flex justify-between items-center flex-wrap gap-3">
            <div className="flex items-center gap-x-3 flex-1 min-w-0">
              <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[10px]">
                <FiSearch className="text-gray-900" />
                <input type="text" placeholder="Rechercher une catégorie..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
              </div>
              <div className="flex items-center gap-1">
                {[
                  { key: 'all', label: 'Tous' },
                  { key: 'active', label: 'Actives' },
                  { key: 'inactive', label: 'Inactives' },
                  { key: 'suspended', label: 'Suspendues' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setStatusFilter(tab.key)}
                    className={`px-5 py-[9px] text-[11px] hover:bg-gray-100 font-medium rounded-md cursor-pointer transition-colors ${statusFilter === tab.key
                      ? 'border border-primary/50 text-gray-700'
                      : 'text-gray-600 '
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-x-3">
              <Button size="small" variant="outlined" startIcon={<FiRefreshCw size={14} />} onClick={syncFoodCounts} sx={{ padding: '7px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Sync plats</Typography>
              </Button>
              <Button size="small" variant="outlined" startIcon={<IoMdRefresh />} onClick={() => { setSearchQuery(''); setStatusFilter('all'); refetch(); }} sx={{ padding: '7px 17px' }}>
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
            <button
              onClick={() => setShowColumnPicker(!showColumnPicker)}
              className={`inline-flex items-center gap-1.5 px-3 py-[7px] text-[11px] font-medium border rounded-md cursor-pointer transition-colors ${showColumnPicker ? 'border-blue-400 text-blue-600 bg-blue-50' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
            >
              <MdViewColumn className="w-3.5 h-3.5" />
              Colonnes
            </button>
            {showColumnPicker && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowColumnPicker(false)} />
                <div className="absolute left-0 top-full mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[180px]">
                  {columns.map((col) => col.key !== 'actions' && (
                    <label key={col.key} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 cursor-pointer text-xs text-gray-700">
                      <input
                        type="checkbox"
                        checked={!hiddenColumns.has(col.key)}
                        onChange={() => {
                          const next = new Set(hiddenColumns);
                          if (next.has(col.key)) next.delete(col.key); else next.add(col.key);
                          setHiddenColumns(next);
                        }}
                        className="w-3.5 h-3.5 rounded border-gray-300 cursor-pointer"
                      />
                      {col.header}
                    </label>
                  ))}
                </div>
              </>
            )}
          </div>
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-[7px] text-[11px] font-medium border border-gray-300 text-gray-600 rounded-md hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <FiDownload className="w-3.5 h-3.5" />
            Exporter
          </button>
        </div>

        <DataTable
          data={filteredCategories}
          columns={visibleColumns}
          selectable
          paginated
          defaultPageSize={10}
          onBulkDelete={(selected) => {
            openConfirm('Suppression multiple', `Supprimer ${selected.length} catégorie(s) ? Cette action est irréversible.`, () => selected.forEach((cat) => deleteCategory(cat._id)), 'danger');
          }}
        />
      </div>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth
        sx={{
          padding: '10px',
          borderRadius: 'none',
          '& .MuiDialog-paper': { maxWidth: 800, width: '100%' },
        }}
      >
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'capitalize', color: '#101936', backgroundColor: '#f9f9f9', marginBottom: '20px', borderBottom: '1px solid #f7f7f7', paddingTop: '10px', paddingBottom: '10px' }}>
          <div className='flex items-center justify-between'>
            {editingCategory ? 'Modifier la catégorie' : 'Ajouter une catégorie'}
            <div className='hover:bg-gray-100 p-2 rounded-full cursor-pointer' onClick={() => setOpenDialog(false)} >
              <IoMdClose className="w-4 h-4  text-gray-500 cursor-pointer" />
            </div>
          </div>
        </DialogTitle>

        <DialogContent sx={{ padding: '20px' }}>
          <Input label="Nom" value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} className="mb-4" />
          <ImageUpload value={formData.image} onChange={(url) => setFormData({ ...formData, image: url })} folder="categories" label="Image de la catégorie" />
        </DialogContent>
        
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small" sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}>Annuler</Button>
          <Button size="small" variant="contained" onClick={handleSave} sx={{ padding: '8px 17px' }}>
            <Typography sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}> {editingCategory ? 'Modifier' : 'Ajouter'}</Typography>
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

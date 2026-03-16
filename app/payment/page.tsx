'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { PaymentMethod } from '@/app/types';
import { usePaymentMethods } from '@/app/hooks';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiPower, FiList, FiCheckCircle, FiXCircle, FiDownload } from 'react-icons/fi';
import { MdViewColumn } from 'react-icons/md';
import { IoMdRefresh, IoMdClose } from 'react-icons/io';
import { Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, Switch, FormControlLabel, Autocomplete } from '@mui/material';
import { Input } from '../components/ui/input';
import { Select as ShadcnSelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import ImageUpload from '../components/ImageUpload';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import ConfirmDialog from '../components/ConfirmDialog';
import { toast } from 'react-toastify';
import { getFirstMissingRequired, validateFormat, createKeyDownHandler } from '../lib/validation';
import { COUNTRIES, CountryOption } from '@/app/constants/countries';

export default function PaymentPage() {
  const { paymentMethods, loading, addPaymentMethod, updatePaymentMethod, deletePaymentMethod, toggleActive, refetch } = usePaymentMethods();
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPm, setEditingPm] = useState<PaymentMethod | null>(null);
  const [formData, setFormData] = useState({ name: '', logo: '', type: 'mobile_money', country: '', countryCode: '', isActive: true });
  const [showColumnPicker, setShowColumnPicker] = useState(false);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<() => void>(() => { });
  const [confirmMsg, setConfirmMsg] = useState({ title: '', message: '', variant: 'warning' as 'danger' | 'warning' });

  const overviewStats = [
    { value: paymentMethods.length.toString(), label: 'Total Méthodes', icon: FiList, iconBg: 'bg-slate-100', iconColor: 'text-slate-600', cardBg: 'bg-slate-100/60' },
    { value: paymentMethods.filter(p => p.isActive).length.toString(), label: 'Actives', icon: FiCheckCircle, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', cardBg: 'bg-emerald-100/60' },
    { value: paymentMethods.filter(p => !p.isActive).length.toString(), label: 'Inactives', icon: FiXCircle, iconBg: 'bg-red-100', iconColor: 'text-red-600', cardBg: 'bg-red-100/60' },
  ];

  const filteredMethods = paymentMethods.filter(pm =>
    pm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pm.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenDialog = (pm?: PaymentMethod) => {
    if (pm) {
      setEditingPm(pm);
      setFormData({ name: pm.name, logo: pm.logo, type: pm.type, country: pm.country || '', countryCode: pm.countryCode || '', isActive: pm.isActive });
    } else {
      setEditingPm(null);
      setFormData({ name: '', logo: '', type: 'mobile_money', country: '', countryCode: '', isActive: true });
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
      { value: formData.name?.trim(), label: 'Nom' },
      { value: formData.logo?.trim(), label: 'Logo' },
      { value: formData.type?.trim(), label: 'Type' },
      { value: formData.country?.trim(), label: 'Pays' },
      { value: formData.countryCode?.trim(), label: 'Code pays' },
    ]);
    if (missing) {
      toast.warning(`Le champ « ${missing} » est obligatoire.`);
      return;
    }
    const codeCheck = validateFormat(formData.countryCode, 'countryCode');
    if (!codeCheck.valid) {
      toast.warning(codeCheck.message || 'Le code pays doit être + suivi de 1 à 4 chiffres.');
      return;
    }
    const isEdit = !!editingPm;
    openConfirm(
      isEdit ? 'Modifier le moyen de paiement' : 'Ajouter un moyen de paiement',
      isEdit ? 'Confirmer la modification de ce moyen de paiement ?' : 'Confirmer l\'ajout de ce nouveau moyen de paiement ?',
      () => {
        if (editingPm) {
          updatePaymentMethod(editingPm._id, formData);
        } else {
          addPaymentMethod(formData as Omit<PaymentMethod, '_id'>);
        }
        setOpenDialog(false);
      },
    );
  };

  const handleDelete = (id: string) => {
    openConfirm('Supprimer le moyen de paiement', 'Êtes-vous sûr de vouloir supprimer ce moyen de paiement ? Cette action est irréversible.', () => deletePaymentMethod(id), 'danger');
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
      key: 'logo',
      header: 'Logo',
      sortable: false,
      render: (row) => (
        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
          {row.logo ? (
            <img src={row.logo} alt={row.name} className="w-full h-full object-contain" />
          ) : (
            <span className="text-[10px] text-gray-400">N/A</span>
          )}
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
      key: 'country',
      header: 'Pays',
      sortable: true,
      render: (row) => {
        const c = COUNTRIES.find(ct => ct.name === row.country);
        return (
          <span className="inline-flex items-center gap-1.5 text-xs text-gray-700">
            {c && <span>{c.flag}</span>}
            <span>{row.country || '-'}</span>
            {row.countryCode && <span className="text-gray-400">({row.countryCode})</span>}
          </span>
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
    const rows = filteredMethods.map((row) =>
      exportCols.map((col) => {
        const val = row[col.key as keyof PaymentMethod];
        if (val == null) return '';
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `paiements_${new Date().toISOString().slice(0, 10)}.csv`;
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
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
                <input type="text" placeholder="Rechercher un moyen de paiement..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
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
          data={filteredMethods}
          columns={visibleColumns}
          selectable
          paginated
          defaultPageSize={10}
          onBulkDelete={(selected) => {
            openConfirm('Suppression multiple', `Supprimer ${selected.length} moyen(s) de paiement ? Cette action est irréversible.`, () => selected.forEach((pm) => deletePaymentMethod(pm._id)), 'danger');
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
            {editingPm ? 'Modifier le moyen de paiement' : 'Ajouter un moyen de paiement'}
            <div className='hover:bg-gray-100 p-2 rounded-full cursor-pointer' onClick={() => setOpenDialog(false)}>
              <IoMdClose className="w-4 h-4 text-gray-500 cursor-pointer" />
            </div>
          </div>
        </DialogTitle>
        <DialogContent sx={{ padding: '20px' }}>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <Input label="Nom" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} className="col-span-2" />
            <ImageUpload value={formData.logo} onChange={(url) => setFormData({ ...formData, logo: url })} folder="payment-methods" label="Logo du moyen de paiement" height={100} className="col-span-2" />
            <ShadcnSelect value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v })}>
              <SelectTrigger label="Type" className="w-full">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mobile_money">Mobile Money</SelectItem>
                <SelectItem value="card">Carte bancaire</SelectItem>
                <SelectItem value="cash">Espèces</SelectItem>
                <SelectItem value="bank_transfer">Virement bancaire</SelectItem>
              </SelectContent>
            </ShadcnSelect>
            <Autocomplete
              options={COUNTRIES}
              getOptionLabel={(option: CountryOption) => `${option.flag} ${option.name} (${option.code})`}
              value={COUNTRIES.find(c => c.name === formData.country) || null}
              onChange={(_, value) => {
                if (value) {
                  setFormData({ ...formData, country: value.name, countryCode: value.code });
                } else {
                  setFormData({ ...formData, country: '', countryCode: '' });
                }
              }}
              renderInput={(params) => (
                <Input label="Pays" {...params.inputProps} ref={params.InputProps?.ref} />
              )}
              renderOption={(props, option) => (
                <li {...props} key={option.name}>
                  <span className="mr-2">{option.flag}</span>
                  <span className="text-sm">{option.name}</span>
                  <span className="ml-auto text-xs text-gray-400">{option.code}</span>
                </li>
              )}
              isOptionEqualToValue={(option, value) => option.name === value.name}
              noOptionsText="Aucun pays trouvé"
            />
            {formData.countryCode && (
              <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg">
                <span className="text-sm text-blue-700 font-medium">Code téléphonique :</span>
                <span className="text-sm font-bold text-blue-900">{formData.countryCode}</span>
              </div>
            )}
            <FormControlLabel control={<Switch checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} />} label="Actif" />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small" sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}>Annuler</Button>
          <Button size="small" variant="contained" onClick={handleSave} sx={{ padding: '8px 17px' }}>
            <Typography sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}>  {editingPm ? 'Modifier' : 'Ajouter'}</Typography>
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

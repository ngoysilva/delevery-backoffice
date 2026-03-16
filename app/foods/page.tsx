'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { Tabs } from '../components';
import { FoodItem } from '@/app/types';
import { useFoodItems, useCategories } from '@/app/hooks';
import { FiSearch, FiEye, FiEdit2, FiTrash2, FiImage, FiList, FiStar, FiTrendingUp, FiCheckCircle, FiXCircle, FiPlus } from 'react-icons/fi';
import { IoMdRefresh, IoMdClose } from 'react-icons/io';
import { IoFilterSharp } from 'react-icons/io5';
import {
  Select as MuiSelect, MenuItem, Button, Typography,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Switch, FormControlLabel,
} from '@mui/material';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select as ShadcnSelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import ImageUpload from '../components/ImageUpload';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import ConfirmDialog from '../components/ConfirmDialog';
import { toast } from 'react-toastify';
import { getFirstMissingRequired, createKeyDownHandler } from '../lib/validation';
import '../../app/styles/dialog.css';

export default function FoodsPage() {
  const { foods, loading, addFood, updateFood, deleteFood, toggleAvailability, refetch } = useFoodItems();
  const { categories } = useCategories();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingFood, setEditingFood] = useState<FoodItem | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<() => void>(() => { });
  const [confirmMsg, setConfirmMsg] = useState({ title: '', message: '' });

  const defaultForm = {
    nom: '', description: '', images: [''], prix: 0, ancienPrix: null as number | null,
    discount: null as string | null, note: 4, categoryId: '', restaurantId: '',
    restaurantName: '', distance: '', deliveryTime: '', sizes: ['Normal', 'Large'],
    isAvailable: true, type: 'recommended' as 'recommended' | 'popular' | 'both',
  };
  const [formData, setFormData] = useState(defaultForm);

  const overviewStats = [
    { value: foods.length.toString(), label: 'Total Plats', icon: FiList, iconBg: 'bg-slate-100', iconColor: 'text-slate-600', cardBg: 'bg-slate-100/60' },
    { value: foods.filter(f => f.isAvailable).length.toString(), label: 'Disponibles', icon: FiCheckCircle, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', cardBg: 'bg-emerald-100/60' },
    { value: foods.filter(f => !f.isAvailable).length.toString(), label: 'Indisponibles', icon: FiXCircle, iconBg: 'bg-red-100', iconColor: 'text-red-600', cardBg: 'bg-red-100/60' },
    { value: foods.filter(f => f.discount).length.toString(), label: 'En promotion', icon: FiStar, iconBg: 'bg-amber-100', iconColor: 'text-amber-600', cardBg: 'bg-amber-100/60' },
  ];

  const getFilteredByTab = () => {
    switch (activeTab) {
      case 'recommended': return foods.filter(f => f.type === 'recommended' || f.type === 'both');
      case 'popular': return foods.filter(f => f.type === 'popular' || f.type === 'both');
      case 'available': return foods.filter(f => f.isAvailable);
      case 'unavailable': return foods.filter(f => !f.isAvailable);
      default: return foods;
    }
  };

  const filteredFoods = getFilteredByTab().filter(food => {
    const matchesSearch = food.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.restaurantName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || food.categoryId === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getCategoryName = (categoryId: string) => {
    return categories.find(c => c._id === categoryId)?.nom || 'N/A';
  };

  const handleOpenDialog = (food?: FoodItem) => {
    if (food) {
      setEditingFood(food);
      setFormData({
        nom: food.nom, description: food.description, images: food.images,
        prix: food.prix, ancienPrix: food.ancienPrix, discount: food.discount,
        note: food.note, categoryId: food.categoryId, restaurantId: food.restaurantId,
        restaurantName: food.restaurantName, distance: food.distance,
        deliveryTime: food.deliveryTime, sizes: food.sizes,
        isAvailable: food.isAvailable, type: food.type,
      });
    } else {
      setEditingFood(null);
      setFormData(defaultForm);
    }
    setOpenDialog(true);
  };

  const handleSave = () => {
    const hasImage = formData.images?.length && formData.images.some((u) => u?.trim());
    const missing = getFirstMissingRequired([
      { value: formData.nom?.trim(), label: 'Nom du plat' },
      { value: formData.description?.trim(), label: 'Description' },
      { value: hasImage ? 'ok' : null, label: 'Image' },
      { value: formData.prix != null && formData.prix >= 0 ? formData.prix : null, label: 'Prix' },
      { value: formData.note != null && formData.note >= 0 && formData.note <= 5 ? formData.note : null, label: 'Note (0-5)' },
      { value: formData.categoryId?.trim(), label: 'Catégorie' },
      { value: formData.restaurantName?.trim(), label: 'Restaurant' },
      { value: formData.distance?.trim(), label: 'Distance' },
      { value: formData.deliveryTime?.trim(), label: 'Temps de livraison' },
    ]);
    if (missing) {
      toast.warning(`Le champ « ${missing} » est obligatoire.`);
      return;
    }
    if (formData.note < 0 || formData.note > 5) {
      toast.warning('La note doit être entre 0 et 5.');
      return;
    }
    const isEdit = !!editingFood;
    setConfirmMsg({
      title: isEdit ? 'Modifier le plat' : 'Ajouter un plat',
      message: isEdit ? 'Confirmer la modification de ce plat ?' : 'Confirmer l\'ajout de ce nouveau plat ?',
    });
    setConfirmAction(() => async () => {
      if (editingFood) {
        await updateFood(editingFood._id, formData);
      } else {
        await addFood(formData as Omit<FoodItem, '_id' | 'createdAt' | 'updatedAt'>);
      }
      setOpenDialog(false);
    });
    setConfirmOpen(true);
  };

  const handleDelete = (id: string) => {
    setConfirmMsg({ title: 'Supprimer le plat', message: 'Êtes-vous sûr de vouloir supprimer ce plat ? Cette action est irréversible.' });
    setConfirmAction(() => () => deleteFood(id));
    setConfirmOpen(true);
  };

  const handleViewDetails = (food: FoodItem) => {
    setSelectedFood(food);
    setDetailsOpen(true);
  };

  const tabs = [
    { id: 'all', label: 'Tous les plats', icon: FiList, badge: foods.length },
    { id: 'recommended', label: 'Recommandés', icon: FiStar, badge: foods.filter(f => f.type === 'recommended' || f.type === 'both').length },
    { id: 'popular', label: 'Populaires', icon: FiTrendingUp, badge: foods.filter(f => f.type === 'popular' || f.type === 'both').length },
    { id: 'available', label: 'Disponibles', icon: FiCheckCircle, badge: foods.filter(f => f.isAvailable).length },
    { id: 'unavailable', label: 'Indisponibles', icon: FiXCircle, badge: foods.filter(f => !f.isAvailable).length },
  ];

  const columns: Column<FoodItem>[] = [
    {
      key: 'images',
      header: 'Image',
      sortable: false,
      render: (row) => (
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
          {row.images?.[0] ? (
            <img src={row.images[0]} alt={row.nom} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          ) : <FiImage className="w-5 h-5 text-gray-400" />}
        </div>
      ),
    },
    {
      key: 'nom',
      header: 'Plat',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-bold text-[#101936]">{row.nom}</div>
          <div className="text-[11px] text-gray-500">{row.restaurantName}</div>
        </div>
      ),
    },
    {
      key: 'categoryId',
      header: 'Catégorie',
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-blue-100 text-blue-700">
          {getCategoryName(row.categoryId)}
        </span>
      ),
    },
    {
      key: 'prix',
      header: 'Prix',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-xs font-bold text-[#101936]">{row.prix.toLocaleString()} FC</div>
          {row.ancienPrix && <div className="text-[11px] text-gray-400 line-through">{row.ancienPrix.toLocaleString()} FC</div>}
          {row.discount && <span className="text-[10px] text-red-600 font-semibold">{row.discount}</span>}
        </div>
      ),
    },
    {
      key: 'note',
      header: 'Note',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1">
          <FiStar className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-semibold text-[#101936]">{row.note}</span>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (row) => {
        const typeColors: Record<string, string> = {
          recommended: 'bg-purple-100 text-purple-700',
          popular: 'bg-orange-100 text-orange-700',
          both: 'bg-green-100 text-green-700',
        };
        return (
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${typeColors[row.type] || 'bg-gray-100 text-gray-700'}`}>
            {row.type === 'recommended' ? 'Recommandé' : row.type === 'popular' ? 'Populaire' : 'Les deux'}
          </span>
        );
      },
    },
    {
      key: 'isAvailable',
      header: 'Statut',
      sortable: true,
      render: (row) => (
        <button onClick={(e) => { e.stopPropagation(); toggleAvailability(row._id); }} className="cursor-pointer">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${row.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {row.isAvailable ? 'Disponible' : 'Indisponible'}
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
          <button onClick={(e) => { e.stopPropagation(); handleViewDetails(row); }} className="px-[10px] py-2 cursor-pointer border border-blue-300 hover:bg-blue-50 rounded-md transition-colors" title="Voir">
            <FiEye className="w-[14px] h-[14px] text-blue-600" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleOpenDialog(row); }} className="px-[10px] py-2 cursor-pointer border border-blue-300 hover:bg-blue-50 rounded-md transition-colors" title="Modifier">
            <FiEdit2 className="w-[14px] h-[14px] text-amber-600" />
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
    const rows = filteredFoods.map((row) =>
      exportCols.map((col) => {
        const val = row[col.key as keyof FoodItem];
        if (val == null) return '';
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plats_${new Date().toISOString().slice(0, 10)}.csv`;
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-2">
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
          <div className="pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-xs">Catégorie</span>
                  <button className="p-1 hover:bg-gray-300 rounded transition-colors">
                    <IoFilterSharp size={18} />
                  </button>
                </div>
                <MuiSelect value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} size="small" displayEmpty sx={{ minWidth: 150, height: 28, fontSize: '0.8rem', '& .MuiSelect-select': { paddingY: 0.5, fontSize: '0.8rem' } }}>
                  <MenuItem value="all" sx={{ fontSize: '0.8rem' }}>Toutes</MenuItem>
                  {categories.map(cat => (
                    <MenuItem key={cat._id} value={cat._id} sx={{ fontSize: '0.8rem' }}>{cat.nom}</MenuItem>
                  ))}
                </MuiSelect>
              </div>
            </div>
          </div>
          <div className="mt-4 mb-5 flex justify-between items-center flex-wrap gap-3">
            <div className="flex items-center gap-x-5 w-[600px]">
              <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[10px]">
                <FiSearch className="text-gray-900" />
                <input type="text" placeholder="Rechercher un plat ou restaurant..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
              </div>
              {/* <Button size="small" variant="contained" startIcon={<FiSearch size={14} />} sx={{ background: '#071F43', padding: '8px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Rechercher</Typography>
              </Button> */}
            </div>
            <div className="flex items-center gap-x-3">
              <Button size="small" variant="outlined" startIcon={<IoMdRefresh />} onClick={() => { setSearchQuery(''); setCategoryFilter('all'); refetch(); }} sx={{ padding: '7px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Actualiser</Typography>
              </Button>
              <Button size="small" variant="contained" startIcon={<FiPlus size={14} />} onClick={() => handleOpenDialog()} sx={{ padding: '8px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Ajouter</Typography>
              </Button>
            </div>
          </div>
        </div>

        <Tabs
          tabs={tabs}
          defaultActiveTab="all"
          onTabChange={(tabId) => setActiveTab(tabId)}
          renderContent={() => (
            <DataTable
              data={filteredFoods}
              columns={visibleColumns}
              selectable
              paginated
              defaultPageSize={10}
              onBulkDelete={(selected) => {
                setConfirmMsg({ title: 'Suppression multiple', message: `Êtes-vous sûr de vouloir supprimer ${selected.length} plat(s) ? Cette action est irréversible.` });
                setConfirmAction(() => () => selected.forEach((food) => deleteFood(food._id)));
                setConfirmOpen(true);
              }}
            />
          )}
        />
      </div>

      {/* Dialog Ajouter/Modifier */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth 
        sx={{
          padding: '10px',
          borderRadius: 'none',
          '& .MuiDialog-paper': { maxWidth: 800, width: '100%' },
        }}>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'capitalize', color: '#101936', backgroundColor: '#f9f9f9', marginBottom: '20px', borderBottom: '1px solid #f7f7f7', paddingTop: '10px', paddingBottom: '10px' }}>
          <div className='flex items-center justify-between'>
            {editingFood ? 'Modifier le plat' : 'Ajouter un plat'}
            <div className='hover:bg-gray-100 p-2 rounded-full cursor-pointer' onClick={() => setOpenDialog(false)}>
              <IoMdClose className="w-4 h-4 text-gray-500 cursor-pointer" />
            </div>
          </div>
        </DialogTitle>
        <DialogContent sx={{ padding: '20px' }}>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <Input label="Nom du plat" value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} className="col-span-1" />
            <Input label="Restaurant" value={formData.restaurantName} onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} />
            <Textarea label="Description" rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} className="col-span-2" />
            <ImageUpload value={formData.images[0] || ''} onChange={(url) => setFormData({ ...formData, images: [url] })} folder="foods" label="Image du plat" className="col-span-2" />
            <ShadcnSelect value={formData.categoryId || undefined} onValueChange={(v) => setFormData({ ...formData, categoryId: v ?? '' })}>
              <SelectTrigger label="Catégorie" className="w-full">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => <SelectItem key={cat._id} value={cat._id}>{cat.nom}</SelectItem>)}
              </SelectContent>
            </ShadcnSelect>
            <Input label="Prix" type="number" value={formData.prix} onChange={(e) => setFormData({ ...formData, prix: Number(e.target.value) })} onKeyDown={createKeyDownHandler('number', (msg) => toast.warning(msg))} />
            <Input label="Ancien prix (optionnel)" type="number" value={formData.ancienPrix ?? ''} onChange={(e) => setFormData({ ...formData, ancienPrix: e.target.value ? Number(e.target.value) : null })} onKeyDown={createKeyDownHandler('number', (msg) => toast.warning(msg))} />
            <Input label="Discount (ex: 50% OFF)" value={formData.discount || ''} onChange={(e) => setFormData({ ...formData, discount: e.target.value || null })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} />
            <Input label="Note (0-5)" type="number" min={0} max={5} step={0.1} value={formData.note} onChange={(e) => setFormData({ ...formData, note: Number(e.target.value) })} onKeyDown={createKeyDownHandler('number', (msg) => toast.warning(msg))} />
            <Input label="Distance" value={formData.distance} onChange={(e) => setFormData({ ...formData, distance: e.target.value })} onKeyDown={createKeyDownHandler('textAndNumbers', (msg) => toast.warning(msg))} />
            <Input label="Temps de livraison" value={formData.deliveryTime} onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })} onKeyDown={createKeyDownHandler('textAndNumbers', (msg) => toast.warning(msg))} />
            <ShadcnSelect value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v as 'recommended' | 'popular' | 'both' })}>
              <SelectTrigger label="Type" className="w-full">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">Recommandé</SelectItem>
                <SelectItem value="popular">Populaire</SelectItem>
                <SelectItem value="both">Les deux</SelectItem>
              </SelectContent>
            </ShadcnSelect>
            <div className="col-span-2">
              <FormControlLabel control={<Switch checked={formData.isAvailable} onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })} />} label="Disponible" />
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small" sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}>Annuler</Button>
          <Button size="small" variant="contained" onClick={handleSave} sx={{ padding: '8px 17px' }}>
            <Typography sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}>{editingFood ? 'Modifier' : 'Ajouter'}</Typography>
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog Détails */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="sm" fullWidth sx={{ padding: '10px', borderRadius: 'none' }}>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'capitalize', color: '#101936', backgroundColor: '#f9f9f9', marginBottom: '20px', borderBottom: '1px solid #f7f7f7', paddingTop: '10px', paddingBottom: '10px' }}>
          <div className='flex items-center justify-between'>
            Détails : {selectedFood?.nom}
            <div className='hover:bg-gray-100 p-2 rounded-full cursor-pointer' onClick={() => setDetailsOpen(false)}>
              <IoMdClose className="w-4 h-4 text-gray-500 cursor-pointer" />
            </div>
          </div>
        </DialogTitle>
        <DialogContent sx={{ padding: '20px' }}>
          {selectedFood && (
            <div className="space-y-3 pt-2">
              {selectedFood.images?.[0] && (
                <div className="w-full h-48 rounded-lg overflow-hidden bg-gray-100">
                  <img src={selectedFood.images[0]} alt={selectedFood.nom} className="w-full h-full object-cover" />
                </div>
              )}
              <p className="text-sm text-gray-600">{selectedFood.description}</p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div><span className="text-gray-500">Prix :</span> <span className="font-bold">{selectedFood.prix.toLocaleString()} FC</span></div>
                <div><span className="text-gray-500">Note :</span> <span className="font-bold">{selectedFood.note}/5</span></div>
                <div><span className="text-gray-500">Catégorie :</span> <span className="font-bold">{getCategoryName(selectedFood.categoryId)}</span></div>
                <div><span className="text-gray-500">Restaurant :</span> <span className="font-bold">{selectedFood.restaurantName}</span></div>
                <div><span className="text-gray-500">Distance :</span> <span className="font-bold">{selectedFood.distance}</span></div>
                <div><span className="text-gray-500">Livraison :</span> <span className="font-bold">{selectedFood.deliveryTime}</span></div>
                <div><span className="text-gray-500">Tailles :</span> <span className="font-bold">{selectedFood.sizes?.join(', ')}</span></div>
                <div><span className="text-gray-500">Statut :</span> <span className={`font-bold ${selectedFood.isAvailable ? 'text-green-600' : 'text-red-600'}`}>{selectedFood.isAvailable ? 'Disponible' : 'Indisponible'}</span></div>
              </div>
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)} size="small">Fermer</Button>
          <Button onClick={() => { setDetailsOpen(false); if (selectedFood) handleOpenDialog(selectedFood); }} variant="contained" size="small" sx={{ background: '#071F43' }}>Modifier</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => { confirmAction(); setConfirmOpen(false); }}
        title={confirmMsg.title}
        message={confirmMsg.message}
        variant={confirmMsg.title.includes('Supprimer') || confirmMsg.title.includes('Suppression') ? 'danger' : 'warning'}
        confirmText={confirmMsg.title.includes('Supprimer') || confirmMsg.title.includes('Suppression') ? 'Supprimer' : 'Confirmer'}
      />
    </MainLayout>
  );
}

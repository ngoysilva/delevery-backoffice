'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { Tabs } from '../components';
import { FoodItem } from '@/app/types';
import { useFoodItems, useCategories } from '@/app/hooks';
import {
  Eye,
  Pencil,
  Trash2,
  Image,
  List,
  Star,
  TrendingUp,
  CheckCircle,
  XCircle,
  Plus,
} from 'lucide-react';
import { AiOutlineDashboard } from 'react-icons/ai';
import { FiSearch } from 'react-icons/fi';
import { IoMdRefresh } from 'react-icons/io';
import { IoFilterSharp } from 'react-icons/io5';
import {
  Select, MenuItem, Button, Typography,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Switch, FormControlLabel,
} from '@mui/material';
import ThreeDotsLoader from '../components/ThreeDotsLoader';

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

  const defaultForm = {
    nom: '', description: '', images: [''], prix: 0, ancienPrix: null as number | null,
    discount: null as string | null, note: 4, categoryId: '', restaurantId: '',
    restaurantName: '', distance: '', deliveryTime: '', sizes: ['Normal', 'Large'],
    isAvailable: true, type: 'recommended' as 'recommended' | 'popular' | 'both',
  };
  const [formData, setFormData] = useState(defaultForm);

  const overviewStats = [
    { value: foods.length.toString(), label: 'Total Plats', iconColor: 'text-slate-600', bgColor: 'bg-gray-800' },
    { value: foods.filter(f => f.isAvailable).length.toString(), label: 'Disponibles', iconColor: 'text-green-600', bgColor: 'bg-emerald-900' },
    { value: foods.filter(f => !f.isAvailable).length.toString(), label: 'Indisponibles', iconColor: 'text-red-600', bgColor: 'bg-red-900' },
    { value: foods.filter(f => f.discount).length.toString(), label: 'En promotion', iconColor: 'text-amber-600', bgColor: 'bg-amber-900' },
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

  const handleSave = async () => {
    if (editingFood) {
      await updateFood(editingFood._id, formData);
    } else {
      await addFood(formData as Omit<FoodItem, '_id' | 'createdAt' | 'updatedAt'>);
    }
    setOpenDialog(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce plat ?')) deleteFood(id);
  };

  const handleViewDetails = (food: FoodItem) => {
    setSelectedFood(food);
    setDetailsOpen(true);
  };

  const tabs = [
    { id: 'all', label: 'Tous les plats', icon: List, badge: foods.length },
    { id: 'recommended', label: 'Recommandés', icon: Star, badge: foods.filter(f => f.type === 'recommended' || f.type === 'both').length },
    { id: 'popular', label: 'Populaires', icon: TrendingUp, badge: foods.filter(f => f.type === 'popular' || f.type === 'both').length },
    { id: 'available', label: 'Disponibles', icon: CheckCircle, badge: foods.filter(f => f.isAvailable).length },
    { id: 'unavailable', label: 'Indisponibles', icon: XCircle, badge: foods.filter(f => !f.isAvailable).length },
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
          ) : <Image className="w-5 h-5 text-gray-400" />}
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
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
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
            <Eye className="w-[14px] h-[14px] text-blue-600" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleOpenDialog(row); }} className="px-[10px] py-2 cursor-pointer border border-blue-300 hover:bg-blue-50 rounded-md transition-colors" title="Modifier">
            <Pencil className="w-[14px] h-[14px] text-amber-600" />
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
          <div className="pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-xs">Catégorie</span>
                  <button className="p-1 hover:bg-gray-300 rounded transition-colors">
                    <IoFilterSharp size={18} />
                  </button>
                </div>
                <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} size="small" displayEmpty sx={{ minWidth: 150, height: 28, fontSize: '0.8rem', '& .MuiSelect-select': { paddingY: 0.5, fontSize: '0.8rem' } }}>
                  <MenuItem value="all" sx={{ fontSize: '0.8rem' }}>Toutes</MenuItem>
                  {categories.map(cat => (
                    <MenuItem key={cat._id} value={cat._id} sx={{ fontSize: '0.8rem' }}>{cat.nom}</MenuItem>
                  ))}
                </Select>
              </div>
            </div>
          </div>
          <div className="mt-4 mb-5 flex justify-between items-center flex-wrap gap-3">
            <div className="flex items-center gap-x-5 w-[400px]">
              <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[10px]">
                <FiSearch className="text-gray-900" />
                <input type="text" placeholder="Rechercher un plat ou restaurant..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
              </div>
              <Button size="small" variant="contained" startIcon={<FiSearch size={14} />} sx={{ background: '#071F43', padding: '8px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Rechercher</Typography>
              </Button>
            </div>
            <div className="flex items-center gap-x-3">
              <Button size="small" variant="outlined" startIcon={<IoMdRefresh />} onClick={() => { setSearchQuery(''); setCategoryFilter('all'); refetch(); }} sx={{ padding: '7px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px', fontWeight: 700 }}>Actualiser</Typography>
              </Button>
              <Button size="small" variant="contained" startIcon={<Plus size={14} />} onClick={() => handleOpenDialog()} sx={{ background: '#071F43', padding: '8px 17px' }}>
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
            <DataTable data={filteredFoods} columns={columns} searchable={false} selectable={false} />
          )}
        />
      </div>

      {/* Dialog Ajouter/Modifier */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700 }}>
          {editingFood ? 'Modifier le plat' : 'Ajouter un plat'}
        </DialogTitle>
        <DialogContent>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <TextField label="Nom du plat" fullWidth size="small" value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} />
            <TextField label="Restaurant" fullWidth size="small" value={formData.restaurantName} onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })} />
            <TextField label="Description" fullWidth size="small" multiline rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="col-span-2" />
            <TextField label="URL image" fullWidth size="small" value={formData.images[0] || ''} onChange={(e) => setFormData({ ...formData, images: [e.target.value] })} />
            <TextField label="Catégorie" fullWidth size="small" select value={formData.categoryId} onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}>
              {categories.map(cat => <MenuItem key={cat._id} value={cat._id}>{cat.nom}</MenuItem>)}
            </TextField>
            <TextField label="Prix" type="number" fullWidth size="small" value={formData.prix} onChange={(e) => setFormData({ ...formData, prix: Number(e.target.value) })} />
            <TextField label="Ancien prix (optionnel)" type="number" fullWidth size="small" value={formData.ancienPrix || ''} onChange={(e) => setFormData({ ...formData, ancienPrix: e.target.value ? Number(e.target.value) : null })} />
            <TextField label="Discount (ex: 50% OFF)" fullWidth size="small" value={formData.discount || ''} onChange={(e) => setFormData({ ...formData, discount: e.target.value || null })} />
            <TextField label="Note (0-5)" type="number" fullWidth size="small" value={formData.note} onChange={(e) => setFormData({ ...formData, note: Number(e.target.value) })} inputProps={{ min: 0, max: 5, step: 0.1 }} />
            <TextField label="Distance" fullWidth size="small" value={formData.distance} onChange={(e) => setFormData({ ...formData, distance: e.target.value })} />
            <TextField label="Temps de livraison" fullWidth size="small" value={formData.deliveryTime} onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })} />
            <TextField label="Type" fullWidth size="small" select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}>
              <MenuItem value="recommended">Recommandé</MenuItem>
              <MenuItem value="popular">Populaire</MenuItem>
              <MenuItem value="both">Les deux</MenuItem>
            </TextField>
            <div className="col-span-2">
              <FormControlLabel control={<Switch checked={formData.isAvailable} onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })} />} label="Disponible" />
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small">Annuler</Button>
          <Button onClick={handleSave} variant="contained" size="small" sx={{ background: '#071F43' }}>
            {editingFood ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog Détails */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700 }}>
          Détails : {selectedFood?.nom}
        </DialogTitle>
        <DialogContent>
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
    </MainLayout>
  );
}

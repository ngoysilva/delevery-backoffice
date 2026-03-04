'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { FoodCategory } from '@/app/types';
import { useCategories } from '@/app/hooks';
import { Plus, Pencil, Trash2, Image} from 'lucide-react';
import { FiSearch } from 'react-icons/fi';
import { IoMdRefresh } from 'react-icons/io';
import { Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import '../styles/dialog.css';

export default function CategoriesPage() {
  const { categories, loading, addCategory, updateCategory, deleteCategory, refetch } = useCategories();
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState<FoodCategory | null>(null);
  const [formData, setFormData] = useState({ nom: '', image: '' });

  const overviewStats = [
    { value: categories.length.toString(), label: 'Total Catégories', iconColor: 'text-slate-600', bgColor: 'bg-gray-800' },
  ];

  const filteredCategories = categories.filter(cat =>
    cat.nom.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  const handleSave = () => {
    if (editingCategory) {
      updateCategory(editingCategory._id, formData);
    } else {
      addCategory({ nom: formData.nom, image: formData.image });
    }
    setOpenDialog(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      deleteCategory(id);
    }
  };

  const columns: Column<FoodCategory>[] = [
    {
      key: 'image',
      header: 'Image',
      sortable: false,
      render: (row) => (
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
          {row.image ? (
            <img src={row.image} alt={row.nom} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden'); }} />
          ) : null}
          <Image className={`w-5 h-5 text-gray-400 ${row.image ? 'hidden' : ''}`} />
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
      <div className='mb-8'>
        <div className="px-1 mb-8 border-b border-gray-300">
          <div className="mt-4 mb-5 flex justify-between items-center flex-wrap gap-3">
            <div className="flex items-center gap-x-5 w-[400px]">
              <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[10px]">
                <FiSearch className="text-gray-900" />
                <input type="text" placeholder="Rechercher une catégorie..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
              </div>
            </div>
            <div className="flex items-center gap-x-3">
              <Button size="small" variant="outlined" startIcon={<IoMdRefresh />} onClick={() => { setSearchQuery(''); refetch(); }} sx={{ padding: '7px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px',fontWeight: 700 }}>Actualiser</Typography>
              </Button>
              <Button size="small" variant="contained" startIcon={<Plus size={14} />} onClick={() => handleOpenDialog()} sx={{ background: '#071F43', padding: '8px 17px' }}>
                <Typography sx={{ textTransform: 'capitalize', fontSize: '0.7rem', padding: '2px',fontWeight: 700 }}>Ajouter</Typography>
              </Button>
            </div>
          </div>
        </div>

        <DataTable data={filteredCategories} columns={columns} searchable={false} selectable={false} />
      </div>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth sx={{ padding: '10px', borderRadius: 'none' }}>
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 600, textTransform: 'capitalize',color: '#101936' }}>
          {editingCategory ? 'Modifier la catégorie' : 'Ajouter une catégorie'}
        </DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" label="Nom" fullWidth variant="outlined" size="small" value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} sx={{ mb: 2 }} />
          <TextField margin="dense" label="URL de l'image" fullWidth variant="outlined" size="small" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small">Annuler</Button>
          <Button onClick={handleSave} variant="contained" size="small" sx={{ background: '#071F43' }}>
            {editingCategory ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    </MainLayout>
  );
}

'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import Breadcrumb from '../components/utility/Breadcrumbs';
import DataTable, { Column } from '../components/DataTable';
import { Livreur, FoodOrder, VehicleType } from '@/app/types';
import { useLivreurs, useFoodOrders } from '@/app/hooks';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiPhone, FiList, FiUserCheck, FiUser, FiMapPin } from 'react-icons/fi';
import { MdLocalShipping, MdTwoWheeler } from 'react-icons/md';
import { IoMdRefresh, IoMdClose } from 'react-icons/io';
import { FaUserAlt } from "react-icons/fa";
import {
  Button, Typography, Dialog, DialogTitle,
  DialogContent, DialogActions, Switch, FormControlLabel,
} from '@mui/material';
import { Input } from '../components/ui/input';
import { Select as ShadcnSelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import ImageUpload from '../components/ImageUpload';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import ConfirmDialog from '../components/ConfirmDialog';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { getFirstMissingRequired, validateFormat, createKeyDownHandler } from '../lib/validation';

const getDeliveryPersonId = (order: FoodOrder): string | null => {
  if (!order.deliveryPersonId) return null;
  if (typeof order.deliveryPersonId === 'object') return order.deliveryPersonId._id;
  return order.deliveryPersonId;
};

export default function LivreursPage() {
  const { livreurs, loading, addLivreur, updateLivreur, deleteLivreur, refetch } = useLivreurs();
  const { orders } = useFoodOrders();
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingLivreur, setEditingLivreur] = useState<Livreur | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    phone: string;
    avatar: string;
    address: string;
    vehicleType: VehicleType | '';
    cin: string;
    notes: string;
    isActive: boolean;
  }>({
    name: '',
    phone: '',
    avatar: '',
    address: '',
    vehicleType: '',
    cin: '',
    notes: '',
    isActive: true,
  });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<() => void>(() => { });
  const [confirmMsg, setConfirmMsg] = useState({ title: '', message: '', variant: 'warning' as 'danger' | 'warning' });

  const assignedIds = new Set(
    orders
      .filter((o) => o.status !== 'delivered' && getDeliveryPersonId(o))
      .map((o) => getDeliveryPersonId(o)!)
  );
  const enRouteIds = new Set(
    orders
      .filter((o) => o.status === 'en_route' && getDeliveryPersonId(o))
      .map((o) => getDeliveryPersonId(o)!)
  );
  const disponiblesCount = livreurs.length - assignedIds.size;

  const overviewStats = [
    { value: livreurs.length.toString(), label: 'Total Livreurs', icon: FiList, iconBg: 'bg-slate-100', iconColor: 'text-slate-600', cardBg: 'bg-slate-100/60' },
    { value: assignedIds.size.toString(), label: 'Avec affectation', icon: FiUserCheck, iconBg: 'bg-blue-100', iconColor: 'text-blue-600', cardBg: 'bg-blue-100/60' },
    { value: enRouteIds.size.toString(), label: 'En route', icon: MdLocalShipping, iconBg: 'bg-cyan-100', iconColor: 'text-cyan-600', cardBg: 'bg-cyan-100/60' },
    { value: Math.max(0, disponiblesCount).toString(), label: 'Disponibles', icon: FiUser, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', cardBg: 'bg-emerald-100/60' },
  ];

  const q = searchQuery.toLowerCase();
  const filteredLivreurs = livreurs.filter(l =>
    l.name.toLowerCase().includes(q) ||
    l.phone.includes(searchQuery) ||
    (l.address && l.address.toLowerCase().includes(q)) ||
    (l.cin && l.cin.toLowerCase().includes(q)) ||
    (l.notes && l.notes.toLowerCase().includes(q))
  );

  const openConfirm = (title: string, message: string, action: () => void, variant: 'danger' | 'warning' = 'warning') => {
    setConfirmMsg({ title, message, variant });
    setConfirmAction(() => action);
    setConfirmOpen(true);
  };

  const handleOpenDialog = (livreur?: Livreur) => {
    if (livreur) {
      setEditingLivreur(livreur);
      setFormData({
        name: livreur.name,
        phone: livreur.phone,
        avatar: livreur.avatar || '',
        address: livreur.address || '',
        vehicleType: (livreur.vehicleType as VehicleType) || '',
        cin: livreur.cin || '',
        notes: livreur.notes || '',
        isActive: livreur.isActive !== false,
      });
    } else {
      setEditingLivreur(null);
      setFormData({
        name: '',
        phone: '',
        avatar: '',
        address: '',
        vehicleType: '',
        cin: '',
        notes: '',
        isActive: true,
      });
    }
    setOpenDialog(true);
  };

  const handleSave = () => {
    const missing = getFirstMissingRequired([
      { value: formData.name?.trim(), label: 'Nom complet' },
      { value: formData.phone?.trim(), label: 'Téléphone' },
    ]);
    if (missing) {
      toast.warning(`Le champ « ${missing} » est obligatoire.`);
      return;
    }
    const phoneCheck = validateFormat(formData.phone, 'phone');
    if (!phoneCheck.valid) {
      toast.warning(phoneCheck.message || 'Format du téléphone invalide.');
      return;
    }
    const isEdit = !!editingLivreur;
    openConfirm(
      isEdit ? 'Modifier le livreur' : 'Ajouter un livreur',
      isEdit ? 'Confirmer la modification de ce livreur ?' : 'Confirmer l\'ajout de ce nouveau livreur ?',
      async () => {
        const payload = {
          name: formData.name,
          phone: formData.phone,
          avatar: formData.avatar || undefined,
          address: formData.address || undefined,
          vehicleType: formData.vehicleType || undefined,
          cin: formData.cin || undefined,
          notes: formData.notes || undefined,
          isActive: formData.isActive,
        };
        if (editingLivreur) {
          await updateLivreur(editingLivreur._id, payload);
        } else {
          await addLivreur(payload);
        }
        setOpenDialog(false);
      },
    );
  };

  const handleDelete = (id: string) => {
    openConfirm('Supprimer le livreur', 'Êtes-vous sûr de vouloir supprimer ce livreur ? Cette action est irréversible.', () => deleteLivreur(id), 'danger');
  };

  const columns: Column<Livreur>[] = [
    {
      key: 'avatar',
      header: 'Photo',
      sortable: false,
      render: (row) => (
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
          {row.avatar ? (
            <Image src={row.avatar} alt={row.name} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          ) : (
              <FaUserAlt className="w-4 h-4 text-gray-400" />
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
      key: 'phone',
      header: 'Téléphone',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <FiPhone className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-xs text-[#101936]">{row.phone}</span>
        </div>
      ),
    },
    {
      key: 'address',
      header: 'Adresse',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1.5 max-w-[180px]">
          {row.address ? (
            <>
              <FiMapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <span className="text-xs text-[#101936] truncate" title={row.address}>{row.address}</span>
            </>
          ) : (
            <span className="text-xs text-gray-400">—</span>
          )}
        </div>
      ),
    },
    {
      key: 'vehicleType',
      header: 'Véhicule',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1.5">
          {row.vehicleType ? (
            <>
              <MdTwoWheeler className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-xs text-[#101936] capitalize">{row.vehicleType}</span>
            </>
          ) : (
            <span className="text-xs text-gray-400">—</span>
          )}
        </div>
      ),
    },
    {
      key: 'cin',
      header: 'CIN',
      sortable: true,
      render: (row) => (
        <span className="text-xs text-[#101936]">{row.cin || '—'}</span>
      ),
    },
    {
      key: 'isActive',
      header: 'Statut',
      sortable: true,
      render: (row) => (
        <span className={`text-xs px-2 py-0.5 rounded-full ${row.isActive !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
          {row.isActive !== false ? 'Actif' : 'Inactif'}
        </span>
      ),
    },
    {
      key: 'notes',
      header: 'Remarques',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-1.5 max-w-[140px]">
          {row.notes ? (
            <span className="text-xs text-gray-600 truncate" title={row.notes}>{row.notes}</span>
          ) : (
            <span className="text-xs text-gray-400">—</span>
          )}
        </div>
      ),
    },
    {
      key: 'createdAt',
      header: 'Date d\'ajout',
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
            <FiEdit2 className="w-[14px] h-[14px] text-blue-600" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }} className="px-[10px] py-2 cursor-pointer hover:bg-red-50 border border-red-300 rounded-md transition-colors" title="Supprimer">
            <FiTrash2 className="w-[14px] h-[14px] text-red-600" />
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
            <div className="flex items-center gap-x-5 w-[400px]">
              <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[10px]">
                <FiSearch className="text-gray-900" />
                <input type="text" placeholder="Rechercher un livreur..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="placeholder:text-sm w-full outline-none text-xs bg-transparent text-gray-900" />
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

        <DataTable
          data={filteredLivreurs}
          columns={columns}
          selectable
          paginated
          defaultPageSize={10}
          onBulkDelete={(selected) => {
            openConfirm('Suppression multiple', `Supprimer ${selected.length} livreur(s) ?`, () => selected.forEach((l) => deleteLivreur(l._id)), 'danger');
          }}
        />
      </div>

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth={false}
        fullWidth
        sx={{
          padding: '10px',
          borderRadius: 'none',
          '& .MuiDialog-paper': { maxWidth: 800, width: '100%' },
        }}
      >
        <DialogTitle sx={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'capitalize', color: '#101936', backgroundColor: '#f9f9f9', marginBottom: '20px', borderBottom: '1px solid #f7f7f7', paddingTop: '10px', paddingBottom: '10px' }}>
          <div className='flex items-center justify-between'>
            {editingLivreur ? 'Modifier le livreur' : 'Ajouter un livreur'}
            <div className='hover:bg-gray-100 p-2 rounded-full cursor-pointer' onClick={() => setOpenDialog(false)}>
              <IoMdClose className="w-4 h-4 text-gray-500 cursor-pointer" />
            </div>
          </div>
        </DialogTitle>
        <DialogContent sx={{ padding: '20px' }}>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <Input label="Nom complet" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} onKeyDown={createKeyDownHandler('text', (msg) => toast.warning(msg))} />
            <Input label="Téléphone (ex: +243991234567)" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} onKeyDown={createKeyDownHandler('phone', (msg) => toast.warning(msg))} />
            <Input label="Adresse" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder="Ville, quartier, rue..." />
            <div>
              {/* <label className="block text-sm font-medium text-gray-700 mb-1">Type de véhicule</label> */}
              <ShadcnSelect value={formData.vehicleType || undefined} onValueChange={(v) => setFormData({ ...formData, vehicleType: (v as VehicleType) || '' })}>
                <SelectTrigger label="Type de véhicule" className="w-full">
                  <SelectValue placeholder="Choisir..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="moto">Moto</SelectItem>
                  <SelectItem value="velo">Vélo</SelectItem>
                  <SelectItem value="voiture">Voiture</SelectItem>
                </SelectContent>
              </ShadcnSelect>
            </div>
            <Input label="CIN / N° pièce d'identité" value={formData.cin} onChange={(e) => setFormData({ ...formData, cin: e.target.value })} placeholder="Optionnel" />
            <Input label="Remarques" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} placeholder="Disponibilités, notes..." />
            <ImageUpload value={formData.avatar} onChange={(url) => setFormData({ ...formData, avatar: url })} folder="livreurs" label="Photo du livreur (optionnel)" height={100} className="col-span-2" />
            <FormControlLabel
              control={<Switch checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} />}
              label="Livreur actif"
            />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} size="small" sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}>Annuler</Button>
          <Button size="small" variant="contained" onClick={handleSave} sx={{ padding: '8px 17px' }}>
            <Typography sx={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '2px', fontWeight: 700 }}> {editingLivreur ? 'Modifier' : 'Ajouter'}</Typography>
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

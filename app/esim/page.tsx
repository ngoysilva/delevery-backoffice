'use client'

import React, { useState } from 'react'
import MainLayout from '../components/MainLayout'
import DataTable, { Column, StatusBadge, ActionButtons } from '../components/DataTable'
import { Search, Download, RefreshCw, Plus, Filter, Eye, Edit, Trash2 } from 'lucide-react'
import Breadcrumb from '../components/utility/Breadcrumbs'
import { IoFilterSharp } from 'react-icons/io5'
import { Button, MenuItem, Select, SelectChangeEvent, Typography } from '@mui/material'
import { FiSearch } from 'react-icons/fi'
import { IoMdAdd, IoMdRefresh } from 'react-icons/io'
import { VscLayersActive } from 'react-icons/vsc'
import { MdOutlineAirplanemodeInactive, MdOutlineNotAccessible } from 'react-icons/md'
import { TbCancel } from 'react-icons/tb'

interface ESim {
  id: string
  iccid: string
  phoneNumber: string
  forfait: string
  status: 'Actif' | 'Inactif' | 'Suspendu' | 'Expiré'
  dateActivation: string
  dateExpiration: string
  dataUsed: string
  dataTotal: string
  client: string
}

export default function Page() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [age, setAge] = useState("")
  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  // Données mock des eSIM
  const esimData: ESim[] = [
    {
      id: 'ESIM001',
      iccid: '8933110000000000001',
      phoneNumber: '+33 6 12 34 56 78',
      forfait: 'Premium 50GB',
      status: 'Actif',
      dateActivation: '15/01/2026',
      dateExpiration: '15/02/2026',
      dataUsed: '12.5 GB',
      dataTotal: '50 GB',
      client: 'Jean Dupont'
    },
    {
      id: 'ESIM002',
      iccid: '8933110000000000002',
      phoneNumber: '+33 6 23 45 67 89',
      forfait: 'Standard 20GB',
      status: 'Actif',
      dateActivation: '10/01/2026',
      dateExpiration: '10/02/2026',
      dataUsed: '5.2 GB',
      dataTotal: '20 GB',
      client: 'Marie Martin'
    },
    {
      id: 'ESIM003',
      iccid: '8933110000000000003',
      phoneNumber: '+33 6 34 56 78 90',
      forfait: 'Basic 10GB',
      status: 'Inactif',
      dateActivation: '20/01/2026',
      dateExpiration: '20/02/2026',
      dataUsed: '0 GB',
      dataTotal: '10 GB',
      client: 'Pierre Bernard'
    },
    {
      id: 'ESIM004',
      iccid: '8933110000000000004',
      phoneNumber: '+33 6 45 67 89 01',
      forfait: 'Premium 50GB',
      status: 'Actif',
      dateActivation: '05/01/2026',
      dateExpiration: '05/02/2026',
      dataUsed: '45.8 GB',
      dataTotal: '50 GB',
      client: 'Sophie Dubois'
    },
    {
      id: 'ESIM005',
      iccid: '8933110000000000005',
      phoneNumber: '+33 6 56 78 90 12',
      forfait: 'Standard 20GB',
      status: 'Suspendu',
      dateActivation: '12/01/2026',
      dateExpiration: '12/02/2026',
      dataUsed: '8.3 GB',
      dataTotal: '20 GB',
      client: 'Luc Petit'
    },
    {
      id: 'ESIM006',
      iccid: '8933110000000000006',
      phoneNumber: '+33 6 67 89 01 23',
      forfait: 'Basic 10GB',
      status: 'Expiré',
      dateActivation: '01/12/2025',
      dateExpiration: '01/01/2026',
      dataUsed: '10 GB',
      dataTotal: '10 GB',
      client: 'Emma Leroy'
    },
    {
      id: 'ESIM007',
      iccid: '8933110000000000007',
      phoneNumber: '+33 6 78 90 12 34',
      forfait: 'Premium 50GB',
      status: 'Actif',
      dateActivation: '18/01/2026',
      dateExpiration: '18/02/2026',
      dataUsed: '22.1 GB',
      dataTotal: '50 GB',
      client: 'Thomas Moreau'
    },
    {
      id: 'ESIM008',
      iccid: '8933110000000000008',
      phoneNumber: '+33 6 89 01 23 45',
      forfait: 'Standard 20GB',
      status: 'Actif',
      dateActivation: '22/01/2026',
      dateExpiration: '22/02/2026',
      dataUsed: '3.7 GB',
      dataTotal: '20 GB',
      client: 'Julie Simon'
    },
    {
      id: 'ESIM009',
      iccid: '8933110000000000009',
      phoneNumber: '+33 6 90 12 34 56',
      forfait: 'Basic 10GB',
      status: 'Inactif',
      dateActivation: '25/01/2026',
      dateExpiration: '25/02/2026',
      dataUsed: '0 GB',
      dataTotal: '10 GB',
      client: 'Alexandre Laurent'
    },
    {
      id: 'ESIM010',
      iccid: '8933110000000000010',
      phoneNumber: '+33 6 01 23 45 67',
      forfait: 'Premium 50GB',
      status: 'Actif',
      dateActivation: '28/01/2026',
      dateExpiration: '28/02/2026',
      dataUsed: '18.9 GB',
      dataTotal: '50 GB',
      client: 'Camille Roux'
    }
  ]

  // Fonction pour obtenir le variant du badge de statut
  const getStatusVariant = (status: string): 'success' | 'warning' | 'danger' | 'default' => {
    switch (status) {
      case 'Actif':
        return 'success'
      case 'Suspendu':
        return 'warning'
      case 'Inactif':
      case 'Expiré':
        return 'danger'
      default:
        return 'default'
    }
  }

  // Filtrer les données
  const filteredData = esimData.filter(esim => {
    const matchesSearch = 
      esim.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      esim.iccid.toLowerCase().includes(searchQuery.toLowerCase()) ||
      esim.phoneNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      esim.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      esim.forfait.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || esim.status === filterStatus

    return matchesSearch && matchesStatus
  })

  // Définition des colonnes
  const columns: Column<ESim>[] = [
    {
      key: 'id',
      header: 'ID eSIM',
      sortable: true,
      render: (row) => (
        <div className="font-bold text-gray-900">{row.id}</div>
      )
    },
    {
      key: 'client',
      header: 'Client',
      sortable: true,
      render: (row) => (
        <div className="font-medium text-gray-800">{row.client}</div>
      )
    },
    {
      key: 'phoneNumber',
      header: 'Numéro',
      sortable: true,
      render: (row) => (
        <div className="font-medium text-gray-700">{row.phoneNumber}</div>
      )
    },
    {
      key: 'forfait',
      header: 'Forfait',
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900">{row.forfait}</span>
          <span className="text-[10px] text-gray-500 mt-0.5">
            {row.dataUsed} / {row.dataTotal}
          </span>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Statut',
      sortable: true,
      align: 'center',
      render: (row) => (
        <StatusBadge status={row.status} variant={getStatusVariant(row.status)} />
      )
    },
    {
      key: 'dateActivation',
      header: 'Date Activation',
      sortable: true,
      render: (row) => (
        <div className="text-gray-700">{row.dateActivation}</div>
      )
    },
    {
      key: 'dateExpiration',
      header: 'Date Expiration',
      sortable: true,
      render: (row) => (
        <div className="text-gray-700">{row.dateExpiration}</div>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              console.log('Voir', row.id)
            }}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="Voir les détails"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              console.log('Modifier', row.id)
            }}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all"
            title="Modifier"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              console.log('Supprimer', row.id)
            }}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
            title="Supprimer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ]

  // Stats
  const stats = {
    total: esimData.length,
    actifs: esimData.filter(e => e.status === 'Actif').length,
    inactifs: esimData.filter(e => e.status === 'Inactif').length,
    suspendus: esimData.filter(e => e.status === 'Suspendu').length,
    expires: esimData.filter(e => e.status === 'Expiré').length
  }

  return (
    <MainLayout>
      <div className="pb-10">
        <Breadcrumb />

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-2">
            {/* Schools */}
            <div className="bg-white rounded-md border border-gray-100">
              <div className="flex items-center justify-between gap-4 p-6">
                <div className="flex-shrink-0">
                   <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                   <VscLayersActive size={24} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">ESim Active</p>
                  <p className="text-xl font-bold text-gray-900">6000</p>
                </div>
              </div>
            </div>

            {/* Students */}
            <div className="bg-white rounded-md border border-gray-100">
              <div className="flex items-center justify-between gap-4 p-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                   <MdOutlineAirplanemodeInactive size={24} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">ESim Inactif</p>
                  <p className="text-xl font-bold text-gray-900">24542</p>
                </div>
              </div>
            </div>

            {/* Teachers */}
            <div className="bg-white rounded-md border border-gray-100">
              <div className="flex items-center justify-between gap-4 p-6">
                <div className="flex-shrink-0">
                 <div className="w-16 h-16 bg-[#FEC100]/30 rounded-full flex items-center justify-center">
                   <TbCancel size={24} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">ESim Suspendu</p>
                  <p className="text-xl font-bold text-gray-900">5000</p>
                </div>
              </div>
            </div>

            {/* Parents */}
            <div className="bg-primary rounded-md border border-gray-100">
              <div className="flex items-center justify-between gap-4 p-6">
                <div className="flex-shrink-0">
                 <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                   <TbCancel size={24} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-100 font-medium mb-1">ESim Expiré</p>
                  <p className="text-xl font-bold text-gray-100">10000</p>
                </div>
              </div>
            </div>
          </div>

      <div className="rounded px-1 mb-2">
            <div className="pt-4">
              <div className="">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-xs">Show as</span>
                      <button className="p-1 hover:bg-gray-300 rounded transition-colors">
                        <IoFilterSharp size={18} />
                      </button>
                    </div>

                    <Select
                      value={age}
                      onChange={handleChange}
                      size="small"
                      displayEmpty
                      inputProps={{ "aria-label": "Without label" }}
                      sx={{
                        minWidth: 150,
                        height: 28,
                        fontSize: "0.8rem",
                        "& .MuiSelect-select": {
                          paddingY: 0.5,
                          fontSize: "0.8rem",
                        },
                      }}
                    >
                      <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                        None
                      </MenuItem>
                      <MenuItem value={10} sx={{ fontSize: "0.8rem" }}>
                        Ten
                      </MenuItem>
                      <MenuItem value={20} sx={{ fontSize: "0.8rem" }}>
                        Twenty
                      </MenuItem>
                      <MenuItem value={30} sx={{ fontSize: "0.8rem" }}>
                        Thirty
                      </MenuItem>
                    </Select>
                    <Select
                      value={age}
                      onChange={handleChange}
                      size="small"
                      displayEmpty
                      inputProps={{ "aria-label": "Without label" }}
                      sx={{
                        minWidth: 150,
                        height: 28,
                        fontSize: "0.8rem",
                        "& .MuiSelect-select": {
                          paddingY: 0.5,
                          fontSize: "0.8rem",
                        },
                      }}
                    >
                      <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                        All status
                      </MenuItem>
                      <MenuItem value={10} sx={{ fontSize: "0.8rem" }}>
                        Ten
                      </MenuItem>
                      <MenuItem value={20} sx={{ fontSize: "0.8rem" }}>
                        Twenty
                      </MenuItem>
                      <MenuItem value={30} sx={{ fontSize: "0.8rem" }}>
                        Thirty
                      </MenuItem>
                    </Select>
                  </div>
                  <div className="flex items-center gap-3">
                    <Select
                      value={age}
                      onChange={handleChange}
                      size="small"
                      displayEmpty
                      inputProps={{ "aria-label": "Without label" }}
                      sx={{
                        height: 28,
                        fontSize: "0.8rem",
                        "& .MuiSelect-select": {
                          paddingY: 0.5,
                          fontSize: "0.8rem",
                        },
                      }}
                    >
                      <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                        <span>
                          Sort by:{" "}
                          <span className="font-medium">Recently Updated</span>
                        </span>
                      </MenuItem>
                      <MenuItem value={10} sx={{ fontSize: "0.8rem" }}>
                        Filter ASC
                      </MenuItem>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 mb-5 flex justify-between items-center flex-wrap gap-3">
              <div className="flex items-center gap-x-5 w-[400px]">
                <div className="relative inline-flex w-full max-w-[400px] items-center gap-x-2 border border-gray-300 rounded-sm px-2 py-[6px]">
                  <FiSearch className="text-gray-900 mt-0" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="placeholder:text-xs w-full outline-none text-xs bg-transparent text-gray-900"
                  />
                </div>
                <div>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<FiSearch size={14} />}
                    sx={{
                      background: "#071F43",
                    }}
                  >
                    <Typography
                      sx={{
                        textTransform: "capitalize",
                        fontSize: "0.7rem",
                        padding: "2px",
                      }}
                    >
                      Rechercher…
                    </Typography>
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-x-3">
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<IoMdRefresh />}
                >
                  <Typography
                    sx={{
                      textTransform: "capitalize",
                      fontSize: "0.7rem",
                      padding: "2px",
                    }}
                  >
                    Actualiser
                  </Typography>
                </Button>
              </div>
            </div>
          </div>

        {/* Table */}
        <DataTable
          data={filteredData}
          columns={columns}
          selectable={true}
          onRowClick={(row) => console.log('Clicked:', row)}
        />
      </div>
    </MainLayout>
  )
}

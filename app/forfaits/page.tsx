'use client';

import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import PageLoader from '../components/PageLoader';
import { Tabs } from '../components/Tabs';
import { CataloguePays, CatalogueForfaits, TarifsDevises } from '../components/forfaits';
import { CountryModal, PackageModal, ExchangeRateModal, TaxModal } from '../components/modals';
import { Globe, CreditCard, DollarSign } from 'lucide-react';
import Breadcrumb from '../components/utility/Breadcrumbs';
import { useCountries, useForfaits, useExchangeRates, useTaxes, usePageLoading } from '@/app/hooks';

export default function ForfaitsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { isLoading } = usePageLoading(true, 600);
  
  // Utilisation des hooks
  const { countries, toggleCountryStatus } = useCountries();
  const { packages } = useForfaits();
  const { rates: exchangeRates } = useExchangeRates();
  const { taxes } = useTaxes();
  
  // États des modals
  const [openCountryDialog, setOpenCountryDialog] = useState(false);
  const [openPackageDialog, setOpenPackageDialog] = useState(false);
  const [openExchangeDialog, setOpenExchangeDialog] = useState(false);
  const [openTaxDialog, setOpenTaxDialog] = useState(false);

  const tabs = [
    {
      id: 'countries',
      label: 'Catalogue des pays',
      icon: Globe,
    },
    {
      id: 'packages',
      label: 'Catalogue des forfaits',
      icon: CreditCard,
    },
    {
      id: 'rates',
      label: 'Tarifs & Devises',
      icon: DollarSign,
    },
  ];

  return (
    <PageLoader loading={isLoading} message="Chargement...">
      <MainLayout>
        <div className="">
          <div className="mb-3">
            <Breadcrumb />
          </div>
          
          {/* Onglets */}
          <Tabs
            tabs={tabs}
            defaultActiveTab="countries"
            renderContent={(activeTab) => {
              switch (activeTab) {
                case 'countries':
                  return (
                    <CataloguePays
                      countries={countries}
                      searchQuery={searchQuery}
                      onSearchChange={setSearchQuery}
                      onToggleStatus={toggleCountryStatus}
                      onAddClick={() => setOpenCountryDialog(true)}
                    />
                  );
                case 'packages':
                  return (
                    <CatalogueForfaits
                      packages={packages}
                      onAddClick={() => setOpenPackageDialog(true)}
                    />
                  );
                case 'rates':
                  return (
                    <TarifsDevises
                      exchangeRates={exchangeRates}
                      taxes={taxes}
                      countries={countries}
                      packages={packages}
                      onAddExchangeClick={() => setOpenExchangeDialog(true)}
                      onAddTaxClick={() => setOpenTaxDialog(true)}
                    />
                  );
                default:
                  return null;
              }
            }}
          />
        </div>

        {/* Modals */}
        <CountryModal
          isOpen={openCountryDialog}
          onClose={() => setOpenCountryDialog(false)}
          onSubmit={(country) => {
            // TODO: Implémenter l'ajout de pays
            console.log('Add country:', country);
          }}
        />

        <PackageModal
          isOpen={openPackageDialog}
          onClose={() => setOpenPackageDialog(false)}
          onSubmit={(pkg) => {
            // TODO: Implémenter l'ajout de forfait
            console.log('Add package:', pkg);
          }}
        />

        <ExchangeRateModal
          isOpen={openExchangeDialog}
          onClose={() => setOpenExchangeDialog(false)}
          onSubmit={(rate) => {
            // TODO: Implémenter l'ajout de taux de change
            console.log('Add exchange rate:', rate);
          }}
        />

        <TaxModal
          isOpen={openTaxDialog}
          onClose={() => setOpenTaxDialog(false)}
          onSubmit={(tax) => {
            // TODO: Implémenter l'ajout de taxe
            console.log('Add tax:', tax);
          }}
        />
      </MainLayout>
    </PageLoader>
  );
}

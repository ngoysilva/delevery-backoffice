'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import MainLayout from '@/app/components/MainLayout';
import Breadcrumb from '@/app/components/utility/Breadcrumbs';
import { Button } from '@mui/material';
import { MdMarkEmailRead } from 'react-icons/md';
import { FiPhone } from 'react-icons/fi';
import { SlLocationPin } from 'react-icons/sl';
import { BiCalendarPlus } from 'react-icons/bi';
import { HiMiniChevronRight } from 'react-icons/hi2';
import { LiaCommentsSolid } from 'react-icons/lia';
import CircularProgressWithLabel from '@/app/components/utility/CircularProgressWithLabel';

interface KYCData {
  id: number;
  date: string;
  amount: string;
  name: string;
  method: string;
  category: string;
  status: string;
  icon: string;
  iconBg: string;
}

interface HistoryItem {
  step: string;
  comments: string;
  date: string;
  status: string;
  performedBy: {
    firstName: string;
    lastName: string;
  };
  isHighlighted: boolean;
}

const statusTranslations = {
  ON_TIME: "À L'HEURE",
  WARNING: "AVERTISSEMENT",
  CRITICAL: "CRITIQUE",
  OVERDUE: "EN RETARD",
};

const statusLabels: Record<string, string> = {
  COMPLETED: "Complété",
  PENDING: "En attente",
  IN_PROGRESS: "En cours",
  APPROVED: "Approuvé",
  REJECTED: "Rejeté",
};

const statusColors = {
  ON_TIME: "#22C55E",
  WARNING: "#F97316",
  CRITICAL: "#EF4444",
  OVERDUE: "#B91C1C",
};

const statusBackgroundColors = {
  PENDING: "#F97316",
  IN_PROGRESS: "#3B82F6",
  ON_HOLD: "#FACC15",
  COMPLETED: "#22C55E",
  FAILED: "#EF4444",
  ESCALATED: "#A855F7",
};

export default function TransactionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const transactionId = params?.id;
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedComment, setSelectedComment] = useState<string | null>(null);
  const itemsPerPage = 5;

  const transactions: KYCData[] = [
    { id: 1, date: '02 Jun 11:30', amount: '+$25', name: 'Cashback rewards', method: 'VISA **3254', category: 'Cashback', status: 'Successful', icon: '●', iconBg: 'bg-black' },
    { id: 2, date: '05 Jun 9:00', amount: '+$75', name: 'Refund from XYZ Store', method: 'VISA **3254', category: 'Refund', status: 'Successful', icon: '↺', iconBg: 'bg-gray-900' },
    { id: 3, date: '10 Jun 10:15', amount: '+$100', name: 'Investment dividends', method: 'Mastercard **2154', category: 'Investment', status: 'Successful', icon: 'T', iconBg: 'bg-gray-800' },
    { id: 4, date: '12 Jun 10:00', amount: '+$390', name: 'Freelance project payment', method: 'PayPal', category: 'Salary', status: 'Successful', icon: '💼', iconBg: 'bg-purple-100' },
    { id: 5, date: '13 Jun 12:30', amount: '+$410', name: 'Investment dividends', method: 'VISA **3254', category: 'Investment', status: 'Successful', icon: '📈', iconBg: 'bg-green-100' },
    { id: 6, date: '15 Jun 18:00', amount: '+$420', name: 'Transfer from Mira May', method: 'Mastercard **2154', category: 'Money transfer', status: 'Successful', icon: '💸', iconBg: 'bg-purple-100' },
    { id: 7, date: '16 Jun 18:55', amount: '+$450', name: 'Rental income from Booking', method: 'VISA **3254', category: 'Rent', status: 'Successful', icon: 'B', iconBg: 'bg-blue-600' },
    { id: 8, date: '17 Jun 11:05', amount: '+$550', name: 'Freelance project payment', method: 'PayPal', category: 'Salary', status: 'Successful', icon: '💼', iconBg: 'bg-purple-100' },
    { id: 9, date: '19 Jun 10:00', amount: '+$600', name: 'Freelance project payment', method: 'PayPal', category: 'Salary', status: 'Successful', icon: '💼', iconBg: 'bg-purple-100' },
    { id: 10, date: '20 Jun 18:00', amount: '+$850', name: 'Transfer from Nellie Boyer', method: 'Mastercard **2154', category: 'Money transfer', status: 'Successful', icon: '💸', iconBg: 'bg-purple-100' },
    { id: 11, date: '20 Jun 18:45', amount: '+$1,250', name: 'Transfer from Chris Goodwin', method: 'Mastercard **2154', category: 'Money transfer', status: 'Successful', icon: '💸', iconBg: 'bg-purple-100' },
    { id: 12, date: '25 Jun 10:00', amount: '+$1,500', name: 'Paycheck from ABC Company', method: 'VISA **3254', category: 'Salary', status: 'Successful', icon: 'A', iconBg: 'bg-gray-900' },
  ];

  const transaction = transactions.find(t => t.id === Number(transactionId));

  const history: HistoryItem[] = [
    {
      step: 'Transaction initiée',
      comments: 'La transaction a été initiée avec succès par le système.',
      date: transaction?.date || '02 Jun 11:30',
      status: 'COMPLETED',
      performedBy: { firstName: 'Jean', lastName: 'Dupont' },
      isHighlighted: false,
    },
    {
      step: 'Vérification en cours',
      comments: 'Vérification des informations de paiement et validation des données.',
      date: transaction?.date || '02 Jun 11:35',
      status: 'COMPLETED',
      performedBy: { firstName: 'Marie', lastName: 'Martin' },
      isHighlighted: false,
    },
    {
      step: 'Transaction approuvée',
      comments: 'La transaction a été approuvée par le système de paiement.',
      date: transaction?.date || '02 Jun 11:40',
      status: 'APPROVED',
      performedBy: { firstName: 'Pierre', lastName: 'Bernard' },
      isHighlighted: true,
    },
  ];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = history.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(history.length / itemsPerPage);

  if (!transaction) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Transaction non trouvée</h2>
            <p className="text-gray-600 mb-4">La transaction que vous recherchez n'existe pas.</p>
            <Button
              variant="contained"
              onClick={() => router.push('/kyc')}
              sx={{ background: '#071F43' }}
            >
              Retour à la liste
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  const delayStatus = 'ON_TIME';
  const translatedStatus = statusTranslations[delayStatus];
  const fontColor = statusColors[delayStatus];
  const currentStatus = 'COMPLETED';
  const backgroundColor = statusBackgroundColors[currentStatus];

  return (
    <MainLayout>
      <div className="px-4 sm:px-0 lg:px-0">
        <Breadcrumb />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 mt-3">
          <div className="flex items-center gap-2">
            <span className="text-sm sm:text-md text-gray-500">
              Transaction #{transaction.id}
            </span>
            <CircularProgressWithLabel value={100} />
          </div>
          <div className="mt-2 sm:mt-0">
            <Button
              variant="outlined"
              size="small"
              onClick={() => router.push('/kyc')}
            >
              Retour à la liste
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-2">
          {/* Colonne principale */}
          <div className="md:col-span-7">
            <div className="shadow-md rounded-md bg-white p-4 sm:p-6 h-[600px] overflow-y-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="h-32 w-32 sm:h-40 sm:w-40 overflow-hidden flex-shrink-0">
                  <div className={`h-full w-full rounded-lg ${transaction.iconBg} flex items-center justify-center text-white font-bold text-5xl shadow-lg`}>
                    {transaction.icon}
                  </div>
                </div>
                
                <div className="mt-6 border-r pr-4 flex-1">
                  <p className="text-lg sm:text-xl font-semibold">
                    {transaction.name}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <MdMarkEmailRead className="text-blue-600" size={16} />
                    <span className="text-xs sm:text-sm">transaction@example.com</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <FiPhone className="text-blue-600" size={16} />
                    <span className="text-xs sm:text-sm">+1 234 567 890</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <SlLocationPin className="text-blue-600" size={16} />
                    <span className="text-xs sm:text-sm">123 Main Street, City</span>
                  </div>
                  <div className="space-y-2 mt-4">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm min-w-[120px]">Date :</p>
                      <span className="text-xs sm:text-sm">{transaction.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm min-w-[120px]">Montant :</p>
                      <span className="text-xs sm:text-sm font-bold text-emerald-600">
                        {transaction.amount}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mt-1 flex items-center gap-2">
                    <p className="font-medium text-sm">Catégorie</p>
                    <span className="text-xs sm:text-sm">{transaction.category}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="font-medium text-sm">Méthode</p>
                    <span className="text-xs sm:text-sm">{transaction.method}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="font-medium text-sm">Statut</p>
                    <span className="text-xs sm:text-sm">{transaction.status}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="font-medium text-sm">Type</p>
                    <span className="text-xs sm:text-sm">
                      {transaction.amount.startsWith('+') ? 'Crédit' : 'Débit'}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="font-medium text-sm">Référence</p>
                    <span className="text-xs sm:text-sm">REF-{transaction.id.toString().padStart(8, '0')}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 my-4"></div>
              
              <div className="mx-5 flex items-center gap-x-5 justify-center">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-[0.6rem] sm:text-[0.7rem] font-semibold text-gray-600">
                      Type de transaction
                    </h2>
                  </div>
                  <div className="space-y-4">
                    <span className="text-[0.6rem] px-2 py-[2px] rounded-full font-medium bg-green-100">
                      {transaction.category}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-xs sm:text-[0.7rem] font-semibold text-gray-600">
                      Méthode de paiement
                    </h2>
                  </div>
                  <div className="space-y-4">
                    <span className="text-[0.6rem] px-2 py-[2px] rounded-full font-medium bg-blue-100">
                      {transaction.method}
                    </span>
                  </div>
                </div>

                <div className="pt-0">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-xs sm:text-[0.7rem] font-semibold text-gray-600">
                      Montant
                    </h2>
                  </div>
                  <div>
                    <span className="text-[0.6rem] px-1 py-[2px] rounded-full font-medium bg-red-100">
                      {transaction.amount}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mx-3 bg-gray-100 rounded-md p-3 mt-4">
                <p className="font-medium text-sm">Description de la transaction</p>
                <div className="border border-gray-700 p-2 rounded-md mt-3">
                  <span className="text-sm text-gray-700">
                    Cette transaction représente un paiement pour <span className="font-semibold">{transaction.name.toLowerCase()}</span>. 
                    Le montant de <span className="font-semibold text-emerald-600">{transaction.amount}</span> a été 
                    {transaction.amount.startsWith('+') ? ' crédité sur' : ' débité de'} votre compte via {transaction.method}.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne latérale */}
          <div className="md:col-span-5">
            <div className="bg-white shadow-md rounded-md p-4 sm:p-6">
              <div className="border-b border-gray-100 pb-4">
                <h1 className="text-sm sm:text-base font-semibold text-gray-900">
                  Informations supplémentaires
                </h1>
              </div>
              <div className="py-4 space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-xs text-gray-600">ID Transaction</span>
                  <span className="text-sm font-medium text-gray-900">
                    #{transaction.id.toString().padStart(6, '0')}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-xs text-gray-600">Date</span>
                  <span className="text-sm font-medium text-gray-900">{transaction.date}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-xs text-gray-600">Méthode</span>
                  <span className="text-sm font-medium text-gray-900">{transaction.method}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-gray-600">Catégorie</span>
                  <span className="text-sm font-medium text-gray-900">{transaction.category}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="border border-[#0B5DAC] rounded-md mt-4 px-4 py-3">
                <div className="text-sm mt-2">
                  <p><strong>Durée de traitement : </strong></p>
                  <p>Instantané</p>
                </div>
              </div>
              <div className="border border-[#0B5DAC] rounded-md mt-4 px-4 py-3">
                <div className="text-sm mt-2">
                  <p>
                    <strong>Délai : </strong>
                    <span style={{ color: fontColor }}>{translatedStatus}</span>
                  </p>
                </div>
              </div>
              <div className="border border-[#0B5DAC] rounded-md mt-4 px-4 py-3">
                <div className="text-s mt-2">
                  <p className="text-sm">
                    <strong>Statut : </strong>
                    <span
                      style={{
                        backgroundColor,
                        padding: "2px 6px",
                        borderRadius: "4px",
                        color: "#FFFFFF",
                      }}
                    >
                      {transaction.status}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Historique */}
          <div className="col-span-12 mb-5">
            <h2 className="font-semibold text-xl sm:text-md mb-3">
              Historique de la transaction
            </h2>

            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              {currentItems.map((historyItem, index) => (
                <div
                  key={index}
                  className={`group relative flex flex-col sm:flex-row items-start sm:items-center px-4 py-4 transition-all duration-200 ${
                    historyItem.isHighlighted
                      ? "bg-gradient-to-r from-blue-50 via-blue-25 to-transparent border-l-4 border-l-blue-500"
                      : "hover:bg-gray-50/80"
                  } ${
                    index !== currentItems.length - 1
                      ? "border-b border-gray-100"
                      : ""
                  }`}
                >
                  <div className="flex-shrink-0 mr-4 mb-3 sm:mb-0">
                    <div className="relative">
                      <div className="w-9 h-9 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#0b5dac] via-[#0b5dac] to-[#71bbff] flex items-center justify-center shadow-md shadow-blue-200/50 group-hover:shadow-lg group-hover:shadow-blue-200/60 transition-shadow duration-200 text-white font-bold">
                        <span>{indexOfFirstItem + index + 1}</span>
                      </div>
                      {index !== currentItems.length - 1 && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-5 bg-gradient-to-b from-gray-300 to-transparent hidden sm:block" />
                      )}
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-4 w-full">
                    <div className="flex-shrink-0 min-w-[140px]">
                      <div className="font-medium text-gray-700 text-[0.8rem] sm:text-[0.8rem]">
                        Traité par : <br />
                        <span className="font-bold">
                          {historyItem.performedBy.firstName}{" "}
                          {historyItem.performedBy.lastName}
                        </span>
                      </div>
                    </div>

                    <div className="flex-shrink-0 min-w-[140px]">
                      <div className="font-medium text-gray-700 text-sm sm:text-sm">
                        {historyItem.step}
                      </div>
                    </div>

                    <div className="flex-1 min-w-[100px]">
                      <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200">
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                        <p className="text-[0.6rem] sm:text-[0.6rem] text-gray-700 font-medium">
                          {statusLabels[historyItem.status] || historyItem.status}
                        </p>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <button
                        onClick={() => setSelectedComment(historyItem.comments)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 shadow-sm hover:shadow group/btn"
                      >
                        <LiaCommentsSolid className="w-4 h-4 text-gray-500 group-hover/btn:text-blue-600 transition-colors" />
                        <span className="text-xs sm:text-xs text-gray-600 group-hover/btn:text-blue-600 font-medium transition-colors">
                          Voir commentaire
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-gray-500 min-w-[140px]">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200">
                        <BiCalendarPlus className="w-4 h-4 text-gray-400" />
                        <span className="text-xs sm:text-sm font-medium">
                          {historyItem.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex-shrink-0 ml-auto sm:ml-0">
                      <HiMiniChevronRight className="w-5 h-5 text-gray-300 group-hover:text-gray-400 group-hover:translate-x-0.5 transition-all duration-200" />
                    </div>
                  </div>
                </div>
              ))}

              {totalPages > 1 && (
                <div className="flex justify-between items-center px-4 py-3 bg-gray-50 border-t border-gray-200">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className={`px-3 text-xs py-1 rounded-md ${
                      currentPage === 1
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    Précédent
                  </button>

                  <div className="flex items-center space-x-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNumber;
                      if (totalPages <= 5) {
                        pageNumber = i + 1;
                      } else if (currentPage <= 3) {
                        pageNumber = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNumber = totalPages - 4 + i;
                      } else {
                        pageNumber = currentPage - 2 + i;
                      }

                      return (
                        <button
                          key={i}
                          onClick={() => setCurrentPage(pageNumber)}
                          className={`w-5 h-5 text-[0.6rem] rounded-full flex items-center justify-center ${
                            currentPage === pageNumber
                              ? "bg-[#0b5dac] text-white"
                              : "text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className={`px-3 py-1 text-xs rounded-md ${
                      currentPage === totalPages
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    Suivant
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal de commentaire */}
        {selectedComment && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setSelectedComment(null)}
          >
            <div 
              className="bg-white rounded-2xl shadow-2xl max-w-[900px] w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 mb-5">
                <div className="relative">
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                    <div className="h-1.5 bg-gradient-to-r from-[#0b5dac] via-[#0c69c0] to-[#1184f0]"></div>
                    <div className="p-6 md:p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0b5dac] to-[#0c68bd] flex items-center justify-center shadow-md">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0 mt-4">
                          <div className="text-gray-800 text-sm md:text-sm leading-relaxed whitespace-pre-wrap font-light">
                            {selectedComment}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/5 pointer-events-none"></div>
                  </div>
                  <button
                    onClick={() => setSelectedComment(null)}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

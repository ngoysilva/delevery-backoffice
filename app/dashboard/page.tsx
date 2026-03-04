'use client';

import MainLayout from '../components/MainLayout';
import {
  StatsGrid,
  BigStatsCards,
  StatsLine,
  CryptoTickerBar,
  WeatherCards,
  TransactionsTable,
} from '../components/dashboard';
import { STATS_CARDS, CRYPTO_TICKERS, TRANSACTIONS_DATA } from '@/app/constants';

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="space-y-3 mb-8">
        {/* Row 1: 8 Small Cards + 2 Big Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-8">
            <StatsGrid stats={STATS_CARDS} />
          </div>
          <div className="lg:col-span-4">
            <BigStatsCards />
          </div>
        </div>
        {/* Stats Line */}
        <StatsLine />
        {/* Dark Crypto Ticker */}
        <CryptoTickerBar tickers={CRYPTO_TICKERS} />
        {/* Bottom 3 Cards */}
        <WeatherCards />
        {/* Transactions Table */}
        <TransactionsTable transactions={TRANSACTIONS_DATA} />
      </div>
    </MainLayout>
  );
}

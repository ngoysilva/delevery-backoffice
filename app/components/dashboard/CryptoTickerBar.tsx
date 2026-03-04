'use client';

import { CryptoTicker } from '@/app/types';

interface CryptoTickerBarProps {
  tickers: CryptoTicker[];
}

export default function CryptoTickerBar({ tickers }: CryptoTickerBarProps) {
  return (
    <div className="bg-[#183754] py-2 px-3">
      <div className="flex items-center gap-2 overflow-x-auto">
        {tickers.map((ticker) => (
          <div
            key={ticker.id}
            className="flex items-center gap-2 px-3 py-1.5 rounded whitespace-nowrap"
          >
            <span className={`px-2 py-0.5 text-[10px] font-bold ${ticker.badgeColor} text-white rounded`}>
              {ticker.change > 0 ? '+' : ''}{ticker.change}%
            </span>
            <span className={`text-xs ${ticker.textColor}`}>
              {ticker.name}({ticker.symbol})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

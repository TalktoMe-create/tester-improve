import React from 'react';
import { MarketAsset } from '../types';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface LiveTickerTapeProps {
  assets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
}

export const LiveTickerTape: React.FC<LiveTickerTapeProps> = ({ assets, onSelectAsset }) => {
  // Take a selection of key benchmark assets
  const tickerItems = assets.slice(0, 10);

  return (
    <div className="w-full bg-[#ffffff] border-b border-[#dfe2e9] overflow-hidden py-1.5 select-none">
      <div className="flex items-center space-x-6 overflow-x-auto no-scrollbar px-4 max-w-[1280px] mx-auto text-xs">
        <div className="flex items-center gap-1 text-[#737687] font-semibold uppercase tracking-wider text-[11px] shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#089981] animate-pulse mr-1" />
          Markets Live:
        </div>

        <div className="flex items-center space-x-6 shrink-0">
          {tickerItems.map((item) => {
            const isPositive = item.changePercent >= 0;
            return (
              <button
                key={item.id}
                id={`ticker-tape-${item.id}`}
                onClick={() => onSelectAsset(item)}
                className="flex items-center space-x-2 shrink-0 group hover:opacity-80 transition-opacity cursor-pointer"
              >
                <span className="font-semibold text-[#181c21] group-hover:text-[#2962ff]">
                  {item.symbol}
                </span>
                <span className="font-tabular font-medium text-[#434656]">
                  {item.price.toLocaleString(undefined, {
                    minimumFractionDigits: item.price < 10 ? 4 : 2,
                    maximumFractionDigits: item.price < 10 ? 4 : 2
                  })}
                </span>
                <span
                  className={`font-tabular font-semibold flex items-center ${
                    isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                  }`}
                >
                  {isPositive ? '+' : ''}
                  {item.changePercent.toFixed(2)}%
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

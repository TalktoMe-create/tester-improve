import React from 'react';
import { MarketAsset } from '../types';
import { ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';

interface IndicesSectionProps {
  indices: MarketAsset[];
  onSelectIndex: (index: MarketAsset) => void;
  onViewAllIndices?: () => void;
}

export const IndicesSection: React.FC<IndicesSectionProps> = ({
  indices,
  onSelectIndex,
  onViewAllIndices
}) => {
  // Extract primary 3 indices matching screenshot: S&P 500, Nasdaq 100, Dow 30
  const primaryIndices = indices.slice(0, 3);

  return (
    <div className="w-full mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 
          id="indices-heading"
          onClick={onViewAllIndices}
          className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181c21] flex items-center group cursor-pointer w-fit select-none"
        >
          Indices
          <ChevronRight className="w-6 h-6 ml-1 text-[#2962ff] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
        </h2>

        <div className="text-xs text-[#737687] font-medium hidden sm:block">
          Click any index for interactive candlestick & volume charts
        </div>
      </div>

      {/* Grid of 3 Primary Cards matching screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {primaryIndices.map((idx, index) => {
          const isNegative = idx.changePercent < 0;
          // Card 1 has container background style, Cards 2 & 3 have border style matching the exact HTML
          const isCard1 = index === 0;

          return (
            <div
              key={idx.id}
              id={`index-card-${idx.id}`}
              onClick={() => onSelectIndex(idx)}
              className={`rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 group active:scale-[0.99] ${
                isCard1
                  ? 'bg-[#f1f4fb] hover:bg-[#dfe2e9]'
                  : 'bg-[#ffffff] border border-[#c3c5d8] shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:bg-[#f1f4fb]'
              }`}
            >
              {/* Left: Circle badge + Name */}
              <div className="flex items-center space-x-4">
                <div
                  className={`w-12 h-12 rounded-full text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0 transition-transform group-hover:scale-105 ${
                    idx.badgeBgColor || (isCard1 ? 'bg-[#F23645]' : 'bg-[#2962ff]')
                  }`}
                >
                  {idx.badgeNumber || idx.symbol}
                </div>
                <div>
                  <span className="font-semibold text-lg sm:text-xl text-[#181c21] block leading-tight group-hover:text-[#2962ff] transition-colors">
                    {idx.name}
                  </span>
                  <span className="text-xs text-[#737687] font-medium">
                    {idx.exchange || 'Index'}
                  </span>
                </div>
              </div>

              {/* Right: Real-time price & % change ticker */}
              <div className="text-right flex flex-col items-end">
                <div className="font-tabular font-bold text-[#181c21] text-base sm:text-lg">
                  {idx.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div
                  className={`font-tabular text-xs font-semibold flex items-center gap-0.5 ${
                    isNegative ? 'text-[#F23645]' : 'text-[#089981]'
                  }`}
                >
                  {isNegative ? (
                    <TrendingDown className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingUp className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isNegative ? '' : '+'}
                    {idx.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

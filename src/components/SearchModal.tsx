import React, { useState, useEffect, useRef } from 'react';
import { MarketAsset } from '../types';
import { Search, X, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  assets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  assets,
  onSelectAsset
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger open via parent or dispatch
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredAssets = assets.filter((item) => {
    const matchesQuery =
      item.symbol.toLowerCase().includes(query.toLowerCase()) ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      (item.sector && item.sector.toLowerCase().includes(query.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;

    return matchesQuery && matchesCategory;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-[#181c21]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        id="search-dialog"
        className="bg-[#ffffff] rounded-2xl border border-[#dfe2e9] shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]"
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#dfe2e9] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#2962ff] shrink-0" />
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            placeholder="Search symbols, tickers, indices, crypto, or forex..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none text-base sm:text-lg text-[#181c21] placeholder-[#737687] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#737687] hover:text-[#181c21]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs bg-[#f1f4fb] text-[#737687] px-2 py-1 rounded border border-[#dfe2e9] hover:text-[#181c21]"
          >
            ESC
          </button>
        </div>

        {/* Quick Filter Categories */}
        <div className="px-4 py-2 bg-[#f7f9ff] border-b border-[#dfe2e9] flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
          {[
            { id: 'all', label: 'All Assets' },
            { id: 'us-stocks', label: 'Stocks' },
            { id: 'crypto', label: 'Crypto' },
            { id: 'futures', label: 'Futures' },
            { id: 'forex', label: 'Forex' },
            { id: 'bonds-gov', label: 'Bonds' },
            { id: 'etfs', label: 'ETFs' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#2962ff] text-white font-semibold'
                  : 'bg-[#ffffff] text-[#434656] hover:bg-[#ebeef5] border border-[#dfe2e9]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="overflow-y-auto divide-y divide-[#f1f4fb] p-2">
          {filteredAssets.length === 0 ? (
            <div className="py-12 text-center text-[#737687]">
              <p className="text-sm font-medium">No financial instruments found for "{query}"</p>
              <p className="text-xs mt-1">Try searching for "SPX", "NVDA", "BTC", "Gold", or "EUR"</p>
            </div>
          ) : (
            filteredAssets.map((asset) => {
              const isPositive = asset.changePercent >= 0;
              return (
                <div
                  key={asset.id}
                  id={`search-result-${asset.id}`}
                  onClick={() => {
                    onSelectAsset(asset);
                    onClose();
                  }}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-[#f1f4fb] cursor-pointer transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    {asset.badgeNumber ? (
                      <div
                        className={`w-9 h-9 rounded-full text-white flex items-center justify-center font-bold text-xs shrink-0 ${
                          asset.badgeBgColor || 'bg-[#2962ff]'
                        }`}
                      >
                        {asset.badgeNumber}
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-lg bg-[#ffffff] border border-[#dfe2e9] flex items-center justify-center font-bold text-xs text-[#181c21] shrink-0">
                        {asset.symbol.slice(0, 3)}
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#181c21] group-hover:text-[#2962ff] transition-colors">
                          {asset.symbol}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-[#737687] bg-[#ffffff] px-1.5 py-0.5 rounded border border-[#dfe2e9]">
                          {asset.category}
                        </span>
                      </div>
                      <span className="text-xs text-[#737687] block truncate max-w-[280px]">
                        {asset.name}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-tabular font-bold text-[#181c21] text-sm">
                      ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </div>
                    <div
                      className={`font-tabular text-xs font-semibold flex items-center justify-end gap-0.5 ${
                        isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                      }`}
                    >
                      {isPositive ? '+' : ''}{asset.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

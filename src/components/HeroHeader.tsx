import React, { useState } from 'react';
import { MarketCategory } from '../types';
import { ChevronDown, Globe, Check } from 'lucide-react';

interface HeroHeaderProps {
  activeCategory: MarketCategory;
  onSelectCategory: (category: MarketCategory) => void;
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({
  activeCategory,
  onSelectCategory,
  selectedRegion,
  onSelectRegion
}) => {
  const [regionMenuOpen, setRegionMenuOpen] = useState(false);

  const categories: { id: MarketCategory; label: string; hiddenOnMobile?: string }[] = [
    { id: 'us-stocks', label: 'US stocks' },
    { id: 'world-stocks', label: 'World stocks' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'futures', label: 'Futures' },
    { id: 'forex', label: 'Forex' },
    { id: 'bonds-gov', label: 'Government bonds' },
    { id: 'bonds-corp', label: 'Corporate bonds', hiddenOnMobile: 'hidden md:block' },
    { id: 'etfs', label: 'ETFs', hiddenOnMobile: 'hidden sm:block' },
    { id: 'economy', label: 'Economy', hiddenOnMobile: 'hidden lg:block' }
  ];

  const regions = [
    { name: 'Everywhere (Global)', subtitle: 'Comprehensive worldwide markets overview' },
    { name: 'United States', subtitle: 'NYSE, NASDAQ, CME, US Treasuries' },
    { name: 'Europe', subtitle: 'LSE, Euronext, Frankfurt, DAX, CAC' },
    { name: 'Asia-Pacific', subtitle: 'Tokyo, Hong Kong, Shanghai, Sydney' },
    { name: 'Emerging Markets', subtitle: 'Latin America, India, Middle East, Southeast Asia' }
  ];

  return (
    <div className="text-center mb-10 flex flex-col items-center w-full">
      {/* Title with region selector */}
      <div className="relative mb-6">
        <button
          id="hero-title-dropdown"
          onClick={() => setRegionMenuOpen(!regionMenuOpen)}
          className="group flex items-center justify-center gap-2 cursor-pointer outline-none select-none transition-transform active:scale-[0.99]"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#181c21] flex items-center justify-center gap-2">
            <span>Markets, {selectedRegion === 'Everywhere (Global)' ? 'everywhere' : selectedRegion}</span>
            <ChevronDown 
              className={`w-7 h-7 sm:w-9 sm:h-9 text-[#181c21] group-hover:text-[#2962ff] transition-transform duration-200 ${
                regionMenuOpen ? 'rotate-180 text-[#2962ff]' : ''
              }`} 
            />
          </h1>
        </button>

        {/* Region dropdown modal */}
        {regionMenuOpen && (
          <div 
            id="region-selection-menu"
            className="absolute left-1/2 -translate-x-1/2 mt-3 w-80 sm:w-96 bg-[#ffffff] rounded-2xl shadow-2xl border border-[#dfe2e9] py-2 z-50 animate-in fade-in zoom-in-95 duration-150 text-left"
          >
            <div className="px-4 py-2 border-b border-[#f1f4fb] flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#737687]">
                Select Market Region
              </span>
              <Globe className="w-4 h-4 text-[#737687]" />
            </div>

            <div className="p-1 space-y-1">
              {regions.map((reg) => {
                const isSelected = selectedRegion === reg.name;
                return (
                  <button
                    key={reg.name}
                    onClick={() => {
                      onSelectRegion(reg.name);
                      setRegionMenuOpen(false);
                    }}
                    className={`w-full flex items-start justify-between px-3.5 py-2.5 rounded-xl text-left transition-all ${
                      isSelected
                        ? 'bg-[#f1f4fb] text-[#2962ff]'
                        : 'hover:bg-[#f7f9ff] text-[#181c21]'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-sm flex items-center gap-1.5">
                        {reg.name}
                      </div>
                      <div className="text-xs text-[#737687]">{reg.subtitle}</div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#2962ff] mt-1 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Category Pills Navigation Container */}
      <div 
        id="category-pills-container"
        className="flex flex-wrap justify-center items-center gap-1.5 sm:gap-2 max-w-4xl border border-[#dfe2e9] rounded-full p-1 bg-[#ffffff] shadow-sm"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              id={`pill-tab-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm transition-all duration-150 cursor-pointer ${
                cat.hiddenOnMobile || ''
              } ${
                isActive
                  ? 'bg-[#e5e8ef] text-[#181c21] font-semibold shadow-sm scale-100'
                  : 'text-[#434656] hover:text-[#181c21] hover:bg-[#f1f4fb] font-normal'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

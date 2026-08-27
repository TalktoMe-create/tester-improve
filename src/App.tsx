import React, { useState, useEffect } from 'react';
import { MarketCategory, MarketAsset } from './types';
import { INDICES_DATA, ALL_MARKETS_DATA, SECTORS_DATA, ECONOMIC_CALENDAR } from './data/marketData';
import { Navbar } from './components/Navbar';
import { LiveTickerTape } from './components/LiveTickerTape';
import { HeroHeader } from './components/HeroHeader';
import { IndicesSection } from './components/IndicesSection';
import { MarketCategoryView } from './components/MarketCategoryView';
import { MarketDetailModal } from './components/MarketDetailModal';
import { SearchModal } from './components/SearchModal';
import { GetStartedModal } from './components/GetStartedModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MarketCategory>('us-stocks');
  const [selectedRegion, setSelectedRegion] = useState('Everywhere (Global)');
  const [activeNavTab, setActiveNavTab] = useState('Markets');
  
  const [searchOpen, setSearchOpen] = useState(false);
  const [getStartedOpen, setGetStartedOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset | null>(null);

  // Local storage for user's watchlist
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tv_markets_watchlist');
      return saved ? JSON.parse(saved) : ['sp500', 'nasdaq100', 'nvda', 'btc'];
    } catch {
      return ['sp500', 'nasdaq100', 'nvda', 'btc'];
    }
  });

  const [marketsData, setMarketsData] = useState<MarketAsset[]>(ALL_MARKETS_DATA);

  // Save watchlist on change
  useEffect(() => {
    try {
      localStorage.setItem('tv_markets_watchlist', JSON.stringify(watchlist));
    } catch (e) {
      console.error(e);
    }
  }, [watchlist]);

  const toggleWatchlist = (id: string) => {
    setWatchlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Real-time market tick simulator to emulate live streaming quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketsData((prev) =>
        prev.map((asset) => {
          // 40% chance of a micro tick update
          if (Math.random() > 0.4) return asset;
          
          const tickDeltaPercent = (Math.random() - 0.49) * 0.15; // -0.07% to +0.07%
          const newPrice = Math.max(0.01, +(asset.price * (1 + tickDeltaPercent / 100)).toFixed(2));
          const newChange = +(asset.change + (newPrice - asset.price)).toFixed(2);
          const newChangePercent = +(asset.changePercent + tickDeltaPercent).toFixed(2);

          const updatedSparkline = [...asset.sparkline.slice(1), newPrice];

          return {
            ...asset,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent,
            dayHigh: Math.max(asset.dayHigh, newPrice),
            dayLow: Math.min(asset.dayLow, newPrice),
            sparkline: updatedSparkline
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Update selected asset reference when marketsData updates
  useEffect(() => {
    if (selectedAsset) {
      const updated = marketsData.find((a) => a.id === selectedAsset.id);
      if (updated) setSelectedAsset(updated);
    }
  }, [marketsData]);

  // Global keydown shortcut for Ctrl+K
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Indices subset
  const indicesList = marketsData.filter((a) => a.subCategory === 'Indices');

  return (
    <div className="bg-[#ffffff] text-[#181c21] min-h-screen flex flex-col selection:bg-[#2962ff]/15 selection:text-[#2962ff]">
      {/* Top Navigation Bar */}
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenGetStarted={() => setGetStartedOpen(true)}
        activeNavTab={activeNavTab}
        setActiveNavTab={setActiveNavTab}
      />

      {/* Real-time Ticker Tape Bar */}
      <LiveTickerTape
        assets={marketsData}
        onSelectAsset={(asset) => setSelectedAsset(asset)}
      />

      {/* Main Content Canvas */}
      <main className="flex-grow max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col items-center">
        {/* Hero Section with Title & Category Pills */}
        <HeroHeader
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegion}
        />

        {/* Indices Grid Section (S&P 500, Nasdaq 100, Dow 30) */}
        <IndicesSection
          indices={indicesList.length > 0 ? indicesList : INDICES_DATA}
          onSelectIndex={(index) => setSelectedAsset(index)}
          onViewAllIndices={() => setActiveCategory('us-stocks')}
        />

        {/* Category Specific Explorer (Equities, Crypto, Forex, Futures, Bonds, ETFs, Economy) */}
        <MarketCategoryView
          category={activeCategory}
          assets={marketsData}
          sectors={SECTORS_DATA}
          economicEvents={ECONOMIC_CALENDAR}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
          onSelectAsset={(asset) => setSelectedAsset(asset)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Detail Modal */}
      {selectedAsset && (
        <MarketDetailModal
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)}
          isWatchlisted={watchlist.includes(selectedAsset.id)}
          onToggleWatchlist={toggleWatchlist}
        />
      )}

      {/* Command Palette Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        assets={marketsData}
        onSelectAsset={(asset) => setSelectedAsset(asset)}
      />

      {/* Get Started Dialog */}
      <GetStartedModal
        isOpen={getStartedOpen}
        onClose={() => setGetStartedOpen(false)}
      />
    </div>
  );
}

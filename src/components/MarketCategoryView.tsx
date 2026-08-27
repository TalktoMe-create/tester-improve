import React, { useState } from 'react';
import { MarketAsset, MarketCategory, SectorPerformance, EconomicIndicator } from '../types';
import { TrendingUp, TrendingDown, Star, ArrowUpDown, Filter, Sparkles, Activity, Layers, Calendar, BarChart2 } from 'lucide-react';

interface MarketCategoryViewProps {
  category: MarketCategory;
  assets: MarketAsset[];
  sectors: SectorPerformance[];
  economicEvents: EconomicIndicator[];
  watchlist: string[];
  onToggleWatchlist: (id: string) => void;
  onSelectAsset: (asset: MarketAsset) => void;
}

export const MarketCategoryView: React.FC<MarketCategoryViewProps> = ({
  category,
  assets,
  sectors,
  economicEvents,
  watchlist,
  onToggleWatchlist,
  onSelectAsset
}) => {
  const [filterTab, setFilterTab] = useState<'all' | 'gainers' | 'losers' | 'volume'>('all');
  const [sortField, setSortField] = useState<'symbol' | 'price' | 'changePercent' | 'volume'>('changePercent');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  // Filter assets by current category
  const categoryAssets = assets.filter((a) => {
    if (category === 'us-stocks') return a.category === 'us-stocks';
    if (category === 'world-stocks') return a.category === 'world-stocks';
    if (category === 'crypto') return a.category === 'crypto';
    if (category === 'futures') return a.category === 'futures';
    if (category === 'forex') return a.category === 'forex';
    if (category === 'bonds-gov') return a.category === 'bonds-gov';
    if (category === 'bonds-corp') return a.category === 'bonds-corp';
    if (category === 'etfs') return a.category === 'etfs';
    if (category === 'economy') return a.category === 'economy';
    return true;
  });

  // Apply sub-filters
  let filtered = [...categoryAssets];
  if (filterTab === 'gainers') {
    filtered = filtered.filter((a) => a.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent);
  } else if (filterTab === 'losers') {
    filtered = filtered.filter((a) => a.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent);
  } else if (filterTab === 'volume') {
    filtered = filtered.sort((a, b) => parseFloat(b.volume) - parseFloat(a.volume));
  } else {
    // Custom sort
    filtered.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === 'string') valA = (valA as string).toLowerCase();
      if (typeof valB === 'string') valB = (valB as string).toLowerCase();
      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getCategoryTitle = () => {
    switch (category) {
      case 'us-stocks': return 'US Equities & Major Movers';
      case 'world-stocks': return 'Global Benchmark Indices & International Equities';
      case 'crypto': return 'Cryptocurrencies & Digital Assets';
      case 'futures': return 'Commodities & Index Futures';
      case 'forex': return 'Foreign Exchange Currencies';
      case 'bonds-gov': return 'Sovereign Government Yields';
      case 'bonds-corp': return 'Corporate & High-Yield Debt';
      case 'etfs': return 'Exchange Traded Funds';
      case 'economy': return 'Macroeconomic Indicators & Central Bank Rates';
      default: return 'Market Overview';
    }
  };

  // Mini sparkline SVG renderer
  const renderSparkline = (points: number[], isPositive: boolean) => {
    if (!points || points.length < 2) return null;
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const width = 80;
    const height = 24;

    const pathPoints = points.map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    }).join(' ');

    const strokeColor = isPositive ? '#089981' : '#F23645';

    return (
      <svg width={width} height={height} className="overflow-visible">
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={pathPoints}
        />
      </svg>
    );
  };

  return (
    <div className="w-full space-y-8">
      {/* Category Section Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#dfe2e9] pb-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#181c21]">
            {getCategoryTitle()}
          </h3>
          <p className="text-xs sm:text-sm text-[#737687] mt-0.5">
            Real-time quotes, technical sentiment, and intraday trajectory
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1.5 bg-[#f1f4fb] p-1 rounded-lg self-start sm:self-auto">
          {[
            { id: 'all', label: 'All' },
            { id: 'gainers', label: 'Gainers' },
            { id: 'losers', label: 'Losers' },
            { id: 'volume', label: 'Most Active' }
          ].map((tab) => (
            <button
              key={tab.id}
              id={`filter-tab-${tab.id}`}
              onClick={() => setFilterTab(tab.id as any)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                filterTab === tab.id
                  ? 'bg-[#ffffff] text-[#181c21] shadow-xs'
                  : 'text-[#434656] hover:text-[#181c21]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Optional Sector Performance Heatmap (Shown on US Stocks Tab) */}
      {category === 'us-stocks' && (
        <div className="bg-[#f7f9ff] border border-[#dfe2e9] rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 font-bold text-sm text-[#181c21]">
              <Layers className="w-4 h-4 text-[#2962ff]" />
              S&P 500 Sector Heatmap
            </div>
            <span className="text-xs text-[#737687]">Today's Performance</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {sectors.map((sec) => {
              const isGreen = sec.changePercent >= 0;
              return (
                <div
                  key={sec.name}
                  className={`p-3 rounded-lg border transition-all cursor-default ${
                    isGreen
                      ? 'bg-[#089981]/5 border-[#089981]/20 hover:bg-[#089981]/10'
                      : 'bg-[#F23645]/5 border-[#F23645]/20 hover:bg-[#F23645]/10'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-medium text-[#181c21] mb-1">
                    <span className="truncate pr-1">{sec.name}</span>
                    <span
                      className={`font-tabular font-bold ${
                        isGreen ? 'text-[#089981]' : 'text-[#F23645]'
                      }`}
                    >
                      {isGreen ? '+' : ''}
                      {sec.changePercent.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#737687]">
                    <span>Top: {sec.topStock}</span>
                    <span className="font-tabular font-medium">{sec.marketCap}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main High-Density Data Table */}
      <div className="bg-[#ffffff] border border-[#dfe2e9] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#dfe2e9] bg-[#f1f4fb]/60 text-xs font-semibold text-[#737687] uppercase tracking-wider">
                <th className="py-3 px-4 w-10 text-center">★</th>
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-[#181c21]"
                  onClick={() => handleSort('symbol')}
                >
                  <div className="flex items-center gap-1">
                    Symbol & Name
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th 
                  className="py-3 px-4 text-right cursor-pointer hover:text-[#181c21]"
                  onClick={() => handleSort('price')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Price ({category === 'economy' || category === 'bonds-gov' ? '%' : 'USD'})
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th 
                  className="py-3 px-4 text-right cursor-pointer hover:text-[#181c21]"
                  onClick={() => handleSort('changePercent')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Change %
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 text-center hidden md:table-cell">Intraday</th>
                <th className="py-3 px-4 text-right hidden sm:table-cell">24h Range</th>
                <th className="py-3 px-4 text-right hidden lg:table-cell">Volume / Cap</th>
                <th className="py-3 px-4 text-center hidden sm:table-cell">Technical</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f4fb] text-sm">
              {filtered.map((item) => {
                const isPositive = item.changePercent >= 0;
                const isWatchlisted = watchlist.includes(item.id);

                return (
                  <tr
                    key={item.id}
                    id={`market-row-${item.id}`}
                    onClick={() => onSelectAsset(item)}
                    className="hover:bg-[#f7f9ff] transition-colors cursor-pointer group"
                  >
                    {/* Watchlist toggle */}
                    <td 
                      className="py-3 px-4 text-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWatchlist(item.id);
                      }}
                    >
                      <button 
                        id={`star-btn-${item.id}`}
                        className="text-[#c3c5d8] hover:text-[#e5a00d] transition-colors p-1"
                        title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
                      >
                        <Star
                          className={`w-4 h-4 ${
                            isWatchlisted ? 'fill-[#e5a00d] text-[#e5a00d]' : ''
                          }`}
                        />
                      </button>
                    </td>

                    {/* Symbol & Name */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        {item.badgeNumber && (
                          <span
                            className={`w-7 h-7 rounded-full text-white flex items-center justify-center text-xs font-bold shrink-0 ${
                              item.badgeBgColor || 'bg-[#2962ff]'
                            }`}
                          >
                            {item.badgeNumber}
                          </span>
                        )}
                        <div>
                          <span className="font-bold text-[#181c21] group-hover:text-[#2962ff] transition-colors">
                            {item.symbol}
                          </span>
                          <span className="text-xs text-[#737687] block truncate max-w-[140px] sm:max-w-[220px]">
                            {item.name}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-3 px-4 text-right font-tabular font-bold text-[#181c21]">
                      {item.price.toLocaleString(undefined, {
                        minimumFractionDigits: item.price < 5 ? 4 : 2,
                        maximumFractionDigits: item.price < 5 ? 4 : 2
                      })}
                      {item.unit && <span className="text-xs text-[#737687] ml-1 font-normal">{item.unit}</span>}
                    </td>

                    {/* Change % */}
                    <td className="py-3 px-4 text-right font-tabular">
                      <div
                        className={`inline-flex items-center gap-1 font-semibold text-xs px-2 py-0.5 rounded-md ${
                          isPositive
                            ? 'bg-[#089981]/10 text-[#089981]'
                            : 'bg-[#F23645]/10 text-[#F23645]'
                        }`}
                      >
                        {isPositive ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        <span>
                          {isPositive ? '+' : ''}
                          {item.changePercent.toFixed(2)}%
                        </span>
                      </div>
                    </td>

                    {/* Sparkline chart */}
                    <td className="py-3 px-4 text-center hidden md:table-cell">
                      <div className="flex justify-center">
                        {renderSparkline(item.sparkline, isPositive)}
                      </div>
                    </td>

                    {/* 24h High/Low bar */}
                    <td className="py-3 px-4 text-right font-tabular text-xs text-[#434656] hidden sm:table-cell">
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex justify-between w-28 text-[11px] text-[#737687]">
                          <span>{item.dayLow.toFixed(item.dayLow < 10 ? 2 : 1)}</span>
                          <span>{item.dayHigh.toFixed(item.dayHigh < 10 ? 2 : 1)}</span>
                        </div>
                        <div className="w-28 h-1.5 bg-[#dfe2e9] rounded-full overflow-hidden relative">
                          <div
                            className="h-full bg-[#2962ff] rounded-full"
                            style={{
                              width: `${Math.min(100, Math.max(10, ((item.price - item.dayLow) / (item.dayHigh - item.dayLow || 1)) * 100))}%`
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Volume / Market Cap */}
                    <td className="py-3 px-4 text-right font-tabular text-xs text-[#434656] hidden lg:table-cell">
                      <div className="font-semibold">{item.volume}</div>
                      <div className="text-[11px] text-[#737687]">{item.marketCap || item.exchange}</div>
                    </td>

                    {/* Technical Rating */}
                    <td className="py-3 px-4 text-center hidden sm:table-cell">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          item.technicalRating === 'Strong Buy'
                            ? 'bg-[#089981] text-white'
                            : item.technicalRating === 'Buy'
                            ? 'bg-[#089981]/15 text-[#089981]'
                            : item.technicalRating === 'Neutral'
                            ? 'bg-[#dfe2e9] text-[#434656]'
                            : 'bg-[#F23645]/15 text-[#F23645]'
                        }`}
                      >
                        {item.technicalRating}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Economic Calendar Event Cards (shown on Economy category) */}
      {category === 'economy' && (
        <div className="bg-[#ffffff] border border-[#dfe2e9] rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-bold text-base text-[#181c21]">
              <Calendar className="w-5 h-5 text-[#2962ff]" />
              Major Economic Events & Releases
            </div>
            <span className="text-xs text-[#737687]">Global Macro Schedule</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {economicEvents.map((evt) => (
              <div
                key={evt.id}
                className="p-4 border border-[#dfe2e9] rounded-xl bg-[#f7f9ff] flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#2962ff] uppercase tracking-wider">
                      {evt.country}
                    </span>
                    <h4 className="font-bold text-sm text-[#181c21] mt-0.5">{evt.title}</h4>
                    <span className="text-xs text-[#737687]">{evt.date}</span>
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      evt.impact === 'High'
                        ? 'bg-[#F23645]/15 text-[#F23645]'
                        : 'bg-[#e5a00d]/15 text-[#b27b00]'
                    }`}
                  >
                    {evt.impact} Impact
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#dfe2e9] text-center font-tabular text-xs">
                  <div>
                    <div className="text-[10px] text-[#737687] uppercase">Actual</div>
                    <div className="font-bold text-[#181c21]">{evt.actual}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#737687] uppercase">Forecast</div>
                    <div className="font-medium text-[#434656]">{evt.forecast}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#737687] uppercase">Prior</div>
                    <div className="font-medium text-[#737687]">{evt.previous}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

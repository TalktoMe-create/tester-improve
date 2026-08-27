import React, { useState, useRef, useMemo } from 'react';
import { MarketAsset, TimeFrame, ChartPoint } from '../types';
import { X, TrendingUp, TrendingDown, Star, BarChart3, LineChart, CandlestickChart, Share2, ExternalLink, Info, Check, ShieldCheck } from 'lucide-react';

interface MarketDetailModalProps {
  asset: MarketAsset | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (id: string) => void;
}

export const MarketDetailModal: React.FC<MarketDetailModalProps> = ({
  asset,
  onClose,
  isWatchlisted,
  onToggleWatchlist
}) => {
  const [timeframe, setTimeframe] = useState<TimeFrame>('1D');
  const [chartType, setChartType] = useState<'area' | 'candles'>('area');
  const [hoveredPoint, setHoveredPoint] = useState<ChartPoint | null>(null);
  const [copied, setCopied] = useState(false);

  if (!asset) return null;

  const points = asset.historyByTimeframe[timeframe] || asset.historyByTimeframe['1D'] || [];
  const isPositive = asset.changePercent >= 0;

  // Calculate chart boundaries
  const prices = points.map(p => p.price);
  const minPrice = Math.min(...prices, asset.dayLow);
  const maxPrice = Math.max(...prices, asset.dayHigh);
  const priceRange = maxPrice - minPrice || 1;

  const chartWidth = 720;
  const chartHeight = 280;
  const paddingX = 20;
  const paddingY = 20;

  // SVG Area / Line path calculation
  const svgPoints = points.map((p, idx) => {
    const x = paddingX + (idx / (points.length - 1 || 1)) * (chartWidth - paddingX * 2);
    const y = chartHeight - paddingY - ((p.price - minPrice) / priceRange) * (chartHeight - paddingY * 2);
    return { x, y, point: p };
  });

  const linePath = svgPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${svgPoints[svgPoints.length - 1]?.x || 0} ${chartHeight} L ${svgPoints[0]?.x || 0} ${chartHeight} Z`;

  const strokeColor = isPositive ? '#089981' : '#F23645';
  const fillGradientId = `grad-${asset.id}`;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181c21]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        id="market-detail-modal"
        className="bg-[#ffffff] rounded-2xl border border-[#dfe2e9] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col"
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-[#dfe2e9] flex items-start justify-between">
          <div className="flex items-center gap-3.5">
            {asset.badgeNumber ? (
              <div
                className={`w-12 h-12 rounded-full text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0 ${
                  asset.badgeBgColor || 'bg-[#2962ff]'
                }`}
              >
                {asset.badgeNumber}
              </div>
            ) : (
              <div className="w-12 h-12 rounded-xl bg-[#f1f4fb] border border-[#dfe2e9] flex items-center justify-center font-bold text-base text-[#181c21] shrink-0">
                {asset.symbol.slice(0, 3)}
              </div>
            )}

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[#181c21] leading-tight">
                  {asset.symbol}
                </h2>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#f1f4fb] text-[#434656] border border-[#dfe2e9]">
                  {asset.exchange || 'INDEX'}
                </span>
              </div>
              <p className="text-sm text-[#737687] font-medium">{asset.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="modal-watchlist-toggle"
              onClick={() => onToggleWatchlist(asset.id)}
              className={`p-2 rounded-lg border transition-colors ${
                isWatchlisted
                  ? 'bg-[#e5a00d]/10 border-[#e5a00d]/30 text-[#e5a00d]'
                  : 'bg-[#ffffff] border-[#dfe2e9] text-[#737687] hover:text-[#181c21] hover:bg-[#f1f4fb]'
              }`}
              title="Watchlist"
            >
              <Star className={`w-5 h-5 ${isWatchlisted ? 'fill-[#e5a00d]' : ''}`} />
            </button>

            <button
              id="modal-share-btn"
              onClick={handleShare}
              className="p-2 rounded-lg border border-[#dfe2e9] text-[#737687] hover:text-[#181c21] hover:bg-[#f1f4fb] transition-colors"
              title="Share"
            >
              {copied ? <Check className="w-5 h-5 text-[#089981]" /> : <Share2 className="w-5 h-5" />}
            </button>

            <button
              id="modal-close-btn"
              onClick={onClose}
              className="p-2 rounded-lg text-[#737687] hover:text-[#181c21] hover:bg-[#f1f4fb] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Price & Chart Controls Banner */}
        <div className="px-5 sm:px-6 py-4 bg-[#f7f9ff] border-b border-[#dfe2e9] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-tabular text-3xl sm:text-4xl font-extrabold text-[#181c21]">
              {(hoveredPoint?.price ?? asset.price).toLocaleString(undefined, {
                minimumFractionDigits: asset.price < 5 ? 4 : 2,
                maximumFractionDigits: asset.price < 5 ? 4 : 2
              })}
              {asset.unit && <span className="text-sm font-normal text-[#737687] ml-1">{asset.unit}</span>}
            </span>

            <div
              className={`font-tabular flex items-center font-bold text-sm px-2.5 py-1 rounded-md ${
                isPositive ? 'bg-[#089981]/15 text-[#089981]' : 'bg-[#F23645]/15 text-[#F23645]'
              }`}
            >
              {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              <span>
                {isPositive ? '+' : ''}
                {asset.change.toFixed(2)} ({isPositive ? '+' : ''}
                {asset.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>

          {/* Timeframe selector */}
          <div className="flex items-center gap-1 bg-[#ffffff] p-1 rounded-xl border border-[#dfe2e9] shadow-xs">
            {(['1D', '5D', '1M', '6M', '1Y', '5Y', 'ALL'] as TimeFrame[]).map((tf) => (
              <button
                key={tf}
                id={`tf-btn-${tf}`}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  timeframe === tf
                    ? 'bg-[#2962ff] text-white shadow-xs'
                    : 'text-[#434656] hover:bg-[#f1f4fb]'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Chart Container */}
        <div className="p-5 sm:p-6">
          <div className="w-full h-72 relative bg-[#ffffff] border border-[#dfe2e9] rounded-xl overflow-hidden p-2">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-full cursor-crosshair select-none"
              preserveAspectRatio="none"
              onMouseLeave={() => setHoveredPoint(null)}
            >
              <defs>
                <linearGradient id={fillGradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={strokeColor} stopOpacity="0.25" />
                  <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1={chartHeight * 0.25} x2={chartWidth} y2={chartHeight * 0.25} stroke="#ebeef5" strokeDasharray="3 3" />
              <line x1="0" y1={chartHeight * 0.50} x2={chartWidth} y2={chartHeight * 0.50} stroke="#ebeef5" strokeDasharray="3 3" />
              <line x1="0" y1={chartHeight * 0.75} x2={chartWidth} y2={chartHeight * 0.75} stroke="#ebeef5" strokeDasharray="3 3" />

              {/* Area & Line */}
              <path d={areaPath} fill={`url(#${fillGradientId})`} />
              <path d={linePath} fill="none" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" />

              {/* Interactive Hover Nodes */}
              {svgPoints.map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r="7"
                  className="fill-transparent hover:fill-[#2962ff] hover:stroke-white hover:stroke-2 cursor-pointer transition-all opacity-0 hover:opacity-100"
                  onMouseEnter={() => setHoveredPoint(pt.point)}
                />
              ))}
            </svg>

            {/* Live Hover Tooltip Badge */}
            {hoveredPoint && (
              <div className="absolute top-3 left-4 bg-[#181c21]/90 text-white px-3 py-1.5 rounded-lg text-xs font-tabular shadow-lg pointer-events-none flex items-center gap-3">
                <span className="text-[#c3c5d8]">{hoveredPoint.time}</span>
                <span className="font-bold text-sm">
                  ${hoveredPoint.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
                {hoveredPoint.volume && (
                  <span className="text-xs text-[#a0a5b8]">
                    Vol: {(hoveredPoint.volume / 1000).toFixed(0)}K
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Key Statistics Grid */}
          <div className="mt-6">
            <h4 className="text-sm font-bold text-[#181c21] uppercase tracking-wider text-[#737687] mb-3">
              Key Metrics & Fundamentals
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#dfe2e9]">
                <span className="text-xs text-[#737687] block">Day's Range</span>
                <span className="font-tabular font-bold text-sm text-[#181c21]">
                  ${asset.dayLow.toFixed(2)} - ${asset.dayHigh.toFixed(2)}
                </span>
              </div>
              <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#dfe2e9]">
                <span className="text-xs text-[#737687] block">52-Week Range</span>
                <span className="font-tabular font-bold text-sm text-[#181c21]">
                  ${asset.yearLow.toFixed(2)} - ${asset.yearHigh.toFixed(2)}
                </span>
              </div>
              <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#dfe2e9]">
                <span className="text-xs text-[#737687] block">Volume</span>
                <span className="font-tabular font-bold text-sm text-[#181c21]">{asset.volume}</span>
              </div>
              <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#dfe2e9]">
                <span className="text-xs text-[#737687] block">Market Valuation</span>
                <span className="font-tabular font-bold text-sm text-[#181c21]">{asset.marketCap || 'N/A'}</span>
              </div>
              {asset.peRatio && (
                <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#dfe2e9]">
                  <span className="text-xs text-[#737687] block">P/E Ratio (TTM)</span>
                  <span className="font-tabular font-bold text-sm text-[#181c21]">{asset.peRatio}</span>
                </div>
              )}
              {asset.dividendYield !== undefined && (
                <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#dfe2e9]">
                  <span className="text-xs text-[#737687] block">Div Yield</span>
                  <span className="font-tabular font-bold text-sm text-[#181c21]">{asset.dividendYield}%</span>
                </div>
              )}
              {asset.beta && (
                <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#dfe2e9]">
                  <span className="text-xs text-[#737687] block">Beta</span>
                  <span className="font-tabular font-bold text-sm text-[#181c21]">{asset.beta}</span>
                </div>
              )}
              <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#dfe2e9]">
                <span className="text-xs text-[#737687] block">Technical Rating</span>
                <span className="font-bold text-sm text-[#089981]">{asset.technicalRating}</span>
              </div>
            </div>
          </div>

          {/* Constituents Table (If Index or ETF) */}
          {asset.constituents && asset.constituents.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-bold text-[#181c21] uppercase tracking-wider text-[#737687] mb-3">
                Top Weight Constituents
              </h4>
              <div className="border border-[#dfe2e9] rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f1f4fb] text-[#737687] font-semibold border-b border-[#dfe2e9]">
                    <tr>
                      <th className="p-2.5">Holding</th>
                      <th className="p-2.5 text-right">Weight</th>
                      <th className="p-2.5 text-right">Price</th>
                      <th className="p-2.5 text-right">Change</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f1f4fb]">
                    {asset.constituents.map((c) => (
                      <tr key={c.symbol} className="hover:bg-[#f7f9ff]">
                        <td className="p-2.5 font-bold text-[#181c21]">{c.symbol} <span className="font-normal text-[#737687]">({c.name})</span></td>
                        <td className="p-2.5 text-right font-tabular text-[#434656]">{c.weight}%</td>
                        <td className="p-2.5 text-right font-tabular font-semibold text-[#181c21]">${c.price.toFixed(2)}</td>
                        <td className={`p-2.5 text-right font-tabular font-bold ${c.changePercent >= 0 ? 'text-[#089981]' : 'text-[#F23645]'}`}>
                          {c.changePercent >= 0 ? '+' : ''}{c.changePercent.toFixed(2)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Description */}
          <div className="mt-6 p-4 bg-[#f1f4fb]/50 rounded-xl border border-[#dfe2e9]">
            <h4 className="text-xs font-bold text-[#737687] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" /> About {asset.name}
            </h4>
            <p className="text-sm text-[#434656] leading-relaxed">{asset.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

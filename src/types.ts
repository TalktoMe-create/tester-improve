export type MarketCategory =
  | 'us-stocks'
  | 'world-stocks'
  | 'crypto'
  | 'futures'
  | 'forex'
  | 'bonds-gov'
  | 'bonds-corp'
  | 'etfs'
  | 'economy';

export type TimeFrame = '1D' | '5D' | '1M' | '6M' | '1Y' | '5Y' | 'ALL';

export type TechnicalRating = 'Strong Buy' | 'Buy' | 'Neutral' | 'Sell' | 'Strong Sell';

export interface ChartPoint {
  time: string;
  price: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volume?: number;
}

export interface Constituent {
  symbol: string;
  name: string;
  weight: number;
  price: number;
  changePercent: number;
}

export interface MarketAsset {
  id: string;
  symbol: string;
  name: string;
  category: MarketCategory;
  subCategory?: string;
  price: number;
  change: number;
  changePercent: number;
  currency?: string;
  unit?: string;
  
  // Badge numbers for prominent index cards (e.g. 500 for S&P 500, 100 for Nasdaq 100, 30 for Dow 30)
  badgeNumber?: string;
  badgeBgColor?: string; // 'bg-bear-red' | 'bg-primary-container' | etc.
  
  // Ranges and volume
  dayLow: number;
  dayHigh: number;
  yearLow: number;
  yearHigh: number;
  volume: string;
  avgVolume?: string;
  marketCap?: string;
  peRatio?: number;
  dividendYield?: number;
  beta?: number;
  
  // Technical and sentiment
  technicalRating: TechnicalRating;
  buyPercent?: number;
  neutralPercent?: number;
  sellPercent?: number;
  
  // Description and info
  description: string;
  exchange?: string;
  sector?: string;
  
  // Chart data
  sparkline: number[];
  historyByTimeframe: Record<TimeFrame, ChartPoint[]>;
  
  // Constituents (for indices & ETFs)
  constituents?: Constituent[];
}

export interface SectorPerformance {
  name: string;
  changePercent: number;
  marketCap: string;
  topStock: string;
  topStockChange: number;
}

export interface EconomicIndicator {
  id: string;
  title: string;
  country: string;
  actual: string;
  previous: string;
  forecast: string;
  impact: 'High' | 'Medium' | 'Low';
  date: string;
  unit: string;
  sparkline: number[];
}

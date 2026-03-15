/**
 * Mock Stock Data for FinTrack Exercises
 * This simulates what you would get from a real stock API
 */

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  sector: string;
}

export interface PortfolioItem {
  symbol: string;
  shares: number;
  averageCost: number;
  purchaseDate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  portfolio: PortfolioItem[];
}

// Sample stocks data
export const MOCK_STOCKS: Stock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 178.52,
    change: 2.34,
    changePercent: 1.33,
    volume: 52436789,
    marketCap: 2800000000000,
    sector: 'Technology',
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.91,
    change: -1.23,
    changePercent: -0.32,
    volume: 18234567,
    marketCap: 2750000000000,
    sector: 'Technology',
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 141.8,
    change: 3.45,
    changePercent: 2.49,
    volume: 23456789,
    marketCap: 1800000000000,
    sector: 'Technology',
  },
  {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    price: 195.42,
    change: 1.87,
    changePercent: 0.97,
    volume: 8765432,
    marketCap: 560000000000,
    sector: 'Finance',
  },
  {
    symbol: 'GS',
    name: 'Goldman Sachs Group Inc.',
    price: 385.67,
    change: -2.54,
    changePercent: -0.65,
    volume: 2345678,
    marketCap: 125000000000,
    sector: 'Finance',
  },
  {
    symbol: 'V',
    name: 'Visa Inc.',
    price: 275.33,
    change: 0.89,
    changePercent: 0.32,
    volume: 5678901,
    marketCap: 520000000000,
    sector: 'Finance',
  },
  {
    symbol: 'BLK',
    name: 'BlackRock Inc.',
    price: 785.21,
    change: 5.67,
    changePercent: 0.73,
    volume: 567890,
    marketCap: 115000000000,
    sector: 'Finance',
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 178.25,
    change: -0.45,
    changePercent: -0.25,
    volume: 34567890,
    marketCap: 1850000000000,
    sector: 'Technology',
  },
];

// Sample user with portfolio
export const MOCK_USER: User = {
  id: 'user-001',
  name: 'John Trader',
  email: 'john@finaxys.com',
  portfolio: [
    { symbol: 'AAPL', shares: 50, averageCost: 165.0, purchaseDate: '2024-01-15' },
    { symbol: 'MSFT', shares: 25, averageCost: 350.0, purchaseDate: '2024-02-20' },
    { symbol: 'JPM', shares: 30, averageCost: 180.0, purchaseDate: '2024-03-10' },
  ],
};

// Helper to get stock by symbol
export function getStockBySymbol(symbol: string): Stock | undefined {
  return MOCK_STOCKS.find((stock) => stock.symbol === symbol);
}

// Helper to simulate price update
export function simulatePriceChange(stock: Stock): Stock {
  const changePercent = (Math.random() - 0.5) * 2; // -1% to +1%
  const change = stock.price * (changePercent / 100);
  return {
    ...stock,
    price: Number((stock.price + change).toFixed(2)),
    change: Number(change.toFixed(2)),
    changePercent: Number(changePercent.toFixed(2)),
  };
}

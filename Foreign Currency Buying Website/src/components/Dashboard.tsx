import { TrendingDown, TrendingUp } from 'lucide-react';

interface CurrencyPair {
  id: string;
  flag: string;
  pair: string;
  price: number;
  dayChange: number;
  dayPercent: number;
  weeklyPercent: number;
  monthlyPercent: number;
  ytdPercent: number;
}

interface DashboardProps {
  userName: string;
}

export default function Dashboard({ userName }: DashboardProps) {
  const currencyData: CurrencyPair[] = [
    {
      id: '1',
      flag: '🇪🇺',
      pair: 'EUR/USD',
      price: 1.18502,
      dayChange: -0.00212,
      dayPercent: -0.18,
      weeklyPercent: 1.26,
      monthlyPercent: 1.57,
      ytdPercent: 14.40,
    },
    {
      id: '2',
      flag: '🇬🇧',
      pair: 'GBP/USD',
      price: 1.36637,
      dayChange: 0.00116,
      dayPercent: 0.08,
      weeklyPercent: 0.97,
      monthlyPercent: 1.16,
      ytdPercent: 9.15,
    },
    {
      id: '3',
      flag: '🇦🇺',
      pair: 'AUD/USD',
      price: 0.66672,
      dayChange: -0.00212,
      dayPercent: -0.32,
      weeklyPercent: 0.74,
      monthlyPercent: 2.67,
      ytdPercent: 7.72,
    },
    {
      id: '4',
      flag: '🇳🇿',
      pair: 'NZD/USD',
      price: 0.59720,
      dayChange: -0.00163,
      dayPercent: -0.27,
      weeklyPercent: 0.52,
      monthlyPercent: 0.85,
      ytdPercent: 6.80,
    },
    {
      id: '5',
      flag: '🇯🇵',
      pair: 'USD/JPY',
      price: 146.282,
      dayChange: -0.138,
      dayPercent: -0.09,
      weeklyPercent: -0.70,
      monthlyPercent: -1.09,
      ytdPercent: -7.02,
    },
    {
      id: '6',
      flag: '🇨🇳',
      pair: 'USD/CNY',
      price: 7.09482,
      dayChange: -0.0078,
      dayPercent: -0.11,
      weeklyPercent: -0.33,
      monthlyPercent: -1.29,
      ytdPercent: -3.31,
    },
  ];

  const getPercentColor = (value: number) => {
    if (value > 0) return 'bg-green-100 text-green-700';
    if (value < 0) return 'bg-red-100 text-red-700';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="p-8">
      <h1 className="mb-8">Welcome {userName}!</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Major</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Price</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Day</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">%</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Weekly</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Monthly</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">YTD</th>
            </tr>
          </thead>
          <tbody>
            {currencyData.map((currency) => (
              <tr key={currency.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{currency.flag}</span>
                    <span>{currency.pair}</span>
                  </div>
                </td>
                <td className="px-6 py-4">{currency.price.toFixed(5)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-red-600">
                    <TrendingDown className="w-4 h-4" />
                    <span>{Math.abs(currency.dayChange).toFixed(5)}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded ${getPercentColor(currency.dayPercent)}`}>
                    {currency.dayPercent > 0 ? '+' : ''}{currency.dayPercent.toFixed(2)}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded ${getPercentColor(currency.weeklyPercent)}`}>
                    {currency.weeklyPercent > 0 ? '+' : ''}{currency.weeklyPercent.toFixed(2)}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded ${getPercentColor(currency.monthlyPercent)}`}>
                    {currency.monthlyPercent > 0 ? '+' : ''}{currency.monthlyPercent.toFixed(2)}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded ${getPercentColor(currency.ytdPercent)}`}>
                    {currency.ytdPercent > 0 ? '+' : ''}{currency.ytdPercent.toFixed(2)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { Calendar, TrendingDown, TrendingUp } from 'lucide-react';
import { Badge } from './ui/badge';

interface Transaction {
  id: string;
  date: string;
  fromCurrency: string;
  toCurrency: string;
  fromAmount: number;
  toAmount: number;
  rate: number;
  status: 'completed' | 'pending' | 'cancelled';
  type: 'buy' | 'sell';
}

export default function Transactions() {
  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      date: '2025-10-28',
      fromCurrency: 'USD',
      toCurrency: 'EUR',
      fromAmount: 1000,
      toAmount: 920,
      rate: 0.92,
      status: 'completed',
      type: 'buy',
    },
    {
      id: 'TXN002',
      date: '2025-10-27',
      fromCurrency: 'EUR',
      toCurrency: 'GBP',
      fromAmount: 500,
      toAmount: 430,
      rate: 0.86,
      status: 'completed',
      type: 'sell',
    },
    {
      id: 'TXN003',
      date: '2025-10-26',
      fromCurrency: 'USD',
      toCurrency: 'JPY',
      fromAmount: 2000,
      toAmount: 299000,
      rate: 149.5,
      status: 'pending',
      type: 'buy',
    },
    {
      id: 'TXN004',
      date: '2025-10-25',
      fromCurrency: 'GBP',
      toCurrency: 'USD',
      fromAmount: 750,
      toAmount: 952.5,
      rate: 1.27,
      status: 'completed',
      type: 'sell',
    },
    {
      id: 'TXN005',
      date: '2025-10-24',
      fromCurrency: 'USD',
      toCurrency: 'AUD',
      fromAmount: 500,
      toAmount: 760,
      rate: 1.52,
      status: 'cancelled',
      type: 'buy',
    },
    {
      id: 'TXN006',
      date: '2025-10-23',
      fromCurrency: 'CAD',
      toCurrency: 'USD',
      fromAmount: 1000,
      toAmount: 730,
      rate: 0.73,
      status: 'completed',
      type: 'sell',
    },
  ];

  const getStatusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Pending</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Cancelled</Badge>;
    }
  };

  return (
    <div className="p-8">
      <h1 className="mb-8">Transaction History</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Transaction ID</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Date</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">From</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">To</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Rate</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Type</th>
              <th className="px-6 py-3 text-left text-xs text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">{transaction.id}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>{transaction.date}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {transaction.fromAmount.toLocaleString()} {transaction.fromCurrency}
                </td>
                <td className="px-6 py-4">
                  {transaction.toAmount.toLocaleString()} {transaction.toCurrency}
                </td>
                <td className="px-6 py-4">{transaction.rate.toFixed(4)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    {transaction.type === 'buy' ? (
                      <>
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-green-600">Buy</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="w-4 h-4 text-red-600" />
                        <span className="text-red-600">Sell</span>
                      </>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">{getStatusBadge(transaction.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

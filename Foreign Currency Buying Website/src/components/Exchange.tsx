import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const currencies = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
  { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿' },
];

const exchangeRates: Record<string, Record<string, number>> = {
  USD: { EUR: 0.92, GBP: 0.79, JPY: 149.5, AUD: 1.52, CAD: 1.36, CHF: 0.88, CNY: 7.24, NZD: 1.68 },
  EUR: { USD: 1.09, GBP: 0.86, JPY: 162.8, AUD: 1.65, CAD: 1.48, CHF: 0.96, CNY: 7.88, NZD: 1.83 },
  GBP: { USD: 1.27, EUR: 1.17, JPY: 189.5, AUD: 1.92, CAD: 1.73, CHF: 1.11, CNY: 9.18, NZD: 2.13 },
  JPY: { USD: 0.0067, EUR: 0.0061, GBP: 0.0053, AUD: 0.010, CAD: 0.0091, CHF: 0.0059, CNY: 0.048, NZD: 0.011 },
  AUD: { USD: 0.66, EUR: 0.61, GBP: 0.52, JPY: 98.3, CAD: 0.90, CHF: 0.58, CNY: 4.77, NZD: 1.11 },
  CAD: { USD: 0.73, EUR: 0.68, GBP: 0.58, JPY: 109.9, AUD: 1.11, CHF: 0.64, CNY: 5.33, NZD: 1.23 },
  CHF: { USD: 1.14, EUR: 1.04, GBP: 0.90, JPY: 169.9, AUD: 1.73, CAD: 1.55, CNY: 8.23, NZD: 1.91 },
  CNY: { USD: 0.14, EUR: 0.13, GBP: 0.11, JPY: 20.6, AUD: 0.21, CAD: 0.19, CHF: 0.12, NZD: 0.23 },
  NZD: { USD: 0.60, EUR: 0.55, GBP: 0.47, JPY: 88.9, AUD: 0.90, CAD: 0.81, CHF: 0.52, CNY: 4.31 },
};

export default function Exchange() {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    if (value && !isNaN(parseFloat(value))) {
      const rate = exchangeRates[fromCurrency]?.[toCurrency] || 1;
      setToAmount((parseFloat(value) * rate).toFixed(2));
    } else {
      setToAmount('');
    }
  };

  const handleToAmountChange = (value: string) => {
    setToAmount(value);
    if (value && !isNaN(parseFloat(value))) {
      const rate = exchangeRates[fromCurrency]?.[toCurrency] || 1;
      setFromAmount((parseFloat(value) / rate).toFixed(2));
    } else {
      setFromAmount('');
    }
  };

  const handlePlaceOrder = () => {
    if (fromAmount && toAmount) {
      alert(`Order placed: ${fromAmount} ${fromCurrency} → ${toAmount} ${toCurrency}`);
      setFromAmount('');
      setToAmount('');
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="mb-2">Exchanging</h1>
          <div className="flex items-center justify-center gap-2">
            <div className="w-16 h-0.5 bg-black"></div>
            <ArrowRight className="w-6 h-6" />
            <div className="w-16 h-0.5 bg-black"></div>
          </div>
        </div>

        <div className="flex items-center gap-8 mb-12">
          <div className="flex-1">
            <div className="bg-gray-100 border border-gray-300 rounded p-4 mb-4">
              <Select value={fromCurrency} onValueChange={setFromCurrency}>
                <SelectTrigger className="border-0 bg-transparent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.flag} {currency.code}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Input
              type="number"
              placeholder="Amount"
              value={fromAmount}
              onChange={(e) => handleFromAmountChange(e.target.value)}
              className="bg-gray-100 border-gray-300"
            />
          </div>

          <ArrowRight className="w-16 h-16 text-gray-400 flex-shrink-0" />

          <div className="flex-1">
            <div className="bg-gray-100 border border-gray-300 rounded p-4 mb-4">
              <Select value={toCurrency} onValueChange={setToCurrency}>
                <SelectTrigger className="border-0 bg-transparent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.flag} {currency.code}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Input
              type="number"
              placeholder="Amount"
              value={toAmount}
              onChange={(e) => handleToAmountChange(e.target.value)}
              className="bg-gray-100 border-gray-300"
            />
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={handlePlaceOrder}
            className="bg-blue-400 hover:bg-blue-500 text-black rounded-full px-12"
            disabled={!fromAmount || !toAmount}
          >
            Place Order
          </Button>
        </div>

        {fromAmount && toAmount && (
          <div className="mt-8 text-center text-sm text-gray-600">
            Exchange Rate: 1 {fromCurrency} = {exchangeRates[fromCurrency]?.[toCurrency]?.toFixed(4)} {toCurrency}
          </div>
        )}
      </div>
    </div>
  );
}

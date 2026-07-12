import { useState, useEffect } from 'react';
import client from '../api/client';

export default function CurrencyConverter() {
  const [currencies, setCurrencies] = useState([]);
  const [limits, setLimits] = useState({ min: 300, max: 5000 });
  const [form, setForm] = useState({ fromCurrency: 'GBP', toCurrency: 'USD', amount: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    client.get('/currency/supported').then(({ data }) => {
      setCurrencies(data.currencies);
      setLimits({ min: data.min, max: data.max });
    });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const { data } = await client.post('/currency/convert', {
        fromCurrency: form.fromCurrency,
        toCurrency: form.toCurrency,
        amount: Number(form.amount),
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Conversion failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header Info Section */}
      <div className="text-center sm:text-left space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Currency Converter
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Convert between GBP, USD, EUR, BRL, JPY and TRY at live exchange rates.{' '}
          <span className="text-blue-400 font-medium">
            Min {limits.min} - Max {limits.max} per transaction.
          </span>
        </p>
      </div>

      <form 
        className="bg-slate-800/40 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-slate-700/50 shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-6 items-end"
        onSubmit={handleSubmit}
      >
        <div className="md:col-span-1">
          <label className="block text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
            From
          </label>
          <div className="relative">
            <select
              value={form.fromCurrency}
              onChange={(e) => setForm({ ...form, fromCurrency: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/60 text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer transition-all duration-200"
            >
              {currencies.map((c) => (
                <option key={c} value={c} className="bg-slate-900 text-white">{c}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        <div className="md:col-span-1">
          <label className="block text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
            To
          </label>
          <div className="relative">
            <select
              value={form.toCurrency}
              onChange={(e) => setForm({ ...form, toCurrency: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/60 text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer transition-all duration-200"
            >
              {currencies.map((c) => (
                <option key={c} value={c} className="bg-slate-900 text-white">{c}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        <div className="md:col-span-1">
          <label className="block text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
            Amount
          </label>
          <input
            type="number"
            required
            min={limits.min}
            max={limits.max}
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/60 text-white font-medium placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            placeholder="0.00"
          />
        </div>

        <div className="md:col-span-1">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/10 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed h-[46px] flex items-center justify-center"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Converting...
              </span>
            ) : (
              'Convert'
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 text-sm text-red-400 bg-red-950/40 border border-red-900/50 rounded-xl animate-fade-in max-w-xl">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-slate-800/40 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-slate-700/50 shadow-2xl max-w-xl space-y-6 animate-fade-in">
          <h2 className="text-xl font-bold text-white tracking-tight border-b border-slate-700/60 pb-3">
            Conversion Result
          </h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-slate-700/30 text-sm">
              <span className="text-slate-400">Initial amount</span>
              <span className="text-slate-200 font-semibold">
                {result.initialAmount.toFixed(2)} {result.fromCurrency}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-slate-700/30 text-sm">
              <span className="text-slate-400">Exchange rate</span>
              <span className="text-slate-200 font-semibold tracking-wide">
                {result.exchangeRate}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-slate-700/30 text-sm">
              <span className="text-slate-400">Fee ({result.feePercentage}%)</span>
              <span className="text-slate-300 font-medium">
                {result.feeAmount.toFixed(2)} {result.fromCurrency}
              </span>
            </div>
            
            <div className="flex justify-between items-center p-4 bg-blue-600/10 border border-blue-500/20 rounded-xl mt-4">
              <span className="text-sm font-semibold text-blue-400">You receive</span>
              <span className="text-xl font-extrabold text-blue-400 tracking-tight">
                {result.convertedAmount.toFixed(2)} {result.toCurrency}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
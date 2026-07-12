import { useState, useEffect } from 'react';
import client from '../api/client';

export default function InvestmentCalculator() {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState({ planType: '', lumpSum: '', monthlyAmount: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    client.get('/investment/plans').then(({ data }) => {
      setPlans(data);
      if (data.length) setForm((f) => ({ ...f, planType: data[0].key }));
    });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const { data } = await client.post('/investment/quote', {
        planType: form.planType,
        lumpSum: Number(form.lumpSum) || 0,
        monthlyAmount: Number(form.monthlyAmount),
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not generate quote. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const selectedPlan = plans.find((p) => p.key === form.planType);

  return (
    <div className="w-full max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">

      <div className="text-center sm:text-left space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Investment Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Get a personalised savings & investment quote tailored to your timeline targets.
        </p>
      </div>

      <form 
        className="bg-slate-800/40 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-slate-700/50 shadow-2xl space-y-6"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">

          <div>
            <label className="block text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
              Plan
            </label>
            <div className="relative">
              <select
                value={form.planType}
                onChange={(e) => setForm({ ...form, planType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/60 text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer transition-all duration-200"
              >
                {plans.map((p) => (
                  <option key={p.key} value={p.key} className="bg-slate-900 text-white">{p.label}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
              Initial lump sum (£, optional)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.lumpSum}
              onChange={(e) => setForm({ ...form, lumpSum: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/60 text-white font-medium placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
              Monthly investment (£)
            </label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={form.monthlyAmount}
              onChange={(e) => setForm({ ...form, monthlyAmount: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/60 text-white font-medium placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              placeholder="0.00"
            />
          </div>
        </div>

        {selectedPlan && (
          <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-700/40 text-xs sm:text-sm text-slate-300 flex flex-wrap gap-x-6 gap-y-2 justify-center sm:justify-start items-center">
            <div>Max / year: <span className="text-white font-semibold">£{selectedPlan.maxPerYear}</span></div>
            <div className="h-3 w-px bg-slate-700 hidden sm:block"></div>
            <div>Min monthly: <span className="text-white font-semibold">£{selectedPlan.minMonthly}</span></div>
            <div className="h-3 w-px bg-slate-700 hidden sm:block"></div>
            <div>Min lump sum: <span className="text-white font-semibold">£{selectedPlan.minLumpSum}</span></div>
            <div className="h-3 w-px bg-slate-700 hidden sm:block"></div>
            <div>Returns: <span className="text-blue-400 font-semibold">{selectedPlan.returnRange}</span></div>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3 border border-transparent rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/10 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px]"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Calculating...
              </span>
            ) : (
              'Get Quote'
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
        <div className="bg-slate-800/40 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-slate-700/50 shadow-2xl space-y-6 animate-fade-in overflow-hidden">
          <h2 className="text-xl font-bold text-white tracking-tight border-b border-slate-700/60 pb-3">
            {result.planLabel} - Personalised Quote
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-700 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Timeframe</th>
                  <th className="py-3 px-4">Value range</th>
                  <th className="py-3 px-4 text-blue-400">Profit range</th>
                  <th className="py-3 px-4">Fees paid</th>
                  <th className="py-3 px-4">Tax range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                {result.projections.map((p) => (
                  <tr key={p.years} className="hover:bg-slate-800/30 transition-colors duration-150">
                    <td className="py-3.5 px-4 font-medium text-white">
                      {p.years} year{p.years > 1 ? 's' : ''}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      £{p.minReturn.toFixed(2)} - £{p.maxReturn.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-blue-400 bg-blue-500/5">
                      £{p.minProfit.toFixed(2)} - £{p.maxProfit.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-400">
                      £{p.totalFees.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-red-400/90">
                      £{p.minTax.toFixed(2)} - £{p.maxTax.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
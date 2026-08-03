import { useState } from 'react';
import { Coins, Info } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';

const FIELDS = [
  { key: 'cash', label: 'Cash & bank balance' },
  { key: 'gold', label: 'Value of gold owned' },
  { key: 'silver', label: 'Value of silver owned' },
  { key: 'investments', label: 'Business assets / investments' },
  { key: 'other', label: 'Other zakatable assets' },
];

const ZAKAT_RATE = 0.025;

export default function ZakatCalculatorPage() {
  const [values, setValues] = useState({ cash: '', gold: '', silver: '', investments: '', other: '', debts: '', nisab: '500' });
  const [result, setResult] = useState(null);

  function handleChange(key, value) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function calculate(e) {
    e.preventDefault();
    const total = FIELDS.reduce((sum, f) => sum + (parseFloat(values[f.key]) || 0), 0);
    const debts = parseFloat(values.debts) || 0;
    const nisab = parseFloat(values.nisab) || 0;
    const net = Math.max(0, total - debts);
    const eligible = net >= nisab;
    const zakat = eligible ? net * ZAKAT_RATE : 0;
    setResult({ total, debts, net, nisab, eligible, zakat });
  }

  return (
    <section className="relative py-10 md:py-16">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Zakat"
          arabicEyebrow="حاسبة الزكاة"
          title="Zakat Calculator"
          subtitle="Estimate your annual Zakat — 2.5% of net zakatable wealth held above the Nisab threshold for one lunar year."
          align="left"
        />

        <div className="flex items-start gap-3 p-4 rounded-2xl bg-gold-soft/15 border border-gold-deep/30 mb-8 text-sm text-brown/70">
          <Info className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" />
          This is a simplified estimate for guidance only. For a precise ruling on your specific
          situation (e.g. mixed assets, business inventory, or debts), please consult a qualified scholar.
        </div>

        <form onSubmit={calculate} className="grid sm:grid-cols-2 gap-4 mb-8">
          {FIELDS.map((f) => (
            <label key={f.key} className="block">
              <span className="text-sm font-semibold text-brown-deep mb-1.5 block">{f.label}</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={values[f.key]}
                onChange={(e) => handleChange(f.key, e.target.value)}
                placeholder="0"
                className="w-full px-4 py-3 rounded-xl border border-beige-dark/50 bg-surface outline-none text-brown placeholder:text-brown/30"
              />
            </label>
          ))}
          <label className="block">
            <span className="text-sm font-semibold text-brown-deep mb-1.5 block">Debts / liabilities due</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={values.debts}
              onChange={(e) => handleChange('debts', e.target.value)}
              placeholder="0"
              className="w-full px-4 py-3 rounded-xl border border-beige-dark/50 bg-surface outline-none text-brown placeholder:text-brown/30"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-brown-deep mb-1.5 block">Nisab threshold (your currency)</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={values.nisab}
              onChange={(e) => handleChange('nisab', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-beige-dark/50 bg-surface outline-none text-brown"
            />
          </label>

          <button
            type="submit"
            className="sm:col-span-2 flex items-center justify-center gap-2 py-3.5 rounded-full bg-onyx text-cream font-semibold hover:bg-onyx-deep transition-colors"
          >
            <Coins className="w-4 h-4" /> Calculate Zakat
          </button>
        </form>

        {result && (
          <div className="p-8 rounded-3xl bg-onyx text-cream text-center">
            {result.eligible ? (
              <>
                <p className="text-xs uppercase tracking-widest text-gold-soft font-semibold mb-2">Zakat Due</p>
                <p className="font-display text-4xl font-bold mb-4">{result.zakat.toFixed(2)}</p>
                <p className="text-sm text-cream/60">
                  Net wealth {result.net.toFixed(2)} is above your Nisab of {result.nisab.toFixed(2)} &mdash; Zakat is 2.5% of net wealth.
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-2xl font-semibold mb-2">No Zakat due yet</p>
                <p className="text-sm text-cream/60">
                  Your net wealth ({result.net.toFixed(2)}) is below the Nisab threshold ({result.nisab.toFixed(2)}).
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

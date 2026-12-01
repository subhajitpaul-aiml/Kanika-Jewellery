import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, ShieldCheck, Scale, Sparkles, ArrowRight } from 'lucide-react';
import { formatINR } from '../utils/formatters';

const LIVE_RATE_24KT = 7850; // INR per gram indicative rate

export default function GoldExchangePage() {
  const [grams, setGrams] = useState(15);
  const [purity, setPurity] = useState('22KT');

  const purityFactor = purity === '24KT' ? 1 : purity === '22KT' ? 0.916 : purity === '18KT' ? 0.75 : 0.585;
  const estimatedValue = Math.round(grams * LIVE_RATE_24KT * purityFactor);

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#832729] to-[#4A1416] text-white py-14 px-4 lg:px-8">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D4AF63] font-semibold">
              <RefreshCw className="w-4 h-4" /> Kanika Gold Exchange Programme
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Get 100% Value for Your Old Gold, Tested Live Before You
            </h1>
            <p className="text-sm sm:text-base text-[#F1E6DB] max-w-xl leading-relaxed">
              Whether bought from Kanika or any other jeweller, your old gold deserves fair, scientific valuation with zero hidden deductions.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/appointments"
                className="px-7 py-3 rounded-full bg-[#F3E8D6] text-[#631B1D] text-xs font-semibold uppercase tracking-wider"
              >
                Book Store Valuation
              </Link>
              <Link
                to="/shop/gold"
                className="px-7 py-3 rounded-full border border-white/35 text-white text-xs font-semibold uppercase tracking-wider"
              >
                Browse New Gold Designs
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/images/hero-festive.jpg"
              alt="Kanika Gold Exchange"
              className="rounded-3xl border border-white/20 shadow-2xl w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Interactive Calculator & Process */}
      <section className="max-w-[1320px] mx-auto py-14 px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B68938]">Instant Estimator</p>
            <h2 className="font-serif text-3xl font-semibold text-[#2B2420] mt-1">
              Old Gold Value Calculator
            </h2>
            <p className="text-xs text-[#6E635D] mt-1">
              Indicative 24KT rate: {formatINR(LIVE_RATE_24KT)} / gram
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span>Approx. Gold Weight</span>
                <span className="text-[#832729] font-bold">{grams} grams</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                value={grams}
                onChange={(e) => setGrams(Number(e.target.value))}
                className="w-full accent-[#832729]"
              />
            </div>

            <div>
              <span className="text-sm font-medium block mb-2">Select Gold Purity</span>
              <div className="grid grid-cols-4 gap-2">
                {['24KT', '22KT', '18KT', '14KT'].map((kt) => (
                  <button
                    key={kt}
                    type="button"
                    onClick={() => setPurity(kt)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      purity === kt
                        ? 'bg-[#832729] text-white border-[#832729]'
                        : 'bg-[#FAF6F0] text-[#2B2420] border-[#DFD3C3]'
                    }`}
                  >
                    {kt}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF6F0] border border-[#E9DFD1] text-center">
              <p className="text-xs uppercase tracking-wider text-[#6E635D]">Estimated Exchange Credit</p>
              <p className="font-serif text-4xl font-bold text-[#832729] mt-1">{formatINR(estimatedValue)}</p>
              <p className="text-[11px] text-[#6E635D] mt-2">
                0% melting deduction on BIS 22KT hallmarked gold. Final value confirmed after live Karatmeter test.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <h2 className="font-serif text-3xl font-semibold text-[#2B2420]">4-Step Transparent Exchange Process</h2>
          {[
            {
              icon: Scale,
              title: '1. Accurate Digital Weighing',
              desc: 'Stones and attachments are gently separated and your gold is weighed on calibrated digital balances in your presence.',
            },
            {
              icon: Sparkles,
              title: '2. Non-Destructive XRF Karatmeter Check',
              desc: 'German X-Ray Fluorescence technology determines exact purity down to 0.01% without scratching or damaging your heirlooms.',
            },
            {
              icon: ShieldCheck,
              title: '3. 100% Current Gold Rate Credit',
              desc: 'Your pure gold weight is multiplied by Kanika’s prevailing daily 24KT gold rate with full paperwork.',
            },
            {
              icon: ArrowRight,
              title: '4. Instant Upgrade to New Designs',
              desc: 'Redeem your full exchange credit immediately toward any gold, diamond, or bridal creation across India.',
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="bg-white rounded-2xl border border-[#E9DFD1] p-5 flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FAF6F0] text-[#832729] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#2B2420]">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#6E635D] mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

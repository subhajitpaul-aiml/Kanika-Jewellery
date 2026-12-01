import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageCheck, Truck, ShieldCheck, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function TrackOrderPage() {
  const [searchParams] = useSearchParams();
  const { orders } = useStore();
  const [orderIdInput, setOrderIdInput] = useState(searchParams.get('id') || orders[0]?.id || 'KNK-2026-88412');

  const foundOrder =
    orders.find((o) => o.id.toLowerCase() === orderIdInput.trim().toLowerCase()) || orders[0];

  const milestones = [
    { label: 'Order Placed & Payment Verified', done: true },
    { label: 'BIS HUID Assay & Quality Certification', done: true },
    { label: 'Dispatched via Insured Vault Logistics', done: foundOrder?.status === 'Delivered' },
    { label: 'Delivered with OTP Handover', done: foundOrder?.status === 'Delivered' },
  ];

  return (
    <div className="bg-[#FDFBF7] min-h-[75vh] py-12 px-4 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B68938]">
            Insured Vault Logistics
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#2B2420] mt-2">Track Your Order</h1>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="bg-white rounded-3xl border border-[#E9DFD1] p-5 flex gap-3"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#832729] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              placeholder="Enter Order ID (e.g. KNK-2026-88412)"
              className="w-full h-11 pl-11 pr-4 rounded-full bg-[#FAF6F0] border border-[#DFD3C3] text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-6 h-11 rounded-full bg-[#832729] text-white text-xs font-semibold uppercase tracking-wider"
          >
            Track
          </button>
        </form>

        {foundOrder && (
          <div className="bg-white rounded-3xl border border-[#E9DFD1] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap justify-between gap-4 pb-4 border-b border-[#EFE6D8]">
              <div>
                <p className="text-xs text-[#6E635D]">Order Number</p>
                <p className="font-serif text-2xl font-semibold text-[#2B2420]">{foundOrder.id}</p>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 rounded-full bg-[#EDF7F1] text-[#2D7A4E] text-xs font-semibold">
                  {foundOrder.status}
                </span>
                <p className="text-sm font-bold text-[#832729] mt-1">{formatINR(foundOrder.total)}</p>
              </div>
            </div>

            <div className="space-y-4">
              {milestones.map((m, i) => (
                <div key={m.label} className="flex items-center gap-4">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      m.done ? 'bg-[#832729] text-white' : 'bg-[#FAF6F0] text-[#9A8E85] border border-[#E9DFD1]'
                    }`}
                  >
                    {i === 2 ? <Truck className="w-4 h-4" /> : i === 3 ? <PackageCheck className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                  </div>
                  <span className={`text-sm font-medium ${m.done ? 'text-[#2B2420]' : 'text-[#8E8178]'}`}>
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

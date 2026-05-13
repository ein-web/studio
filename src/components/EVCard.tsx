import { Zap } from 'lucide-react';
import { useState } from 'react';

export default function EVCard() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="md:col-span-12 bg-inverse-surface rounded-xl p-8 editorial-shadow relative overflow-hidden group">
      <div
        className="absolute inset-0 opacity-10 transition-transform duration-1000 group-hover:scale-110"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCm2Yb6C5b8Pg21lDgFnJrwBr6VQ7Ba2Pr7rf_16s-_dEIJ2RgvH-aH6qox-w0or5-UZXInT67oSrC15ujc4oqt73eJXdMDN5kXpy9LLB1EbFxvHN4LYepa0PGvgUeT12vtDR_ljtoqDHqngfSE9-nKtGizjXTmYXyML7cJ_wtvrjx75C5gjIuT8D-dW6tp-ClwOOa5c6X6VxJsxQwb24Q0QZUmSHo91_u8OcowPZRPbp4zUXX_osms8_3E6iI7HMq2Ns5h0N0t_SuT')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
            <Zap className="w-8 h-8 text-on-primary fill-on-primary" />
          </div>
          <div>
            <h3 className="font-headline text-3xl font-bold text-inverse-on-surface tracking-tight">
              EV Scheduled Charging
            </h3>
            <p className="text-surface-variant text-lg max-w-md mt-1">
              Charges during lowest tariff rates between 12:00 AM and 5:00 AM.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-12 w-full md:w-auto">
          <div className="hidden lg:block text-right">
            <p className="text-surface-variant text-xs uppercase tracking-widest mb-1">Next Active Cycle</p>
            <p className="text-inverse-on-surface font-headline text-xl">Today, 11:45 PM</p>
          </div>
          <div className="flex-grow md:flex-grow-0">
            <label className="relative inline-flex items-center cursor-pointer scale-125">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={enabled}
                onChange={() => setEnabled(!enabled)}
              />
              <div className="w-14 h-8 bg-surface-variant/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary-container"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

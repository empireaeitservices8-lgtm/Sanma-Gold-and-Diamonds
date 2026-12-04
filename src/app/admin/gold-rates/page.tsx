
"use client";

import { useState } from "react";
import { IndianRupee, Save, RotateCcw, TrendingUp } from "lucide-react";

type Rate = {
  label: string;
  value: string;
  unit: string;
};

const initialRates: Rate[] = [
  { label: "24K Gold", value: "7850", unit: "per gram" },
  { label: "22K Gold", value: "7200", unit: "per gram" },
  { label: "18K Gold", value: "5890", unit: "per gram" },
  { label: "Silver", value: "105", unit: "per gram" },
];

export default function GoldRatesPage() {
  const [rates, setRates] = useState(initialRates);
  const [makingCharge, setMakingCharge] = useState("12");
  const [diamondCharge, setDiamondCharge] = useState("850");
  const [saved, setSaved] = useState(false);

  function updateRate(index: number, value: string) {
    setRates((current) => current.map((rate, i) =>
      i === index ? { ...rate, value } : rate
    ));
    setSaved(false);
  }

  function saveSettings() {
    const invalidRate = rates.some((rate) => !rate.value || Number(rate.value) <= 0);
    if (invalidRate || Number(makingCharge) < 0 || Number(diamondCharge) < 0) {
      alert("Please enter valid positive rates and non-negative charges.");
      return;
    }
    setSaved(true);
  }

  function resetRates() {
    setRates(initialRates);
    setMakingCharge("12");
    setDiamondCharge("850");
    setSaved(false);
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-7">
        <div>
          <p className="text-sm text-[#8B7770]">Admin / Gold Rates</p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#5A0F18]">
            Gold Rate Management
          </h1>
          <p className="mt-2 text-sm text-[#6B6360]">
            Manage the sample metal rates and jewellery making charges.
          </p>
        </div>

        <div className="border border-[#E6D8C4] bg-[#F1E9DA] p-4">
          <div className="flex items-start gap-3">
            <TrendingUp className="mt-0.5 text-[#9A7022]" size={20} />
            <div>
              <p className="font-semibold text-[#5A0F18]">Demo rate settings</p>
              <p className="mt-1 text-sm text-[#6B6360]">
                The rates below are sample values for interface testing. They are not live market prices and will not automatically update.
              </p>
            </div>
          </div>
        </div>

        <section className="border border-[#E6D8C4] bg-white">
          <div className="border-b border-[#E6D8C4] p-5">
            <h2 className="text-lg font-semibold text-[#5A0F18]">Metal Rates</h2>
            <p className="mt-1 text-sm text-[#8B7770]">Enter the rate in Indian Rupees per gram.</p>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2">
            {rates.map((rate, index) => (
              <div key={rate.label}>
                <label className="mb-2 block text-sm font-medium text-[#1E1A1A]">
                  {rate.label}
                </label>
                <div className="flex items-center border border-[#E6D8C4] focus-within:border-[#C9A24B]">
                  <span className="border-r border-[#E6D8C4] px-3 py-3 text-sm text-[#8B7770]">
                    ₹
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={rate.value}
                    onChange={(e) => updateRate(index, e.target.value)}
                    className="min-w-0 flex-1 px-3 py-3 text-sm outline-none"
                  />
                  <span className="px-3 text-xs text-[#8B7770]">{rate.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-[#E6D8C4] bg-white">
          <div className="border-b border-[#E6D8C4] p-5">
            <h2 className="text-lg font-semibold text-[#5A0F18]">Making Charges</h2>
            <p className="mt-1 text-sm text-[#8B7770]">Configure sample charges used for product price calculations.</p>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#1E1A1A]">
                Gold Making Charge (%)
              </label>
              <div className="flex border border-[#E6D8C4]">
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={makingCharge}
                  onChange={(e) => { setMakingCharge(e.target.value); setSaved(false); }}
                  className="w-full px-3 py-3 text-sm outline-none"
                />
                <span className="border-l border-[#E6D8C4] px-4 py-3 text-sm text-[#8B7770]">%</span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#1E1A1A]">
                Diamond Making Charge (₹ per carat)
              </label>
              <div className="flex border border-[#E6D8C4]">
                <span className="border-r border-[#E6D8C4] px-3 py-3 text-sm text-[#8B7770]">₹</span>
                <input
                  type="number"
                  min="0"
                  value={diamondCharge}
                  onChange={(e) => { setDiamondCharge(e.target.value); setSaved(false); }}
                  className="w-full px-3 py-3 text-sm outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border border-[#E6D8C4] bg-white p-5">
          <div className="flex items-center gap-2 text-[#5A0F18]">
            <IndianRupee size={19} />
            <h2 className="font-semibold">Rate Preview</h2>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {rates.map((rate) => (
              <div key={rate.label} className="flex justify-between border-b border-[#F0E8DC] py-3 text-sm">
                <span className="text-[#6B6360]">{rate.label}</span>
                <span className="font-semibold text-[#1E1A1A]">
                  ₹{Number(rate.value || 0).toLocaleString("en-IN")} / gram
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={resetRates}
            className="flex min-h-11 items-center justify-center gap-2 border border-[#D8C7AE] px-5 text-sm font-medium text-[#5A0F18] hover:bg-[#F1E9DA]"
          >
            <RotateCcw size={16} /> Reset
          </button>
          <button
            onClick={saveSettings}
            className="flex min-h-11 items-center justify-center gap-2 bg-[#D91E2A] px-6 text-sm font-medium text-white hover:bg-[#B81722]"
          >
            <Save size={16} /> Save Rate Settings
          </button>
        </div>

        {saved && (
          <p className="border border-green-200 bg-green-50 p-3 text-sm text-green-700">
            Demo settings validated. They are currently held only in this page's state and have not been saved to the database.
          </p>
        )}
      </div>
    </div>
  );
}

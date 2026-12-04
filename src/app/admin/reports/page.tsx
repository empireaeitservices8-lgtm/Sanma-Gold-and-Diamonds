
"use client";

import { useState } from "react";
import { TrendingUp, ShoppingBag, IndianRupee, Users, Download } from "lucide-react";

const monthlySales = [
  { month: "Jan", sales: 42 },
  { month: "Feb", sales: 58 },
  { month: "Mar", sales: 49 },
  { month: "Apr", sales: 72 },
  { month: "May", sales: 64 },
  { month: "Jun", sales: 88 },
  { month: "Jul", sales: 76 },
  { month: "Aug", sales: 95 },
  { month: "Sep", sales: 68 },
  { month: "Oct", sales: 82 },
  { month: "Nov", sales: 100 },
  { month: "Dec", sales: 91 },
];

const categorySales = [
  { name: "Gold Jewellery", amount: 485000, percentage: 78 },
  { name: "Diamond Jewellery", amount: 295000, percentage: 58 },
  { name: "Wedding Collection", amount: 185000, percentage: 36 },
  { name: "Silver Jewellery", amount: 95000, percentage: 19 },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export default function ReportsPage() {
  const [period, setPeriod] = useState("This Year");

  const stats = [
    { label: "Total Revenue", value: "₹8,45,000", note: "Sample report figure", icon: IndianRupee },
    { label: "Total Orders", value: "128", note: "Sample order count", icon: ShoppingBag },
    { label: "Average Order Value", value: "₹6,602", note: "Revenue divided by orders", icon: TrendingUp },
    { label: "Customers", value: "96", note: "Sample customer count", icon: Users },
  ];

  function downloadReport() {
    const rows = [
      ["Category", "Sample Sales (INR)"],
      ...categorySales.map(item => [item.name, String(item.amount)]),
    ];
    const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "sanma-category-report-demo.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-[#8B7770]">Admin / Reports</p>
            <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#5A0F18]">Reports & Analytics</h1>
            <p className="mt-2 text-sm text-[#6B6360]">Review sample store performance and sales trends.</p>
          </div>
          <div className="flex gap-2">
            <select value={period} onChange={e => setPeriod(e.target.value)} className="h-11 border border-[#E6D8C4] bg-white px-3 text-sm">
              <option>This Year</option><option>This Month</option><option>Last 30 Days</option>
            </select>
            <button onClick={downloadReport} className="flex min-h-11 items-center gap-2 bg-[#5A0F18] px-4 text-sm text-white hover:bg-[#741B27]"><Download size={16} /> Export CSV</button>
          </div>
        </div>

        <div className="border border-[#E6D8C4] bg-[#F1E9DA] p-4 text-sm text-[#6B6360]">
          Demo analytics: all figures are illustrative and are not connected to actual orders or payments. Selected period: <strong className="text-[#5A0F18]">{period}</strong>.
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(card => (
            <div key={card.label} className="border border-[#E6D8C4] bg-white p-5">
              <div className="flex justify-between"><p className="text-sm text-[#6B6360]">{card.label}</p><card.icon size={19} className="text-[#C9A24B]" /></div>
              <p className="mt-4 text-2xl font-semibold text-[#5A0F18]">{card.value}</p>
              <p className="mt-2 text-xs text-[#8B7770]">{card.note}</p>
            </div>
          ))}
        </div>

        <section className="border border-[#E6D8C4] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h2 className="font-semibold text-[#5A0F18]">Monthly Sales Overview</h2><p className="mt-1 text-xs text-[#8B7770]">Illustrative sales index by month</p></div>
            <span className="text-xs text-[#8B7770]">Scale: 0–100</span>
          </div>
          <div className="mt-8 flex h-56 items-end gap-2 border-b border-l border-[#E6D8C4] px-2 sm:gap-4">
            {monthlySales.map(item => (
              <div key={item.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="w-full max-w-10 bg-[#D91E2A] hover:bg-[#5A0F18]" style={{ height: `${item.sales}%` }} title={`${item.month}: ${item.sales}`} />
                <span className="pb-2 text-[10px] text-[#6B6360] sm:text-xs">{item.month}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-[#E6D8C4] bg-white p-5 sm:p-6">
          <h2 className="font-semibold text-[#5A0F18]">Sales by Category</h2>
          <p className="mt-1 text-xs text-[#8B7770]">Illustrative category revenue</p>
          <div className="mt-6 space-y-6">
            {categorySales.map(item => (
              <div key={item.name}>
                <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                  <span className="font-medium text-[#1E1A1A]">{item.name}</span>
                  <span className="text-[#6B6360]">{money(item.amount)}</span>
                </div>
                <div className="h-2 w-full bg-[#F1E9DA]">
                  <div className="h-2 bg-[#C9A24B]" style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

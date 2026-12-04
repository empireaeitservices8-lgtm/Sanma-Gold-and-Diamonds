
"use client";

import { useMemo, useState } from "react";
import { Search, Package, AlertTriangle, Boxes, Plus, Minus } from "lucide-react";

type StockItem = {
  id: number;
  name: string;
  sku: string;
  category: string;
  stock: number;
  threshold: number;
};

const initialItems: StockItem[] = [
  { id: 1, name: "Classic Gold Necklace", sku: "SGD-001", category: "Gold Jewellery", stock: 12, threshold: 5 },
  { id: 2, name: "Elegant Diamond Ring", sku: "SGD-002", category: "Diamond Jewellery", stock: 3, threshold: 5 },
  { id: 3, name: "Traditional Gold Earrings", sku: "SGD-003", category: "Gold Jewellery", stock: 8, threshold: 4 },
  { id: 4, name: "Premium Gold Bangles", sku: "SGD-004", category: "Gold Jewellery", stock: 2, threshold: 4 },
  { id: 5, name: "Wedding Diamond Set", sku: "SGD-005", category: "Wedding Collection", stock: 0, threshold: 2 },
];

export default function InventoryPage() {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [adjustment, setAdjustment] = useState<Record<number, string>>({});

  const lowStock = items.filter((item) => item.stock > 0 && item.stock <= item.threshold).length;
  const outOfStock = items.filter((item) => item.stock === 0).length;
  const totalUnits = items.reduce((sum, item) => sum + item.stock, 0);

  const filtered = useMemo(() => items.filter((item) => {
    const matchesSearch = `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(search.toLowerCase());
    const status = item.stock === 0 ? "Out of Stock" : item.stock <= item.threshold ? "Low Stock" : "In Stock";
    return matchesSearch && (filter === "All" || status === filter);
  }), [items, search, filter]);

  function changeStock(id: number, amount: number) {
    setItems((current) => current.map((item) =>
      item.id === id ? { ...item, stock: Math.max(0, item.stock + amount) } : item
    ));
  }

  function applyAdjustment(id: number) {
    const amount = Number(adjustment[id]);
    if (!Number.isInteger(amount) || amount === 0) {
      alert("Enter a non-zero whole number. Use a negative number to reduce stock.");
      return;
    }
    changeStock(id, amount);
    setAdjustment((current) => ({ ...current, [id]: "" }));
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <div>
          <p className="text-sm text-[#8B7770]">Admin / Inventory</p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#5A0F18]">Inventory Management</h1>
          <p className="mt-2 text-sm text-[#6B6360]">Monitor jewellery stock and update available quantities.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Products", value: items.length, icon: Package },
            { label: "Total Stock Units", value: totalUnits, icon: Boxes },
            { label: "Low Stock Items", value: lowStock, icon: AlertTriangle },
            { label: "Out of Stock", value: outOfStock, icon: AlertTriangle },
          ].map((card) => (
            <div key={card.label} className="border border-[#E6D8C4] bg-white p-5">
              <div className="flex justify-between">
                <p className="text-sm text-[#6B6360]">{card.label}</p>
                <card.icon size={20} className="text-[#C9A24B]" />
              </div>
              <p className="mt-4 text-2xl font-semibold text-[#5A0F18]">{card.value}</p>
            </div>
          ))}
        </div>

        <section className="border border-[#E6D8C4] bg-white">
          <div className="flex flex-col gap-3 border-b border-[#E6D8C4] p-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold text-[#5A0F18]">Stock Overview</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 border border-[#E2E8F0] px-3">
                <Search size={17} className="text-[#8B7770]" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="h-10 w-full bg-transparent text-sm outline-none sm:w-52" />
              </div>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 border border-[#E2E8F0] bg-white px-3 text-sm outline-none">
                <option>All</option>
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out of Stock</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-[#FAF6EE] text-xs uppercase tracking-wide text-[#6B6360]">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">SKU</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Available</th>
                  <th className="px-5 py-4">Threshold</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Adjust Stock</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const status = item.stock === 0 ? "Out of Stock" : item.stock <= item.threshold ? "Low Stock" : "In Stock";
                  return (
                    <tr key={item.id} className="border-t border-[#F0E8DC]">
                      <td className="px-5 py-4 font-medium text-[#1E1A1A]">{item.name}</td>
                      <td className="px-5 py-4 text-[#6B6360]">{item.sku}</td>
                      <td className="px-5 py-4 text-[#6B6360]">{item.category}</td>
                      <td className="px-5 py-4 font-semibold">{item.stock}</td>
                      <td className="px-5 py-4">{item.threshold}</td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 text-xs ${status === "In Stock" ? "bg-green-50 text-green-700" : status === "Low Stock" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"}`}>
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => changeStock(item.id, -1)} disabled={item.stock === 0} className="border border-[#E6D8C4] p-2 disabled:opacity-30" aria-label="Reduce stock">
                            <Minus size={14} />
                          </button>
                          <input
                            type="number"
                            value={adjustment[item.id] ?? ""}
                            onChange={(e) => setAdjustment((current) => ({ ...current, [item.id]: e.target.value }))}
                            placeholder="+/-"
                            className="h-9 w-16 border border-[#E6D8C4] px-2 text-center outline-none"
                          />
                          <button onClick={() => applyAdjustment(item.id)} className="bg-[#5A0F18] p-2 text-white" aria-label="Apply stock adjustment">
                            <Plus size={14} />
                          </button>
                          <button onClick={() => changeStock(item.id, 1)} className="border border-[#E6D8C4] p-2" aria-label="Add one stock">
                            <Plus size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={7} className="px-5 py-10 text-center text-[#8B7770]">No inventory items found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="border-t border-[#F0E8DC] px-5 py-3 text-xs text-[#8B7770]">
            Use a positive number to add stock and a negative number to reduce stock.
          </p>
        </section>
      </div>
    </div>
  );
}

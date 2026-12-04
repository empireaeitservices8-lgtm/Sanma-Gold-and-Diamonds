
"use client";

import { useMemo, useState } from "react";
import { Search, Eye, Users, ShoppingBag, IndianRupee, X } from "lucide-react";

type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string;
  orders: number;
  spent: number;
  joined: string;
  status: "Active" | "Inactive";
};

const initialCustomers: Customer[] = [
  { id: 1, name: "Aarav Menon", email: "aarav@example.com", phone: "+91 98765 43210", orders: 5, spent: 185000, joined: "12 Nov 2026", status: "Active" },
  { id: 2, name: "Ananya Nair", email: "ananya@example.com", phone: "+91 98765 12345", orders: 3, spent: 92000, joined: "18 Nov 2026", status: "Active" },
  { id: 3, name: "Rahul Kumar", email: "rahul@example.com", phone: "+91 98765 67890", orders: 1, spent: 32000, joined: "20 Nov 2026", status: "Active" },
  { id: 4, name: "Meera Thomas", email: "meera@example.com", phone: "+91 98765 11111", orders: 0, spent: 0, joined: "24 Nov 2026", status: "Inactive" },
  { id: 5, name: "Diya Joseph", email: "diya@example.com", phone: "+91 98765 22222", orders: 7, spent: 245000, joined: "26 Nov 2026", status: "Active" },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function CustomersPage() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Customer | null>(null);

  const filtered = useMemo(() => customers.filter((customer) => {
    const matchesSearch = `${customer.name} ${customer.email} ${customer.phone}`
      .toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || customer.status === filter;
    return matchesSearch && matchesFilter;
  }), [customers, search, filter]);

  const activeCount = customers.filter((customer) => customer.status === "Active").length;
  const totalSpent = customers.reduce((sum, customer) => sum + customer.spent, 0);

  function toggleStatus(id: number) {
    setCustomers((current) => current.map((customer) =>
      customer.id === id
        ? { ...customer, status: customer.status === "Active" ? "Inactive" : "Active" }
        : customer
    ));
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <div>
          <p className="text-sm font-medium text-[#8B7770]">Admin / Customers</p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#5A0F18]">
            Customers
          </h1>
          <p className="mt-2 text-sm text-[#6B6360]">View and manage your customer records.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            { label: "Total Customers", value: customers.length, icon: Users },
            { label: "Active Customers", value: activeCount, icon: ShoppingBag },
            { label: "Total Customer Spend", value: money(totalSpent), icon: IndianRupee },
          ].map((item) => (
            <div key={item.label} className="border border-[#E6D8C4] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#6B6360]">{item.label}</p>
                <item.icon size={20} className="text-[#C9A24B]" />
              </div>
              <p className="mt-4 text-2xl font-semibold text-[#5A0F18]">{item.value}</p>
            </div>
          ))}
        </div>

        <section className="border border-[#E6D8C4] bg-white">
          <div className="flex flex-col gap-3 border-b border-[#E6D8C4] p-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold text-[#5A0F18]">Customer List</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 border border-[#E2E8F0] px-3">
                <Search size={17} className="text-[#8B7770]" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search customers..."
                  className="h-10 w-full bg-transparent text-sm outline-none sm:w-56"
                />
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="h-10 border border-[#E2E8F0] bg-white px-3 text-sm outline-none"
              >
                <option>All</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-[#FAF6EE] text-xs uppercase tracking-wide text-[#6B6360]">
                <tr>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Orders</th>
                  <th className="px-5 py-4">Total Spent</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer) => (
                  <tr key={customer.id} className="border-t border-[#F0E8DC]">
                    <td className="px-5 py-4">
                      <p className="font-medium text-[#1E1A1A]">{customer.name}</p>
                      <p className="mt-1 text-xs text-[#8B7770]">{customer.email}</p>
                    </td>
                    <td className="px-5 py-4 text-[#6B6360]">{customer.phone}</td>
                    <td className="px-5 py-4">{customer.orders}</td>
                    <td className="px-5 py-4 font-medium">{money(customer.spent)}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 text-xs ${customer.status === "Active" ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <button onClick={() => setSelected(customer)} className="text-[#5A0F18] hover:text-[#D91E2A]" title="View customer">
                          <Eye size={18} />
                        </button>
                        <button onClick={() => toggleStatus(customer.id)} className="text-xs text-[#8B7770] underline">
                          {customer.status === "Active" ? "Deactivate" : "Activate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="px-5 py-10 text-center text-[#8B7770]">No customers found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#5A0F18]">Customer Details</h2>
              <button onClick={() => setSelected(null)} aria-label="Close">
                <X size={21} />
              </button>
            </div>
            <div className="mt-6 space-y-4 text-sm">
              <p><span className="text-[#8B7770]">Name:</span> {selected.name}</p>
              <p><span className="text-[#8B7770]">Email:</span> {selected.email}</p>
              <p><span className="text-[#8B7770]">Phone:</span> {selected.phone}</p>
              <p><span className="text-[#8B7770]">Joined:</span> {selected.joined}</p>
              <p><span className="text-[#8B7770]">Orders:</span> {selected.orders}</p>
              <p><span className="text-[#8B7770]">Total spent:</span> {money(selected.spent)}</p>
              <p><span className="text-[#8B7770]">Status:</span> {selected.status}</p>
            </div>
            <button onClick={() => setSelected(null)} className="mt-7 w-full bg-[#5A0F18] px-4 py-3 text-sm font-medium text-white hover:bg-[#741B27]">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


"use client";

import { useMemo, useState } from "react";
import { Search, Eye, X, MessageSquare, Clock, CheckCircle } from "lucide-react";

type Enquiry = {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: "New" | "In Progress" | "Resolved";
};

const initialEnquiries: Enquiry[] = [
  { id: 1, name: "Ananya Nair", email: "ananya@example.com", phone: "+91 98765 12345", subject: "Gold Necklace Price", message: "I would like to know the price and availability of your gold necklace collection.", date: "03 Dec 2026", status: "New" },
  { id: 2, name: "Rahul Kumar", email: "rahul@example.com", phone: "+91 98765 67890", subject: "Diamond Ring Enquiry", message: "Can you share more details about your diamond rings?", date: "02 Dec 2026", status: "In Progress" },
  { id: 3, name: "Meera Thomas", email: "meera@example.com", phone: "+91 98765 11111", subject: "Wedding Collection", message: "I am looking for jewellery for a wedding. Please share your collection details.", date: "01 Dec 2026", status: "Resolved" },
  { id: 4, name: "Diya Joseph", email: "diya@example.com", phone: "+91 98765 22222", subject: "Product Availability", message: "Is the premium gold bangle available in your collection?", date: "30 Nov 2026", status: "New" },
];

const statusStyle: Record<Enquiry["status"], string> = {
  New: "bg-blue-50 text-blue-700",
  "In Progress": "bg-amber-50 text-amber-700",
  Resolved: "bg-green-50 text-green-700",
};

export default function EnquiriesPage() {
  const [items, setItems] = useState(initialEnquiries);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Enquiry | null>(null);

  const filtered = useMemo(() => items.filter((item) => {
    const query = `${item.name} ${item.email} ${item.subject}`.toLowerCase();
    return query.includes(search.toLowerCase()) && (filter === "All" || item.status === filter);
  }), [items, search, filter]);

  function updateStatus(id: number, status: Enquiry["status"]) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, status } : item));
    setSelected((current) => current?.id === id ? { ...current, status } : current);
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <div>
          <p className="text-sm text-[#8B7770]">Admin / Enquiries</p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#5A0F18]">Customer Enquiries</h1>
          <p className="mt-2 text-sm text-[#6B6360]">Review and manage messages received from customers.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total Enquiries", value: items.length, icon: MessageSquare },
            { label: "New Enquiries", value: items.filter(x => x.status === "New").length, icon: Clock },
            { label: "Resolved", value: items.filter(x => x.status === "Resolved").length, icon: CheckCircle },
          ].map((card) => (
            <div key={card.label} className="border border-[#E6D8C4] bg-white p-5">
              <div className="flex justify-between text-sm text-[#6B6360]">
                {card.label}<card.icon size={19} className="text-[#C9A24B]" />
              </div>
              <p className="mt-4 text-2xl font-semibold text-[#5A0F18]">{card.value}</p>
            </div>
          ))}
        </div>

        <section className="border border-[#E6D8C4] bg-white">
          <div className="flex flex-col gap-3 border-b border-[#E6D8C4] p-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-[#5A0F18]">Enquiry List</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 border border-[#E2E8F0] px-3">
                <Search size={17} className="text-[#8B7770]" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search enquiries..." className="h-10 w-full bg-transparent text-sm outline-none sm:w-56" />
              </div>
              <select value={filter} onChange={e => setFilter(e.target.value)} className="h-10 border border-[#E2E8F0] bg-white px-3 text-sm outline-none">
                <option>All</option><option>New</option><option>In Progress</option><option>Resolved</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="bg-[#FAF6EE] text-xs uppercase text-[#6B6360]">
                <tr>
                  <th className="px-5 py-4">Customer</th><th className="px-5 py-4">Subject</th><th className="px-5 py-4">Date</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(item => (
                  <tr key={item.id} className="border-t border-[#F0E8DC]">
                    <td className="px-5 py-4"><p className="font-medium">{item.name}</p><p className="mt-1 text-xs text-[#8B7770]">{item.email}</p></td>
                    <td className="px-5 py-4">{item.subject}</td>
                    <td className="px-5 py-4 text-[#6B6360]">{item.date}</td>
                    <td className="px-5 py-4"><span className={`px-2.5 py-1 text-xs ${statusStyle[item.status]}`}>{item.status}</span></td>
                    <td className="px-5 py-4"><button onClick={() => setSelected(item)} className="flex items-center gap-2 text-[#5A0F18] hover:text-[#D91E2A]"><Eye size={17} /> View</button></td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-[#8B7770]">No enquiries found.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#5A0F18]">Enquiry Details</h2>
              <button onClick={() => setSelected(null)} aria-label="Close"><X size={21} /></button>
            </div>
            <div className="mt-6 space-y-3 text-sm">
              <p><span className="text-[#8B7770]">Customer:</span> {selected.name}</p>
              <p><span className="text-[#8B7770]">Email:</span> {selected.email}</p>
              <p><span className="text-[#8B7770]">Phone:</span> {selected.phone}</p>
              <p><span className="text-[#8B7770]">Subject:</span> {selected.subject}</p>
              <div className="bg-[#FAF6EE] p-4 leading-6">{selected.message}</div>
              <label className="block font-medium">Update status</label>
              <select value={selected.status} onChange={e => updateStatus(selected.id, e.target.value as Enquiry["status"])} className="h-11 w-full border border-[#E6D8C4] px-3 outline-none">
                <option>New</option><option>In Progress</option><option>Resolved</option>
              </select>
            </div>
            <button onClick={() => setSelected(null)} className="mt-6 min-h-11 w-full bg-[#5A0F18] px-4 text-sm font-medium text-white">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

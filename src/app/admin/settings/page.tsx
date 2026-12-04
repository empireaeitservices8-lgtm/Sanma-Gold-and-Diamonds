
"use client";

import { useState } from "react";
import { Store, Bell, Shield, Save } from "lucide-react";

export default function SettingsPage() {
  const [store, setStore] = useState({
    name: "Sanma Gold & Diamonds",
    email: "support@sanma.example",
    phone: "+91 00000 00000",
    address: "Enter your store address",
    currency: "INR",
    timezone: "Asia/Kolkata",
  });

  const [notifications, setNotifications] = useState({
    newOrders: true,
    newEnquiries: true,
    lowStock: true,
  });

  const [maintenance, setMaintenance] = useState(false);
  const [saved, setSaved] = useState(false);

  function updateStore(key: keyof typeof store, value: string) {
    setStore(current => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function saveSettings() {
    if (!store.name.trim() || !store.email.trim()) {
      alert("Store name and email are required.");
      return;
    }
    setSaved(true);
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-7">
        <div>
          <p className="text-sm text-[#8B7770]">Admin / Settings</p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#5A0F18]">Store Settings</h1>
          <p className="mt-2 text-sm text-[#6B6360]">Configure basic store details and admin preferences.</p>
        </div>

        <section className="border border-[#E6D8C4] bg-white">
          <div className="flex items-center gap-3 border-b border-[#E6D8C4] p-5">
            <Store className="text-[#C9A24B]" size={21} />
            <div><h2 className="font-semibold text-[#5A0F18]">Store Information</h2><p className="mt-1 text-xs text-[#8B7770]">Basic details displayed across your store.</p></div>
          </div>
          <div className="grid gap-5 p-5 sm:grid-cols-2">
            {([
              ["name", "Store Name"],
              ["email", "Store Email"],
              ["phone", "Phone Number"],
              ["address", "Store Address"],
            ] as const).map(([key, label]) => (
              <div key={key}>
                <label className="mb-2 block text-sm font-medium">{label}</label>
                <input value={store[key]} onChange={e => updateStore(key, e.target.value)} className="h-11 w-full border border-[#E6D8C4] px-3 text-sm outline-none focus:border-[#C9A24B]" />
              </div>
            ))}
            <div>
              <label className="mb-2 block text-sm font-medium">Currency</label>
              <select value={store.currency} onChange={e => updateStore("currency", e.target.value)} className="h-11 w-full border border-[#E6D8C4] bg-white px-3 text-sm">
                <option value="INR">INR - Indian Rupee</option>
                <option value="USD">USD - US Dollar</option>
                <option value="AED">AED - UAE Dirham</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Timezone</label>
              <select value={store.timezone} onChange={e => updateStore("timezone", e.target.value)} className="h-11 w-full border border-[#E6D8C4] bg-white px-3 text-sm">
                <option value="Asia/Kolkata">India (Asia/Kolkata)</option>
                <option value="Asia/Dubai">Dubai (Asia/Dubai)</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
          </div>
        </section>

        <section className="border border-[#E6D8C4] bg-white">
          <div className="flex items-center gap-3 border-b border-[#E6D8C4] p-5">
            <Bell className="text-[#C9A24B]" size={21} />
            <div><h2 className="font-semibold text-[#5A0F18]">Notifications</h2><p className="mt-1 text-xs text-[#8B7770]">Choose which events should appear as admin notifications.</p></div>
          </div>
          <div className="divide-y divide-[#F0E8DC] px-5">
            {([
              ["newOrders", "New orders", "Get notified when a customer places an order."],
              ["newEnquiries", "Customer enquiries", "Get notified when a customer submits an enquiry."],
              ["lowStock", "Low stock alerts", "Get notified when product stock reaches its threshold."],
            ] as const).map(([key, label, description]) => (
              <label key={key} className="flex cursor-pointer items-center justify-between gap-4 py-4">
                <span><span className="block text-sm font-medium">{label}</span><span className="mt-1 block text-xs text-[#8B7770]">{description}</span></span>
                <input type="checkbox" checked={notifications[key]} onChange={e => { setNotifications(current => ({ ...current, [key]: e.target.checked })); setSaved(false); }} className="h-5 w-5 accent-[#5A0F18]" />
              </label>
            ))}
          </div>
        </section>

        <section className="border border-[#E6D8C4] bg-white p-5">
          <div className="flex items-center gap-3">
            <Shield className="text-[#C9A24B]" size={21} />
            <div><h2 className="font-semibold text-[#5A0F18]">Store Availability</h2><p className="mt-1 text-xs text-[#8B7770]">Control the demo maintenance mode setting.</p></div>
          </div>
          <label className="mt-5 flex items-center justify-between gap-4 border-t border-[#F0E8DC] pt-5">
            <span><span className="block text-sm font-medium">Maintenance Mode</span><span className="mt-1 block text-xs text-[#8B7770]">Mark the storefront as temporarily unavailable.</span></span>
            <input type="checkbox" checked={maintenance} onChange={e => { setMaintenance(e.target.checked); setSaved(false); }} className="h-5 w-5 accent-[#5A0F18]" />
          </label>
          {maintenance && <p className="mt-4 bg-amber-50 p-3 text-sm text-amber-800">Maintenance mode is enabled in this demo only. It does not affect the live storefront.</p>}
        </section>

        <div className="flex flex-col items-end gap-3">
          <button onClick={saveSettings} className="flex min-h-11 items-center gap-2 bg-[#D91E2A] px-6 text-sm font-medium text-white hover:bg-[#B81722]"><Save size={17} /> Save Settings</button>
          {saved && <p className="text-sm text-green-700">Settings validated. They have not been saved to the database.</p>}
        </div>
      </div>
    </div>
  );
}

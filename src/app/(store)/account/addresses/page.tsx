
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
} from "lucide-react";

type Address = {
  id: number;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  type: string;
  isDefault: boolean;
};

const initialAddresses: Address[] = [
  {
    id: 1,
    name: "Customer Name",
    phone: "+91 98765 43210",
    street: "123 Sample Street",
    city: "Kochi",
    state: "Kerala",
    pincode: "682001",
    type: "Home",
    isDefault: true,
  },
  {
    id: 2,
    name: "Customer Name",
    phone: "+91 98765 43210",
    street: "45 Sample Road",
    city: "Thrissur",
    state: "Kerala",
    pincode: "680001",
    type: "Office",
    isDefault: false,
  },
];

const emptyForm = {
  name: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  pincode: "",
  type: "Home",
};

export default function AddressesPage() {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEditForm(address: Address) {
    setEditingId(address.id);
    setForm({
      name: address.name,
      phone: address.phone,
      street: address.street,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      type: address.type,
    });
    setShowForm(true);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (editingId !== null) {
      setAddresses((previous) =>
        previous.map((address) =>
          address.id === editingId
            ? { ...address, ...form }
            : address
        )
      );
    } else {
      setAddresses((previous) => [
        ...previous,
        {
          ...form,
          id: Date.now(),
          isDefault: previous.length === 0,
        },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function deleteAddress(id: number) {
    setAddresses((previous) => {
      const updated = previous.filter((address) => address.id !== id);

      if (!updated.some((address) => address.isDefault) && updated.length > 0) {
        updated[0].isDefault = true;
      }

      return updated;
    });
  }

  function makeDefault(id: number) {
    setAddresses((previous) =>
      previous.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
    );
  }

  const fields = [
    { label: "Full Name", name: "name", type: "text" },
    { label: "Phone Number", name: "phone", type: "tel" },
    { label: "Street Address", name: "street", type: "text" },
    { label: "City", name: "city", type: "text" },
    { label: "State", name: "state", type: "text" },
    { label: "PIN Code", name: "pincode", type: "text" },
  ];

  return (
    <div className="min-h-screen bg-[#FBF2E3] px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/account"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#6B6360] hover:text-[#5A0F18]"
        >
          <ArrowLeft size={16} />
          Back to My Account
        </Link>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
              My Account
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-4xl text-[#5A0F18]">
              Saved Addresses
            </h1>
            <p className="mt-3 text-sm text-[#6B6360]">
              Manage your delivery addresses.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="inline-flex items-center gap-2 rounded-full bg-[#5A0F18] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#430A11]"
          >
            <Plus size={18} />
            Add New Address
          </button>
        </div>

        {/* Address Form */}
        {showForm && (
          <section className="mb-8 border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
                {editingId !== null ? "Edit Address" : "Add New Address"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                aria-label="Close address form"
                className="text-[#6B6360] hover:text-[#5A0F18]"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <div
                    key={field.name}
                    className={field.name === "street" ? "sm:col-span-2" : ""}
                  >
                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-sm font-medium text-[#1E1A1A]"
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={form[field.name as keyof typeof emptyForm]}
                      onChange={handleChange}
                      required
                      className="w-full border border-[#E2E8F0] bg-[#FBF2E3] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="type"
                    className="mb-2 block text-sm font-medium text-[#1E1A1A]"
                  >
                    Address Type
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="w-full border border-[#E2E8F0] bg-[#FBF2E3] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
                  >
                    <option value="Home">Home</option>
                    <option value="Office">Office</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5A0F18] px-6 py-3 text-sm font-semibold text-white hover:bg-[#430A11]"
                >
                  <Check size={17} />
                  Save Address
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="border border-[#E2E8F0] px-6 py-3 text-sm text-[#6B6360] hover:bg-[#F4E9D7]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Address Cards */}
        {addresses.length === 0 ? (
          <div className="border border-[#E2E8F0] bg-white px-6 py-16 text-center">
            <MapPin size={40} className="mx-auto text-[#C9A24B]" />
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              No Saved Addresses
            </h2>
            <p className="mt-2 text-sm text-[#6B6360]">
              Add an address to make your checkout easier.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="border border-[#E2E8F0] bg-white p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center bg-[#F4E9D7] text-[#5A0F18]">
                      <MapPin size={19} />
                    </div>
                    <span className="font-semibold text-[#5A0F18]">
                      {address.type}
                    </span>
                  </div>

                  {address.isDefault && (
                    <span className="bg-[#F4E9D7] px-3 py-1 text-xs font-semibold text-[#5A0F18]">
                      Default
                    </span>
                  )}
                </div>

                <h3 className="font-medium text-[#1E1A1A]">
                  {address.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#6B6360]">
                  {address.street}<br />
                  {address.city}, {address.state} - {address.pincode}
                </p>
                <p className="mt-2 text-sm text-[#6B6360]">
                  {address.phone}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#E2E8F0] pt-4">
                  <button
                    onClick={() => openEditForm(address)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#5A0F18] hover:text-[#5A0F18]"
                  >
                    <Pencil size={15} />
                    Edit
                  </button>

                  <button
                    onClick={() => deleteAddress(address.id)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#5A0F18] hover:text-[#5A0F18]"
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>

                  {!address.isDefault && (
                    <button
                      onClick={() => makeDefault(address.id)}
                      className="ml-auto text-xs font-semibold text-[#6B6360] hover:text-[#5A0F18]"
                    >
                      Make Default
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

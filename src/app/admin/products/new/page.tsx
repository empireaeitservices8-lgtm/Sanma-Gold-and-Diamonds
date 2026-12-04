
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ImagePlus, Save } from "lucide-react";

export default function AddProductPage() {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    sku: "",
    category: "Gold Jewellery",
    description: "",
    price: "",
    stock: "",
    metal: "Gold",
    purity: "22K",
    grossWeight: "",
    netWeight: "",
    makingCharges: "",
    featured: false,
    active: true,
  });

  function updateField(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const target = e.target;
    setForm((previous) => ({
      ...previous,
      [target.name]:
        target instanceof HTMLInputElement && target.type === "checkbox"
          ? target.checked
          : target.value,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Product details validated. Database saving will be connected later.");
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-sm text-[#6B6360] hover:text-[#D91E2A]"
      >
        <ArrowLeft size={16} />
        Back to Products
      </Link>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
          Catalogue Management
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18]">
          Add New Product
        </h1>
        <p className="mt-2 text-sm text-[#6B6360]">
          Add product information and jewellery specifications.
        </p>
      </div>

      {message && (
        <p className="border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-7">
        <section className="border border-[#E2E8F0] bg-white p-6 sm:p-8">
          <h2 className="mb-6 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
            Basic Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Product Name" name="name" value={form.name} onChange={updateField} required />
            <Field label="SKU / Product Code" name="sku" value={form.sku} onChange={updateField} required />

            <div>
              <label className="mb-2 block text-sm font-medium">Category</label>
              <select name="category" value={form.category} onChange={updateField} className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]">
                <option>Gold Jewellery</option>
                <option>Diamond Jewellery</option>
                <option>Silver Jewellery</option>
                <option>Wedding Collection</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Product Price (₹)</label>
              <input name="price" type="number" min="0" step="0.01" required value={form.price} onChange={updateField} className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]" />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium">Product Description</label>
              <textarea name="description" rows={4} value={form.description} onChange={updateField} placeholder="Describe the jewellery design, finish and features..." className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]" />
            </div>
          </div>
        </section>

        <section className="border border-[#E2E8F0] bg-white p-6 sm:p-8">
          <h2 className="mb-6 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
            Jewellery Specifications
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Metal</label>
              <select name="metal" value={form.metal} onChange={updateField} className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm">
                <option>Gold</option>
                <option>Diamond</option>
                <option>Silver</option>
                <option>Platinum</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Purity</label>
              <select name="purity" value={form.purity} onChange={updateField} className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm">
                <option>24K</option>
                <option>22K</option>
                <option>18K</option>
                <option>14K</option>
                <option>Not Applicable</option>
              </select>
            </div>

            <Field label="Gross Weight (grams)" name="grossWeight" type="number" value={form.grossWeight} onChange={updateField} />
            <Field label="Net Weight (grams)" name="netWeight" type="number" value={form.netWeight} onChange={updateField} />
            <Field label="Making Charges (₹)" name="makingCharges" type="number" value={form.makingCharges} onChange={updateField} />
            <Field label="Available Stock" name="stock" type="number" value={form.stock} onChange={updateField} required />
          </div>
          <p className="mt-4 text-xs leading-5 text-[#6B6360]">
            Enter accurate product specifications. For diamond and other non-gold products, use the applicable purity and weight details.
          </p>
        </section>

        <section className="border border-[#E2E8F0] bg-white p-6 sm:p-8">
          <h2 className="mb-5 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
            Product Image
          </h2>

          <label className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-[#C9A24B] bg-[#FAF6EE] px-5 py-10 text-center transition hover:bg-[#F1E9DA]">
            <ImagePlus size={34} className="text-[#C9A24B]" />
            <span className="mt-3 text-sm font-semibold text-[#5A0F18]">
              Select Product Image
            </span>
            <span className="mt-1 text-xs text-[#6B6360]">
              Image selection UI only — upload storage will be connected later
            </span>
            <input type="file" accept="image/*" className="hidden" />
          </label>
        </section>

        <section className="border border-[#E2E8F0] bg-white p-6 sm:p-8">
          <h2 className="mb-5 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
            Publishing Options
          </h2>

          <div className="space-y-4">
            <label className="flex items-center gap-3 text-sm text-[#1E1A1A]">
              <input type="checkbox" name="featured" checked={form.featured} onChange={updateField} className="h-4 w-4 accent-[#D91E2A]" />
              Feature this product on the homepage
            </label>
            <label className="flex items-center gap-3 text-sm text-[#1E1A1A]">
              <input type="checkbox" name="active" checked={form.active} onChange={updateField} className="h-4 w-4 accent-[#D91E2A]" />
              Publish product in the store
            </label>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <button type="submit" className="inline-flex items-center gap-2 bg-[#D91E2A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#5A0F18]">
            <Save size={17} />
            Save Product
          </button>
          <Link href="/admin/products" className="border border-[#E2E8F0] px-7 py-3 text-sm text-[#6B6360] hover:bg-[#F1E9DA]">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-[#1E1A1A]">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        min={type === "number" ? "0" : undefined}
        step={type === "number" ? "0.01" : undefined}
        required={required}
        value={value}
        onChange={onChange}
        className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
      />
    </div>
  );
}

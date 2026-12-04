
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Package,
  X,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Classic Gold Necklace",
    category: "Gold Jewellery",
    price: 85000,
    stock: 12,
    status: "Active",
  },
  {
    id: 2,
    name: "Elegant Diamond Ring",
    category: "Diamond Jewellery",
    price: 42500,
    stock: 8,
    status: "Active",
  },
  {
    id: 3,
    name: "Traditional Gold Earrings",
    category: "Gold Jewellery",
    price: 32000,
    stock: 0,
    status: "Out of Stock",
  },
  {
    id: 4,
    name: "Premium Gold Bangles",
    category: "Gold Jewellery",
    price: 76000,
    stock: 5,
    status: "Active",
  },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    category: "Gold Jewellery",
    price: "",
    stock: "",
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  function openAddForm() {
    setEditingId(null);
    setForm({
      name: "",
      category: "Gold Jewellery",
      price: "",
      stock: "",
    });
    setShowForm(true);
  }

  function openEditForm(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
    });
    setShowForm(true);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (
      !form.name.trim() ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      return;
    }

    const productData = {
      name: form.name.trim(),
      category: form.category,
      price,
      stock,
      status: stock > 0 ? "Active" : "Out of Stock",
    };

    if (editingId !== null) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingId
            ? { ...product, ...productData }
            : product
        )
      );
    } else {
      setProducts((previous) => [
        ...previous,
        { id: Date.now(), ...productData },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
  }

  function deleteProduct(id: number) {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
            Catalogue Management
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18] sm:text-4xl">
            Products
          </h1>
          <p className="mt-2 text-sm text-[#6B6360]">
            Manage your jewellery products and stock.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="inline-flex items-center gap-2 bg-[#D91E2A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5A0F18]"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-[#E2E8F0] bg-white p-5">
          <Package size={21} className="text-[#C9A24B]" />
          <p className="mt-3 text-sm text-[#6B6360]">Total Products</p>
          <p className="mt-1 text-2xl font-semibold text-[#5A0F18]">
            {products.length}
          </p>
        </div>

        <div className="border border-[#E2E8F0] bg-white p-5">
          <p className="text-sm text-[#6B6360]">Active Products</p>
          <p className="mt-1 text-2xl font-semibold text-[#5A0F18]">
            {products.filter((product) => product.stock > 0).length}
          </p>
        </div>

        <div className="border border-[#E2E8F0] bg-white p-5">
          <p className="text-sm text-[#6B6360]">Out of Stock</p>
          <p className="mt-1 text-2xl font-semibold text-[#5A0F18]">
            {products.filter((product) => product.stock === 0).length}
          </p>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <section className="border border-[#E2E8F0] bg-white p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
                {editingId !== null ? "Edit Product" : "Add New Product"}
              </h2>
              <p className="mt-1 text-sm text-[#6B6360]">
                Enter the basic product information.
              </p>
            </div>
            <button
              onClick={() => setShowForm(false)}
              aria-label="Close form"
              className="text-[#6B6360] hover:text-[#D91E2A]"
            >
              <X size={22} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-[#1E1A1A]">
                  Product Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter product name"
                  className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#1E1A1A]">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
                >
                  <option>Gold Jewellery</option>
                  <option>Diamond Jewellery</option>
                  <option>Silver Jewellery</option>
                  <option>Wedding Collection</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#1E1A1A]">
                  Price (₹)
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  placeholder="Enter price"
                  className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#1E1A1A]">
                  Available Stock
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) =>
                    setForm({ ...form, stock: e.target.value })
                  }
                  placeholder="Enter stock quantity"
                  className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="submit"
                className="bg-[#D91E2A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5A0F18]"
              >
                {editingId !== null ? "Update Product" : "Save Product"}
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="border border-[#E2E8F0] px-7 py-3 text-sm text-[#6B6360] hover:bg-[#F1E9DA]"
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Product Table */}
      <section className="border border-[#E2E8F0] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E2E8F0] p-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
            Product Catalogue
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 border border-[#E2E8F0] px-3">
              <Search size={17} className="text-[#9A918B]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full py-2.5 text-sm outline-none sm:w-48"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Gold Jewellery">Gold Jewellery</option>
              <option value="Diamond Jewellery">Diamond Jewellery</option>
              <option value="Silver Jewellery">Silver Jewellery</option>
              <option value="Wedding Collection">Wedding Collection</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[#FAF6EE] text-xs uppercase tracking-wider text-[#6B6360]">
              <tr>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Stock</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-t border-[#E2E8F0]">
                  <td className="px-6 py-5 font-medium text-[#5A0F18]">
                    {product.name}
                  </td>
                  <td className="whitespace-nowrap px-6 py-5 text-[#6B6360]">
                    {product.category}
                  </td>
                  <td className="whitespace-nowrap px-6 py-5 font-medium text-[#1E1A1A]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </td>
                  <td className="px-6 py-5 text-[#1E1A1A]">
                    {product.stock}
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`px-3 py-1.5 text-xs font-semibold ${
                        product.stock > 0
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => openEditForm(product)}
                        aria-label={`Edit ${product.name}`}
                        className="text-[#5A0F18] hover:text-[#D91E2A]"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => deleteProduct(product.id)}
                        aria-label={`Delete ${product.name}`}
                        className="text-[#D91E2A] hover:text-[#5A0F18]"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-[#6B6360]"
                  >
                    No products found. Try another search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#E2E8F0] px-6 py-4 text-xs text-[#6B6360]">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </section>
    </div>
  );
}

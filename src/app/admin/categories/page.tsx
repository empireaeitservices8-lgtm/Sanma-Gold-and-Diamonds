
"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Tags,
} from "lucide-react";

type Category = {
  id: number;
  name: string;
  description: string;
  status: "Active" | "Inactive";
};

const initialCategories: Category[] = [
  { id: 1, name: "Gold Jewellery", description: "Traditional and modern gold designs", status: "Active" },
  { id: 2, name: "Diamond Jewellery", description: "Diamond rings, necklaces and earrings", status: "Active" },
  { id: 3, name: "Silver Jewellery", description: "Silver ornaments and accessories", status: "Active" },
  { id: 4, name: "Wedding Collection", description: "Bridal and wedding jewellery", status: "Active" },
  { id: 5, name: "Daily Wear", description: "Lightweight everyday jewellery", status: "Inactive" },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  function resetForm() {
    setName("");
    setDescription("");
    setStatus("Active");
    setEditingId(null);
    setShowForm(false);
  }

  function editCategory(category: Category) {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description);
    setStatus(category.status);
    setShowForm(true);
  }

  function saveCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) return;

    if (editingId !== null) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingId
            ? { ...category, name: name.trim(), description, status }
            : category
        )
      );
    } else {
      setCategories((previous) => [
        ...previous,
        {
          id: Date.now(),
          name: name.trim(),
          description,
          status,
        },
      ]);
    }

    resetForm();
  }

  function deleteCategory(id: number) {
    setCategories((previous) =>
      previous.filter((category) => category.id !== id)
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
            Store Organisation
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18] sm:text-4xl">
            Categories
          </h1>
          <p className="mt-2 text-sm text-[#6B6360]">
            Organise your jewellery catalogue into collections.
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 bg-[#D91E2A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5A0F18]"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-[#E2E8F0] bg-white p-5">
          <Tags className="text-[#C9A24B]" size={22} />
          <p className="mt-3 text-sm text-[#6B6360]">Total Categories</p>
          <p className="mt-1 text-2xl font-semibold text-[#5A0F18]">
            {categories.length}
          </p>
        </div>
        <div className="border border-[#E2E8F0] bg-white p-5">
          <p className="text-sm text-[#6B6360]">Active Categories</p>
          <p className="mt-1 text-2xl font-semibold text-[#5A0F18]">
            {categories.filter((item) => item.status === "Active").length}
          </p>
        </div>
        <div className="border border-[#E2E8F0] bg-white p-5">
          <p className="text-sm text-[#6B6360]">Inactive Categories</p>
          <p className="mt-1 text-2xl font-semibold text-[#5A0F18]">
            {categories.filter((item) => item.status === "Inactive").length}
          </p>
        </div>
      </div>

      {showForm && (
        <section className="border border-[#E2E8F0] bg-white p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              {editingId !== null ? "Edit Category" : "Add New Category"}
            </h2>
            <button onClick={resetForm} aria-label="Close form">
              <X size={21} className="text-[#6B6360]" />
            </button>
          </div>

          <form onSubmit={saveCategory} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="categoryName" className="mb-2 block text-sm font-medium">
                Category Name
              </label>
              <input
                id="categoryName"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Gold Jewellery"
                className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
              />
            </div>

            <div>
              <label htmlFor="categoryStatus" className="mb-2 block text-sm font-medium">
                Status
              </label>
              <select
                id="categoryStatus"
                value={status}
                onChange={(e) => setStatus(e.target.value as "Active" | "Inactive")}
                className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="categoryDescription" className="mb-2 block text-sm font-medium">
                Description
              </label>
              <textarea
                id="categoryDescription"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write a short category description"
                className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 text-sm outline-none focus:border-[#C9A24B]"
              />
            </div>

            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <button type="submit" className="bg-[#D91E2A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5A0F18]">
                {editingId !== null ? "Update Category" : "Save Category"}
              </button>
              <button type="button" onClick={resetForm} className="border border-[#E2E8F0] px-6 py-3 text-sm text-[#6B6360] hover:bg-[#F1E9DA]">
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="border border-[#E2E8F0] bg-white">
        <div className="border-b border-[#E2E8F0] p-5">
          <h2 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
            All Categories
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-[#FAF6EE] text-xs uppercase tracking-wider text-[#6B6360]">
              <tr>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Description</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.id} className="border-t border-[#E2E8F0]">
                  <td className="whitespace-nowrap px-6 py-5 font-semibold text-[#5A0F18]">
                    {category.name}
                  </td>
                  <td className="px-6 py-5 text-[#6B6360]">
                    {category.description || "—"}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1.5 text-xs font-semibold ${
                      category.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      {category.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <button onClick={() => editCategory(category)} aria-label={`Edit ${category.name}`} className="text-[#5A0F18] hover:text-[#D91E2A]">
                        <Pencil size={17} />
                      </button>
                      <button onClick={() => deleteCategory(category.id)} aria-label={`Delete ${category.name}`} className="text-[#D91E2A] hover:text-[#5A0F18]">
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-[#6B6360]">
                    No categories have been added.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

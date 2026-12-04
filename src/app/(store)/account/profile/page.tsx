
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, UserRound, Save } from "lucide-react";

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "Customer Name",
    email: "customer@example.com",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setProfile({ ...profile, [e.target.name]: e.target.value });
    setSaved(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEditing(false);
    setSaved(true);
  }

  const fields = [
    { label: "Full Name", name: "name", type: "text" },
    { label: "Email Address", name: "email", type: "email" },
    { label: "Phone Number", name: "phone", type: "tel" },
    { label: "Address", name: "address", type: "text" },
    { label: "City", name: "city", type: "text" },
    { label: "State", name: "state", type: "text" },
    { label: "PIN Code", name: "pincode", type: "text" },
  ] as const;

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

        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
            My Account
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-4xl text-[#5A0F18]">
            Personal Profile
          </h1>
          <p className="mt-3 text-sm text-[#6B6360]">
            Manage your personal information and contact details.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[260px_1fr]">

          {/* Profile Sidebar */}
          <aside className="border border-[#E2E8F0] bg-white p-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F4E9D7] text-[#5A0F18]">
                <UserRound size={34} />
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
                {profile.name}
              </h2>
              <p className="mt-1 break-all text-xs text-[#6B6360]">
                {profile.email}
              </p>
            </div>

            <div className="mt-8 border-t border-[#E2E8F0] pt-5">
              <nav className="space-y-4 text-sm">
                <Link href="/account" className="block text-[#6B6360] hover:text-[#5A0F18]">
                  Dashboard
                </Link>
                <Link href="/account/profile" className="block font-semibold text-[#5A0F18]">
                  Personal Profile
                </Link>
                <Link href="/account/orders" className="block text-[#6B6360] hover:text-[#5A0F18]">
                  My Orders
                </Link>
                <Link href="/account/addresses" className="block text-[#6B6360] hover:text-[#5A0F18]">
                  Saved Addresses
                </Link>
                <Link href="/wishlist" className="block text-[#6B6360] hover:text-[#5A0F18]">
                  My Wishlist
                </Link>
              </nav>
            </div>
          </aside>

          {/* Profile Form */}
          <section className="border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
                  Personal Information
                </h2>
                <p className="mt-2 text-sm text-[#6B6360]">
                  Update your account details below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditing(!editing);
                  setSaved(false);
                }}
                className="border border-[#C9A24B] px-5 py-2.5 text-sm font-medium text-[#5A0F18] transition hover:bg-[#F4E9D7]"
              >
                {editing ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            {saved && (
              <div className="mb-6 border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                Profile updated in this demo.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <div
                    key={field.name}
                    className={field.name === "address" ? "sm:col-span-2" : ""}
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
                      value={profile[field.name]}
                      onChange={handleChange}
                      disabled={!editing}
                      required={field.name === "name" || field.name === "email"}
                      className="w-full border border-[#E2E8F0] bg-[#FBF2E3] px-4 py-3 text-sm text-[#1E1A1A] outline-none transition focus:border-[#C9A24B] disabled:cursor-not-allowed disabled:opacity-75"
                    />
                  </div>
                ))}
              </div>

              {editing && (
                <button
                  type="submit"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#5A0F18] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#430A11]"
                >
                  <Save size={17} />
                  Save Changes
                </button>
              )}
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}

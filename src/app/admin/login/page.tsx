
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Mail, Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Demo-only login. Replace with real authentication later.
    if (email === "admin@sanma.com" && password === "admin123") {
      setError("");
      router.push("/admin");
    } else {
      setError("Invalid demo email or password.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF6EE] px-4 py-12">
      <div className="w-full max-w-md border border-[#E2E8F0] bg-white p-8 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D91E2A] font-[family-name:var(--font-playfair)] text-2xl font-bold text-white">
            S
          </div>
          <h1 className="mt-5 font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18]">
            Sanma Admin
          </h1>
          <p className="mt-2 text-sm text-[#6B6360]">
            Sign in to manage your jewellery store
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#1E1A1A]">
              Admin Email
            </label>
            <div className="flex items-center border border-[#E2E8F0] px-3 focus-within:border-[#C9A24B]">
              <Mail size={18} className="text-[#9A918B]" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full bg-transparent px-3 py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#1E1A1A]">
              Password
            </label>
            <div className="flex items-center border border-[#E2E8F0] px-3 focus-within:border-[#C9A24B]">
              <LockKeyhole size={18} className="text-[#9A918B]" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-transparent px-3 py-3 text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-[#6B6360]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#D91E2A] py-3.5 text-sm font-semibold text-white transition hover:bg-[#5A0F18]"
          >
            Sign In to Admin
          </button>
        </form>

        <div className="mt-6 border-t border-[#E2E8F0] pt-5 text-center">
          <p className="text-xs text-[#6B6360]">
            Demo login: admin@sanma.com
          </p>
          <p className="mt-1 text-xs text-[#6B6360]">
            Demo password: admin123
          </p>
        </div>
      </div>
    </main>
  );
}

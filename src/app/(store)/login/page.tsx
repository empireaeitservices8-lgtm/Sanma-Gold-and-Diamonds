"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LockKeyhole, Mail, Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Login form validated. Connect authentication to sign in to your account."
    );
  }

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F4E9D7]/60 px-4 py-10 sm:px-5 sm:py-14">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#D6C5B3]/80 bg-[#FBF2E3] shadow-sm md:grid-cols-[0.95fr_1.05fr]">
        {/* Left Visual Panel */}
        <div className="relative hidden min-h-[540px] flex-col justify-end overflow-hidden bg-[#5A0F18] p-10 text-[#FBF2E3] md:flex">
          <Image
            src="/images/hero/hero-slide-1-hd.jpg"
            alt="Sanma Gold and Diamonds"
            fill
            sizes="45vw"
            className="object-cover object-center opacity-55"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5A0F18] via-[#5A0F18]/75 to-[#5A0F18]/35" />

          <div className="relative z-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A24B]/70 bg-[#5A0F18]/70 backdrop-blur-sm">
              <span className="font-[family-name:var(--font-playfair)] text-2xl text-[#C9A24B]">
                S
              </span>
            </div>

            <div className="mb-3 flex items-center gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C9A24B]">
                Sanma Gold &amp; Diamonds
              </p>
              <span className="h-px w-8 bg-[#C9A24B]" />
            </div>

            <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-normal leading-tight text-[#FBF2E3]">
              Welcome Back
            </h1>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[#FBF2E3]/80">
              Sign in to access your saved jewellery, track your orders, and
              enjoy a personalised Sanma experience.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-14">
          <div className="mb-3 flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
              Customer Account
            </p>
            <span className="h-px w-10 bg-[#C9A24B]" />
          </div>

          <h2 className="text-3xl tracking-tight text-[#1A1412] sm:text-4xl">
            <span className="font-bold">Sign</span>{" "}
            <span className="font-light text-[#5A0F18]">In</span>
          </h2>

          <p className="mt-2 text-sm text-[#5C4F48]">
            Enter your account details below to continue.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
              Email Address
              <span className="relative mt-2 block">
                <Mail
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A24B]"
                />
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/45 py-3.5 pl-11 pr-4 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18] focus:bg-[#FBF2E3]"
                />
              </span>
            </label>

            <label className="block text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
              Password
              <span className="relative mt-2 block">
                <LockKeyhole
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A24B]"
                />
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/45 py-3.5 pl-11 pr-12 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18] focus:bg-[#FBF2E3]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5C4F48] transition hover:text-[#5A0F18]"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>

            <div className="text-right">
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-[#5A0F18] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {message && (
              <p
                role="status"
                className="rounded-xl border border-[#C9A24B]/50 bg-[#F4E9D7] p-3.5 text-sm leading-6 text-[#5A0F18]"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#5A0F18] px-6 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11]"
            >
              Sign In &rarr;
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-[#5C4F48]">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#5A0F18] hover:underline"
            >
              Create Account
            </Link>
          </p>

          <Link
            href="/"
            className="mt-5 inline-flex items-center justify-center gap-1.5 text-xs text-[#5C4F48] transition hover:text-[#5A0F18]"
          >
            <ArrowLeft size={14} /> Return to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}

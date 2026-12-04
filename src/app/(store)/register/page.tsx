"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { UserRound, Mail, Phone, LockKeyhole, Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const password = String(data.get("password"));
    const confirmPassword = String(data.get("confirmPassword"));

    if (password !== confirmPassword) {
      setMessage("Passwords do not match. Please check and try again.");
      return;
    }

    setMessage(
      "Registration form validated. Connect the backend to create your customer account."
    );
  }

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F4E9D7]/60 px-4 py-10 sm:px-5 sm:py-14">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#D6C5B3]/80 bg-[#FBF2E3] shadow-sm lg:grid-cols-[0.82fr_1.18fr]">
        {/* Left Visual Panel */}
        <div className="relative hidden flex-col justify-end overflow-hidden bg-[#5A0F18] p-10 text-[#FBF2E3] lg:flex">
          <Image
            src="/images/hero/hero-ring.jpg"
            alt="Sanma Gold and Diamonds jewellery"
            fill
            sizes="40vw"
            className="object-cover object-center opacity-55"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5A0F18] via-[#5A0F18]/75 to-[#5A0F18]/35" />

          <div className="relative z-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A24B]/70 bg-[#5A0F18]/70 backdrop-blur-sm">
              <span className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
                S
              </span>
            </div>

            <div className="mb-3 flex items-center gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
                Join Sanma
              </p>
              <span className="h-px w-8 bg-[#C9A24B]" />
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-normal leading-tight text-[#FBF2E3]">
              Crafted For Your Moments
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[#FBF2E3]/80">
              Create your account to save favourite pieces, track orders, and
              receive private collection previews.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="px-6 py-10 sm:px-12 sm:py-12">
          <div className="mb-3 flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
              New Member
            </p>
            <span className="h-px w-10 bg-[#C9A24B]" />
          </div>

          <h1 className="text-3xl tracking-tight text-[#1A1412] sm:text-4xl">
            <span className="font-bold">Create Your</span>{" "}
            <span className="font-light text-[#5A0F18]">Account</span>
          </h1>

          <p className="mt-2 text-sm text-[#5C4F48]">
            Join Sanma for a personalised luxury shopping experience.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5">
            <label className="text-xs font-medium uppercase tracking-wider text-[#1A1412] sm:col-span-2">
              Full Name *
              <span className="relative mt-2 block">
                <UserRound
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5A0F18]"
                />
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/45 py-3.5 pl-11 pr-4 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18] focus:bg-[#FBF2E3]"
                />
              </span>
            </label>

            <label className="text-xs font-medium uppercase tracking-wider text-[#1A1412]">
              Email Address *
              <span className="relative mt-2 block">
                <Mail
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5A0F18]"
                />
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/45 py-3.5 pl-11 pr-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18] focus:bg-[#FBF2E3]"
                />
              </span>
            </label>

            <label className="text-xs font-medium uppercase tracking-wider text-[#1A1412]">
              Phone Number *
              <span className="relative mt-2 block">
                <Phone
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5A0F18]"
                />
                <input
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/45 py-3.5 pl-11 pr-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18] focus:bg-[#FBF2E3]"
                />
              </span>
            </label>

            <label className="text-xs font-medium uppercase tracking-wider text-[#1A1412]">
              Password *
              <span className="relative mt-2 block">
                <LockKeyhole
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5A0F18]"
                />
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  name="password"
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
                  className="w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/45 py-3.5 pl-11 pr-10 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18] focus:bg-[#FBF2E3]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5C4F48] transition hover:text-[#5A0F18]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </span>
            </label>

            <label className="text-xs font-medium uppercase tracking-wider text-[#1A1412]">
              Confirm Password *
              <span className="relative mt-2 block">
                <LockKeyhole
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5A0F18]"
                />
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="Repeat password"
                  className="w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/45 py-3.5 pl-11 pr-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18] focus:bg-[#FBF2E3]"
                />
              </span>
            </label>

            <div className="sm:col-span-2">
              <label className="flex items-start gap-3 text-xs leading-6 text-[#5C4F48]">
                <input
                  required
                  type="checkbox"
                  name="terms"
                  className="mt-1 accent-[#5A0F18]"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/terms" className="font-medium text-[#5A0F18] underline">
                    Terms &amp; Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="font-medium text-[#5A0F18] underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </div>

            {message && (
              <p
                role="status"
                className="rounded-xl border border-[#C9A24B]/50 bg-[#F4E9D7] p-3.5 text-sm leading-6 text-[#5A0F18] sm:col-span-2"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#5A0F18] px-6 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11] sm:col-span-2"
            >
              Create Account &rarr;
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-[#5C4F48]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#5A0F18] hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

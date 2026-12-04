
"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
  }

  return (
    <div className="min-h-[75vh] bg-[#FBF2E3] px-4 py-16">
      <div className="mx-auto max-w-md">
        <Link
          href="/login"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#6B6360] transition hover:text-[#5A0F18]"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>

        <div className="border border-[#E5D9C7] bg-white p-8 shadow-sm sm:p-10">
          <div className="mb-6 flex h-14 w-14 items-center justify-center bg-[#F4E9D7] text-[#5A0F18]">
            <ShieldCheck size={28} />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
            Account Recovery
          </p>

          <h1 className="font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18]">
            Forgot Password?
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#6B6360]">
            Enter the email address associated with your account.
            We will help you reset your password.
          </p>

          {submitted ? (
            <div className="mt-8 border border-[#E5D9C7] bg-[#FBF2E3] p-5">
              <div className="mb-2 flex items-center gap-2 text-[#5A0F18]">
                <Mail size={18} />
                <span className="font-semibold">Request received</span>
              </div>
              <p className="text-sm leading-6 text-[#6B6360]">
                This is a demo confirmation. Password reset emails are
                not connected yet.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 text-sm font-semibold text-[#5A0F18] hover:underline"
              >
                Try another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#1E1A1A]"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  className="w-full border border-[#E2E8F0] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C9A24B]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#5A0F18] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#430A11]"
              >
                Send Reset Request
              </button>
            </form>
          )}

          <div className="mt-8 border-t border-[#E2E8F0] pt-6 text-center">
            <p className="text-sm text-[#6B6360]">
              Remember your password?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#5A0F18] hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#6B6360]">
          Sanma Gold & Diamonds
        </p>
      </div>
    </div>
  );
}

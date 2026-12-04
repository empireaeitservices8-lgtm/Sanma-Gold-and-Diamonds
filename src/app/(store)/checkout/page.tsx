"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LockKeyhole,
  ArrowLeft,
  CreditCard,
  Smartphone,
  Building2,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const paymentMethods = [
  {
    id: "upi",
    title: "UPI / Instant Pay",
    subtitle: "Google Pay, PhonePe, Paytm & BHIM",
    icon: Smartphone,
    badge: "Instant",
  },
  {
    id: "card",
    title: "Credit & Debit Card",
    subtitle: "Visa, Mastercard, RuPay & Amex",
    icon: CreditCard,
    badge: "0% Convenience Fee",
  },
  {
    id: "netbanking",
    title: "Net Banking",
    subtitle: "HDFC, ICICI, SBI, Axis & major banks",
    icon: Building2,
  },
] as const;

type PaymentMethod = (typeof paymentMethods)[number]["id"];

export default function CheckoutPage() {
  const [payment, setPayment] = useState<PaymentMethod>("upi");
  const [message, setMessage] = useState("");

  const subtotal = 127500;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Checkout preview complete. Connect your payment gateway (Razorpay / Stripe) to process live orders."
    );
  }

  return (
    <main className="min-h-screen bg-[#FBF2E3]">
      <PageHero
        eyebrow="Almost Yours"
        titleStart="Secure"
        titleAccent="Checkout"
        description="256-bit encrypted checkout with insured jewellery delivery."
        imageSrc="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Sanma secure checkout"
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-5 lg:grid-cols-[1fr_390px] lg:gap-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 01 Contact */}
          <section className="rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7]/45 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tracking-[0.22em] text-[#B0842D]">
                01
              </span>
              <h2 className="text-2xl tracking-tight text-[#1A1412]">
                <span className="font-bold">Contact</span>{" "}
                <span className="font-light text-[#5A0F18]">Information</span>
              </h2>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                Full Name *
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>

              <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                Email Address *
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>

              <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D] sm:col-span-2">
                Phone Number *
                <input
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>
            </div>
          </section>

          {/* 02 Address */}
          <section className="rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7]/45 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tracking-[0.22em] text-[#B0842D]">
                02
              </span>
              <h2 className="text-2xl tracking-tight text-[#1A1412]">
                <span className="font-bold">Delivery</span>{" "}
                <span className="font-light text-[#5A0F18]">Address</span>
              </h2>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D] sm:col-span-2">
                Street Address *
                <input
                  required
                  name="address"
                  autoComplete="street-address"
                  placeholder="House number, street and area"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>

              <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                City *
                <input
                  required
                  name="city"
                  autoComplete="address-level2"
                  placeholder="City"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>

              <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                State *
                <input
                  required
                  name="state"
                  autoComplete="address-level1"
                  placeholder="State"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>

              <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                PIN Code *
                <input
                  required
                  name="postalCode"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="6-digit PIN code"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>

              <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                Country
                <input
                  readOnly
                  value="India"
                  className="mt-2 w-full rounded-xl border border-[#D6C5B3] bg-[#F4E9D7] px-4 py-3 text-sm normal-case tracking-normal text-[#5C4F48]"
                />
              </label>
            </div>
          </section>

          {/* 03 Secure Payment */}
          <section className="rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7]/45 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.22em] text-[#B0842D]">
                  03
                </span>
                <h2 className="text-2xl tracking-tight text-[#1A1412]">
                  <span className="font-bold">Secure</span>{" "}
                  <span className="font-light text-[#5A0F18]">Payment</span>
                </h2>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF2E3] px-3 py-1 text-[11px] font-medium text-[#5A0F18]">
                <LockKeyhole size={13} className="text-[#B0842D]" />
                256-Bit Encrypted
              </span>
            </div>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = payment === method.id;
                return (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition ${
                      isSelected
                        ? "border-[#5A0F18] bg-[#FBF2E3] shadow-sm"
                        : "border-[#D6C5B3]/70 bg-[#FBF2E3]/60 hover:border-[#C9A24B]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={isSelected}
                      onChange={() => setPayment(method.id)}
                      className="mt-1 accent-[#5A0F18]"
                    />
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4E9D7] text-[#5A0F18]">
                      <Icon size={17} strokeWidth={1.75} />
                    </div>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[#1A1412]">
                          {method.title}
                        </span>
                        {"badge" in method && method.badge && (
                          <span className="rounded-full bg-[#5A0F18]/10 px-2 py-0.5 text-[10px] font-semibold text-[#5A0F18]">
                            {method.badge}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs text-[#5C4F48]">
                        {method.subtitle}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Conditional Card Preview Fields */}
            {payment === "card" && (
              <div className="mt-5 grid gap-4 rounded-2xl border border-[#D6C5B3]/80 bg-[#FBF2E3] p-5 sm:grid-cols-2">
                <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D] sm:col-span-2">
                  Card Number
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={19}
                    placeholder="4532 •••• •••• 8910"
                    className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/40 px-4 py-2.5 text-sm normal-case tracking-normal text-[#1A1412] outline-none focus:border-[#5A0F18]"
                  />
                </label>
                <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                  Expiry (MM/YY)
                  <input
                    type="text"
                    maxLength={5}
                    placeholder="08/29"
                    className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/40 px-4 py-2.5 text-sm normal-case tracking-normal text-[#1A1412] outline-none focus:border-[#5A0F18]"
                  />
                </label>
                <label className="text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                  CVV
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="•••"
                    className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/40 px-4 py-2.5 text-sm normal-case tracking-normal text-[#1A1412] outline-none focus:border-[#5A0F18]"
                  />
                </label>
              </div>
            )}

            {payment === "upi" && (
              <div className="mt-5 rounded-2xl border border-[#D6C5B3]/80 bg-[#FBF2E3] p-5">
                <label className="block text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                  UPI ID (Optional for Preview)
                  <input
                    type="text"
                    placeholder="yourname@okaxis"
                    className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#F4E9D7]/40 px-4 py-2.5 text-sm normal-case tracking-normal text-[#1A1412] outline-none focus:border-[#5A0F18]"
                  />
                </label>
              </div>
            )}
          </section>

          {message && (
            <p
              role="status"
              className="rounded-2xl border border-[#C9A24B] bg-[#F4E9D7] p-4 text-sm leading-6 text-[#5A0F18]"
            >
              {message}
            </p>
          )}

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#5C4F48] transition hover:text-[#5A0F18]"
            >
              <ArrowLeft size={16} /> Return to Shopping Bag
            </Link>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5A0F18] px-8 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11] sm:min-w-[260px]"
            >
              <LockKeyhole size={15} />
              Complete Secure Order &rarr;
            </button>
          </div>
        </form>

        {/* Order Summary */}
        <aside className="h-fit rounded-2xl border border-[#D6C5B3]/75 bg-[#F4E9D7]/75 p-6 sm:p-8 lg:sticky lg:top-24">
          <h2 className="text-2xl tracking-tight text-[#1A1412]">
            <span className="font-bold">Order</span>{" "}
            <span className="font-light text-[#5A0F18]">Summary</span>
          </h2>

          <div className="mt-6 space-y-4 border-b border-[#C9A24B]/35 pb-6 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-[#5C4F48]">Classic Gold Necklace &times; 1</span>
              <span className="font-medium text-[#1A1412]">{formatPrice(85000)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#5C4F48]">Elegant Diamond Ring &times; 1</span>
              <span className="font-medium text-[#1A1412]">{formatPrice(42500)}</span>
            </div>
          </div>

          <div className="space-y-3 border-b border-[#C9A24B]/35 py-5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#5C4F48]">Subtotal</span>
              <span className="font-semibold text-[#1A1412]">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C4F48]">Insured Delivery</span>
              <span className="font-medium text-[#5A0F18]">Complimentary</span>
            </div>
          </div>

          <div className="flex justify-between pt-5">
            <span className="font-semibold text-[#1A1412]">Estimated Total</span>
            <span className="text-xl font-bold text-[#5A0F18]">
              {formatPrice(subtotal)}
            </span>
          </div>

          <div className="mt-6 space-y-2.5 rounded-xl bg-[#FBF2E3]/80 p-4 text-xs text-[#5C4F48]">
            <div className="flex items-center gap-2 font-medium text-[#1A1412]">
              <ShieldCheck size={15} className="shrink-0 text-[#B0842D]" />
              <span>100% BIS Hallmarked &amp; Insured Transit</span>
            </div>
            <div className="flex items-center gap-2">
              <LockKeyhole size={14} className="shrink-0 text-[#B0842D]" />
              <span>SSL Encrypted Checkout Preview</span>
            </div>
          </div>

          <p className="mt-4 text-xs leading-6 text-[#5C4F48]">
            Sample order data. Final metal rates, making charges, applicable
            taxes and delivery charges are confirmed prior to live payment.
          </p>
        </aside>
      </div>
    </main>
  );
}

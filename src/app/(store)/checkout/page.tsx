
"use client";

import Link from "next/link";
import { useState } from "react";
import { LockKeyhole, ArrowLeft, CreditCard, Wallet } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function CheckoutPage() {
  const [payment, setPayment] = useState("online");
  const [message, setMessage] = useState("");

  const subtotal = 127500;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Checkout preview complete. Connect your payment gateway and backend to place real orders."
    );
  }

  return (
    <main className="min-h-screen bg-[#FBF2E3]">
      <PageHero
        eyebrow="Almost Yours"
        titleStart="Secure"
        titleAccent="Checkout"
        description="Complete your details to continue with your order."
        imageSrc="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Sanma secure checkout"
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit} className="space-y-10">
          <section>
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              01. Contact Information
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-sm text-[#5A0F18]">
                Full Name *
                <input required name="name" autoComplete="name"
                  placeholder="Enter your full name"
                  className="mt-2 w-full border border-[#C9A24B]/50 bg-white px-4 py-3 outline-none focus:border-[#5A0F18]" />
              </label>

              <label className="text-sm text-[#5A0F18]">
                Email Address *
                <input required type="email" name="email" autoComplete="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full border border-[#C9A24B]/50 bg-white px-4 py-3 outline-none focus:border-[#5A0F18]" />
              </label>

              <label className="text-sm text-[#5A0F18] sm:col-span-2">
                Phone Number *
                <input required type="tel" name="phone" autoComplete="tel"
                  placeholder="+91"
                  className="mt-2 w-full border border-[#C9A24B]/50 bg-white px-4 py-3 outline-none focus:border-[#5A0F18]" />
              </label>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              02. Delivery Address
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-sm text-[#5A0F18] sm:col-span-2">
                Address *
                <input required name="address" autoComplete="street-address"
                  placeholder="House number, street and area"
                  className="mt-2 w-full border border-[#C9A24B]/50 bg-white px-4 py-3 outline-none focus:border-[#5A0F18]" />
              </label>

              <label className="text-sm text-[#5A0F18]">
                City *
                <input required name="city" autoComplete="address-level2"
                  placeholder="City"
                  className="mt-2 w-full border border-[#C9A24B]/50 bg-white px-4 py-3 outline-none focus:border-[#5A0F18]" />
              </label>

              <label className="text-sm text-[#5A0F18]">
                State *
                <input required name="state" autoComplete="address-level1"
                  placeholder="State"
                  className="mt-2 w-full border border-[#C9A24B]/50 bg-white px-4 py-3 outline-none focus:border-[#5A0F18]" />
              </label>

              <label className="text-sm text-[#5A0F18]">
                PIN Code *
                <input required name="postalCode" inputMode="numeric"
                  autoComplete="postal-code" pattern="[0-9]{6}" maxLength={6}
                  placeholder="6-digit PIN code"
                  className="mt-2 w-full border border-[#C9A24B]/50 bg-white px-4 py-3 outline-none focus:border-[#5A0F18]" />
              </label>

              <label className="text-sm text-[#5A0F18]">
                Country
                <input readOnly value="India"
                  className="mt-2 w-full border border-[#C9A24B]/50 bg-[#F4E9D7] px-4 py-3 text-[#6B6360]" />
              </label>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              03. Payment Method
            </h2>

            <div className="mt-6 space-y-4">
              <label className="flex cursor-pointer items-center gap-4 border border-[#C9A24B]/50 bg-white p-5">
                <input type="radio" name="payment" value="online"
                  checked={payment === "online"}
                  onChange={() => setPayment("online")}
                  className="accent-[#D91E2A]" />
                <CreditCard className="text-[#C9A24B]" />
                <span>
                  <span className="block text-sm font-semibold text-[#5A0F18]">
                    Online Payment
                  </span>
                  <span className="mt-1 block text-xs text-[#6B6360]">
                    UPI, cards and net banking
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-center gap-4 border border-[#C9A24B]/50 bg-white p-5">
                <input type="radio" name="payment" value="cod"
                  checked={payment === "cod"}
                  onChange={() => setPayment("cod")}
                  className="accent-[#D91E2A]" />
                <Wallet className="text-[#C9A24B]" />
                <span>
                  <span className="block text-sm font-semibold text-[#5A0F18]">
                    Cash on Delivery
                  </span>
                  <span className="mt-1 block text-xs text-[#6B6360]">
                    Subject to availability and order verification
                  </span>
                </span>
              </label>
            </div>
          </section>

          {message && (
            <p role="status" className="border border-[#C9A24B] bg-[#F4E9D7] p-4 text-sm leading-6 text-[#5A0F18]">
              {message}
            </p>
          )}

          <button type="submit"
            className="w-full rounded-full bg-[#5A0F18] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#430A11]">
            Continue â€” Demo Checkout
          </button>

          <Link href="/cart"
            className="inline-flex items-center gap-2 text-sm text-[#6B6360] hover:text-[#5A0F18]">
            <ArrowLeft size={16} /> Return to Shopping Bag
          </Link>
        </form>

        <aside className="h-fit border border-[#C9A24B]/40 bg-[#F4E9D7] p-6 sm:p-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
            Order Summary
          </h2>

          <div className="mt-7 space-y-5 border-b border-[#C9A24B]/40 pb-6 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-[#6B6360]">Classic Gold Necklace Ã— 1</span>
              <span>{formatPrice(85000)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#6B6360]">Elegant Diamond Ring Ã— 1</span>
              <span>{formatPrice(42500)}</span>
            </div>
          </div>

          <div className="flex justify-between py-5 text-sm">
            <span className="text-[#6B6360]">Subtotal</span>
            <span className="font-semibold">{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between border-t border-[#C9A24B]/40 pt-5">
            <span className="font-semibold text-[#5A0F18]">Estimated Total</span>
            <span className="text-lg font-bold text-[#5A0F18]">
              {formatPrice(subtotal)}
            </span>
          </div>

          <p className="mt-5 text-xs leading-6 text-[#6B6360]">
            This is sample order data. Final metal rates, making charges,
            applicable taxes and delivery charges must be confirmed before payment.
          </p>

          <div className="mt-6 flex items-center gap-2 text-xs text-[#6B6360]">
            <LockKeyhole size={15} className="text-[#C9A24B]" />
            Secure checkout design preview
          </div>
        </aside>
      </div>
    </main>
  );
}

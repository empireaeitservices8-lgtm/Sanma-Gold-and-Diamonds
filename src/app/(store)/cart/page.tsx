"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const initialCart = [
  {
    id: 1,
    name: "Classic Gold Necklace",
    category: "22K Gold Jewellery",
    price: 85000,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Elegant Diamond Ring",
    category: "Diamond Collection",
    price: 42500,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function CartPage() {
  const [cart, setCart] = useState(initialCart);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const updateQuantity = (id: number, change: number) => {
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  return (
    <main className="min-h-screen bg-[#FBF2E3]">
      <PageHero
        eyebrow="Your Selection"
        titleStart="Shopping"
        titleAccent="Bag"
        description="Review your selected jewellery before proceeding."
        imageSrc="/images/hero/hero-ring.jpg"
        imageAlt="Sanma shopping bag"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-14">
        {cart.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7]/50 px-6 py-16 text-center">
            <ShoppingBag
              size={48}
              strokeWidth={1}
              className="mx-auto text-[#C9A24B]"
            />

            <h2 className="mt-6 font-[family-name:var(--font-playfair)] text-3xl text-[#1A1412]">
              Your shopping bag is empty
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5C4F48]">
              Discover our jewellery collections and find something special.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#5A0F18] px-8 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11]"
            >
              Explore Jewellery <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
            {/* Cart items */}
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-[#C9A24B]/35 pb-4">
                <h2 className="text-2xl tracking-tight text-[#1A1412]">
                  <span className="font-bold">Your</span>{" "}
                  <span className="font-light text-[#5A0F18]">Items</span>
                </h2>

                <span className="rounded-full bg-[#F4E9D7] px-3.5 py-1 text-xs font-medium text-[#5A0F18]">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} items
                </span>
              </div>

              <div className="space-y-4">
                {cart.map((item) => (
                  <article
                    key={item.id}
                    className="grid grid-cols-[100px_1fr] gap-4 rounded-2xl border border-[#D6C5B3]/65 bg-[#F4E9D7]/40 p-3.5 transition hover:border-[#C9A24B] sm:grid-cols-[135px_1fr] sm:gap-6 sm:p-4"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#F4E9D7]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100px, 135px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-between py-0.5">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C4F48]">
                          {item.category}
                        </p>

                        <h3 className="mt-1.5 font-[family-name:var(--font-playfair)] text-xl text-[#1A1412] sm:text-2xl">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-base font-semibold text-[#5A0F18]">
                          {formatPrice(item.price)}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center overflow-hidden rounded-full border border-[#8C7A6B]/45 bg-[#FBF2E3]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-[#2A1F1D] transition hover:bg-[#F4E9D7]"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="w-8 text-center text-sm font-medium text-[#1A1412]">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-[#2A1F1D] transition hover:bg-[#F4E9D7]"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#5C4F48] transition hover:bg-[#FBF2E3] hover:text-[#5A0F18]"
                        >
                          <Trash2 size={14} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <Link
                href="/products"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#8C7A6B]/50 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-[#2A1F1D] transition hover:border-[#5A0F18] hover:text-[#5A0F18]"
              >
                &larr; Continue Shopping
              </Link>
            </div>

            {/* Order summary */}
            <aside className="h-fit rounded-2xl border border-[#D6C5B3]/75 bg-[#F4E9D7]/70 p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="text-2xl tracking-tight text-[#1A1412]">
                <span className="font-bold">Order</span>{" "}
                <span className="font-light text-[#5A0F18]">Summary</span>
              </h2>

              <div className="mt-6 space-y-4 border-b border-[#C9A24B]/35 pb-6 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C4F48]">Subtotal</span>
                  <span className="font-semibold text-[#1A1412]">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#5C4F48]">Shipping</span>
                  <span className="text-[#5C4F48]">Calculated at checkout</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#5C4F48]">Taxes</span>
                  <span className="text-[#5C4F48]">Calculated at checkout</span>
                </div>
              </div>

              <div className="flex justify-between gap-4 py-6">
                <span className="font-semibold text-[#1A1412]">
                  Estimated Total
                </span>
                <span className="text-xl font-semibold text-[#5A0F18]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#5A0F18] px-5 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11]"
              >
                Proceed to Checkout
                <ArrowRight size={17} />
              </Link>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#5C4F48]">
                <ShieldCheck size={15} className="shrink-0 text-[#C9A24B]" />
                <span>Insured delivery &amp; BIS hallmarked assurance</span>
              </div>

              <p className="mt-3 text-center text-xs leading-6 text-[#5C4F48]">
                Final jewellery pricing, applicable taxes and delivery charges
                will be confirmed before payment.
              </p>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

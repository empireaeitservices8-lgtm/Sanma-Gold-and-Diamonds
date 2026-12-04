
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowLeft,
} from "lucide-react";

const initialProducts = [
  {
    id: 1,
    name: "Classic Gold Necklace",
    category: "Gold Jewellery",
    price: 85000,
    image: "ðŸ“¿",
  },
  {
    id: 2,
    name: "Elegant Diamond Ring",
    category: "Diamond Jewellery",
    price: 42500,
    image: "ðŸ’",
  },
  {
    id: 3,
    name: "Traditional Gold Earrings",
    category: "Gold Jewellery",
    price: 32000,
    image: "âœ¨",
  },
];

export default function WishlistPage() {
  const [products, setProducts] = useState(initialProducts);

  function removeProduct(id: number) {
    setProducts(products.filter((product) => product.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#FBF2E3] px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/account"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#6B6360] hover:text-[#5A0F18]"
        >
          <ArrowLeft size={16} />
          Back to My Account
        </Link>

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
              Your Collection
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-4xl text-[#5A0F18]">
              My Wishlist
            </h1>
            <p className="mt-3 text-sm text-[#6B6360]">
              Keep your favourite jewellery close.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#6B6360]">
            <Heart size={18} className="text-[#5A0F18]" />
            {products.length} Saved Items
          </div>
        </div>

        {products.length === 0 ? (
          <div className="border border-[#E2E8F0] bg-white px-6 py-20 text-center">
            <Heart size={42} className="mx-auto text-[#C9A24B]" />
            <h2 className="mt-5 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              Your Wishlist is Empty
            </h2>
            <p className="mt-3 text-sm text-[#6B6360]">
              Explore our collection and save your favourite pieces.
            </p>
            <Link
              href="/products"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#5A0F18] px-6 py-3 text-sm font-semibold text-white hover:bg-[#430A11]"
            >
              <ShoppingBag size={17} />
              Explore Jewellery
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="group border border-[#E2E8F0] bg-white"
              >
                <div className="relative flex h-64 items-center justify-center bg-[#F4E9D7] text-7xl">
                  {product.image}

                  <button
                    onClick={() => removeProduct(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-white text-[#5A0F18] transition hover:rounded-full bg-[#5A0F18] hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="p-5">
                  <p className="text-xs uppercase tracking-wider text-[#C9A24B]">
                    {product.category}
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
                    {product.name}
                  </h2>
                  <p className="mt-3 font-semibold text-[#1E1A1A]">
                    â‚¹{product.price.toLocaleString("en-IN")}
                  </p>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#5A0F18] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#430A11]"
                  >
                    <ShoppingBag size={17} />
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

type MetalFilter = "ALL" | "GOLD" | "DIAMOND";
type CategoryFilter = "ALL" | "NECKLACES" | "RINGS" | "EARRINGS" | "BANGLES";
type SortOption = "featured" | "low-high" | "high-low" | "newest";

interface ProductItem {
  id: number;
  name: string;
  category: string;
  categoryKey: Exclude<CategoryFilter, "ALL">;
  price: number;
  image: string;
  metal: string;
  metalKey: Exclude<MetalFilter, "ALL">;
  purity: string;
  isNew?: boolean;
}

const catalog: ProductItem[] = [
  {
    id: 1,
    name: "Classic Gold Necklace",
    category: "Necklaces",
    categoryKey: "NECKLACES",
    price: 85000,
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80",
    metal: "22K Gold",
    metalKey: "GOLD",
    purity: "22K / 916",
    isNew: true,
  },
  {
    id: 2,
    name: "Elegant Diamond Ring",
    category: "Rings",
    categoryKey: "RINGS",
    price: 42500,
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    metal: "Diamond",
    metalKey: "DIAMOND",
    purity: "18K + IGI",
    isNew: true,
  },
  {
    id: 3,
    name: "Traditional Gold Earrings",
    category: "Earrings",
    categoryKey: "EARRINGS",
    price: 32000,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    metal: "22K Gold",
    metalKey: "GOLD",
    purity: "22K / 916",
  },
  {
    id: 4,
    name: "Premium Gold Bangles",
    category: "Bangles",
    categoryKey: "BANGLES",
    price: 76000,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    metal: "22K Gold",
    metalKey: "GOLD",
    purity: "22K / 916",
  },
  {
    id: 5,
    name: "Solitaire Diamond Pendant",
    category: "Necklaces",
    categoryKey: "NECKLACES",
    price: 64000,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    metal: "Diamond",
    metalKey: "DIAMOND",
    purity: "18K + IGI",
    isNew: true,
  },
  {
    id: 6,
    name: "Royal Heritage Gold Band",
    category: "Rings",
    categoryKey: "RINGS",
    price: 29500,
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    metal: "22K Gold",
    metalKey: "GOLD",
    purity: "22K / 916",
  },
  {
    id: 7,
    name: "Bridal Diamond Drops",
    category: "Earrings",
    categoryKey: "EARRINGS",
    price: 92000,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    metal: "Diamond",
    metalKey: "DIAMOND",
    purity: "18K + IGI",
  },
  {
    id: 8,
    name: "Pavé Diamond Tennis Bracelet",
    category: "Bangles",
    categoryKey: "BANGLES",
    price: 118000,
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
    metal: "Diamond",
    metalKey: "DIAMOND",
    purity: "18K + IGI",
    isNew: true,
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function ProductsCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlMetal = (searchParams.get("metal")?.toUpperCase() || "ALL") as MetalFilter;
  const urlCategory = (searchParams.get("category")?.toUpperCase() || "ALL") as CategoryFilter;

  const activeMetal: MetalFilter =
    urlMetal === "GOLD" || urlMetal === "DIAMOND" ? urlMetal : "ALL";
  const activeCategory: CategoryFilter =
    urlCategory === "NECKLACES" ||
    urlCategory === "RINGS" ||
    urlCategory === "EARRINGS" ||
    urlCategory === "BANGLES"
      ? urlCategory
      : "ALL";

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const updateFilter = (nextMetal: MetalFilter, nextCategory: CategoryFilter) => {
    const params = new URLSearchParams();
    if (nextMetal !== "ALL") params.set("metal", nextMetal);
    if (nextCategory !== "ALL") params.set("category", nextCategory);
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = catalog.filter((item) => {
      if (activeMetal !== "ALL" && item.metalKey !== activeMetal) return false;
      if (activeCategory !== "ALL" && item.categoryKey !== activeCategory) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q) &&
        !item.metal.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "low-high") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "high-low") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "newest") {
      return [...list].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    }
    return list;
  }, [activeMetal, activeCategory, query, sortBy]);

  const heroMeta =
    activeMetal === "GOLD"
      ? {
          eyebrow: "22K BIS Hallmarked Gold",
          titleStart: "Pure Gold",
          titleAccent: "Craftsmanship.",
          desc: "Timeless 22K gold necklaces, bangles, earrings, and heirloom pieces crafted for life’s cherished moments.",
          imageSrc:
            "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1600&q=80",
          imageAlt: "22K Gold Jewellery Collection",
        }
      : activeMetal === "DIAMOND"
      ? {
          eyebrow: "IGI Certified Diamonds",
          titleStart: "Modern Diamond",
          titleAccent: "Brilliance.",
          desc: "Ethically sourced, precision-cut diamonds set in 18K gold for unforgettable radiance and elegance.",
          imageSrc: "/images/hero/hero-ring.jpg",
          imageAlt: "Certified Diamond Ring Collection",
        }
      : {
          eyebrow: "Sanma Fine Jewellery",
          titleStart: "Our Signature",
          titleAccent: "Collections.",
          desc: "Explore hallmarked gold and certified diamond designs crafted to celebrate every special occasion.",
          imageSrc:
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80",
          imageAlt: "Sanma Fine Jewellery Collections",
        };

  return (
    <div className="min-h-screen bg-[#FBF2E3]">
      <PageHero
        eyebrow={heroMeta.eyebrow}
        titleStart={heroMeta.titleStart}
        titleAccent={heroMeta.titleAccent}
        description={heroMeta.desc}
        imageSrc={heroMeta.imageSrc}
        imageAlt={heroMeta.imageAlt}
      />

      {/* Filter & Search Toolbar */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-14">
        <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-[#D6C5B3]/60 bg-[#F4E9D7]/55 p-4 sm:p-5">
          {/* Metal & Category Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { key: "ALL", label: "All Collections" },
                  { key: "GOLD", label: "22K Gold" },
                  { key: "DIAMOND", label: "Diamonds" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => updateFilter(tab.key, activeCategory)}
                  className={`rounded-full px-5 py-2 text-xs font-medium tracking-wide transition ${
                    activeMetal === tab.key
                      ? "bg-[#5A0F18] text-white shadow-sm"
                      : "border border-[#8C7A6B]/45 bg-[#FBF2E3] text-[#1A1412] hover:border-[#5A0F18] hover:text-[#5A0F18]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { key: "ALL", label: "All Categories" },
                  { key: "NECKLACES", label: "Necklaces" },
                  { key: "RINGS", label: "Rings" },
                  { key: "EARRINGS", label: "Earrings" },
                  { key: "BANGLES", label: "Bangles" },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => updateFilter(activeMetal, cat.key)}
                  className={`rounded-full px-4 py-1.5 text-xs transition ${
                    activeCategory === cat.key
                      ? "bg-[#2A1F1D] text-[#FBF2E3]"
                      : "text-[#5C4F48] hover:bg-[#FBF2E3] hover:text-[#1A1412]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Sort Row */}
          <div className="flex flex-col gap-3 border-t border-[#D6C5B3]/50 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-xs">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5C4F48]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search necklaces, rings, gold..."
                className="w-full rounded-full border border-[#8C7A6B]/45 bg-[#FBF2E3] py-2.5 pl-10 pr-4 text-sm text-[#1A1412] placeholder-[#7C6E66] outline-none transition focus:border-[#5A0F18]"
              />
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="text-xs text-[#5C4F48] sm:text-sm">
                Showing <span className="font-semibold text-[#1A1412]">{filteredProducts.length}</span>{" "}
                {filteredProducts.length === 1 ? "piece" : "pieces"}
              </p>

              <div className="flex items-center gap-2">
                <SlidersHorizontal size={15} className="text-[#5A0F18]" />
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-2 text-xs font-medium text-[#1A1412] outline-none transition focus:border-[#5A0F18] sm:text-sm"
                >
                  <option value="featured">Featured</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#D6C5B3]/60 bg-[#F4E9D7]/50 px-6 py-16 text-center">
            <Search size={32} className="mx-auto text-[#5A0F18]" />
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-2xl text-[#1A1412]">
              No matching jewellery found
            </h2>
            <p className="mt-2 text-sm text-[#5C4F48]">
              Try clearing your search or switching to All Collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                updateFilter("ALL", "ALL");
              }}
              className="mt-6 rounded-full bg-[#5A0F18] px-7 py-3 text-xs font-medium uppercase tracking-wider text-white transition hover:bg-[#430A11]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-7 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-[#D6C5B3]/60 bg-[#F4E9D7]/45 p-2.5 transition hover:border-[#C9A24B] sm:p-3.5"
              >
                <Link href={`/products/${product.id > 4 ? ((product.id - 1) % 4) + 1 : product.id}`}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#F4E9D7]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-[#5A0F18]/90 px-3 py-1 text-[9px] font-medium uppercase tracking-wider text-white backdrop-blur-sm sm:text-[10px]">
                      {product.metal}
                    </span>
                    {product.isNew && (
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-[#FBF2E3]/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#5A0F18] backdrop-blur-sm">
                        New
                      </span>
                    )}
                  </div>

                  <div className="px-1 pb-2 pt-3.5 sm:pt-4">
                    <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[#5C4F48] sm:text-xs">
                      <span>{product.category}</span>
                      <span className="hidden text-[#8C7A6B] sm:inline">{product.purity}</span>
                    </div>
                    <h2 className="mt-1.5 font-[family-name:var(--font-playfair)] text-base text-[#1A1412] transition group-hover:text-[#5A0F18] sm:mt-2 sm:text-xl">
                      {product.name}
                    </h2>
                    <div className="mt-2.5 flex items-center justify-between">
                      <p className="text-sm font-semibold text-[#5A0F18] sm:text-base">
                        {formatPrice(product.price)}
                      </p>
                      <span className="text-[11px] font-medium text-[#1A1412] transition group-hover:text-[#5A0F18]">
                        View &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}


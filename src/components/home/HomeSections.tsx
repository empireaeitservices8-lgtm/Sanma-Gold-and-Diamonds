import Image from "next/image";
import Link from "next/link";
export { HeroSection } from "./HeroSection";

const categories = [
  {
    name: "Necklaces",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    href: "/products?category=NECKLACES",
  },
  {
    name: "Rings",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    href: "/products?category=RINGS",
  },
  {
    name: "Earrings",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    href: "/products?category=EARRINGS",
  },
  {
    name: "Bangles",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    href: "/products?category=BANGLES",
  },
];

const products = [
  {
    id: 1,
    name: "Classic Gold Necklace",
    category: "22K Gold Jewellery",
    price: "₹ 85,000",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Elegant Diamond Ring",
    category: "Diamond Collection",
    price: "₹ 42,500",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Traditional Gold Earrings",
    category: "22K Gold Jewellery",
    price: "₹ 32,000",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
  },
];

export function CategorySection() {
  return (
    <section className="bg-[#FBF2E3] px-4 py-14 sm:px-5 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center sm:mb-14">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#C9A24B]" />
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
              Find Your Style
            </p>
            <span className="h-px w-8 bg-[#C9A24B]" />
          </div>
          <h2 className="text-3xl tracking-tight text-[#1A1412] sm:text-5xl">
            <span className="font-bold">Shop By</span>{" "}
            <span className="font-light text-[#5A0F18]">Category</span>
          </h2>
          <p className="mt-4 text-sm text-[#5C4F48]">
            Explore jewellery that reflects your personality.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              href={category.href}
              key={category.name}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#D6C5B3]/60 bg-[#F4E9D7]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 text-center">
                <h3 className="font-[family-name:var(--font-bodoni)] text-xl text-[#1A1412] transition group-hover:text-[#5A0F18]">
                  {category.name}
                </h3>
                <span className="mt-1.5 inline-block text-xs font-medium uppercase tracking-[0.2em] text-[#5A0F18]">
                  Explore &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SignatureProducts() {
  return (
    <section className="bg-[#F4E9D7] px-4 py-14 sm:px-5 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
                Handpicked For You
              </p>
              <span className="h-px w-10 bg-[#C9A24B]" />
            </div>
            <h2 className="text-3xl tracking-tight text-[#1A1412] sm:text-5xl">
              <span className="font-bold">Signature</span>{" "}
              <span className="font-light text-[#5A0F18]">Collection</span>
            </h2>
          </div>

          <Link
            href="/products"
            className="rounded-full border border-[#8C7A6B]/55 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#2A1F1D] transition hover:border-[#5A0F18] hover:bg-[#5A0F18] hover:text-white"
          >
            View All Products &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-2xl border border-[#D6C5B3]/60 bg-[#FBF2E3] p-3.5 transition hover:border-[#C9A24B]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#F4E9D7]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#5A0F18]/90 px-3.5 py-1 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur-sm">
                  Signature
                </span>
              </div>

              <div className="px-2 py-5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#5C4F48]">
                  {product.category}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-bodoni)] text-2xl text-[#1A1412]">
                  {product.name}
                </h3>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-base font-semibold text-[#5A0F18]">
                    {product.price}
                  </p>
                  <Link
                    href={`/products/${product.id}`}
                    className="rounded-full border border-[#8C7A6B]/50 px-4 py-2 text-xs font-medium text-[#2A1F1D] transition hover:border-[#5A0F18] hover:bg-[#5A0F18] hover:text-white"
                  >
                    Discover &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  const features = [
    {
      number: "01",
      title: "Exceptional Craftsmanship",
      description: "Thoughtfully crafted jewellery with attention to every detail.",
    },
    {
      number: "02",
      title: "Quality You Can Trust",
      description: "A commitment to quality, transparency and customer care.",
    },
    {
      number: "03",
      title: "Timeless Designs",
      description: "Beautiful pieces for everyday elegance and special occasions.",
    },
  ];

  return (
    <section className="bg-[#FBF2E3] px-4 py-14 sm:px-5 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#C9A24B]" />
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
              The Sanma Promise
            </p>
            <span className="h-px w-8 bg-[#C9A24B]" />
          </div>
          <h2 className="text-3xl tracking-tight text-[#1A1412] sm:text-5xl">
            <span className="font-bold">More Than Just</span>{" "}
            <span className="font-light text-[#5A0F18]">Jewellery</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7]/60 px-7 py-9 text-center"
            >
              <p className="font-[family-name:var(--font-bodoni)] text-4xl text-[#C9A24B]">
                {feature.number}
              </p>
              <h3 className="mt-5 font-[family-name:var(--font-bodoni)] text-2xl text-[#1A1412]">
                {feature.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#5C4F48]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PriceTransparency() {
  return (
    <section className="bg-[#5A0F18] px-5 py-16 text-center sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-3 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#C9A24B]" />
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A24B]">
            Confidence In Every Purchase
          </p>
          <span className="h-px w-8 bg-[#C9A24B]" />
        </div>
        <h2 className="mt-4 text-3xl tracking-tight text-[#FBF2E3] sm:text-4xl">
          <span className="font-bold">Beautiful Jewellery.</span>{" "}
          <span className="font-light text-[#E2BE68]">Clear Pricing.</span>
        </h2>
        <p className="mt-5 text-sm leading-7 text-[#FBF2E3]/80 sm:text-base">
          We believe buying jewellery should feel as special as wearing it.
          Our goal is to make your shopping experience clear and comfortable.
        </p>
      </div>
    </section>
  );
}

export function StoreSection() {
  return (
    <section className="bg-[#FBF2E3] px-4 py-14 sm:px-5 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7] sm:min-h-[380px]">
          <Image
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80"
            alt="Sanma jewellery showroom"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
              Visit Sanma
            </p>
            <span className="h-px w-10 bg-[#C9A24B]" />
          </div>
          <h2 className="text-3xl leading-tight tracking-tight text-[#1A1412] sm:text-5xl">
            <span className="font-bold">Experience Jewellery</span>{" "}
            <span className="font-light text-[#5A0F18]">Beyond The Ordinary</span>
          </h2>
          <p className="mt-6 text-sm leading-8 text-[#5C4F48] sm:text-base">
            Discover our collections and find a piece that makes every
            moment memorable. Our team is here to help you choose.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-[#5A0F18] px-8 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11]"
          >
            Contact Us &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

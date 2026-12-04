
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const products = [
  {
    id: "1",
    name: "Classic Gold Necklace",
    category: "Necklaces",
    price: 85000,
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80",
    metal: "Yellow Gold",
    purity: "22K / 916",
    grossWeight: "18.500 g",
    netWeight: "18.000 g",
    makingCharge: "As applicable",
    description:
      "A timeless gold necklace designed to bring elegance to your special occasions. Its refined craftsmanship makes it a beautiful addition to your jewellery collection.",
    diamond: false,
  },
  {
    id: "2",
    name: "Elegant Diamond Ring",
    category: "Rings",
    price: 42500,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    metal: "Gold with Diamond",
    purity: "18K",
    grossWeight: "4.500 g",
    netWeight: "4.000 g",
    makingCharge: "As applicable",
    description:
      "An elegant diamond ring with a refined design, perfect for celebrations and memorable occasions.",
    diamond: true,
  },
  {
    id: "3",
    name: "Traditional Gold Earrings",
    category: "Earrings",
    price: 32000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    metal: "Yellow Gold",
    purity: "22K / 916",
    grossWeight: "7.200 g",
    netWeight: "7.000 g",
    makingCharge: "As applicable",
    description:
      "Beautiful traditional gold earrings that combine classic style with everyday elegance.",
    diamond: false,
  },
  {
    id: "4",
    name: "Premium Gold Bangles",
    category: "Bangles",
    price: 76000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    metal: "Yellow Gold",
    purity: "22K / 916",
    grossWeight: "16.000 g",
    netWeight: "15.500 g",
    makingCharge: "As applicable",
    description:
      "A graceful pair of gold bangles designed to complement traditional and contemporary outfits.",
    diamond: false,
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FBF2E3]">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-[#5C4F48] sm:px-5">
        <Link href="/" className="hover:text-[#5A0F18]">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-[#5A0F18]">
          Jewellery
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-[#5A0F18]">{product.name}</span>
      </div>

      {/* Product details */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-1 sm:px-5 lg:min-h-[calc(100vh-130px)] lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12 lg:pb-10">

        {/* Product image */}
        <div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7] lg:aspect-auto lg:h-[calc(100vh-160px)] lg:max-h-[620px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-[#5A0F18]/90 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-sm">
              {product.purity}
            </span>
          </div>
        </div>

        {/* Product information */}
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
              {product.category}
            </p>
            <span className="h-px w-10 bg-[#C9A24B]" />
          </div>

          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-normal leading-tight text-[#1A1412] sm:text-4xl lg:text-[42px]">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-baseline gap-4">
            <p className="text-2xl font-semibold text-[#5A0F18] sm:text-3xl">
              {formatPrice(product.price)}
            </p>
            <span className="text-xs text-[#5C4F48]">
              Incl. hallmarking &amp; craftsmanship estimate
            </span>
          </div>

          <p className="mt-1.5 text-xs leading-5 text-[#5C4F48]">
            Demonstration price only. Final jewellery pricing depends on
            current metal rates, weight, making charges, stones and applicable taxes.
          </p>

          <div className="my-4 h-px bg-[#C9A24B]/35" />

          <h2 className="font-[family-name:var(--font-playfair)] text-lg text-[#5A0F18] sm:text-xl">
            Product Description
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#5C4F48]">
            {product.description}
          </p>

          <div className="my-4 h-px bg-[#C9A24B]/35" />

          {/* Specifications */}
          <h2 className="font-[family-name:var(--font-playfair)] text-lg text-[#5A0F18] sm:text-xl">
            Product Specifications
          </h2>

          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 border-y border-[#C9A24B]/30 py-3">
            {[
              ["Category", product.category],
              ["Metal", product.metal],
              ["Purity", product.purity],
              ["Gross Weight", product.grossWeight],
              ["Net Weight", product.netWeight],
              ["Making Charges", product.makingCharge],
              ...(product.diamond
                ? [
                    ["Diamond Details", "To be confirmed"],
                    ["Certificate", "To be confirmed"],
                  ]
                : []),
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-2 py-1.5 text-xs sm:text-sm"
              >
                <span className="text-[#5C4F48]">{label}</span>
                <span className="text-right font-semibold text-[#1A1412]">
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Action */}
          <div className="mt-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-full bg-[#5A0F18] px-6 py-3.5 text-sm font-medium text-white opacity-75"
              >
                Add to Cart — Coming Soon
              </button>

              <Link
                href="/products"
                className="block rounded-full border border-[#8C7A6B]/55 px-6 py-3.5 text-center text-sm font-medium text-[#2A1F1D] transition hover:border-[#5A0F18] hover:bg-[#5A0F18] hover:text-white"
              >
                Continue Shopping
              </Link>
            </div>

            <p className="mt-3 text-center text-xs text-[#5C4F48]">
              Interested in this design? Contact us for product and pricing details.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing information */}
      <section className="bg-[#F4E9D7] px-5 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A24B]">
            Pricing Transparency
          </p>

          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18] sm:text-4xl">
            Understand Your Jewellery Price
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#6B6360]">
            The final jewellery price is calculated using the applicable
            metal rate, net weight, making charges, stone value and applicable taxes.
            A detailed price breakdown will be available when live pricing is connected.
          </p>
        </div>
      </section>
    </main>
  );
}

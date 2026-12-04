import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";

const pillars = [
  { value: "100% BIS 916", label: "Hallmarked Gold" },
  { value: "IGI Certified", label: "Graded Diamonds" },
  { value: "Zero Hidden Fees", label: "Transparent Pricing" },
  { value: "Lifetime Care", label: "Polishing & Service" },
];

const values = [
  {
    number: "01",
    title: "Craftsmanship",
    description:
      "Every piece is shaped with precision, balancing traditional goldsmithing heritage with clean modern proportions.",
  },
  {
    number: "02",
    title: "Transparency",
    description:
      "Honest weight, certified purity, and clear making charges so every purchase feels effortless and assured.",
  },
  {
    number: "03",
    title: "Personal Connection",
    description:
      "From milestone gifts to bridal trousseaus, we tailor every consultation around your personal story.",
  },
  {
    number: "04",
    title: "Timeless Form",
    description:
      "Designs created to feel just as relevant decades from now as the day you first wear them.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#FBF2E3]">
      <PageHero
        eyebrow="The Story of Sanma"
        titleStart="Jewellery that"
        titleAccent="tells your story."
        description="Built around pure materials, quiet luxury, and lasting craftsmanship for life’s defining moments."
        imageSrc="/images/hero/hero-slide-1-hd.jpg"
        imageAlt="Sanma Gold and Diamonds heritage"
      />

      {/* Minimalist Assurance Strip */}
      <section className="border-b border-[#D6C5B3]/60 bg-[#FBF2E3] px-5 py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 sm:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.label} className="text-center">
              <p className="text-lg font-bold tracking-tight text-[#5A0F18] sm:text-2xl">
                {pillar.value}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C4F48]">
                {pillar.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Narrative */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 lg:gap-14 lg:py-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7] lg:h-[420px] lg:aspect-auto">
          <Image
            src="/images/hero/hero-ring.jpg"
            alt="Sanma Gold and Diamonds craftsmanship"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-right"
          />
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C9A24B]" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5A0F18]">
              Who We Are
            </p>
          </div>

          <h2 className="text-3xl leading-[1.12] tracking-tight text-[#1A1412] sm:text-5xl">
            <span className="font-bold">Celebrating life,</span>
            <span className="mt-1 block font-light text-[#5A0F18]">
              crafted in gold.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#5C4F48] sm:text-base">
            Sanma Gold &amp; Diamonds is a modern destination for fine jewellery
            — uniting BIS-hallmarked 22K gold and certified diamonds with an
            unhurried, transparent shopping experience.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#5C4F48] sm:text-base">
            Whether you are choosing an everyday signature or marking one of
            life&apos;s rare celebrations, every detail is thoughtfully refined
            from sketch to final polish.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-full bg-[#5A0F18] px-8 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11]"
            >
              Explore Collections &rarr;
            </Link>
            <Link
              href="/products?metal=DIAMOND"
              className="rounded-full border border-[#8C7A6B]/55 px-8 py-3.5 text-sm font-medium text-[#2A1F1D] transition hover:border-[#5A0F18] hover:text-[#5A0F18]"
            >
              View Diamonds
            </Link>
          </div>
        </div>
      </section>

      {/* Numbered Pillars — Pure Typography, Zero Icons */}
      <section className="bg-[#F4E9D7] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-10 bg-[#C9A24B]" />
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5A0F18]">
                  Our Philosophy
                </p>
              </div>
              <h2 className="text-3xl tracking-tight text-[#1A1412] sm:text-5xl">
                <span className="font-bold">The Sanma</span>{" "}
                <span className="font-light text-[#5A0F18]">Standard</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#5C4F48]">
              Four quiet principles that guide every piece we design, source,
              and present.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item) => (
              <article
                key={item.number}
                className="flex flex-col justify-between rounded-2xl border border-[#D6C5B3]/70 bg-[#FBF2E3] p-7 transition hover:border-[#C9A24B]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#D6C5B3]/60 pb-4">
                    <span className="text-xs font-semibold tracking-[0.25em] text-[#C9A24B]">
                      {item.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24B]" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#1A1412]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5C4F48]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Invitation */}
      <section className="px-5 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-3xl border border-[#D6C5B3]/70 bg-[#F4E9D7]/60 md:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-16">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C9A24B]" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5A0F18]">
                Private Viewing
              </p>
            </div>
            <h2 className="text-3xl leading-[1.12] tracking-tight text-[#1A1412] sm:text-4xl">
              <span className="font-bold">Experience Sanma</span>{" "}
              <span className="font-light text-[#5A0F18]">in person.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#5C4F48] sm:text-base">
              Visit our showroom for tailored bridal styling, custom gold
              commissions, and one-on-one diamond consultations.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-[#5A0F18] px-8 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11]"
            >
              Book a Consultation &rarr;
            </Link>
          </div>

          <div className="relative min-h-[280px] sm:min-h-[360px] md:h-full">
            <Image
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80"
              alt="Sanma showroom experience"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

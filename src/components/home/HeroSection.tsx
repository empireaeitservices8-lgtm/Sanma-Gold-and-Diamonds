"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Gem, ShieldCheck, Gift, ArrowLeft, ArrowRight } from "lucide-react";

const slides = [
  {
    src: "/images/hero/hero-slide-1-hd.jpg",
    alt: "Model wearing Sanma diamond earrings, necklace and ring",
    eyebrow: "Sanma Gold & Diamonds",
    titleBoldPrimary: "Modern",
    titleBoldAccent: "Luxury,",
    titleLight: "timeless style.",
    subtitle:
      "Premium gold and diamond jewellery crafted for every special moment.",
  },
  {
    src: "/images/hero/hero-ring.jpg",
    alt: "18k gold solitaire diamond ring on champagne silk",
    eyebrow: "Bridal & Solitaires",
    titleBoldPrimary: "Timeless",
    titleBoldAccent: "beauty,",
    titleLight: "modern elegance.",
    subtitle:
      "IGI-certified solitaires and heirloom gold rings designed to last forever.",
  },
  {
    src: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80",
    alt: "Fine gold jewellery collection",
    eyebrow: "22K Hallmarked Gold",
    titleBoldPrimary: "Crafted",
    titleBoldAccent: "in gold,",
    titleLight: "designed to shine.",
    subtitle:
      "Discover BIS-hallmarked necklaces, bangles, and everyday classics.",
  },
  {
    src: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1600&q=80",
    alt: "Sanma luxury jewellery showcase",
    eyebrow: "Everyday Grace",
    titleBoldPrimary: "Pure",
    titleBoldAccent: "brilliance,",
    titleLight: "quietly elegant.",
    subtitle:
      "Refined proportions and transparent pricing for confident gifting.",
  },
];

const trustBadges = [
  { icon: Gem, label: "Certified", sublabel: "Diamonds" },
  { icon: ShieldCheck, label: "Trusted", sublabel: "Quality" },
  { icon: Gift, label: "Elegant", sublabel: "Packaging" },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i === slides.length - 1 ? 0 : i + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = slides[activeIndex];

  const prevSlide = () =>
    setActiveIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const nextSlide = () =>
    setActiveIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <section className="relative min-h-[540px] overflow-hidden bg-[#FBF2E3] font-[family-name:var(--font-jakarta)] sm:min-h-[580px] lg:h-[calc(100vh-80px)] lg:min-h-[560px] lg:max-h-[720px]">
      {/* Sliding Background Track */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div key={slide.src} className="relative h-full w-full shrink-0">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                quality={95}
                priority={idx === 0}
                className="object-cover object-[78%_center] sm:object-right"
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FBF2E3]/92 via-[#FBF2E3]/75 to-[#FBF2E3]/45 md:bg-gradient-to-r md:from-[#FBF2E3] md:from-25% md:via-[#FBF2E3]/78 md:via-45% md:to-transparent md:to-65%" />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto flex h-full min-h-[540px] max-w-7xl items-center px-5 pb-20 pt-10 sm:min-h-[580px] sm:px-6 sm:py-14 lg:min-h-0 lg:px-8">
        <div className="w-full max-w-xl">
          <div className="mb-4 flex items-center gap-3 sm:mb-5 sm:gap-4">
            <span className="h-px w-10 bg-[#B0842D] sm:w-12" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#5A0F18] sm:text-xs">
              {current.eyebrow}
            </p>
          </div>

          <h1
            key={activeIndex}
            className="text-[40px] leading-[1.08] tracking-tight transition-opacity duration-500 sm:text-6xl lg:text-[64px]"
          >
            <span className="font-bold text-[#1A1412]">
              {current.titleBoldPrimary}{" "}
            </span>
            <span className="font-bold text-[#B0842D]">
              {current.titleBoldAccent}
            </span>
            <span className="mt-1 block font-light text-[#4E423C]">
              {current.titleLight}
            </span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-6 text-[#3A302C] sm:mt-5 sm:text-base sm:leading-7">
            {current.subtitle}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#5A0F18] px-7 py-3.5 text-center text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11] sm:px-8"
            >
              <span>Explore Collection</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </Link>

            <Link
              href="/about"
              className="rounded-full border border-[#8C7A6B]/55 bg-[#FBF2E3]/80 px-7 py-3.5 text-center text-sm font-medium text-[#2A1F1D] backdrop-blur-sm transition hover:border-[#5A0F18] hover:text-[#5A0F18] sm:px-8"
            >
              Our Story
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 grid max-w-md grid-cols-3 divide-x divide-[#D6C5B3] sm:mt-10">
            {trustBadges.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className={`flex flex-col items-center text-center ${
                    idx === 0
                      ? "pr-2 sm:pr-4"
                      : idx === 1
                      ? "px-2 sm:px-4"
                      : "pl-2 sm:pl-4"
                  }`}
                >
                  <Icon
                    size={20}
                    strokeWidth={1.5}
                    className="mb-1.5 text-[#5A0F18] sm:mb-2"
                  />
                  <span className="text-[11px] font-semibold leading-tight text-[#2A1F1D] sm:text-xs">
                    {badge.label}
                  </span>
                  <span className="text-[11px] leading-tight text-[#4E423C] sm:text-xs">
                    {badge.sublabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom-Right Carousel Controls */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="absolute bottom-4 right-4 z-10 flex items-center gap-3 sm:bottom-6 sm:right-6 sm:gap-4 lg:bottom-8 lg:right-10"
      >
        <span className="hidden rounded-full bg-black/20 px-3 py-1 text-[11px] font-medium tracking-widest text-white backdrop-blur-sm sm:inline-block">
          0{activeIndex + 1} / 0{slides.length}
        </span>

        <div className="flex items-center gap-2 rounded-full bg-black/20 px-3 py-1.5 backdrop-blur-sm">
          {slides.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-6 bg-white"
                  : "w-2 bg-white/55 hover:bg-white/85"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8C7A6B]/50 bg-[#FBF2E3]/85 text-[#2A1F1D] backdrop-blur-sm transition hover:border-[#5A0F18] hover:bg-[#5A0F18] hover:text-white"
          >
            <ArrowLeft size={15} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8C7A6B]/50 bg-[#FBF2E3]/85 text-[#2A1F1D] backdrop-blur-sm transition hover:border-[#5A0F18] hover:bg-[#5A0F18] hover:text-white"
          >
            <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
}

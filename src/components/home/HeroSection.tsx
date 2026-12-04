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
    <section className="relative flex min-h-[calc(100svh-64px)] flex-col justify-between overflow-hidden bg-[#FBF2E3] font-[family-name:var(--font-jakarta)] md:block md:min-h-[580px] lg:h-[calc(100vh-80px)] lg:min-h-[560px] lg:max-h-[720px]">
      {/* Mobile Framed Slider Card (< md) */}
      <div className="px-4 pt-3 md:hidden">
        <div className="relative h-[32svh] min-h-[200px] max-h-[260px] w-full overflow-hidden rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7] shadow-sm">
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
                  className="object-cover object-right"
                />
              </div>
            ))}
          </div>

          {/* Mobile Slide Dots & Arrows */}
          <div className="absolute bottom-2.5 left-3 right-3 z-10 flex items-center justify-between">
            <div className="flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1 backdrop-blur-sm">
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? "w-5 bg-white" : "w-1.5 bg-white/60"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF2E3]/90 text-[#2A1F1D] shadow-sm backdrop-blur-sm"
              >
                <ArrowLeft size={13} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF2E3]/90 text-[#2A1F1D] shadow-sm backdrop-blur-sm"
              >
                <ArrowRight size={13} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Full-Bleed Sliding Background Track (md+) */}
      <div className="absolute inset-0 hidden overflow-hidden md:block">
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
                className="object-cover object-right"
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FBF2E3] from-25% via-[#FBF2E3]/78 via-45% to-transparent to-65%" />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto flex flex-1 w-full max-w-7xl items-center px-4 pb-5 pt-4 sm:px-6 md:h-full md:min-h-[580px] md:py-14 lg:min-h-0 lg:px-8">
        <div className="w-full max-w-xl">
          <div className="mb-2 flex items-center gap-3 sm:mb-4 sm:gap-4">
            <span className="h-px w-8 bg-[#B0842D] sm:w-12" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5A0F18] sm:text-xs sm:tracking-[0.25em]">
              {current.eyebrow}
            </p>
          </div>

          <h1
            key={activeIndex}
            className="text-[32px] leading-[1.08] tracking-tight transition-opacity duration-500 sm:text-5xl lg:text-[64px]"
          >
            <span className="font-bold text-[#1A1412]">
              {current.titleBoldPrimary}{" "}
            </span>
            <span className="font-bold text-[#B0842D]">
              {current.titleBoldAccent}
            </span>
            <span className="mt-0.5 block font-light text-[#4E423C] sm:mt-1">
              {current.titleLight}
            </span>
          </h1>

          <p className="mt-2.5 max-w-md text-[13px] leading-5 text-[#3A302C] sm:mt-5 sm:text-base sm:leading-7">
            {current.subtitle}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#5A0F18] px-4 py-3 text-center text-xs font-medium text-white shadow-sm transition hover:bg-[#430A11] sm:gap-2 sm:px-8 sm:py-3.5 sm:text-sm"
            >
              <span>Explore Collection</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-[#8C7A6B]/55 bg-[#FBF2E3]/80 px-4 py-3 text-center text-xs font-medium text-[#2A1F1D] backdrop-blur-sm transition hover:border-[#5A0F18] hover:text-[#5A0F18] sm:px-8 sm:py-3.5 sm:text-sm"
            >
              Our Story
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-4 grid max-w-md grid-cols-3 divide-x divide-[#D6C5B3] rounded-2xl border border-[#D6C5B3]/60 bg-[#F4E9D7]/55 py-2.5 sm:mt-10 sm:rounded-none sm:border-0 sm:bg-transparent sm:py-0">
            {trustBadges.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className={`flex flex-col items-center text-center ${
                    idx === 0
                      ? "px-1 sm:pl-0 sm:pr-4"
                      : idx === 1
                      ? "px-1 sm:px-4"
                      : "px-1 sm:pl-4 sm:pr-0"
                  }`}
                >
                  <Icon
                    size={17}
                    strokeWidth={1.5}
                    className="mb-1 text-[#5A0F18] sm:mb-2 sm:h-5 sm:w-5"
                  />
                  <span className="text-[10px] font-semibold leading-tight text-[#2A1F1D] sm:text-xs">
                    {badge.label}
                  </span>
                  <span className="text-[10px] leading-tight text-[#4E423C] sm:text-xs">
                    {badge.sublabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Bottom-Right Carousel Controls (md+) */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="absolute bottom-6 right-6 z-10 hidden items-center gap-4 md:flex lg:bottom-8 lg:right-10"
      >
        <span className="rounded-full bg-black/20 px-3 py-1 text-[11px] font-medium tracking-widest text-white backdrop-blur-sm">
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

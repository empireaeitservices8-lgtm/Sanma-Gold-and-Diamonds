"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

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
    eyebrow: "Fine Craftsmanship",
    titleBoldPrimary: "Pure",
    titleBoldAccent: "brilliance,",
    titleLight: "quietly elegant.",
    subtitle:
      "Refined proportions and transparent pricing for confident gifting.",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i === slides.length - 1 ? 0 : i + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = slides[activeIndex];

  const prevSlide = () =>
    setActiveIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const nextSlide = () =>
    setActiveIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <section className="relative flex h-[74svh] min-h-[460px] max-h-[560px] items-center overflow-hidden bg-[#2D080D] font-[family-name:var(--font-jakarta)] md:h-[calc(100vh-80px)] md:min-h-[580px] md:max-h-[760px]">
      {/* Full-Bleed Sliding Background Track */}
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
                className="object-cover object-[66%_22%] sm:object-right"
              />
            </div>
          ))}
        </div>
        {/* Deep Burgundy Editorial Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240509]/92 via-[#380A11]/68 to-[#240509]/45 md:bg-gradient-to-r md:from-[#240509]/92 md:via-[#380A11]/72 md:to-[#240509]/25" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-5 pb-14 pt-6 sm:px-6 md:pb-20 md:pt-10 lg:px-8">
        <div className="max-w-xl">
          <div className="mb-4 flex items-center gap-3 sm:mb-5 sm:gap-4">
            <span className="h-px w-8 bg-[#E2BE68] sm:w-10" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E2BE68] sm:text-xs">
              {current.eyebrow}
            </p>
          </div>

          <h1
            key={activeIndex}
            className="text-[38px] leading-[1.1] tracking-tight transition-opacity duration-500 sm:text-6xl lg:text-[66px]"
          >
            <span className="font-bold text-white">
              {current.titleBoldPrimary}{" "}
            </span>
            <span className="font-bold text-[#E2BE68]">
              {current.titleBoldAccent}
            </span>
            <span className="mt-1 block font-light text-white/90">
              {current.titleLight}
            </span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-base sm:leading-7">
            {current.subtitle}
          </p>

          {/* Signature Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9 sm:gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#E6C574] to-[#CFA449] py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2A080D] shadow-md transition hover:brightness-105 sm:py-2.5 sm:pl-7 sm:pr-2.5"
            >
              <span>Explore Collection</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3A0A11] text-white transition-transform duration-200 group-hover:translate-x-0.5 sm:h-9 sm:w-9">
                <ArrowRight size={15} strokeWidth={2} />
              </span>
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition hover:border-[#E2BE68] hover:bg-white/10 sm:py-4 sm:px-8"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom-Right Controls: Pause/Play + Prev + Next */}
      <div className="absolute bottom-5 right-5 z-10 flex items-center gap-2.5 sm:bottom-8 sm:right-8">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition hover:border-[#E2BE68] hover:bg-black/45"
        >
          {isPaused ? (
            <Play size={15} strokeWidth={1.75} />
          ) : (
            <Pause size={15} strokeWidth={1.75} />
          )}
        </button>

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition hover:border-[#E2BE68] hover:bg-black/45"
        >
          <ChevronLeft size={16} strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition hover:border-[#E2BE68] hover:bg-black/45"
        >
          <ChevronRight size={16} strokeWidth={1.75} />
        </button>
      </div>
    </section>
  );
}

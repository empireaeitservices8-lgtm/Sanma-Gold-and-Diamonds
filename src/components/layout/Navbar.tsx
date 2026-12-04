"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  UserRound,
} from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  {
    href: "/products",
    label: "Collections",
    match: (p: string, m: string) => p.startsWith("/products") && !m,
  },
  {
    href: "/products?metal=GOLD",
    label: "Gold",
    match: (p: string, m: string) => p.startsWith("/products") && m === "GOLD",
  },
  {
    href: "/products?metal=DIAMOND",
    label: "Diamonds",
    match: (p: string, m: string) => p.startsWith("/products") && m === "DIAMOND",
  },
  {
    href: "/about",
    label: "Our Story",
    match: (p: string) => p === "/about",
  },
  {
    href: "/contact",
    label: "Contact",
    match: (p: string) => p === "/contact",
  },
];

function NavbarInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeMetal = (searchParams.get("metal") || "").toUpperCase();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    setMobileOpen(false);
    const trimmed = searchQuery.trim();
    router.push(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D6C5B3]/60 bg-[#FBF2E3]/95 shadow-sm backdrop-blur-md"
          : "bg-[#FBF2E3]/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center lg:border-r lg:border-[#D6C5B3]/70 lg:pr-6"
        >
          <Image
            src="/images/logo.png"
            alt="Sanma Gold and Diamonds"
            width={180}
            height={48}
            className="h-9 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.02] sm:h-10"
            priority
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#2A1F1D] lg:flex xl:gap-8">
          {navLinks.map((item) => {
            const isActive = item.match(pathname, activeMetal);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 transition-colors ${
                  isActive
                    ? "text-[#5A0F18]"
                    : "text-[#2A1F1D] hover:text-[#5A0F18]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#5A0F18] transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-1.5 text-[#2A1F1D] sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search products"
            aria-expanded={searchOpen}
            className="hidden rounded-full p-2 transition hover:bg-[#F4E9D7] hover:text-[#5A0F18] sm:inline-flex"
          >
            <Search size={19} strokeWidth={1.75} />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="rounded-full p-2 transition hover:bg-[#F4E9D7] hover:text-[#5A0F18]"
          >
            <Heart size={19} strokeWidth={1.75} />
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping bag"
            className="relative rounded-full p-2 transition hover:bg-[#F4E9D7] hover:text-[#5A0F18]"
          >
            <ShoppingBag size={19} strokeWidth={1.75} />
          </Link>

          <Link
            href="/login"
            aria-label="Account"
            className="hidden rounded-full p-2 transition hover:bg-[#F4E9D7] hover:text-[#5A0F18] sm:inline-flex"
          >
            <UserRound size={19} strokeWidth={1.75} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="rounded-full p-2 transition hover:bg-[#F4E9D7] hover:text-[#5A0F18] lg:hidden"
          >
            {mobileOpen ? (
              <X size={21} strokeWidth={1.75} />
            ) : (
              <Menu size={21} strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Desktop Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#D6C5B3]/60 bg-[#F4E9D7]/95 px-5 py-3 backdrop-blur-md">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-2xl items-center gap-3"
          >
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5C4F48]"
              />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gold necklaces, diamond rings, bangles..."
                className="w-full rounded-full border border-[#8C7A6B]/45 bg-[#FBF2E3] py-2.5 pl-10 pr-4 text-sm text-[#1A1412] placeholder-[#7C6E66] outline-none focus:border-[#5A0F18]"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#5A0F18] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-white transition hover:bg-[#430A11]"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="rounded-full p-2 text-[#5C4F48] transition hover:bg-[#FBF2E3] hover:text-[#1A1412]"
            >
              <X size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D6C5B3]/60 bg-[#FBF2E3] px-5 py-5 shadow-md lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive = item.match(pathname, activeMetal);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#F4E9D7] text-[#5A0F18]"
                      : "text-[#2A1F1D] hover:bg-[#F4E9D7]/70 hover:text-[#5A0F18]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center gap-3 border-t border-[#D6C5B3]/50 pt-4">
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#8C7A6B]/50 py-2.5 text-xs font-medium text-[#2A1F1D] transition hover:border-[#5A0F18] hover:text-[#5A0F18]"
            >
              <Search size={15} /> Search
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5A0F18] py-2.5 text-xs font-medium text-white transition hover:bg-[#430A11]"
            >
              <UserRound size={15} /> Account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 h-16 bg-[#FBF2E3]/95 backdrop-blur-md sm:h-20" />
      }
    >
      <NavbarInner />
    </Suspense>
  );
}

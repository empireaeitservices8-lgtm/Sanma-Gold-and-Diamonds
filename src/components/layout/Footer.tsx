import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#C9A24B]/45 bg-[#EBD9BE] text-[#2A1F1D]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-block">
            <Image
              src="/images/logo.png"
              alt="Sanma Gold and Diamonds"
              width={180}
              height={48}
              className="h-11 w-auto object-contain mix-blend-multiply"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#5C4F48]">
            Discover timeless elegance through hallmarked gold and certified
            diamond jewellery crafted for life&apos;s precious moments.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8C7A6B]/45 bg-[#FBF2E3] text-[#5A0F18] transition hover:border-[#5A0F18] hover:bg-[#5A0F18] hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </Link>
            <Link
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8C7A6B]/45 bg-[#FBF2E3] text-[#5A0F18] transition hover:border-[#5A0F18] hover:bg-[#5A0F18] hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
            Quick Links
          </h3>
          <div className="mt-5 flex flex-col gap-3.5 text-sm text-[#5C4F48]">
            <Link href="/" className="transition hover:text-[#5A0F18]">
              Home
            </Link>
            <Link href="/products" className="transition hover:text-[#5A0F18]">
              Collections
            </Link>
            <Link
              href="/products?metal=GOLD"
              className="transition hover:text-[#5A0F18]"
            >
              22K Gold
            </Link>
            <Link
              href="/products?metal=DIAMOND"
              className="transition hover:text-[#5A0F18]"
            >
              Diamonds
            </Link>
            <Link href="/about" className="transition hover:text-[#5A0F18]">
              Our Story
            </Link>
            <Link href="/contact" className="transition hover:text-[#5A0F18]">
              Contact
            </Link>
          </div>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
            Customer Care
          </h3>
          <div className="mt-5 flex flex-col gap-3.5 text-sm text-[#5C4F48]">
            <Link href="/account" className="transition hover:text-[#5A0F18]">
              My Account
            </Link>
            <Link href="/wishlist" className="transition hover:text-[#5A0F18]">
              Wishlist
            </Link>
            <Link href="/cart" className="transition hover:text-[#5A0F18]">
              Shopping Bag
            </Link>
            <Link href="/checkout" className="transition hover:text-[#5A0F18]">
              Checkout
            </Link>
          </div>
        </div>

        {/* Get In Touch */}
        <div>
          <h3 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
            Get In Touch
          </h3>
          <div className="mt-5 flex flex-col gap-4 text-sm text-[#5C4F48]">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FBF2E3] text-[#5A0F18]">
                <MapPin size={15} />
              </span>
              <span>Visit our showroom for a personal jewellery experience.</span>
            </div>
            <Link
              href="/contact"
              className="flex items-center gap-3 transition hover:text-[#5A0F18]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FBF2E3] text-[#5A0F18]">
                <Phone size={15} />
              </span>
              <span>+91 98765 43210</span>
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-3 transition hover:text-[#5A0F18]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FBF2E3] text-[#5A0F18]">
                <Mail size={15} />
              </span>
              <span>hello@sanmagold.com</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#5A0F18] px-5 py-4 text-xs text-[#FBF2E3]/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p>&copy; 2026 Sanma Gold &amp; Diamonds. All rights reserved.</p>
          <p className="text-[#C9A24B]">
            100% BIS Hallmarked Gold &middot; IGI Certified Diamonds
          </p>
        </div>
      </div>
    </footer>
  );
}

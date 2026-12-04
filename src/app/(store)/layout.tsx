import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Sanma Gold & Diamonds",
  description: "Discover timeless gold and diamond jewellery.",
};

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      style={
        {
          "--font-playfair": "var(--font-jakarta)",
        } as React.CSSProperties
      }
      className="min-h-screen bg-[#FBF2E3] font-[family-name:var(--font-jakarta)] text-[#1A1412] antialiased"
    >
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

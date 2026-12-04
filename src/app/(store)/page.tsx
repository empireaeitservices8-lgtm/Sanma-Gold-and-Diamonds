
import {
  HeroSection,
  CategorySection,
  SignatureProducts,
  TrustSection,
  PriceTransparency,
  StoreSection,
} from "@/components/home/HomeSections";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <SignatureProducts />
      <TrustSection />
      <PriceTransparency />
      <StoreSection />
    </>
  );
}
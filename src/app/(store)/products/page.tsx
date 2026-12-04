import { Suspense } from "react";
import ProductsCatalog from "@/components/products/ProductsCatalog";

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FBF2E3] px-5 py-24 text-center text-sm text-[#5C4F48]">
          Loading Sanma collections...
        </div>
      }
    >
      <ProductsCatalog />
    </Suspense>
  );
}

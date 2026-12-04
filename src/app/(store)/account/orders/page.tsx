
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  CalendarDays,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";

const orders = [
  {
    id: "SANMA-2026-001",
    date: "28 November 2026",
    product: "Classic Gold Necklace",
    amount: 85000,
    status: "Delivered",
    payment: "Paid",
    image: "ðŸ’Ž",
  },
  {
    id: "SANMA-2026-002",
    date: "25 November 2026",
    product: "Elegant Diamond Ring",
    amount: 42500,
    status: "Processing",
    payment: "Paid",
    image: "ðŸ’",
  },
  {
    id: "SANMA-2026-003",
    date: "18 November 2026",
    product: "Traditional Gold Earrings",
    amount: 32000,
    status: "Shipped",
    payment: "Paid",
    image: "âœ¨",
  },
];

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-[#FBF2E3] px-4 py-12">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/account"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#6B6360] hover:text-[#5A0F18]"
        >
          <ArrowLeft size={16} />
          Back to My Account
        </Link>

        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
            My Account
          </p>

          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-4xl text-[#5A0F18]">
            My Orders
          </h1>

          <p className="mt-3 text-sm text-[#6B6360]">
            View your purchases and track your jewellery orders.
          </p>
        </div>

        {/* Order Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="border border-[#E2E8F0] bg-white p-5">
            <Package className="mb-3 text-[#C9A24B]" size={22} />
            <p className="text-sm text-[#6B6360]">Total Orders</p>
            <h2 className="mt-1 text-2xl font-semibold text-[#5A0F18]">
              {orders.length}
            </h2>
          </div>

          <div className="border border-[#E2E8F0] bg-white p-5">
            <ShoppingBag className="mb-3 text-[#C9A24B]" size={22} />
            <p className="text-sm text-[#6B6360]">Delivered</p>
            <h2 className="mt-1 text-2xl font-semibold text-[#5A0F18]">
              {orders.filter((order) => order.status === "Delivered").length}
            </h2>
          </div>

          <div className="border border-[#E2E8F0] bg-white p-5">
            <CalendarDays className="mb-3 text-[#C9A24B]" size={22} />
            <p className="text-sm text-[#6B6360]">In Progress</p>
            <h2 className="mt-1 text-2xl font-semibold text-[#5A0F18]">
              {orders.filter((order) => order.status !== "Delivered").length}
            </h2>
          </div>
        </div>

        {/* Orders List */}
        <section>
          <h2 className="mb-5 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
            Recent Orders
          </h2>

          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-[#E2E8F0] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <p className="text-xs text-[#6B6360]">Order ID</p>
                    <p className="mt-1 text-sm font-semibold text-[#5A0F18]">
                      {order.id}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#6B6360]">Order Date</p>
                    <p className="mt-1 text-sm text-[#1E1A1A]">
                      {order.date}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1.5 text-xs font-semibold ${
                      order.status === "Delivered"
                        ? "bg-green-50 text-green-700"
                        : order.status === "Shipped"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-5 pt-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center bg-[#F4E9D7] text-3xl">
                      {order.image}
                    </div>

                    <div>
                      <h3 className="font-medium text-[#5A0F18]">
                        {order.product}
                      </h3>
                      <p className="mt-1 text-xs text-[#6B6360]">
                        Payment: {order.payment}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-[#1E1A1A]">
                        â‚¹{order.amount.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/account/orders/${order.id}`}
                    className="inline-flex items-center gap-2 border border-[#C9A24B] px-4 py-2.5 text-sm font-medium text-[#5A0F18] transition hover:bg-[#F4E9D7]"
                  >
                    View Details
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-block rounded-full bg-[#5A0F18] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#430A11]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

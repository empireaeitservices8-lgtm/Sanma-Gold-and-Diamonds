
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  CheckCircle2,
  Clock3,
} from "lucide-react";

const orders = [
  {
    id: "SANMA-2026-001",
    date: "28 November 2026",
    product: "Classic Gold Necklace",
    amount: 85000,
    status: "Delivered",
    payment: "Online Payment",
    paymentStatus: "Paid",
    quantity: 1,
    address: {
      name: "Customer Name",
      phone: "+91 98765 43210",
      street: "123 Sample Street",
      city: "Kochi",
      state: "Kerala",
      pincode: "682001",
    },
  },
  {
    id: "SANMA-2026-002",
    date: "25 November 2026",
    product: "Elegant Diamond Ring",
    amount: 42500,
    status: "Processing",
    payment: "Online Payment",
    paymentStatus: "Paid",
    quantity: 1,
    address: {
      name: "Customer Name",
      phone: "+91 98765 43210",
      street: "123 Sample Street",
      city: "Kochi",
      state: "Kerala",
      pincode: "682001",
    },
  },
  {
    id: "SANMA-2026-003",
    date: "18 November 2026",
    product: "Traditional Gold Earrings",
    amount: 32000,
    status: "Shipped",
    payment: "Online Payment",
    paymentStatus: "Paid",
    quantity: 1,
    address: {
      name: "Customer Name",
      phone: "+91 98765 43210",
      street: "123 Sample Street",
      city: "Kochi",
      state: "Kerala",
      pincode: "682001",
    },
  },
];

const steps = ["Order Placed", "Processing", "Shipped", "Delivered"];

export default async function OrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = orders.find((item) => item.id === id);

  if (!order) notFound();

  const currentStep = steps.indexOf(order.status);

  return (
    <div className="min-h-screen bg-[#FBF2E3] px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/account/orders"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#6B6360] hover:text-[#5A0F18]"
        >
          <ArrowLeft size={16} />
          Back to Orders
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
              Order Information
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18] sm:text-4xl">
              Order Details
            </h1>
            <p className="mt-2 text-sm text-[#6B6360]">
              Order ID: {order.id}
            </p>
          </div>

          <span className="bg-[#F4E9D7] px-4 py-2 text-sm font-semibold text-[#5A0F18]">
            {order.status}
          </span>
        </div>

        {/* Order Tracking */}
        <section className="mb-7 border border-[#E2E8F0] bg-white p-6 sm:p-8">
          <h2 className="mb-7 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
            Order Tracking
          </h2>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {steps.map((step, index) => {
              const completed = index <= currentStep;

              return (
                <div key={step} className="relative">
                  <div className="flex items-center gap-2">
                    {completed ? (
                      <CheckCircle2 className="shrink-0 text-[#C9A24B]" size={22} />
                    ) : (
                      <Clock3 className="shrink-0 text-[#B9B0A6]" size={22} />
                    )}
                    <span
                      className={`text-xs font-medium sm:text-sm ${
                        completed ? "text-[#5A0F18]" : "text-[#9A918B]"
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                  <div
                    className={`mt-3 h-1 w-full ${
                      completed ? "bg-[#C9A24B]" : "bg-[#E2E8F0]"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-7">
            {/* Product */}
            <section className="border border-[#E2E8F0] bg-white p-6">
              <h2 className="mb-5 font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
                Ordered Product
              </h2>

              <div className="flex items-center gap-4">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-[#F4E9D7] text-4xl">
                  💎
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-[#1E1A1A]">
                    {order.product}
                  </h3>
                  <p className="mt-2 text-sm text-[#6B6360]">
                    Quantity: {order.quantity}
                  </p>
                  <p className="mt-2 font-semibold text-[#5A0F18]">
                    ₹{order.amount.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </section>

            {/* Address */}
            <section className="border border-[#E2E8F0] bg-white p-6">
              <div className="mb-5 flex items-center gap-2">
                <MapPin size={20} className="text-[#C9A24B]" />
                <h2 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
                  Delivery Address
                </h2>
              </div>

              <p className="font-semibold text-[#1E1A1A]">
                {order.address.name}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6B6360]">
                {order.address.street}<br />
                {order.address.city}, {order.address.state} - {order.address.pincode}
              </p>
              <p className="mt-2 text-sm text-[#6B6360]">
                Phone: {order.address.phone}
              </p>
            </section>
          </div>

          <div className="space-y-7">
            {/* Payment */}
            <section className="border border-[#E2E8F0] bg-white p-6">
              <div className="mb-5 flex items-center gap-2">
                <CreditCard size={20} className="text-[#C9A24B]" />
                <h2 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
                  Payment Details
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-[#6B6360]">Order Date</span>
                  <span className="text-right text-[#1E1A1A]">{order.date}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6B6360]">Payment Method</span>
                  <span className="text-right text-[#1E1A1A]">{order.payment}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6B6360]">Payment Status</span>
                  <span className="font-semibold text-green-700">{order.paymentStatus}</span>
                </div>
                <div className="border-t border-[#E2E8F0] pt-4">
                  <div className="flex justify-between font-semibold text-[#5A0F18]">
                    <span>Total Amount</span>
                    <span>₹{order.amount.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>
            </section>

            <Link
              href="/products"
              className="block rounded-full bg-[#5A0F18] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#430A11]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

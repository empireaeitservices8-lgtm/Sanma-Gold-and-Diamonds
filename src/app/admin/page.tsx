
import Link from "next/link";
import {
  IndianRupee,
  ShoppingBag,
  Users,
  Package,
  ArrowUpRight,
  Clock,
  CircleCheck,
  Truck,
  Plus,
  Eye,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "₹8,45,000",
    change: "+12.5%",
    icon: IndianRupee,
  },
  {
    title: "Total Orders",
    value: "128",
    change: "+8.2%",
    icon: ShoppingBag,
  },
  {
    title: "Customers",
    value: "96",
    change: "+5.4%",
    icon: Users,
  },
  {
    title: "Products",
    value: "245",
    change: "Active",
    icon: Package,
  },
];

const recentOrders = [
  {
    id: "SANMA-2026-001",
    customer: "Ananya Menon",
    product: "Classic Gold Necklace",
    amount: "₹85,000",
    status: "Delivered",
  },
  {
    id: "SANMA-2026-002",
    customer: "Rahul Nair",
    product: "Diamond Ring",
    amount: "₹42,500",
    status: "Processing",
  },
  {
    id: "SANMA-2026-003",
    customer: "Meera Thomas",
    product: "Gold Earrings",
    amount: "₹32,000",
    status: "Shipped",
  },
  {
    id: "SANMA-2026-004",
    customer: "Arjun Kumar",
    product: "Gold Bangles",
    amount: "₹76,000",
    status: "Pending",
  },
];

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
            Store Overview
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18] sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-[#6B6360]">
            Welcome back. Here is your store activity overview.
          </p>
        </div>

        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 bg-[#D91E2A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5A0F18]"
        >
          <Plus size={17} />
          Add Product
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="border border-[#E2E8F0] bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center bg-[#F1E9DA] text-[#5A0F18]">
                  <Icon size={21} />
                </div>
                <span className="text-xs font-semibold text-green-700">
                  {stat.change}
                </span>
              </div>
              <p className="mt-5 text-sm text-[#6B6360]">{stat.title}</p>
              <h2 className="mt-1 text-2xl font-semibold text-[#5A0F18]">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Order Status */}
      <section>
        <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
          Order Status
        </h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-4 border border-[#E2E8F0] bg-white p-5">
            <Clock className="text-amber-600" size={25} />
            <div>
              <p className="text-sm text-[#6B6360]">Pending Orders</p>
              <p className="text-xl font-semibold text-[#5A0F18]">12</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border border-[#E2E8F0] bg-white p-5">
            <Truck className="text-blue-600" size={25} />
            <div>
              <p className="text-sm text-[#6B6360]">Shipped Orders</p>
              <p className="text-xl font-semibold text-[#5A0F18]">18</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border border-[#E2E8F0] bg-white p-5">
            <CircleCheck className="text-green-600" size={25} />
            <div>
              <p className="text-sm text-[#6B6360]">Completed Orders</p>
              <p className="text-xl font-semibold text-[#5A0F18]">98</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Orders */}
      <section className="border border-[#E2E8F0] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] p-5 sm:p-6">
          <div>
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              Recent Orders
            </h2>
            <p className="mt-1 text-xs text-[#6B6360]">
              Latest customer purchases
            </p>
          </div>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D91E2A] hover:underline"
          >
            View All
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-[#FAF6EE] text-xs uppercase tracking-wider text-[#6B6360]">
              <tr>
                <th className="px-6 py-4 font-medium">Order ID</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-t border-[#E2E8F0]">
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-[#5A0F18]">
                    {order.id}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-[#1E1A1A]">
                    {order.customer}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-[#6B6360]">
                    {order.product}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-[#1E1A1A]">
                    {order.amount}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="bg-[#F1E9DA] px-3 py-1.5 text-xs font-medium text-[#5A0F18]">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
          Quick Actions
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/admin/products"
            className="flex items-center justify-between border border-[#E2E8F0] bg-white p-5 transition hover:border-[#C9A24B]"
          >
            <span className="text-sm font-medium text-[#5A0F18]">
              Manage Products
            </span>
            <Package size={19} className="text-[#C9A24B]" />
          </Link>

          <Link
            href="/admin/orders"
            className="flex items-center justify-between border border-[#E2E8F0] bg-white p-5 transition hover:border-[#C9A24B]"
          >
            <span className="text-sm font-medium text-[#5A0F18]">
              Manage Orders
            </span>
            <ShoppingBag size={19} className="text-[#C9A24B]" />
          </Link>

          <Link
            href="/admin/customers"
            className="flex items-center justify-between border border-[#E2E8F0] bg-white p-5 transition hover:border-[#C9A24B]"
          >
            <span className="text-sm font-medium text-[#5A0F18]">
              View Customers
            </span>
            <Eye size={19} className="text-[#C9A24B]" />
          </Link>
        </div>
      </section>
    </div>
  );
}

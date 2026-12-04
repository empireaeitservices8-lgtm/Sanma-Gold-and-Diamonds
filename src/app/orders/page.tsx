
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  X,
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle,
} from "lucide-react";

type Order = {
  id: string;
  customer: string;
  email: string;
  product: string;
  date: string;
  amount: number;
  payment: string;
  status: string;
};

const initialOrders: Order[] = [
  {
    id: "SANMA-2026-001",
    customer: "Ananya Menon",
    email: "ananya@example.com",
    product: "Classic Gold Necklace",
    date: "28 Nov 2026",
    amount: 85000,
    payment: "Paid",
    status: "Delivered",
  },
  {
    id: "SANMA-2026-002",
    customer: "Rahul Nair",
    email: "rahul@example.com",
    product: "Elegant Diamond Ring",
    date: "27 Nov 2026",
    amount: 42500,
    payment: "Paid",
    status: "Processing",
  },
  {
    id: "SANMA-2026-003",
    customer: "Meera Thomas",
    email: "meera@example.com",
    product: "Traditional Gold Earrings",
    date: "26 Nov 2026",
    amount: 32000,
    payment: "Paid",
    status: "Shipped",
  },
  {
    id: "SANMA-2026-004",
    customer: "Arjun Kumar",
    email: "arjun@example.com",
    product: "Premium Gold Bangles",
    date: "25 Nov 2026",
    amount: 76000,
    payment: "Pending",
    status: "Pending",
  },
  {
    id: "SANMA-2026-005",
    customer: "Diya Joseph",
    email: "diya@example.com",
    product: "Diamond Pendant",
    date: "24 Nov 2026",
    amount: 56000,
    payment: "Paid",
    status: "Cancelled",
  },
];

const statusOptions = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.product.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filter === "All" || order.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, filter]);

  function updateStatus(id: string, status: string) {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );

    setSelectedOrder((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  }

  function statusStyle(status: string) {
    switch (status) {
      case "Delivered":
        return "bg-green-50 text-green-700";
      case "Shipped":
        return "bg-blue-50 text-blue-700";
      case "Processing":
        return "bg-amber-50 text-amber-700";
      case "Cancelled":
        return "bg-red-50 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A24B]">
          Sales Management
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18] sm:text-4xl">
          Orders
        </h1>
        <p className="mt-2 text-sm text-[#6B6360]">
          Manage customer purchases and order fulfilment.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Orders",
            value: orders.length,
            icon: ShoppingBag,
          },
          {
            title: "Pending",
            value: orders.filter((o) => o.status === "Pending").length,
            icon: Clock,
          },
          {
            title: "Shipped",
            value: orders.filter((o) => o.status === "Shipped").length,
            icon: Truck,
          },
          {
            title: "Delivered",
            value: orders.filter((o) => o.status === "Delivered").length,
            icon: CheckCircle,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="border border-[#E2E8F0] bg-white p-5">
              <Icon size={22} className="text-[#C9A24B]" />
              <p className="mt-3 text-sm text-[#6B6360]">{item.title}</p>
              <p className="mt-1 text-2xl font-semibold text-[#5A0F18]">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <section className="border border-[#E2E8F0] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E2E8F0] p-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
            All Orders
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 border border-[#E2E8F0] px-3">
              <Search size={17} className="text-[#9A918B]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order or customer"
                className="w-full py-2.5 text-sm outline-none sm:w-52"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All Statuses</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-[#FAF6EE] text-xs uppercase tracking-wider text-[#6B6360]">
              <tr>
                <th className="px-5 py-4 font-medium">Order ID</th>
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Product</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Amount</th>
                <th className="px-5 py-4 font-medium">Payment</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-t border-[#E2E8F0]">
                  <td className="whitespace-nowrap px-5 py-5 font-semibold text-[#5A0F18]">
                    {order.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-5">
                    <p className="font-medium text-[#1E1A1A]">{order.customer}</p>
                    <p className="mt-1 text-xs text-[#6B6360]">{order.email}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-5 text-[#6B6360]">
                    {order.product}
                  </td>
                  <td className="whitespace-nowrap px-5 py-5 text-[#6B6360]">
                    {order.date}
                  </td>
                  <td className="whitespace-nowrap px-5 py-5 font-medium">
                    ₹{order.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-5 text-[#6B6360]">
                    {order.payment}
                  </td>
                  <td className="px-5 py-5">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      aria-label={`Update status for ${order.id}`}
                      className={`border-0 px-2 py-2 text-xs font-semibold outline-none ${statusStyle(order.status)}`}
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-5">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      aria-label={`View ${order.id}`}
                      className="text-[#5A0F18] hover:text-[#D91E2A]"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-[#6B6360]">
                    No orders match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#E2E8F0] px-5 py-4 text-xs text-[#6B6360]">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
      </section>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto bg-white p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#C9A24B]">
                  Order Information
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
                  {selectedOrder.id}
                </h2>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="text-[#6B6360] hover:text-[#D91E2A]"
              >
                <X size={22} />
              </button>
            </div>

            <div className="mt-7 space-y-5 text-sm">
              <Detail label="Customer" value={selectedOrder.customer} />
              <Detail label="Email" value={selectedOrder.email} />
              <Detail label="Product" value={selectedOrder.product} />
              <Detail label="Order Date" value={selectedOrder.date} />
              <Detail
                label="Total Amount"
                value={`₹${selectedOrder.amount.toLocaleString("en-IN")}`}
              />
              <Detail label="Payment" value={selectedOrder.payment} />

              <div>
                <label className="mb-2 block font-medium text-[#5A0F18]">
                  Update Order Status
                </label>
                <select
                  value={selectedOrder.status}
                  onChange={(e) =>
                    updateStatus(selectedOrder.id, e.target.value)
                  }
                  className="w-full border border-[#E2E8F0] bg-[#FAF6EE] px-4 py-3 outline-none"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-8 w-full bg-[#D91E2A] py-3 text-sm font-semibold text-white hover:bg-[#5A0F18]"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[#E2E8F0] pb-3">
      <span className="text-[#6B6360]">{label}</span>
      <span className="text-right font-medium text-[#1E1A1A]">{value}</span>
    </div>
  );
}

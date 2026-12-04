
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderOpen,
  ShoppingCart,
  Users,
  Boxes,
  Coins,
  MessageSquare,
  BarChart3,
  Settings,
  UserRound,
  Menu,
  X,
  LogOut,
  Gem,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
      { label: "Products", href: "/admin/products", icon: Package },
      { label: "Categories", href: "/admin/categories", icon: FolderOpen },
      { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
      { label: "Customers", href: "/admin/customers", icon: Users },
    ],
  },
  {
    title: "INVENTORY & STORE",
    items: [
      { label: "Inventory", href: "/admin/inventory", icon: Boxes },
      { label: "Gold Rates", href: "/admin/gold-rates", icon: Coins },
      { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquare },
    ],
  },
  {
    title: "ANALYTICS & SETTINGS",
    items: [
      { label: "Reports", href: "/admin/reports", icon: BarChart3 },
      { label: "Settings", href: "/admin/settings", icon: Settings },
      { label: "Admin Profile", href: "/admin/profile", icon: UserRound },
    ],
  },
];

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  function logout() {
    // Demo logout only. Replace with Auth.js signOut when authentication is connected.
    router.push("/admin/login");
  }

  if (isLoginPage) {
    return <>{children}</>;
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-[#5A0F18] text-white">
      {/* Brand */}
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
        <Link
          href="/admin"
          className="flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24B] bg-white">
            <Gem size={21} className="text-[#D91E2A]" />
          </div>
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-lg font-semibold tracking-wide">
              SANMA
            </p>
            <p className="text-[9px] tracking-[2px] text-[#E8D5A8]">
              GOLD & DIAMONDS
            </p>
          </div>
        </Link>

        <button
          onClick={() => setMobileOpen(false)}
          className="rounded p-2 hover:bg-white/10 lg:hidden"
          aria-label="Close sidebar"
        >
          <X size={21} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.5px] text-[#D9B96F]">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`group flex min-h-11 items-center justify-between px-3 py-2.5 text-sm transition ${
                      active
                        ? "bg-[#D91E2A] text-white"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} />
                      {item.label}
                    </span>
                    {active && <ChevronRight size={16} />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Admin info and logout */}
      <div className="border-t border-white/10 p-4">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1E9DA] text-[#5A0F18]">
            <UserRound size={20} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">Administrator</p>
            <p className="text-xs text-white/60">Super Admin</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex min-h-11 w-full items-center gap-3 px-3 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF6EE]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        {sidebar}
      </aside>

      {/* Mobile header */}
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E6D8C4] bg-white px-4 lg:hidden">
        <Link href="/admin" className="flex items-center gap-2">
          <Gem size={23} className="text-[#D91E2A]" />
          <span className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#5A0F18]">
            SANMA ADMIN
          </span>
        </Link>

        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-10 w-10 items-center justify-center text-[#5A0F18]"
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu overlay"
          />
          <aside className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] shadow-xl">
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="min-h-screen lg:ml-64">
        {children}
      </main>
    </div>
  );
}

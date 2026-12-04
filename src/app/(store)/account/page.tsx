
import Link from "next/link";
import {
  UserRound,
  Package,
  MapPin,
  Heart,
  Settings,
  ArrowRight,
  Clock3,
} from "lucide-react";

const accountLinks = [
  {
    title: "My Profile",
    description: "View and update your personal information.",
    href: "/account/profile",
    icon: UserRound,
  },
  {
    title: "My Orders",
    description: "Track and review your jewellery orders.",
    href: "/account/orders",
    icon: Package,
  },
  {
    title: "Saved Addresses",
    description: "Manage your delivery addresses.",
    href: "/account/addresses",
    icon: MapPin,
  },
  {
    title: "My Wishlist",
    description: "Explore your saved favourite designs.",
    href: "/wishlist",
    icon: Heart,
  },
  {
    title: "Account Settings",
    description: "Manage your account preferences.",
    href: "/account/settings",
    icon: Settings,
  },
];

export default function AccountPage() {
  return (
    <main className="min-h-screen bg-[#FBF2E3]">
      <section className="bg-[#5A0F18] px-5 py-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A24B]">
            Customer Centre
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl text-[#FAF6EE] sm:text-5xl">
            My Account
          </h1>
          <p className="mt-4 text-sm text-white/70">
            Manage your profile, orders and saved jewellery.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="border border-[#C9A24B]/40 bg-white p-6">
            <UserRound size={25} className="text-[#C9A24B]" />
            <p className="mt-5 text-xs uppercase tracking-wider text-[#6B6360]">
              Customer
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              Welcome to Sanma
            </h2>
            <p className="mt-2 text-sm text-[#6B6360]">
              Sign in to view your personal account details.
            </p>
            <Link href="/login"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5A0F18]">
              Sign In <ArrowRight size={15} />
            </Link>
          </div>

          <div className="border border-[#C9A24B]/40 bg-white p-6">
            <Package size={25} className="text-[#C9A24B]" />
            <p className="mt-5 text-xs uppercase tracking-wider text-[#6B6360]">
              Your Orders
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              Order History
            </h2>
            <p className="mt-2 text-sm text-[#6B6360]">
              Your order information will appear here after signing in.
            </p>
            <Link href="/account/orders"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5A0F18]">
              View Orders <ArrowRight size={15} />
            </Link>
          </div>

          <div className="border border-[#C9A24B]/40 bg-white p-6">
            <Heart size={25} className="text-[#C9A24B]" />
            <p className="mt-5 text-xs uppercase tracking-wider text-[#6B6360]">
              Your Favourites
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl text-[#5A0F18]">
              Wishlist
            </h2>
            <p className="mt-2 text-sm text-[#6B6360]">
              Keep your favourite jewellery designs in one place.
            </p>
            <Link href="/wishlist"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5A0F18]">
              View Wishlist <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-7 flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-[#5A0F18]">
              Account Management
            </h2>
            <span className="text-xs text-[#6B6360]">Customer Services</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {accountLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link key={item.title} href={item.href}
                  className="group flex items-start gap-4 border border-[#C9A24B]/40 bg-white p-6 transition hover:border-[#C9A24B]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#F4E9D7]">
                    <Icon size={22} className="text-[#C9A24B]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A0F18]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#6B6360]">
                      {item.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#5A0F18]">
                      Manage <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex items-start gap-3 border border-[#C9A24B]/40 bg-[#F4E9D7] p-5">
          <Clock3 size={20} className="mt-1 shrink-0 text-[#C9A24B]" />
          <div>
            <h3 className="text-sm font-semibold text-[#5A0F18]">
              Account features coming together
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#6B6360]">
              Sign-in, order history, profile updates and saved addresses
              will become available when customer authentication and the
              database are connected.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

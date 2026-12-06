import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-canvas lg:grid lg:grid-cols-2">
      <section className="flex flex-col justify-between bg-[#0a1917] px-6 py-8 text-white lg:min-h-screen lg:px-12 lg:py-12">
        <div className="flex items-center justify-between gap-4">
          <Logo inverse />
          <Link href="/" className="text-xs font-semibold text-white/75 hover:text-white">
            Back to store
          </Link>
        </div>

        <div className="py-8 lg:py-0">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-warm">Member access</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
            UrbanCart
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            Sign in to save your cart, place Cash on Delivery orders, track deliveries, and write product reviews.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 border-t border-white/10 pt-5 text-xs text-white/60">
          <span>Encrypted login</span>
          <span>Cash on delivery</span>
          <span>7-day returns</span>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-10 lg:min-h-screen lg:px-12">
        <div className="w-full max-w-md">
          <div className="surface-card p-6 sm:p-8">{children}</div>
        </div>
      </section>
    </main>
  );
}

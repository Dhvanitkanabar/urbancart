import Link from "next/link";
import { AccountSidebar } from "@/components/account/account-sidebar";
import { Logo } from "@/components/ui/logo";
import { requireUser } from "@/lib/auth-helpers";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("/account");
  const initials = (user.name ?? "VM").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 border-b border-line bg-elevated/92 shadow-subtle backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-4 md:px-8">
          <Logo />
          <span className="hidden h-5 w-px bg-line sm:block" />
          <div className="hidden sm:block">
            <p className="text-[0.625rem] font-bold uppercase tracking-[0.18em] text-brand-strong">Member space</p>
            <p className="text-sm font-bold text-ink">My account</p>
          </div>
          <Link
            href="/products"
            className="ml-auto hidden rounded-full border border-line bg-canvas px-4 py-1.5 text-xs font-semibold text-ink transition hover:border-brand hover:text-brand-strong md:inline-flex"
          >
            Back to store
          </Link>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft text-xs font-extrabold text-brand-strong"
          >
            {initials}
          </span>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-8 md:flex-row md:px-8 md:py-10">
        <AccountSidebar name={user.name ?? "Account"} role={user.role} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { getAuthUser } from "@/lib/auth-helpers";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Admin operations dashboard for UrbanCart.",
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthUser();
  if (!user) redirect("/login?callbackUrl=/admin");
  if (user.role !== "ADMIN") redirect("/access-denied");

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <AdminSidebar />
      <AdminHeader operator={user} />
      <main className="min-h-screen px-4 pb-12 pt-20 md:px-6 lg:ml-64 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-[1400px]">{children}</div>
      </main>
    </div>
  );
}

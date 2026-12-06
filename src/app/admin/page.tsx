import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Ban,
  Boxes,
  CalendarDays,
  CheckCircle2,
  Clock3,
  IndianRupee,
  Package,
  RotateCcw,
  ShoppingBag,
  TrendingUp,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { AdminTable, type AdminTableColumn } from "@/components/admin/admin-table";
import { RevenueChart } from "@/components/admin/revenue-chart";
import { StatCard, type StatTone } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { requireAdminPage } from "@/lib/auth-helpers";
import { getDashboardStats } from "@/lib/services/stats.service";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { DashboardStats, OrderDTO, ProductDTO } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Order, revenue, and catalog telemetry for the UrbanCart admin dashboard.",
};

type Metric = {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone: StatTone;
};

export default async function AdminDashboardPage() {
  await requireAdminPage();
  const statsPromise = getDashboardStats();

  return (
    <div className="space-y-6">
      <header className="animate-fade-up flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="eyebrow">Command overview</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Live order flow and revenue telemetry, refreshed on every request.</p>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-line bg-elevated px-3 py-2 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-success" />
          Systems operational
        </div>
      </header>

      <Suspense fallback={<DashboardFallback />}>
        <DashboardAnalytics statsPromise={statsPromise} />
      </Suspense>
    </div>
  );
}

function DashboardFallback() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="skeleton h-28 rounded-card" />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="skeleton h-24 rounded-card" />
        ))}
      </div>
      <div className="skeleton h-72 rounded-card" />
      <div className="skeleton h-64 rounded-card" />
    </div>
  );
}

async function DashboardAnalytics({ statsPromise }: { statsPromise: Promise<DashboardStats> }) {
  const stats = await statsPromise;

  const orderCards: Metric[] = [
    { label: "Total orders", value: stats.orders.total, detail: "All orders recorded", icon: ShoppingBag, tone: "brand" },
    { label: "Pending", value: stats.orders.pending, detail: "Awaiting confirmation", icon: Clock3, tone: "warning" },
    { label: "In progress", value: stats.orders.inProgress, detail: "Confirmed and shipped", icon: Truck, tone: "info" },
    { label: "Delivered", value: stats.orders.delivered, detail: "Completed handoffs", icon: CheckCircle2, tone: "success" },
    { label: "Cancelled / rejected", value: stats.orders.cancelled, detail: "Closed without revenue", icon: Ban, tone: "danger" },
    { label: "Return requests", value: stats.orders.returnRequests, detail: "Waiting for a decision", icon: RotateCcw, tone: "brand" },
  ];

  const revenueCards: Metric[] = [
    { label: "Today", value: formatCurrency(stats.revenue.today), detail: "Since midnight", icon: IndianRupee, tone: "brand" },
    { label: "Yesterday", value: formatCurrency(stats.revenue.yesterday), detail: "Previous full day", icon: TrendingUp, tone: "neutral" },
    { label: "This week", value: formatCurrency(stats.revenue.thisWeek), detail: "Monday to now", icon: CalendarDays, tone: "info" },
    { label: "Last week", value: formatCurrency(stats.revenue.lastWeek), detail: "Previous Monday–Sunday", icon: CalendarDays, tone: "neutral" },
    { label: "This month", value: formatCurrency(stats.revenue.thisMonth), detail: "Current calendar month", icon: Wallet, tone: "success" },
    { label: "Lifetime", value: formatCurrency(stats.revenue.total), detail: "All ledger entries", icon: IndianRupee, tone: "brand" },
  ];

  const recentOrderColumns: AdminTableColumn<OrderDTO>[] = [
    {
      key: "order",
      label: "Order",
      render: (row) => (
        <Link href={`/admin/orders/${row.id}`} className="font-mono text-[0.75rem] font-semibold text-ink hover:text-brand-strong">
          {row.orderNumber}
        </Link>
      ),
    },
    {
      key: "customer",
      label: "Customer",
      render: (row) => <span className="font-medium text-ink">{row.customerName ?? "Customer"}</span>,
    },
    { key: "date", label: "Date", render: (row) => formatDate(row.createdAt) },
    { key: "items", label: "Items", align: "center", render: (row) => row.items.reduce((sum, item) => sum + item.quantity, 0) },
    { key: "total", label: "Total", align: "right", render: (row) => <span className="font-semibold text-ink">{formatCurrency(row.total)}</span> },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      key: "open",
      label: "",
      align: "right",
      render: (row) => (
        <Link href={`/admin/orders/${row.id}`} className="inline-grid h-7 w-7 place-items-center rounded-md border border-line text-muted hover:border-brand hover:text-brand-strong" aria-label={`Open ${row.orderNumber}`}>
          <ArrowUpRight size={14} />
        </Link>
      ),
    },
  ];

  const lowStockColumns: AdminTableColumn<ProductDTO>[] = [
    {
      key: "product",
      label: "Product",
      render: (row) => (
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded bg-surface text-brand-strong">
            <Package size={14} />
          </span>
          <span className="truncate font-medium text-ink">{row.name}</span>
        </div>
      ),
    },
    { key: "category", label: "Category", render: (row) => row.category },
    { key: "stock", label: "Stock", align: "center", render: (row) => <span className={`font-bold ${row.stock <= 3 ? "text-danger" : "text-warning"}`}>{row.stock}</span> },
    { key: "active", label: "State", align: "right", render: (row) => (row.isActive ? "Active" : "Inactive") },
  ];

  return (
    <div className="space-y-6">
      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="text-lg font-bold text-ink">Order telemetry</h2>
          <span className="text-xs text-muted">Counts from the live order collection</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {orderCards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="text-lg font-bold text-ink">Revenue ledger</h2>
          <span className="text-xs text-muted">Delivered sales minus approved refunds</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {revenueCards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <RevenueChart series={stats.revenueSeries} />
        <section className="surface-card animate-fade-up p-5" aria-labelledby="catalog-totals-title">
          <p className="eyebrow">Catalog totals</p>
          <h3 id="catalog-totals-title" className="mt-2 text-lg font-bold text-ink">Workspace snapshot</h3>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-line bg-surface/50 p-3">
              <Boxes size={16} className="text-brand-strong" />
              <p className="mt-2 text-xl font-bold text-ink">{stats.totals.products}</p>
              <p className="text-xs text-muted">Products</p>
            </div>
            <div className="rounded-lg border border-line bg-surface/50 p-3">
              <Users size={16} className="text-brand-strong" />
              <p className="mt-2 text-xl font-bold text-ink">{stats.totals.customers}</p>
              <p className="text-xs text-muted">Customers</p>
            </div>
            <div className="rounded-lg border border-line bg-surface/50 p-3">
              <Package size={16} className="text-warning" />
              <p className="mt-2 text-xl font-bold text-ink">{stats.totals.lowStock}</p>
              <p className="text-xs text-muted">Low stock</p>
            </div>
            <div className="rounded-lg border border-line bg-surface/50 p-3">
              <TrendingUp size={16} className="text-info" />
              <p className="mt-2 text-xl font-bold text-ink">{stats.totals.reviews}</p>
              <p className="text-xs text-muted">Reviews</p>
            </div>
          </div>
        </section>
      </div>

      <section className="surface-card animate-fade-up" aria-labelledby="recent-orders-title">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="eyebrow">Operations queue</p>
            <h3 id="recent-orders-title" className="mt-1 text-base font-bold text-ink">Recent orders</h3>
          </div>
          <Link href="/admin/orders" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-strong hover:underline">
            View all <ArrowUpRight size={13} />
          </Link>
        </div>
        <AdminTable columns={recentOrderColumns} rows={stats.recentOrders} rowKey={(row) => row.id} empty="No orders recorded yet." caption="Recent orders" />
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="surface-card animate-fade-up" aria-labelledby="low-stock-title">
          <div className="border-b border-line px-5 py-4">
            <p className="eyebrow">Inventory alert</p>
            <h3 id="low-stock-title" className="mt-1 text-base font-bold text-ink">Low stock products</h3>
          </div>
          <AdminTable columns={lowStockColumns} rows={stats.lowStockProducts} rowKey={(row) => row.id} empty="All products have healthy stock." caption="Low stock products" />
        </section>

        <section className="surface-card animate-fade-up p-5" aria-labelledby="top-products-title">
          <p className="eyebrow">Best movers</p>
          <h3 id="top-products-title" className="mt-1 text-base font-bold text-ink">Top products</h3>
          <ol className="mt-4 space-y-3">
            {stats.topProducts.length ? (
              stats.topProducts.map((product, index) => (
                <li key={`${product.name}-${index}`} className="flex items-center gap-3 rounded-md border border-line bg-surface/40 px-3 py-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-soft text-xs font-bold text-brand-strong">{index + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{product.name}</p>
                    <p className="text-xs text-muted">{product.units} units sold</p>
                  </div>
                  <span className="text-sm font-bold text-ink">{formatCurrency(product.revenue)}</span>
                </li>
              ))
            ) : (
              <li className="rounded-md border border-dashed border-line px-3 py-8 text-center text-sm text-muted">No product movement yet.</li>
            )}
          </ol>
        </section>
      </div>
    </div>
  );
}

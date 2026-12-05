import { Suspense } from "react";
import { getFilterOptions } from "@/lib/services/product.service";
import { ProductFilters } from "@/components/store/product-filters";

export default async function ProductsLayout({ children }: { children: React.ReactNode }) {
  const facets = await getFilterOptions();

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="no-scrollbar lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
        <Suspense
          fallback={
            <div className="animate-pulse">
              <div className="surface-card h-12 p-4 lg:hidden">
                <div className="skeleton h-4 w-24 rounded" />
              </div>
              <div className="surface-card hidden space-y-3 p-4 lg:block">
                <div className="skeleton h-4 w-24 rounded" />
                <div className="skeleton h-9 w-full rounded-md" />
                <div className="skeleton h-9 w-full rounded-md" />
                <div className="skeleton h-9 w-full rounded-md" />
              </div>
            </div>
          }
        >
          <ProductFilters facets={facets} />
        </Suspense>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

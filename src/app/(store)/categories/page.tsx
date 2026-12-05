import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonStyles } from "@/components/ui/button";
import { CategoryTiles } from "@/components/store/category-tiles";
import { getFilterOptions } from "@/lib/services/product.service";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Shop by category",
  description: "Browse UrbanCart by department and subcategory.",
};

export default async function CategoriesPage() {
  const facets = await getFilterOptions();
  const subCategoryCount = facets.subCategories.length;

  return (
    <div>
      <section className="rounded-2xl border border-line bg-elevated p-8 md:p-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <Layers size={16} className="text-brand-strong" />
            <p className="eyebrow">Departments</p>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink md:text-5xl">Find your next favourite faster.</h1>
          <p className="mt-4 text-sm leading-7 text-muted md:text-base">
            Browse by category, then narrow to a subcategory to see only the products that matter to you.
          </p>
          <Link href="/products" className={buttonStyles("primary", "lg", "mt-6")}>
            View all products <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <SectionHeading
          eyebrow="Shop departments"
          title="Categories"
          description={`${facets.categories.length} categories and ${subCategoryCount} subcategories from the live catalog.`}
        />
        <div className="mt-8">
          <CategoryTiles facets={facets} />
        </div>
      </section>

      <section className="surface-card mt-12 grid gap-6 p-6 md:grid-cols-3 md:p-8">
        <div>
          <p className="eyebrow">Browse</p>
          <p className="mt-2 text-2xl font-extrabold text-ink">{facets.categories.length}</p>
          <p className="text-sm text-muted">Top-level categories</p>
        </div>
        <div>
          <p className="eyebrow">Refine</p>
          <p className="mt-2 text-2xl font-extrabold text-ink">{subCategoryCount}</p>
          <p className="text-sm text-muted">Focused subcategories</p>
        </div>
        <div>
          <p className="eyebrow">Discover</p>
          <p className="mt-2 text-2xl font-extrabold text-ink">{facets.brands.length}</p>
          <p className="text-sm text-muted">Brands in the catalog</p>
        </div>
      </section>
    </div>
  );
}

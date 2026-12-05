import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import rawProducts from "../../../data/product.json";
import { slugify } from "@/lib/utils";
import type { ProductPage } from "@/types";

export function CategoryTiles({ facets, limit = 8 }: { facets?: ProductPage["facets"]; limit?: number }) {
  const derived = new Map<string, number>();
  for (const product of rawProducts) {
    derived.set(product.category, (derived.get(product.category) ?? 0) + 1);
  }

  const categories = (
    facets?.categories?.length
      ? facets.categories
      : [...derived.entries()].map(([value, count]) => ({ value, count }))
  ).slice(0, limit);

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => {
        const products = rawProducts.filter((product) => product.category === category.value);
        const image = products.find((product) => product.images.length > 0)?.images[0] ?? rawProducts[0]?.images[0] ?? "";
        const subCategories = [...new Set(products.map((product) => product.subCategory))].slice(0, 3);
        const href = `/categories/${slugify(category.value)}`;

        return (
          <Link key={category.value} href={href} className="surface-card surface-card-hover group relative overflow-hidden">
            <div className="relative h-48 overflow-hidden bg-surface">
              {image && (
                <Image
                  src={image}
                  alt={`${category.value} collection`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1917]/85 via-[#0a1917]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                <div>
                  <span className="inline-flex rounded-full bg-white/15 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-brand-warm backdrop-blur">
                    {category.count} items
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight">{category.value}</h3>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition group-hover:border-brand-warm group-hover:bg-brand">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 bg-elevated p-4">
              {subCategories.length ? (
                subCategories.map((subCategory) => (
                  <span key={subCategory} className="rounded-full bg-brand-soft/70 px-3 py-1 text-[0.6875rem] font-semibold text-brand-strong">
                    {subCategory}
                  </span>
                ))
              ) : (
                <span className="text-xs text-muted">Explore collection</span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Package, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonStyles } from "@/components/ui/button";
import { CategoryTiles } from "@/components/store/category-tiles";
import { ProductCard } from "@/components/store/product-card";
import { getFeaturedProducts, getFilterOptions, getNewArrivals } from "@/lib/services/product.service";
import { formatCurrency } from "@/lib/utils";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "UrbanCart — Everyday Essentials Online Store",
  description: "Shop curated electronics, bags, fashion, and home essentials on UrbanCart.",
};

async function NewArrivalsSection() {
  const arrivals = await getNewArrivals(8);

  return (
    <section className="mt-16">
      <SectionHeading
        eyebrow="Just added"
        title="New arrivals"
        description="Fresh products added to the UrbanCart catalog."
        action={
          <Link href="/products?sort=newest" className={buttonStyles("outline", "sm")}>
            See all new <ArrowRight size={14} />
          </Link>
        }
      />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {arrivals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [featured, facets] = await Promise.all([getFeaturedProducts(8), getFilterOptions()]);
  const heroProduct = featured[0];
  const productCount = facets.categories.reduce((sum, facet) => sum + facet.count, 0);

  const highlights = [
    { label: "Products", value: String(productCount), note: "Ready to ship", icon: Package },
    { label: "Categories", value: String(facets.categories.length), note: "Curated departments", icon: Sparkles },
    { label: "Brands", value: String(facets.brands.length), note: "Trusted makers", icon: ShieldCheck },
    { label: "Delivery", value: "PAN India", note: "Cash on delivery", icon: Truck },
  ];

  return (
    <div>
      <section className="rounded-2xl bg-[#0a1917] px-6 py-12 text-white md:px-12 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge tone="brand">UrbanCart Store</Badge>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Everyday essentials, delivered simply.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/75">
              Browse electronics, bags, fashion, and home goods with transparent pricing, verified reviews, and simple Cash on Delivery checkout.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/products" className={buttonStyles("primary", "lg")}>
                Shop products <ArrowRight size={16} />
              </Link>
              <Link href="/categories" className={buttonStyles("shell", "lg")}>
                Browse categories
              </Link>
            </div>
          </div>

          <div className="surface-card overflow-hidden border-white/15 bg-white/5 p-3 text-white">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white/10">
              {heroProduct?.images[0] && (
                <Image
                  src={heroProduct.images[0]}
                  alt={heroProduct.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              )}
            </div>
            {heroProduct && (
              <div className="mt-3 flex items-center justify-between gap-4 px-1">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-warm">{heroProduct.brand}</p>
                  <Link href={`/products/${heroProduct.slug}`} className="text-base font-bold text-white hover:underline">
                    {heroProduct.name}
                  </Link>
                  <Rating value={heroProduct.rating} count={heroProduct.numReviews} size={12} className="mt-1 [&_span]:text-white/80" />
                </div>
                <p className="text-lg font-extrabold text-brand-warm">{formatCurrency(heroProduct.price)}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="surface-card flex items-center gap-3 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-strong">
                <Icon size={18} />
              </span>
              <div>
                <p className="text-xl font-bold text-ink">{item.value}</p>
                <p className="text-xs font-semibold text-ink">{item.label}</p>
                <p className="text-[0.6875rem] text-muted">{item.note}</p>
              </div>
            </div>
          );
        })}
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Featured"
          title="Popular products"
          description="Top picks chosen for everyday reliability and value."
          action={
            <Link href="/products" className={buttonStyles("outline", "sm")}>
              View all <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Categories"
          title="Shop by department"
          description="Explore products grouped by category."
          action={
            <Link href="/categories" className={buttonStyles("outline", "sm")}>
              All categories <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="mt-6">
          <CategoryTiles facets={facets} limit={6} />
        </div>
      </section>

      <Suspense fallback={<div className="skeleton mt-16 h-64 rounded-2xl" />}>
        <NewArrivalsSection />
      </Suspense>

      <section className="brand-gradient mt-16 rounded-2xl p-8 text-white md:p-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold md:text-3xl">Ready to place your order?</h2>
            <p className="mt-2 text-sm text-white/85">
              Add items to your cart, sign in anytime, and enjoy free shipping over {formatCurrency(999)}.
            </p>
          </div>
          <Link href="/products" className={buttonStyles("shell", "lg")}>
            Start shopping
          </Link>
        </div>
      </section>
    </div>
  );
}

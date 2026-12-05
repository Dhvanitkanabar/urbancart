import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ChevronRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { SectionHeading } from "@/components/ui/section-heading";
import { AddToCartPanel } from "@/components/store/add-to-cart-panel";
import { ProductCard } from "@/components/store/product-card";
import { ProductGallery } from "@/components/store/product-gallery";
import { ReviewsSection } from "@/components/store/reviews-section";
import { getAuthUser } from "@/lib/auth-helpers";
import {
  getProductByIdentifier,
  getRelatedProducts,
  getStaticProductIds,
} from "@/lib/services/product.service";
import { canReviewProduct, listReviews } from "@/lib/services/review.service";
import { formatCurrency } from "@/lib/utils";
import type { ProductDTO } from "@/types";

export const revalidate = 3600;

export async function generateStaticParams() {
  const ids = await getStaticProductIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductByIdentifier(id);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images.slice(0, 1),
    },
  };
}

async function RelatedProducts({ product }: { product: ProductDTO }) {
  const related = await getRelatedProducts(product, 4);
  if (!related.length) return null;

  return (
    <section className="mt-16">
      <SectionHeading
        eyebrow="More like this"
        title="Related products"
        description={`Other customer favourites in ${product.category}.`}
      />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}

function ReviewFallback() {
  return (
    <div className="mt-16">
      <div className="skeleton h-3 w-28 rounded" />
      <div className="skeleton mt-3 h-8 w-72 rounded-lg" />
      <div className="surface-card mt-6 h-56" />
    </div>
  );
}

function RelatedFallback() {
  return (
    <div className="mt-16">
      <div className="skeleton h-3 w-28 rounded" />
      <div className="skeleton mt-3 h-8 w-64 rounded-lg" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="surface-card overflow-hidden">
            <div className="skeleton aspect-[4/3]" />
            <div className="space-y-3 p-4">
              <div className="skeleton h-3 w-1/3 rounded" />
              <div className="skeleton h-4 w-4/5 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductByIdentifier(id);
  if (!product) notFound();

  const user = await getAuthUser();
  const reviews = await listReviews(product.id);
  let canReview = false;
  if (user) {
    try {
      canReview = await canReviewProduct(user.id, product.id);
    } catch {
      canReview = false;
    }
  }

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: product.category, href: `/products?category=${encodeURIComponent(product.category)}` },
    {
      label: product.subCategory,
      href: `/products?category=${encodeURIComponent(product.category)}&subCategory=${encodeURIComponent(product.subCategory)}`,
    },
  ];

  return (
    <div>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-xs text-muted">
          {breadcrumbs.map((crumb) => (
            <li key={crumb.label} className="flex items-center gap-1">
              <Link href={crumb.href} className="transition hover:text-brand-strong">{crumb.label}</Link>
              <ChevronRight size={13} className="text-line-strong" />
            </li>
          ))}
          <li className="max-w-[16rem] truncate font-semibold text-ink" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <ProductGallery images={product.images} name={product.name} badge={product.badge} />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="eyebrow">{product.brand}</p>
            {product.newArrival && <Badge tone="info">New arrival</Badge>}
            {product.featured && <Badge tone="violet">Featured</Badge>}
          </div>
          <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Rating value={product.rating} count={product.numReviews} size={16} />
            <span className="text-xs text-muted">{product.category} / {product.subCategory}</span>
          </div>

          <div className="mt-6">
            <AddToCartPanel product={product} />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-2 rounded-lg border border-line bg-elevated p-3">
              <Truck size={16} className="mt-0.5 shrink-0 text-brand-strong" />
              <div>
                <p className="text-xs font-bold text-ink">Fast delivery</p>
                <p className="text-[0.6875rem] text-muted">Tracked PAN India shipping</p>
              </div>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-elevated p-3">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-brand-strong" />
              <div>
                <p className="text-xs font-bold text-ink">Secure checkout</p>
                <p className="text-[0.6875rem] text-muted">Cash on delivery only</p>
              </div>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-elevated p-3">
              <RotateCcw size={16} className="mt-0.5 shrink-0 text-brand-strong" />
              <div>
                <p className="text-xs font-bold text-ink">Easy returns</p>
                <p className="text-[0.6875rem] text-muted">Return window after delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="surface-card mt-12 grid gap-8 p-6 md:grid-cols-[0.8fr_1.2fr] md:p-8">
        <div>
          <p className="eyebrow">Product details</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">Built for everyday use</h2>
        </div>
        <div>
          <p className="text-sm leading-7 text-muted">{product.description}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-muted">Brand</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">{product.brand}</dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-muted">Category</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">{product.subCategory}</dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-muted">Price</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">{formatCurrency(product.price)}</dd>
            </div>
          </dl>
        </div>
      </section>

      <Suspense fallback={<ReviewFallback />}>
        <ReviewsSection
          productId={product.id}
          productSlug={product.slug}
          initialReviews={reviews}
          canReview={canReview}
        />
      </Suspense>

      <Suspense fallback={<RelatedFallback />}>
        <RelatedProducts product={product} />
      </Suspense>
    </div>
  );
}

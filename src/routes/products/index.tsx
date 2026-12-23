import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { SiteShell } from "@/components/site-shell";
import { PRODUCTS } from "@/lib/products";

export const Route = createFileRoute("/products/")({ component: ProductsPage });

function ProductsPage() {
  return (
    <SiteShell>
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <p className="font-display text-sm tracking-[0.22em] text-muted uppercase">
          Products
        </p>
        <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
          Belt cleaners, built to the conveyor.
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          Primary at the head pulley, secondary on the return, internal and
          V-plough ahead of the tail. Sold as pieces or as a matched set.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </main>
    </SiteShell>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-xl bg-paper shadow-[var(--shadow-border)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
    >
      <div className="aspect-[4/3] overflow-hidden bg-ink">
        <img
          src={product.image}
          alt=""
          className="media-frame h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs tracking-[0.18em] text-muted uppercase">{product.category}</p>
        <h3 className="font-display mt-1 text-2xl font-semibold tracking-tight text-ink">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{product.tagline}</p>
        <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink">
          Specifications
          <ArrowUpRight className="size-4" />
        </p>
      </div>
    </Link>
  );
}

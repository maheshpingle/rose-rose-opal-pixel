import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { QuoteForm } from "@/components/quote-form";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { getProduct, PRODUCTS } from "@/lib/products";

export const Route = createFileRoute("/products/$slug")({
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  if (!product) throw notFound();

  const others = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <SiteShell>
      <main>
        <div className="bg-ink text-paper">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-14">
            <div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm text-paper/60 hover:text-paper"
              >
                <ArrowLeft className="size-4" />
                All products
              </Link>
              <p className="font-display mt-6 text-sm tracking-[0.22em] text-paper/50 uppercase">
                {product.category}
              </p>
              <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight sm:text-6xl">
                {product.name}
              </h1>
              <p className="mt-4 max-w-lg text-paper/75">{product.summary}</p>
              <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-paper/45">Mount</dt>
                  <dd className="mt-1">{product.mount}</dd>
                </div>
                <div>
                  <dt className="text-paper/45">Belt width</dt>
                  <dd className="mt-1">{product.beltWidth}</dd>
                </div>
                <div>
                  <dt className="text-paper/45">Belt speed</dt>
                  <dd className="mt-1">{product.speed}</dd>
                </div>
                <div>
                  <dt className="text-paper/45">Blades</dt>
                  <dd className="mt-1">{product.bladeOptions[0]}</dd>
                </div>
              </dl>
            </div>
            <div className="overflow-hidden rounded-xl">
              <img
                src={product.image}
                alt={product.name}
                className="media-frame aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_20rem]">
          <article>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              How it sits on the belt
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
              {product.body}
            </p>
            <ul className="mt-8 space-y-3">
              {product.features.map((f) => (
                <li
                  key={f}
                  className="border-l-2 border-steel pl-4 text-[15px] text-fg"
                >
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-10 overflow-x-auto rounded-xl bg-paper-2">
              <table className="w-full min-w-[28rem] text-left text-sm">
                <caption className="sr-only">Specifications</caption>
                <tbody>
                  {product.specs.map((row) => (
                    <tr key={row.label} className="border-b border-border last:border-0">
                      <th className="px-4 py-3 font-medium text-muted">{row.label}</th>
                      <td className="px-4 py-3 text-fg">{row.value}</td>
                    </tr>
                  ))}
                  <tr className="border-b border-border last:border-0">
                    <th className="px-4 py-3 font-medium text-muted">Blade options</th>
                    <td className="px-4 py-3">{product.bladeOptions.join(" · ")}</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 font-medium text-muted">Typical plants</th>
                    <td className="px-4 py-3">{product.applications.join(" · ")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
          <aside className="rounded-xl bg-paper-2 p-5 lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display text-xl font-semibold text-ink">
              Quote this scraper
            </h2>
            <p className="mt-1 text-sm text-muted">
              Belt width and material are enough to start.
            </p>
            <div className="mt-4">
              <QuoteForm presetProduct={product.slug} stacked />
            </div>
          </aside>
        </div>

        {others.length ? (
          <section className="border-t border-border">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Also on the belt
                </h2>
                <Button asChild variant="outline" size="sm">
                  <Link to="/products">
                    All
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {others.map((p) => (
                  <Link
                    key={p.slug}
                    to="/products/$slug"
                    params={{ slug: p.slug }}
                    className="group overflow-hidden rounded-xl bg-paper shadow-[var(--shadow-border)]"
                  >
                    <img
                      src={p.image}
                      alt=""
                      className="media-frame aspect-[16/10] w-full object-cover"
                    />
                    <p className="font-display p-4 text-lg font-semibold text-ink">
                      {p.name}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </SiteShell>
  );
}

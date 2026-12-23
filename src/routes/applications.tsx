import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { getProduct, INDUSTRIES } from "@/lib/products";

export const Route = createFileRoute("/applications")({
  component: ApplicationsPage,
});

function ApplicationsPage() {
  return (
    <SiteShell>
      <main>
        <header className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="font-display text-sm tracking-[0.22em] text-paper/50 uppercase">
              Applications
            </p>
            <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Dirty belts look different in every plant.
            </h1>
            <p className="mt-4 max-w-xl text-paper/70">
              The scraper set changes with the cargo: wet coal is not clinker,
              and a port loader is not a kiln feed. These are the conditions we
              size for.
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.slug}
              id={ind.slug}
              className="grid scroll-mt-24 gap-8 lg:grid-cols-2 lg:items-center"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={ind.image}
                  alt={ind.name}
                  className="media-frame aspect-[16/10] w-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {ind.name}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {ind.summary}
                </p>
                <ul className="mt-5 space-y-2">
                  {ind.issues.map((issue) => (
                    <li
                      key={issue}
                      className="border-l-2 border-steel pl-3 text-sm text-fg"
                    >
                      {issue}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {ind.products.map((slug) => {
                    const p = getProduct(slug);
                    if (!p) return null;
                    return (
                      <Link
                        key={slug}
                        to="/products/$slug"
                        params={{ slug }}
                        className="rounded-full border border-border px-3 py-1.5 text-xs tracking-wide text-muted uppercase hover:border-ink hover:text-ink"
                      >
                        {p.shortName}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}

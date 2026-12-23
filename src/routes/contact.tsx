import { createFileRoute } from "@tanstack/react-router";
import { QuoteForm } from "@/components/quote-form";
import { SiteShell } from "@/components/site-shell";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  const mapsQuery = encodeURIComponent(
    "Parijat Snehnagar Neelayam Theatre Sane Guruji Marg Pune",
  );

  return (
    <SiteShell>
      <main>
        <header className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="font-display text-sm tracking-[0.22em] text-paper/50 uppercase">
              Contact
            </p>
            <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Talk to the works.
            </h1>
            <p className="mt-4 max-w-xl text-paper/70">
              Belt width, material, and a phone number are enough. If the
              conveyor is already running dirty, call — a drawing can wait.
            </p>
          </div>
        </header>
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[20rem_1fr]">
          <aside className="space-y-8">
            <div>
              <h2 className="font-display text-sm tracking-[0.2em] text-muted uppercase">
                Telephone
              </h2>
              <p className="mt-2 text-lg">
                <a href={SITE.phoneHref} className="hover:underline">
                  {SITE.phone}
                </a>
              </p>
              <p className="text-lg">
                <a href="tel:+912024252226" className="hover:underline">
                  {SITE.phoneAlt}
                </a>
              </p>
            </div>
            <div>
              <h2 className="font-display text-sm tracking-[0.2em] text-muted uppercase">
                Email
              </h2>
              <p className="mt-2">
                <a href={SITE.emailHref} className="hover:underline">
                  {SITE.email}
                </a>
              </p>
            </div>
            <div>
              <h2 className="font-display text-sm tracking-[0.2em] text-muted uppercase">
                Works
              </h2>
              <address className="mt-2 not-italic leading-relaxed text-fg">
                {SITE.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm text-steel-2 underline-offset-4 hover:underline"
              >
                Open in maps
              </a>
            </div>
          </aside>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              Request a quote
            </h2>
            <p className="mt-2 mb-6 max-w-lg text-sm text-muted">
              Stored on this device so you can keep a copy. For a formal
              quotation, we still need a phone conversation about the conveyor.
            </p>
            <QuoteForm />
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

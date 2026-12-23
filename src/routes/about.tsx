import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  return (
    <SiteShell>
      <main>
        <header className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="font-display text-sm tracking-[0.22em] text-paper/50 uppercase">
              About
            </p>
            <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
              {SITE.legalName}
            </h1>
            <p className="mt-4 max-w-xl text-paper/70">
              A Pune manufacturer of conveyor belt cleaning equipment. On the
              register since 23 February {SITE.established}. Still a specialist
              shop — frames, poles, and blades, not a trading catalogue.
            </p>
          </div>
        </header>

        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              The works
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              We design and fabricate primary cleaners for the head pulley,
              secondary scrapers for the return, internal blades, and V-ploughs
              that protect the tail. Each unit is cut to belt width, pulley
              diameter, speed, and the material you put on the belt — cement,
              coal, ore, sinter, fertilizer, or a mixed terminal cargo.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              The company is classified under machinery and equipment
              manufacturing (CIN {SITE.cin}, {SITE.roc}). Goods fall under HSN{" "}
              {SITE.hsn} — parts for conveyors and related plant.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Directors {SITE.directors[0]} and {SITE.directors[1]} have been
              with the company since incorporation. Enquiries still come to the
              same works on Sane Guruji Marg.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl">
            <img
              src="/images/workshop.jpg"
              alt="Poweraid fabrication shop"
              className="media-frame aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <section className="bg-paper-2">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              Company particulars
            </h2>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                ["Legal name", SITE.legalName],
                ["CIN", SITE.cin],
                ["Incorporated", `23 February ${SITE.established}`],
                ["Registrar", SITE.roc],
                ["Directors", SITE.directors.join(" · ")],
                ["Registered office", SITE.addressLines.join(", ")],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-border pt-4">
                  <dt className="text-xs tracking-[0.16em] text-muted uppercase">{k}</dt>
                  <dd className="mt-1 text-[15px] text-fg">{v}</dd>
                </div>
              ))}
            </dl>
            <Button asChild className="mt-10">
              <Link to="/contact">Visit or call the works</Link>
            </Button>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

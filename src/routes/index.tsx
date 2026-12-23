import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Factory, Gauge, Shield, Wrench } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SiteShell } from "@/components/site-shell";
import { SizingTool } from "@/components/sizing-tool";
import { Button } from "@/components/ui/button";
import { INDUSTRIES, PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <SiteShell>
      <main>
        <Hero />
        <Stats />
        <Products />
        <Carryback />
        <Sizing />
        <Industries />
        <Workshop />
        <Cta />
      </main>
    </SiteShell>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[min(92dvh,820px)] overflow-hidden bg-ink text-paper">
      <img
        src="/images/hero.jpg"
        alt="Outdoor conveyor gallery discharging bulk material at the head pulley"
        className="absolute inset-0 h-full w-full object-cover object-[70%_50%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/82 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
      <div className="relative mx-auto flex min-h-[min(92dvh,820px)] max-w-6xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-20">
        <p className="font-display text-sm tracking-[0.28em] text-paper/70 uppercase">
          Conveyor belt cleaning · Pune · Est. {SITE.established}
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-5xl leading-[0.95] font-semibold tracking-tight sm:text-6xl md:text-7xl">
          Keep the belt clean.
          <span className="mt-1 block text-paper/70">Keep the plant running.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">
          Primary scrapers, secondary cleaners, internal blades and V-ploughs —
          built to your belt width, pulley, and material. A specialist works in
          Pune, not a catalogue importer.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="paper" size="lg">
            <Link to="/products">
              View scrapers
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="lg" className="border border-paper/40 bg-ink/80 text-paper hover:bg-ink">
            <Link to="/sizing">Size a conveyor</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { k: "1988", v: "Incorporated in Pune" },
    { k: "500–2000 mm", v: "Belt widths we build for" },
    { k: "4 positions", v: "Primary, secondary, internal, plough" },
    { k: "HSN 8431", v: "Conveyor machinery parts" },
  ];
  return (
    <section className="border-b border-border bg-paper-2">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4">
        {items.map((item) => (
          <div key={item.k} className="px-4 py-6 sm:px-6">
            <p className="font-display text-2xl font-semibold tracking-tight text-ink tabular-nums sm:text-3xl">
              {item.k}
            </p>
            <p className="mt-1 text-sm text-muted">{item.v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-sm tracking-[0.22em] text-muted uppercase">
            The range
          </p>
          <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Scrapers for the whole belt.
          </h2>
        </div>
        <Button asChild variant="outline">
          <Link to="/products">
            All products
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.slice(0, 3).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}

function Carryback() {
  const points = [
    {
      icon: Shield,
      title: "Carry-back is the expensive part",
      body: "Fines that ride the return bury idlers, pack pulleys, and send people under the belt with shovels. A scraper is cheaper than a cover, a pulley, or a lost shift.",
    },
    {
      icon: Gauge,
      title: "Matched to speed and material",
      body: "Wet coal wants a wide PU face. Clinker wants carbide tips. Clip joints rule carbide out. We size the set instead of selling one blade for every plant.",
    },
    {
      icon: Wrench,
      title: "Changed in a shutdown, not a project",
      body: "Slide-out cartridges, torsion tensioners, hole centres on the drawing. A fitter should be able to swap a blade without dropping the stringer.",
    },
  ];
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
        <div>
          <p className="font-display text-sm tracking-[0.22em] text-paper/50 uppercase">
            Why it is on the belt
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            The cheapest part that saves the most belt.
          </h2>
          <p className="mt-4 max-w-md text-paper/70">
            Spillage at the head, packing at the tail, and a wandering return
            are usually the same problem: the belt was never cleaned.
          </p>
        </div>
        <ul className="space-y-8">
          {points.map((p) => (
            <li key={p.title} className="flex gap-4">
              <p.icon className="mt-0.5 size-5 shrink-0 text-steel" />
              <div>
                <h3 className="font-medium">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-paper/65">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Sizing() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="font-display text-sm tracking-[0.22em] text-muted uppercase">
        Sizing
      </p>
      <h2 className="font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Tell us the belt. We will name the blades.
      </h2>
      <p className="mt-3 max-w-xl text-muted">
        Width, material, speed, and whether you run clip joints. A starting spec
        — then a quote with drawings from the works.
      </p>
      <div className="mt-10">
        <SizingTool compact />
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="bg-paper-2">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-sm tracking-[0.22em] text-muted uppercase">
              Plants we build for
            </p>
            <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Cement, coal, ore, steel.
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/applications">Applications</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.slice(0, 3).map((ind) => (
            <Link
              key={ind.slug}
              to="/applications"
              hash={ind.slug}
              className="group relative min-h-56 overflow-hidden rounded-xl"
            >
              <img
                src={ind.image}
                alt=""
                className="media-frame absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="relative flex h-full min-h-56 flex-col justify-end p-5 text-paper">
                <h3 className="font-display text-2xl font-semibold">{ind.name}</h3>
                <p className="mt-1 text-sm text-paper/75">{ind.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workshop() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
      <div className="overflow-hidden rounded-xl">
        <img
          src="/images/workshop.jpg"
          alt="Fabrication shop with scraper frames on the bench"
          className="media-frame aspect-[16/10] w-full object-cover"
        />
      </div>
      <div>
        <p className="font-display inline-flex items-center gap-2 text-sm tracking-[0.22em] text-muted uppercase">
          <Factory className="size-4" />
          The works
        </p>
        <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          A Pune shop, not a trading desk.
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          {SITE.legalName} has been on the register since 23 February{" "}
          {SITE.established}, under directors {SITE.directors[0]} and{" "}
          {SITE.directors[1]}. Frames, poles, and tensioners are built here;
          blades are cut to the belt you actually run.
        </p>
        <Button asChild className="mt-6">
          <Link to="/about">
            About the company
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-20">
        <div>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Send the belt width. We will draw the scraper.
          </h2>
          <p className="mt-3 max-w-lg text-paper/70">
            Pulley diameter, splice type, and the material on the belt are enough
            to start. Call the works if the conveyor is already running dirty.
          </p>
        </div>
        <Button asChild variant="paper" size="lg" className="shrink-0">
          <Link to="/contact">Request a quote</Link>
        </Button>
      </div>
    </section>
  );
}

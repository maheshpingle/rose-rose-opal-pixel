import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { SizingTool } from "@/components/sizing-tool";

export const Route = createFileRoute("/sizing")({ component: SizingPage });

function SizingPage() {
  return (
    <SiteShell>
      <main>
        <header className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="font-display text-sm tracking-[0.22em] text-paper/50 uppercase">
              Sizing
            </p>
            <h1 className="font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
              A starting spec from width, cargo, and speed.
            </h1>
            <p className="mt-4 max-w-xl text-paper/70">
              This is an engineering first cut, not a price. We still want pulley
              diameter, splice type, and a photograph of the head before we cut
              steel.
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <SizingTool />
        </div>
      </main>
    </SiteShell>
  );
}

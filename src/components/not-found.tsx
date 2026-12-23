import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/site-shell";

export function NotFound() {
  return (
    <SiteShell>
      <main className="mx-auto flex max-w-xl flex-col items-start gap-4 px-4 py-24 sm:px-6">
        <p className="font-display text-sm tracking-[0.22em] text-muted uppercase">
          404
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">
          This page is not on the belt.
        </h1>
        <p className="text-muted">
          The address does not match a product, application, or page we publish.
        </p>
        <Button asChild>
          <Link to="/">Back to the works</Link>
        </Button>
      </main>
    </SiteShell>
  );
}

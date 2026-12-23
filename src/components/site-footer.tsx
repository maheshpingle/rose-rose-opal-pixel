import { Link } from "@tanstack/react-router";
import { Wordmark } from "@/components/logo";
import { NAV, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Wordmark inverted />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/65">
            Specialist manufacturer of conveyor belt scrapers and cleaners.
            Primary, secondary, internal, and V-plough systems built to belt
            width in Pune since {SITE.established}.
          </p>
        </div>
        <div>
          <p className="font-display text-sm tracking-[0.18em] text-paper/50 uppercase">
            Visit
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-paper/80 hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-sm tracking-[0.18em] text-paper/50 uppercase">
            Works
          </p>
          <address className="mt-3 not-italic text-sm leading-relaxed text-paper/80">
            {SITE.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-3 text-sm">
            <a href={SITE.phoneHref} className="text-paper/80 hover:text-paper">
              {SITE.phone}
            </a>
            <span className="text-paper/40"> · </span>
            <a href={`tel:+912024252226`} className="text-paper/80 hover:text-paper">
              {SITE.phoneAlt}
            </a>
          </p>
          <p className="mt-1 text-sm">
            <a href={SITE.emailHref} className="text-paper/80 hover:text-paper">
              {SITE.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}
          </p>
          <p>
            CIN {SITE.cin} · {SITE.roc}
          </p>
        </div>
      </div>
    </footer>
  );
}

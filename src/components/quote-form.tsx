import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveEnquiry } from "@/lib/enquiries";
import { BELT_WIDTHS, MATERIALS, PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-11 w-full rounded-md border border-border bg-paper px-3 text-sm text-fg transition-[border-color,box-shadow] duration-150 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/30";

export function QuoteForm({
  presetProduct,
  stacked,
}: {
  presetProduct?: string;
  stacked?: boolean;
}) {
  const [sent, setSent] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    if (!name || !phone) {
      toast.error("Name and phone are required.");
      return;
    }
    setBusy(true);
    const enquiry = saveEnquiry({
      name,
      company: String(data.get("company") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone,
      city: String(data.get("city") ?? "").trim(),
      product: String(data.get("product") ?? "").trim(),
      beltWidth: String(data.get("beltWidth") ?? "").trim(),
      material: String(data.get("material") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    });
    setSent(enquiry.id);
    setBusy(false);
    toast.success(`Enquiry ${enquiry.id} saved. We will call you back.`);
  }

  if (sent) {
    return (
      <div className="rounded-xl bg-ink p-6 text-paper sm:p-8">
        <div className="flex size-11 items-center justify-center rounded-md bg-paper/10">
          <Check className="size-5" />
        </div>
        <h3 className="font-display mt-4 text-2xl font-semibold tracking-tight">
          Enquiry {sent} received
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/70">
          This is held on this device so you can come back to it. Call or email
          the works if you want to talk through belt width, pulley diameter, or
          a site visit.
        </p>
        <div className="mt-5 flex flex-col gap-2 text-sm sm:flex-row sm:gap-4">
          <a href={SITE.phoneHref} className="text-paper underline-offset-4 hover:underline">
            {SITE.phone}
          </a>
          <a href={SITE.emailHref} className="text-paper underline-offset-4 hover:underline">
            {SITE.email}
          </a>
        </div>
        <Button
          type="button"
          variant="paper"
          className="mt-6"
          onClick={() => setSent(null)}
        >
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("grid gap-4", !stacked && "sm:grid-cols-2")}>
      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required autoComplete="name" />
      </div>
      <div>
        <Label htmlFor="company">Company / plant</Label>
        <Input id="company" name="company" autoComplete="organization" />
      </div>
      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" name="phone" type="tel" required autoComplete="tel" />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" />
      </div>
      <div>
        <Label htmlFor="city">City</Label>
        <Input id="city" name="city" autoComplete="address-level2" />
      </div>
      <div>
        <Label htmlFor="product">Product</Label>
        <select
          id="product"
          name="product"
          defaultValue={presetProduct ?? ""}
          className={fieldClass}
        >
          <option value="">Not sure — advise</option>
          {PRODUCTS.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="beltWidth">Belt width</Label>
        <select id="beltWidth" name="beltWidth" className={fieldClass} defaultValue="">
          <option value="">Select mm</option>
          {BELT_WIDTHS.map((w) => (
            <option key={w} value={`${w}`}>
              {w} mm
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="material">Material on the belt</Label>
        <select id="material" name="material" className={fieldClass} defaultValue="">
          <option value="">Select</option>
          {MATERIALS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <div className={cn(!stacked && "sm:col-span-2")}>
        <Label htmlFor="message">Belt speed, pulley dia, notes</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Head pulley diameter, splice type, sticky or dry, how many conveyors…"
        />
      </div>
      <div className={cn(!stacked && "sm:col-span-2")}>
        <Button type="submit" disabled={busy} className="w-full sm:w-auto">
          {busy ? "Sending…" : "Request a quote"}
        </Button>
      </div>
    </form>
  );
}

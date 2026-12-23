import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  BELT_WIDTHS,
  MATERIALS,
  SPEEDS,
  getProduct,
  sizeSystem,
  type SizingInput,
} from "@/lib/products";

const fieldClass =
  "h-11 w-full rounded-md border border-border bg-paper px-3 text-sm text-fg transition-[border-color,box-shadow] duration-150 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/30";

export function SizingTool({ compact }: { compact?: boolean }) {
  const [width, setWidth] = useState<SizingInput["width"]>(1000);
  const [materialId, setMaterialId] = useState<SizingInput["materialId"]>("cement");
  const [speedId, setSpeedId] = useState<SizingInput["speedId"]>("mid");
  const [fasteners, setFasteners] = useState(false);

  const result = useMemo(
    () => sizeSystem({ width, materialId, speedId, fasteners }),
    [width, materialId, speedId, fasteners],
  );

  return (
    <div className={compact ? "grid gap-6 lg:grid-cols-2" : "grid gap-8 lg:grid-cols-[minmax(0,20rem)_1fr]"}>
      <fieldset className="space-y-4">
        <legend className="font-display mb-3 text-sm tracking-[0.2em] text-muted uppercase">
          Conveyor
        </legend>
        <div>
          <Label htmlFor="width">Belt width</Label>
          <select
            id="width"
            className={fieldClass}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value) as SizingInput["width"])}
          >
            {BELT_WIDTHS.map((w) => (
              <option key={w} value={w}>
                {w} mm
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="material">Material</Label>
          <select
            id="material"
            className={fieldClass}
            value={materialId}
            onChange={(e) =>
              setMaterialId(e.target.value as SizingInput["materialId"])
            }
          >
            {MATERIALS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="speed">Belt speed</Label>
          <select
            id="speed"
            className={fieldClass}
            value={speedId}
            onChange={(e) => setSpeedId(e.target.value as SizingInput["speedId"])}
          >
            {SPEEDS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={fasteners}
            onChange={(e) => setFasteners(e.target.checked)}
            className="size-4 accent-ink"
          />
          Mechanical fasteners / clip joints
        </label>
      </fieldset>

      <div className="rounded-xl bg-ink p-5 text-paper sm:p-7">
        <p className="font-display text-sm tracking-[0.2em] text-paper/50 uppercase">
          Recommended set · {width} mm
        </p>
        <dl className="mt-5 space-y-4">
          <Spec label="Primary" value={result.primary} />
          <Spec label="Secondary" value={result.secondary} />
          <Spec label="Tail" value={result.plough} />
          <Spec label="Frame" value={result.frame} />
          <Spec label="Blade segments" value={`${result.segments} on the primary pole`} />
        </dl>
        {result.notes.length ? (
          <ul className="mt-5 space-y-2 border-t border-paper/10 pt-4 text-sm leading-relaxed text-paper/70">
            {result.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-2">
          {result.products.map((slug) => {
            const p = getProduct(slug);
            if (!p) return null;
            return (
              <Link
                key={slug}
                to="/products/$slug"
                params={{ slug }}
                className="rounded-full border border-paper/20 px-3 py-1.5 text-xs tracking-wide text-paper/80 uppercase hover:border-paper/50"
              >
                {p.shortName}
              </Link>
            );
          })}
        </div>
        <Button asChild variant="paper" className="mt-6">
          <Link to="/contact">
            Send this spec
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs tracking-[0.16em] text-paper/45 uppercase">{label}</dt>
      <dd className="mt-1 text-[15px] leading-snug">{value}</dd>
    </div>
  );
}

import { type TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-28 w-full rounded-lg border border-border bg-paper px-3 py-2.5 text-sm text-fg placeholder:text-muted/80",
      "transition-[border-color,box-shadow] duration-150",
      "focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/30",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

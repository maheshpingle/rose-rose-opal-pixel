import { type InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-md border border-border bg-paper px-3 text-sm text-fg placeholder:text-muted/80",
        "transition-[border-color,box-shadow] duration-150",
        "focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/30",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

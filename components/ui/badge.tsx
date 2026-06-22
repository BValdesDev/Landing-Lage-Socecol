import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-socecol-forest text-white hover:bg-socecol-forest-light",
        secondary:
          "border-socecol-sage/30 bg-socecol-sand text-socecol-forest",
        outline: "border-socecol-sage/40 text-socecol-moss",
        actas: "border-transparent bg-emerald-100 text-emerald-900",
        congresos: "border-transparent bg-amber-100 text-amber-900",
        estatutos: "border-transparent bg-stone-200 text-stone-800",
        otros: "border-transparent bg-slate-100 text-slate-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

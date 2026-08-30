import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm px-2 py-1 font-sans text-xs font-medium uppercase tracking-wider",
  {
    variants: {
      variant: {
        default: "bg-ink text-foam",
        gulf: "bg-gulf text-foam",
        sand: "bg-paper-deep text-ink",
        foam: "bg-foam/90 text-ink",
        pending: "bg-sand text-ink",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Variant styles
const toggleVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors " +
    "hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-1 " +
    "focus-visible:ring-slate-950 disabled:pointer-events-none disabled:opacity-50 " +
    "data-[state=on]:bg-slate-100 data-[state=on]:text-slate-900 " +
    "dark:hover:bg-slate-800 dark:hover:text-slate-100 dark:focus-visible:ring-slate-300 " +
    "dark:data-[state=on]:bg-slate-800 dark:data-[state=on]:text-slate-50",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline:
          "border border-slate-200 bg-transparent shadow-sm hover:bg-slate-100 " +
          "dark:border-slate-800 dark:hover:bg-slate-800",
      },
      size: {
        sm: "h-8 px-2",
        default: "h-9 px-3",
        lg: "h-10 px-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

type ToggleProps = React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>;

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  ToggleProps
>(({ className, variant = "default", size = "default", ...props }, ref) => (
  <TogglePrimitive.Root
    ref={ref}
    className={cn(toggleVariants({ variant, size }), className)}
    {...props}
  />
));

Toggle.displayName = "Toggle";

export { Toggle, toggleVariants };

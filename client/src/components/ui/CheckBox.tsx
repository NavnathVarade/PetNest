import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";

// Type-safe props
type CheckboxProps = React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;

// A theme-aware, accessible Checkbox built on Radix UI.
const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, ...props }, ref) => {
  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        "peer h-4 w-4 shrink-0 rounded-sm border border-slate-200 bg-white text-slate-900 shadow",
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=checked]:bg-slate-900 data-[state=checked]:text-white",
        "dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50",
        "dark:data-[state=checked]:bg-slate-50 dark:data-[state=checked]:text-slate-900",
        "dark:focus-visible:ring-slate-300",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
        <CheckIcon className="h-4 w-4" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
});

Checkbox.displayName = "Checkbox";

export { Checkbox };

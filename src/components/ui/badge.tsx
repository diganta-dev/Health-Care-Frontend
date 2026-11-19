import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap shadow-skeuo-sm transition-all [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "border-blue-700/30 bg-gradient-to-b from-blue-600 to-blue-700 text-white",
        secondary:
          "border-teal-700/30 bg-gradient-to-b from-teal-600 to-teal-700 text-white",
        outline:
          "border-slate-300 bg-gradient-to-b from-white to-slate-50 text-slate-700",
        ghost: "border-transparent bg-slate-100 text-slate-700 shadow-none",
        success:
          "border-emerald-600/30 bg-gradient-to-b from-emerald-500 to-emerald-600 text-white",
        softSuccess:
          "border-emerald-200 bg-gradient-to-b from-emerald-50 to-emerald-100/70 text-emerald-800",
        warning:
          "border-amber-600/30 bg-gradient-to-b from-amber-500 to-amber-600 text-white",
        softWarning:
          "border-amber-200 bg-gradient-to-b from-amber-50 to-amber-100/70 text-amber-800",
        destructive:
          "border-red-600/30 bg-gradient-to-b from-red-500 to-red-600 text-white",
        softDestructive:
          "border-red-200 bg-gradient-to-b from-red-50 to-red-100/70 text-red-800",
        softInfo:
          "border-blue-200 bg-gradient-to-b from-blue-50 to-blue-100/70 text-blue-800",
        softTeal:
          "border-teal-200 bg-gradient-to-b from-teal-50 to-teal-100/70 text-teal-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };

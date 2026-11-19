import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-xl border font-medium whitespace-nowrap transition-all duration-150 outline-none select-none cursor-pointer disabled:pointer-events-none disabled:opacity-50 active:translate-y-[1px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-blue-700/30 bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary hover:from-blue-500 hover:to-blue-600 focus-visible:ring-3 focus-visible:ring-blue-500/30 active:shadow-skeuo-btn-pressed",
        outline:
          "border-slate-300/80 bg-gradient-to-b from-white to-slate-50 text-slate-800 shadow-skeuo-btn hover:from-slate-50 hover:to-slate-100 hover:text-slate-900 focus-visible:ring-3 focus-visible:ring-slate-400/20 active:shadow-skeuo-inset-sm",
        secondary:
          "border-teal-700/20 bg-gradient-to-b from-teal-600 to-teal-700 text-white shadow-skeuo-btn hover:from-teal-500 hover:to-teal-600 focus-visible:ring-3 focus-visible:ring-teal-500/30 active:shadow-skeuo-btn-pressed",
        teal: "border-teal-700/20 bg-gradient-to-b from-teal-600 to-teal-700 text-white shadow-skeuo-btn hover:from-teal-500 hover:to-teal-600 focus-visible:ring-3 focus-visible:ring-teal-500/30 active:shadow-skeuo-btn-pressed",
        ghost:
          "border-transparent bg-transparent text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 focus-visible:ring-3 focus-visible:ring-slate-300/40 active:bg-slate-200/60 active:translate-y-0",
        destructive:
          "border-red-700/20 bg-gradient-to-b from-red-600 to-red-700 text-white shadow-skeuo-btn hover:from-red-500 hover:to-red-600 focus-visible:ring-3 focus-visible:ring-red-500/30 active:shadow-skeuo-btn-pressed",
        softDestructive:
          "border-red-200/80 bg-gradient-to-b from-red-50 to-red-100/60 text-red-700 shadow-skeuo-sm hover:from-red-100 hover:to-red-200/60 focus-visible:ring-3 focus-visible:ring-red-500/20 active:shadow-skeuo-inset-sm",
        link: "border-transparent text-blue-600 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 gap-2 px-4 text-sm",
        xs: "h-7 gap-1.5 rounded-lg px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8.5 gap-1.5 rounded-lg px-3 text-xs",
        lg: "h-11.5 gap-2.5 rounded-xl px-5 text-base",
        icon: "size-10 rounded-xl",
        "icon-sm": "size-8.5 rounded-lg",
        "icon-xs": "size-7 rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-lg": "size-11.5 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

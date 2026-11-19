import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10.5 w-full min-w-0 rounded-xl border border-slate-300/80 bg-gradient-to-b from-slate-100/60 to-white px-3.5 py-2 text-sm text-slate-900 shadow-skeuo-inset transition-all outline-none placeholder:text-slate-400 focus-visible:border-blue-600 focus-visible:ring-3 focus-visible:ring-blue-500/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-500 aria-invalid:ring-3 aria-invalid:ring-red-500/20",
        className,
      )}
      {...props}
    />
  );
}

export { Input };

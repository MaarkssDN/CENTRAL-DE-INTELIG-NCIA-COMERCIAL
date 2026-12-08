/* eslint-disable react-refresh/only-export-components */
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 active:scale-[0.97] cursor-pointer disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[#2A9D8F] to-[#E76F51] text-[#FEF8E8] shadow-[inset_0_1px_0_rgba(233,196,106,0.35),0_8px_20px_-6px_rgba(231,111,81,0.5)] hover:brightness-110",
        destructive: "bg-[#E76F51] text-[#FEF8E8] shadow-sm hover:bg-[#E76F51]/90",
        outline: "border border-line bg-surface text-[var(--color-title)] shadow-sm hover:bg-surface-2 hover:border-brand",
        secondary: "bg-surface-2 text-[var(--color-subtitle)] shadow-sm hover:brightness-95",
        ghost: "text-[var(--color-subtitle)] hover:bg-surface-2 hover:text-[var(--color-title)]",
        link: "text-[var(--color-title)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

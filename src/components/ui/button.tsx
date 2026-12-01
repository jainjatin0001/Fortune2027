import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-primary)] text-white shadow-sm hover:opacity-90 active:opacity-80",
        destructive:
          "bg-[var(--color-danger)] text-white shadow-sm hover:opacity-90 active:opacity-80",
        outline:
          "border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-foreground)] hover:bg-[var(--color-muted)] hover:border-[var(--color-border-strong)]",
        secondary:
          "bg-[var(--color-muted)] text-[var(--color-foreground)] hover:bg-[var(--color-border)]",
        ghost:
          "text-[var(--color-foreground)] hover:bg-[var(--color-muted)]",
        link: "text-[var(--color-primary)] underline-offset-4 hover:underline",
        // Public site (Classical): transparent with a 1px border, never filled.
        // Text uses accent-700 so small labels pass contrast on the cream background.
        sitePrimary:
          "rounded-[4px] border border-accent bg-transparent font-heading font-semibold text-accent-700 shadow-none hover:bg-accent/12 active:bg-accent/22 focus-visible:ring-0",
        siteSecondary:
          "rounded-[4px] border border-divider bg-transparent font-heading font-semibold text-text shadow-none hover:bg-text/7 active:bg-text/14 focus-visible:ring-0",
        siteGhost:
          "rounded-[4px] bg-transparent font-heading font-semibold text-accent-700 shadow-none hover:bg-accent/10 active:bg-accent/18 focus-visible:ring-0",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3.5",
        lg: "h-11 rounded-lg px-8",
        icon: "h-10 w-10",
        // Public site sizes (use with the site* variants)
        siteSm: "h-auto px-4 py-2 text-[15px] leading-[1.2]",
        site: "h-auto px-5 py-3 text-base leading-[1.2]",
        siteLg: "h-auto px-[22px] py-[14px] text-[17px] leading-[1.2]",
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

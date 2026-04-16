import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: 'default' | 'outline' | 'ghost' | 'secondary' | 'danger'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    // Base styles
    let baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
    
    // Variant styles
    let variantStyles = ""
    switch (variant) {
      case 'default':
        variantStyles = "bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] shadow-[var(--shadow-sm)]"
        break
      case 'secondary':
        variantStyles = "bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:bg-[var(--border-color)]"
        break
      case 'outline':
        variantStyles = "border border-[var(--border-color)] bg-transparent hover:bg-[var(--surface-elevated)] text-[var(--text-primary)]"
        break
      case 'ghost':
        variantStyles = "hover:bg-[var(--surface-elevated)] text-[var(--text-primary)]"
        break
      case 'danger':
        variantStyles = "bg-[var(--accent-error)] text-white hover:opacity-90"
        break
    }
    
    // Size styles
    let sizeStyles = ""
    switch (size) {
      case 'default':
        sizeStyles = "h-10 px-4 py-2"
        break
      case 'sm':
        sizeStyles = "h-9 rounded-md px-3"
        break
      case 'lg':
        sizeStyles = "h-11 rounded-md px-8"
        break
      case 'icon':
        sizeStyles = "h-10 w-10"
        break
    }

    return (
      <Comp
        className={cn(baseStyles, variantStyles, sizeStyles, className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }

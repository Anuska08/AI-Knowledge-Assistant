import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'outline'
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  let variantStyles = ""
  switch (variant) {
    case 'default':
      variantStyles = "bg-[var(--surface-elevated)] text-[var(--text-primary)] border-transparent"
      break
    case 'success':
      variantStyles = "bg-[var(--accent-success)] text-white border-transparent bg-opacity-20 text-[var(--accent-success)]"
      break
    case 'warning':
      variantStyles = "bg-[var(--accent-warning)] text-white border-transparent bg-opacity-20 text-[var(--accent-warning)]"
      break
    case 'error':
      variantStyles = "bg-[var(--accent-error)] text-white border-transparent bg-opacity-20 text-[var(--accent-error)]"
      break
    case 'outline':
      variantStyles = "text-[var(--text-primary)] border border-[var(--border-color)]"
      break
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold max-w-max transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variantStyles,
        className
      )}
      {...props}
    />
  )
}

export { Badge }

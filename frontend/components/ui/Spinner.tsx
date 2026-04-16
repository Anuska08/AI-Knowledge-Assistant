import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SpinnerProps extends React.SVGAttributes<SVGSVGElement> {
  size?: 'sm' | 'default' | 'lg'
}

export function Spinner({ className, size = 'default', ...props }: SpinnerProps) {
  let sizeStyles = "h-4 w-4"
  if (size === 'sm') sizeStyles = "h-3 w-3"
  if (size === 'lg') sizeStyles = "h-6 w-6"
  
  return (
    <Loader2 
      className={cn("animate-spin text-[var(--accent-primary)]", sizeStyles, className)} 
      {...props} 
    />
  )
}

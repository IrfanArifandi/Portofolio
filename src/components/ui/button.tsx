import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "accent"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
    
    const variants = {
      default: "bg-white text-black hover:bg-zinc-200 shadow-sm",
      destructive: "bg-zinc-900 text-red-400 border border-red-900/50 hover:bg-red-950",
      outline: "border border-zinc-700 bg-transparent hover:bg-zinc-900 text-white",
      secondary: "bg-zinc-900 text-zinc-200 hover:bg-zinc-800 border border-zinc-800",
      ghost: "hover:bg-zinc-900 text-zinc-300 hover:text-white",
      link: "text-white underline-offset-4 hover:underline",
      accent: "bg-white text-black hover:bg-zinc-200 shadow-sm",
    }

    const sizes = {
      default: "h-9 px-4 py-2",
      sm: "h-8 rounded-md px-3 text-xs",
      lg: "h-11 rounded-md px-6 text-sm",
      icon: "h-9 w-9",
    }

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }

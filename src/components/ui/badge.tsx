import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "accent"
}

function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const variants = {
    default: "border-zinc-700 bg-zinc-900 text-zinc-200",
    secondary: "border-zinc-800 bg-zinc-900 text-zinc-300",
    destructive: "border-red-900 bg-red-950/60 text-red-300",
    outline: "text-zinc-300 border-zinc-700 bg-transparent",
    accent: "border-zinc-700 bg-zinc-900 text-zinc-200",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-mono tracking-wide transition-colors uppercase",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }

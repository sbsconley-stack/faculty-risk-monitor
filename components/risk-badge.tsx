"use client"

import type { RiskLevel } from "@/lib/types"
import { cn } from "@/lib/utils"

interface RiskBadgeProps {
  level: RiskLevel
  size?: "sm" | "md" | "lg"
}

const riskColors: Record<RiskLevel, string> = {
  Low: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  High: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Critical: "bg-red-500/20 text-red-400 border-red-500/30",
}

const sizeClasses = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-sm",
  lg: "px-3 py-1.5 text-base",
}

export function RiskBadge({ level, size = "md" }: RiskBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-md border",
        riskColors[level],
        sizeClasses[size]
      )}
    >
      {level}
    </span>
  )
}

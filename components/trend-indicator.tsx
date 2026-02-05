"use client"

import type { ImprovementTrend } from "@/lib/types"
import { ArrowUp, ArrowDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface TrendIndicatorProps {
  trend: ImprovementTrend
}

const trendConfig: Record<
  ImprovementTrend,
  { icon: typeof ArrowUp; color: string; label: string }
> = {
  Improving: {
    icon: ArrowUp,
    color: "text-emerald-400",
    label: "Improving",
  },
  Static: {
    icon: Minus,
    color: "text-yellow-400",
    label: "Static",
  },
  Declining: {
    icon: ArrowDown,
    color: "text-red-400",
    label: "Declining",
  },
}

export function TrendIndicator({ trend }: TrendIndicatorProps) {
  const config = trendConfig[trend]
  const Icon = config.icon

  return (
    <span className={cn("inline-flex items-center gap-1", config.color)}>
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  )
}

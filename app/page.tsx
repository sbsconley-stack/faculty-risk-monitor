"use client"

import { useState } from "react"
import Link from "next/link"
import type { RiskLevel } from "@/lib/types"
import { mockFacultyRecords } from "@/lib/mock-data"
import { FacultyTable } from "@/components/faculty-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ClipboardList, AlertCircle } from "lucide-react"

const riskFilters: Array<RiskLevel | "All"> = [
  "All",
  "Critical",
  "High",
  "Medium",
  "Low",
]

const filterButtonStyles: Record<RiskLevel | "All", string> = {
  All: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  Critical: "bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30",
  High: "bg-orange-500/20 text-orange-400 border-orange-500/30 hover:bg-orange-500/30",
  Medium:
    "bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30",
  Low: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30",
}

function calculateDaysUntilDeadline(): number {
  const deadline = new Date("2026-04-26")
  const today = new Date()
  const diffTime = deadline.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export default function DashboardPage() {
  const [filter, setFilter] = useState<RiskLevel | "All">("All")

  const daysUntilDeadline = calculateDaysUntilDeadline()
  const criticalCount = mockFacultyRecords.filter(
    (r) => r.riskLevel === "Critical"
  ).length
  const highCount = mockFacultyRecords.filter(
    (r) => r.riskLevel === "High"
  ).length

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-foreground tracking-tight">
              Faculty Training Risk Monitor
            </h1>
            <p className="text-muted-foreground mt-1">
              WCAG 2.1 Level AA Accessibility Training Compliance
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/audit-log" className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4" aria-hidden="true" />
              View Audit Log
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Days Until Deadline
                  </p>
                  <p className="text-3xl font-semibold text-foreground mt-1">
                    {daysUntilDeadline}
                  </p>
                </div>
                <div className="text-muted-foreground text-sm">
                  April 26, 2026
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Critical Attention
                  </p>
                  <p className="text-3xl font-semibold text-red-400 mt-1">
                    {criticalCount}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-red-500/10">
                  <AlertCircle
                    className="h-5 w-5 text-red-400"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    High Attention
                  </p>
                  <p className="text-3xl font-semibold text-orange-400 mt-1">
                    {highCount}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <AlertCircle
                    className="h-5 w-5 text-orange-400"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Human-in-the-loop notice */}
        <Card className="bg-secondary/30 border-border mb-6">
          <CardContent className="py-4">
            <p className="text-sm text-muted-foreground text-center">
              <span className="font-medium text-foreground">
                All suggestions require your review.
              </span>{" "}
              You are the decision-maker.
            </p>
          </CardContent>
        </Card>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {riskFilters.map((level) => (
            <Button
              key={level}
              variant={filter === level ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(level)}
              className={
                filter === level
                  ? filterButtonStyles[level]
                  : "border-border text-muted-foreground hover:text-foreground"
              }
            >
              {level}
              {level !== "All" && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({mockFacultyRecords.filter((r) => r.riskLevel === level).length})
                </span>
              )}
            </Button>
          ))}
        </div>

        {/* Faculty Table */}
        <FacultyTable records={mockFacultyRecords} filter={filter} />
      </div>
    </main>
  )
}

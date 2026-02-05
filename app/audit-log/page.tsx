"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { mockDecisionLogs, mockFacultyRecords } from "@/lib/mock-data"
import type { RiskLevel, DecisionType, OutcomeStatus } from "@/lib/types"
import { RiskBadge } from "@/components/risk-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ArrowLeft, Download, ChevronDown, ChevronUp } from "lucide-react"

const allFacultyIds = ["All", ...mockFacultyRecords.map((r) => r.facultyId)]
const riskLevels: Array<RiskLevel | "All"> = [
  "All",
  "Critical",
  "High",
  "Medium",
  "Low",
]
const decisionTypes: Array<DecisionType | "All"> = [
  "All",
  "Acted on Suggestion",
  "Dismissed Flag",
  "Override Agent Assessment",
  "Request More Information",
]

function getOutcomeColor(outcome: OutcomeStatus): string {
  switch (outcome) {
    case "Yes":
      return "text-emerald-400"
    case "No":
      return "text-red-400"
    case "Pending":
      return "text-yellow-400"
  }
}

export default function AuditLogPage() {
  const [facultyFilter, setFacultyFilter] = useState<string>("All")
  const [riskFilter, setRiskFilter] = useState<RiskLevel | "All">("All")
  const [decisionFilter, setDecisionFilter] = useState<DecisionType | "All">(
    "All"
  )
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())

  const filteredLogs = useMemo(() => {
    return mockDecisionLogs.filter((log) => {
      if (facultyFilter !== "All" && log.facultyId !== facultyFilter)
        return false
      if (riskFilter !== "All" && log.riskLevel !== riskFilter) return false
      if (decisionFilter !== "All" && log.chairDecision !== decisionFilter)
        return false
      if (dateFrom && new Date(log.flagDate) < new Date(dateFrom)) return false
      if (dateTo && new Date(log.flagDate) > new Date(dateTo)) return false
      return true
    })
  }, [facultyFilter, riskFilter, decisionFilter, dateFrom, dateTo])

  const toggleRowExpansion = (id: string) => {
    setExpandedRows((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleExportCSV = () => {
    const headers = [
      "Faculty ID",
      "Flag Date",
      "Risk Level",
      "Agent Suggestion",
      "Chair Decision",
      "Chair Rationale",
      "Response Time (hrs)",
      "Outcome",
    ]

    const rows = filteredLogs.map((log) => [
      log.facultyId,
      log.flagDate,
      log.riskLevel,
      `"${log.agentSuggestion.replace(/"/g, '""')}"`,
      log.chairDecision,
      `"${log.chairRationale.replace(/"/g, '""')}"`,
      log.responseTimeHours,
      log.outcome,
    ])

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `audit-log-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Button variant="ghost" asChild className="mb-6 -ml-2">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Dashboard
          </Link>
        </Button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-foreground tracking-tight">
              Decision & Outcome Log
            </h1>
            <p className="text-muted-foreground mt-1">
              Review past decisions and their outcomes
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-transparent"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Export CSV
          </Button>
        </div>

        {/* Filters */}
        <Card className="bg-card border-border mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Faculty ID
                </label>
                <Select value={facultyFilter} onValueChange={setFacultyFilter}>
                  <SelectTrigger className="bg-secondary/30 border-border">
                    <SelectValue placeholder="Select faculty" />
                  </SelectTrigger>
                  <SelectContent>
                    {allFacultyIds.map((id) => (
                      <SelectItem key={id} value={id}>
                        {id}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Risk Level
                </label>
                <Select
                  value={riskFilter}
                  onValueChange={(v) => setRiskFilter(v as RiskLevel | "All")}
                >
                  <SelectTrigger className="bg-secondary/30 border-border">
                    <SelectValue placeholder="Select risk level" />
                  </SelectTrigger>
                  <SelectContent>
                    {riskLevels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Decision Type
                </label>
                <Select
                  value={decisionFilter}
                  onValueChange={(v) =>
                    setDecisionFilter(v as DecisionType | "All")
                  }
                >
                  <SelectTrigger className="bg-secondary/30 border-border">
                    <SelectValue placeholder="Select decision type" />
                  </SelectTrigger>
                  <SelectContent>
                    {decisionTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Date From
                </label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full px-3 py-2 rounded-md bg-secondary/30 border border-border text-foreground text-sm"
                />
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Date To
                </label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full px-3 py-2 rounded-md bg-secondary/30 border border-border text-foreground text-sm"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-medium">
                    Faculty ID
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Flag Date
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Risk Level
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Agent Suggestion
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Chair Decision
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Chair Rationale
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Response Time
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Outcome
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      className="text-center py-8 text-muted-foreground"
                    >
                      No decision logs found for the selected filters.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLogs.map((log) => (
                    <TableRow
                      key={log.id}
                      className="border-border hover:bg-secondary/50"
                    >
                      <TableCell className="font-medium text-foreground">
                        {log.facultyId}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(log.flagDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <RiskBadge level={log.riskLevel} size="sm" />
                      </TableCell>
                      <TableCell className="max-w-48">
                        <Dialog>
                          <DialogTrigger asChild>
                            <button
                              className="text-left text-foreground hover:text-primary truncate block max-w-full"
                              title={log.agentSuggestion}
                            >
                              {log.agentSuggestion.length > 50
                                ? `${log.agentSuggestion.substring(0, 50)}...`
                                : log.agentSuggestion}
                            </button>
                          </DialogTrigger>
                          <DialogContent className="bg-card border-border">
                            <DialogHeader>
                              <DialogTitle className="text-foreground">
                                Agent Suggestion
                              </DialogTitle>
                            </DialogHeader>
                            <p className="text-muted-foreground leading-relaxed">
                              {log.agentSuggestion}
                            </p>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                      <TableCell className="text-foreground">
                        {log.chairDecision}
                      </TableCell>
                      <TableCell className="max-w-48">
                        <Dialog>
                          <DialogTrigger asChild>
                            <button
                              className="text-left text-foreground hover:text-primary truncate block max-w-full"
                              title={log.chairRationale}
                            >
                              {log.chairRationale.length > 50
                                ? `${log.chairRationale.substring(0, 50)}...`
                                : log.chairRationale}
                            </button>
                          </DialogTrigger>
                          <DialogContent className="bg-card border-border">
                            <DialogHeader>
                              <DialogTitle className="text-foreground">
                                Chair Rationale
                              </DialogTitle>
                            </DialogHeader>
                            <p className="text-muted-foreground leading-relaxed">
                              {log.chairRationale}
                            </p>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                      <TableCell className="text-foreground">
                        {log.responseTimeHours}h
                      </TableCell>
                      <TableCell className={getOutcomeColor(log.outcome)}>
                        {log.outcome === "Yes"
                          ? "Compliant"
                          : log.outcome === "No"
                            ? "Not Compliant"
                            : "Pending"}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mt-4">
          Showing {filteredLogs.length} of {mockDecisionLogs.length} records
        </p>
      </div>
    </main>
  )
}

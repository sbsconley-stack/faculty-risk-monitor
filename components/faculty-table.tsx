"use client"

import Link from "next/link"
import type { FacultyRecord, RiskLevel } from "@/lib/types"
import { RiskBadge } from "./risk-badge"
import { TrendIndicator } from "./trend-indicator"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface FacultyTableProps {
  records: FacultyRecord[]
  filter: RiskLevel | "All"
}

export function FacultyTable({ records, filter }: FacultyTableProps) {
  const filteredRecords =
    filter === "All"
      ? records
      : records.filter((r) => r.riskLevel === filter)

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="text-muted-foreground font-medium">
              Faculty ID
            </TableHead>
            <TableHead className="text-muted-foreground font-medium">
              Risk Level
            </TableHead>
            <TableHead className="text-muted-foreground font-medium">
              Mastery Score
            </TableHead>
            <TableHead className="text-muted-foreground font-medium">
              Timeline Ratio
            </TableHead>
            <TableHead className="text-muted-foreground font-medium">
              Improvement Trend
            </TableHead>
            <TableHead className="text-muted-foreground font-medium">
              Days Until Deadline
            </TableHead>
            <TableHead className="text-muted-foreground font-medium">
              Last Updated
            </TableHead>
            <TableHead className="text-muted-foreground font-medium">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredRecords.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                className="text-center py-8 text-muted-foreground"
              >
                No faculty records found for the selected filter.
              </TableCell>
            </TableRow>
          ) : (
            filteredRecords.map((record) => (
              <TableRow
                key={record.id}
                className="border-border hover:bg-secondary/50"
              >
                <TableCell className="font-medium text-foreground">
                  {record.facultyId}
                </TableCell>
                <TableCell>
                  <RiskBadge level={record.riskLevel} size="sm" />
                </TableCell>
                <TableCell className="text-foreground">
                  {record.masteryScore}/{record.maxMasteryScore}
                </TableCell>
                <TableCell className="text-foreground">
                  {record.timelineRatio}%
                </TableCell>
                <TableCell>
                  <TrendIndicator trend={record.improvementTrend} />
                </TableCell>
                <TableCell className="text-foreground">
                  {record.daysUntilDeadline} days
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {record.lastUpdated}
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/faculty/${record.id}`}>View Details</Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

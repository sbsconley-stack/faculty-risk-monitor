"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { mockFacultyRecords } from "@/lib/mock-data"
import { LEARNING_OBJECTIVES, ASSESSMENT_DOMAINS } from "@/lib/types"
import { RiskBadge } from "@/components/risk-badge"
import { TrendIndicator } from "@/components/trend-indicator"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ArrowLeft, Lightbulb, AlertTriangle } from "lucide-react"

function calculateDaysUntilDeadline(): number {
  const deadline = new Date("2026-04-26")
  const today = new Date()
  const diffTime = deadline.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default function FacultyDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const faculty = mockFacultyRecords.find((r) => r.id === id)

  if (!faculty) {
    notFound()
  }

  const daysUntilDeadline = calculateDaysUntilDeadline()

  // Signal evidence data
  const signalEvidence = [
    {
      signal: "Mastery Score",
      current: `${faculty.masteryScore}/${faculty.maxMasteryScore}`,
      required: "14/14",
      gap:
        faculty.maxMasteryScore - faculty.masteryScore > 0
          ? `${faculty.maxMasteryScore - faculty.masteryScore} objectives`
          : "None",
    },
    {
      signal: "Timeline Ratio",
      current: `${faculty.timelineRatio}%`,
      required: "100%",
      gap:
        100 - faculty.timelineRatio > 0
          ? `${100 - faculty.timelineRatio}%`
          : "None",
    },
    {
      signal: "Improvement Trend",
      current: faculty.improvementTrend,
      required: "Improving",
      gap: faculty.improvementTrend === "Improving" ? "None" : "Attention needed",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Button variant="ghost" asChild className="mb-6 -ml-2">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Dashboard
          </Link>
        </Button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">
            Risk Assessment: {faculty.facultyId}
          </h1>
        </div>

        {/* Section 1: Status Summary */}
        <Card className="bg-card border-border mb-6">
          <CardHeader>
            <CardTitle className="text-lg text-foreground">
              Status Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Current Risk Level
                </p>
                <RiskBadge level={faculty.riskLevel} size="lg" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Assessment Date
                </p>
                <p className="text-foreground font-medium">
                  {new Date(faculty.assessmentDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Days Until April 26, 2026
                </p>
                <p className="text-foreground font-medium text-xl">
                  {daysUntilDeadline} days
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 2: Signal Evidence */}
        <Card className="bg-card border-border mb-6">
          <CardHeader>
            <CardTitle className="text-lg text-foreground">
              Signal Evidence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Signal</TableHead>
                  <TableHead className="text-muted-foreground">
                    Current Score
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Required Threshold
                  </TableHead>
                  <TableHead className="text-muted-foreground">Gap</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {signalEvidence.map((row) => (
                  <TableRow key={row.signal} className="border-border">
                    <TableCell className="font-medium text-foreground">
                      {row.signal}
                    </TableCell>
                    <TableCell className="text-foreground">
                      {row.signal === "Improvement Trend" ? (
                        <TrendIndicator trend={faculty.improvementTrend} />
                      ) : (
                        row.current
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {row.required}
                    </TableCell>
                    <TableCell
                      className={
                        row.gap === "None"
                          ? "text-emerald-400"
                          : "text-orange-400"
                      }
                    >
                      {row.gap}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Section 3: Learning Objective Gaps */}
        <Card className="bg-card border-border mb-6">
          <CardHeader>
            <CardTitle className="text-lg text-foreground">
              Learning Objective Gaps
            </CardTitle>
          </CardHeader>
          <CardContent>
            {faculty.learningObjectiveGaps.length === 0 ? (
              <p className="text-emerald-400">
                All learning objectives have been mastered.
              </p>
            ) : (
              <ul className="space-y-2">
                {LEARNING_OBJECTIVES.map((objective, index) => {
                  const hasGap = faculty.learningObjectiveGaps.includes(objective)
                  return (
                    <li
                      key={objective}
                      className={`flex items-center gap-3 ${
                        hasGap ? "text-orange-400" : "text-muted-foreground"
                      }`}
                    >
                      <span className="w-5 text-center text-sm">{index + 1}.</span>
                      <span className={hasGap ? "font-medium" : ""}>
                        {objective}
                      </span>
                      {hasGap && (
                        <span className="text-xs bg-orange-500/20 px-2 py-0.5 rounded">
                          Below mastery
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Section 4: Assessment Domain Gaps */}
        <Card className="bg-card border-border mb-6">
          <CardHeader>
            <CardTitle className="text-lg text-foreground">
              Assessment Domain Gaps
            </CardTitle>
          </CardHeader>
          <CardContent>
            {faculty.assessmentDomainGaps.length === 0 ? (
              <p className="text-emerald-400">
                All assessment domains have been met.
              </p>
            ) : (
              <ul className="space-y-2">
                {ASSESSMENT_DOMAINS.map((domain, index) => {
                  const hasGap = faculty.assessmentDomainGaps.includes(domain)
                  return (
                    <li
                      key={domain}
                      className={`flex items-center gap-3 ${
                        hasGap ? "text-orange-400" : "text-muted-foreground"
                      }`}
                    >
                      <span className="w-5 text-center text-sm">{index + 1}.</span>
                      <span className={hasGap ? "font-medium" : ""}>{domain}</span>
                      {hasGap && (
                        <span className="text-xs bg-orange-500/20 px-2 py-0.5 rounded">
                          Not met
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Section 5: Agent Suggestion */}
        <Card className="bg-secondary/50 border-border mb-6">
          <CardHeader>
            <CardTitle className="text-lg text-foreground flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-400" aria-hidden="true" />
              Agent Suggestion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed">
              {faculty.agentSuggestion}
            </p>
          </CardContent>
        </Card>

        {/* Section 6: Rationale */}
        <Card className="bg-card border-border mb-8">
          <CardHeader>
            <CardTitle className="text-lg text-foreground flex items-center gap-2">
              <AlertTriangle
                className="h-5 w-5 text-muted-foreground"
                aria-hidden="true"
              />
              Rationale
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {faculty.rationale}
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild className="bg-primary text-primary-foreground">
            <Link href={`/faculty/${faculty.id}/document?action=act`}>
              Act on Suggestion
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/faculty/${faculty.id}/document?action=dismiss`}>
              Dismiss Flag
            </Link>
          </Button>
          <Button variant="ghost" asChild className="text-muted-foreground">
            <Link href="/">Return to Dashboard</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}

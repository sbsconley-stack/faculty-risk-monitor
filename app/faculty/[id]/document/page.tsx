"use client"

import React from "react"

import { use, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { notFound } from "next/navigation"
import { mockFacultyRecords } from "@/lib/mock-data"
import type { DecisionType } from "@/lib/types"
import { RiskBadge } from "@/components/risk-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, CheckCircle } from "lucide-react"

interface PageProps {
  params: Promise<{ id: string }>
}

const decisionTypes: { value: DecisionType; label: string }[] = [
  { value: "Acted on Suggestion", label: "Acted on Suggestion" },
  { value: "Dismissed Flag", label: "Dismissed Flag" },
  { value: "Override Agent Assessment", label: "Override Agent Assessment" },
  { value: "Request More Information", label: "Request More Information" },
]

export default function DocumentDecisionPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const action = searchParams.get("action")

  const faculty = mockFacultyRecords.find((r) => r.id === id)

  const [selectedDecision, setSelectedDecision] = useState<DecisionType | null>(
    action === "act"
      ? "Acted on Suggestion"
      : action === "dismiss"
        ? "Dismissed Flag"
        : null
  )
  const [rationale, setRationale] = useState("")
  const [followUpDate, setFollowUpDate] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!faculty) {
    notFound()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedDecision || !rationale.trim()) {
      return
    }

    setIsSubmitting(true)

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 800)
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="bg-card border-border">
            <CardContent className="pt-8 pb-8">
              <div className="text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                  <CheckCircle
                    className="h-6 w-6 text-emerald-400"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Decision Documented
                </h2>
                <p className="text-muted-foreground mb-6">
                  Your decision for {faculty.facultyId} has been logged
                  successfully.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button asChild>
                    <Link href="/">Return to Dashboard</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href={`/faculty/${faculty.id}`}>
                      View Faculty Details
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Button variant="ghost" asChild className="mb-6 -ml-2">
          <Link
            href={`/faculty/${faculty.id}`}
            className="flex items-center gap-2 text-muted-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Risk Assessment
          </Link>
        </Button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground tracking-tight mb-2">
            Document Your Decision
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">{faculty.facultyId}</span>
            <RiskBadge level={faculty.riskLevel} size="sm" />
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Card className="bg-card border-border mb-6">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">
                Decision Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {decisionTypes.map((type) => (
                  <label
                    key={type.value}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedDecision === type.value
                        ? "border-primary bg-secondary/50"
                        : "border-border hover:bg-secondary/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="decisionType"
                      value={type.value}
                      checked={selectedDecision === type.value}
                      onChange={() => setSelectedDecision(type.value)}
                      className="h-4 w-4 text-primary"
                    />
                    <span className="text-foreground">{type.label}</span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border mb-6">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">
                Your Rationale
                <span className="text-red-400 ml-1">*</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                id="rationale"
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                placeholder="Explain your decision and any relevant context..."
                className="min-h-32 bg-secondary/30 border-border text-foreground placeholder:text-muted-foreground"
                required
              />
              <p className="text-xs text-muted-foreground mt-2">
                This rationale will be logged for threshold calibration review.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border mb-6">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">
                Follow-up Date
                <span className="text-muted-foreground text-sm font-normal ml-2">
                  (Optional)
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Label htmlFor="followUpDate" className="sr-only">
                Follow-up Date
              </Label>
              <input
                type="date"
                id="followUpDate"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 rounded-md bg-secondary/30 border border-border text-foreground"
              />
            </CardContent>
          </Card>

          {/* Footer notice */}
          <Card className="bg-secondary/30 border-border mb-6">
            <CardContent className="py-4">
              <p className="text-sm text-muted-foreground text-center">
                This decision will be logged for threshold calibration review.
              </p>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="submit"
              disabled={!selectedDecision || !rationale.trim() || isSubmitting}
              className="bg-primary text-primary-foreground"
            >
              {isSubmitting ? "Submitting..." : "Submit Decision"}
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link href={`/faculty/${faculty.id}`}>Cancel</Link>
            </Button>
          </div>
        </form>
      </div>
    </main>
  )
}

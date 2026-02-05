export type RiskLevel = "Low" | "Medium" | "High" | "Critical"
export type ImprovementTrend = "Improving" | "Static" | "Declining"
export type DecisionType =
  | "Acted on Suggestion"
  | "Dismissed Flag"
  | "Override Agent Assessment"
  | "Request More Information"
export type OutcomeStatus = "Yes" | "No" | "Pending"

export interface FacultyRecord {
  id: string
  facultyId: string
  riskLevel: RiskLevel
  masteryScore: number
  maxMasteryScore: number
  timelineRatio: number
  improvementTrend: ImprovementTrend
  daysUntilDeadline: number
  lastUpdated: string
  assessmentDate: string
  agentSuggestion: string
  rationale: string
  learningObjectiveGaps: string[]
  assessmentDomainGaps: string[]
}

export interface DecisionLog {
  id: string
  facultyId: string
  flagDate: string
  riskLevel: RiskLevel
  agentSuggestion: string
  chairDecision: DecisionType
  chairRationale: string
  responseTimeHours: number
  outcome: OutcomeStatus
  createdAt: string
}

export const LEARNING_OBJECTIVES = [
  "Headings",
  "Lists",
  "Descriptive Links",
  "Color and Flashing",
  "Alt Text",
  "Captioning & Transcripts",
  "Accessible Documents/Presentations/PDFs",
] as const

export const ASSESSMENT_DOMAINS = [
  "Stem Quality",
  "Lead-in Clarity",
  "Options & Distractors",
  "Cognitive Level & Alignment",
] as const

export const DEADLINE_DATE = new Date("2026-04-26")

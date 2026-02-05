import type { FacultyRecord, DecisionLog } from "./types"

function calculateDaysUntilDeadline(): number {
  const deadline = new Date("2026-04-26")
  const today = new Date()
  const diffTime = deadline.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export const mockFacultyRecords: FacultyRecord[] = [
  {
    id: "1",
    facultyId: "FAC-2024-001",
    riskLevel: "Critical",
    masteryScore: 4,
    maxMasteryScore: 14,
    timelineRatio: 28,
    improvementTrend: "Declining",
    daysUntilDeadline: calculateDaysUntilDeadline(),
    lastUpdated: "2026-02-02",
    assessmentDate: "2026-02-02",
    agentSuggestion:
      "Schedule immediate one-on-one consultation to address Alt Text and Captioning gaps. Consider providing supplemental training resources focused on multimedia accessibility.",
    rationale:
      "Faculty member shows declining mastery with only 4/14 objectives met and 28% timeline completion. Multiple critical learning gaps in Alt Text and Captioning require urgent attention before the April deadline.",
    learningObjectiveGaps: [
      "Alt Text",
      "Captioning & Transcripts",
      "Accessible Documents/Presentations/PDFs",
      "Descriptive Links",
    ],
    assessmentDomainGaps: ["Stem Quality", "Lead-in Clarity"],
  },
  {
    id: "2",
    facultyId: "FAC-2024-002",
    riskLevel: "High",
    masteryScore: 7,
    maxMasteryScore: 14,
    timelineRatio: 45,
    improvementTrend: "Static",
    daysUntilDeadline: calculateDaysUntilDeadline(),
    lastUpdated: "2026-02-01",
    assessmentDate: "2026-02-01",
    agentSuggestion:
      "Recommend targeted workshop on Accessible Documents. Faculty shows understanding of basic concepts but needs reinforcement on PDF remediation techniques.",
    rationale:
      "Progress has stalled at 50% mastery with no improvement over the past two assessment periods. Timeline ratio of 45% suggests risk of not completing by deadline without intervention.",
    learningObjectiveGaps: [
      "Accessible Documents/Presentations/PDFs",
      "Color and Flashing",
    ],
    assessmentDomainGaps: ["Options & Distractors"],
  },
  {
    id: "3",
    facultyId: "FAC-2024-003",
    riskLevel: "Medium",
    masteryScore: 10,
    maxMasteryScore: 14,
    timelineRatio: 72,
    improvementTrend: "Improving",
    daysUntilDeadline: calculateDaysUntilDeadline(),
    lastUpdated: "2026-02-03",
    assessmentDate: "2026-02-03",
    agentSuggestion:
      "Continue current learning path. Consider providing advanced resources on Cognitive Level & Alignment to accelerate completion.",
    rationale:
      "Faculty member is progressing well with improving trend. Minor gaps in assessment domains may benefit from additional support materials but overall trajectory is positive.",
    learningObjectiveGaps: ["Lists"],
    assessmentDomainGaps: ["Cognitive Level & Alignment"],
  },
  {
    id: "4",
    facultyId: "FAC-2024-004",
    riskLevel: "Low",
    masteryScore: 13,
    maxMasteryScore: 14,
    timelineRatio: 95,
    improvementTrend: "Improving",
    daysUntilDeadline: calculateDaysUntilDeadline(),
    lastUpdated: "2026-02-04",
    assessmentDate: "2026-02-04",
    agentSuggestion:
      "Faculty is on track for completion. No immediate action required. Monitor for final objective completion.",
    rationale:
      "Excellent progress with 13/14 objectives mastered and 95% timeline completion. Faculty is expected to complete training well before the April deadline.",
    learningObjectiveGaps: [],
    assessmentDomainGaps: [],
  },
  {
    id: "5",
    facultyId: "FAC-2024-005",
    riskLevel: "Critical",
    masteryScore: 2,
    maxMasteryScore: 14,
    timelineRatio: 15,
    improvementTrend: "Declining",
    daysUntilDeadline: calculateDaysUntilDeadline(),
    lastUpdated: "2026-02-01",
    assessmentDate: "2026-02-01",
    agentSuggestion:
      "Urgent escalation recommended. Consider direct outreach from department leadership to discuss training barriers and develop accelerated completion plan.",
    rationale:
      "Severe risk with only 2/14 objectives met and declining trend. At current pace, faculty will not meet the April deadline. Immediate intervention required to identify and address obstacles.",
    learningObjectiveGaps: [
      "Headings",
      "Lists",
      "Descriptive Links",
      "Alt Text",
      "Captioning & Transcripts",
      "Accessible Documents/Presentations/PDFs",
    ],
    assessmentDomainGaps: [
      "Stem Quality",
      "Lead-in Clarity",
      "Options & Distractors",
      "Cognitive Level & Alignment",
    ],
  },
  {
    id: "6",
    facultyId: "FAC-2024-006",
    riskLevel: "Medium",
    masteryScore: 9,
    maxMasteryScore: 14,
    timelineRatio: 60,
    improvementTrend: "Static",
    daysUntilDeadline: calculateDaysUntilDeadline(),
    lastUpdated: "2026-02-02",
    assessmentDate: "2026-02-02",
    agentSuggestion:
      "Suggest peer mentoring pairing with a faculty member who has completed training. Focus areas: Headings structure and Color contrast requirements.",
    rationale:
      "Moderate progress but static trend is concerning. Faculty may benefit from alternative learning approaches or peer support to reinvigorate engagement with training materials.",
    learningObjectiveGaps: ["Headings", "Color and Flashing"],
    assessmentDomainGaps: ["Lead-in Clarity"],
  },
  {
    id: "7",
    facultyId: "FAC-2024-007",
    riskLevel: "High",
    masteryScore: 6,
    maxMasteryScore: 14,
    timelineRatio: 38,
    improvementTrend: "Declining",
    daysUntilDeadline: calculateDaysUntilDeadline(),
    lastUpdated: "2026-02-03",
    assessmentDate: "2026-02-03",
    agentSuggestion:
      "Recommend scheduling weekly check-ins to monitor progress. Provide structured timeline with intermediate milestones for remaining objectives.",
    rationale:
      "Declining trend from previous assessment period with significant gaps in multiple areas. Without structured intervention, completion by deadline is unlikely.",
    learningObjectiveGaps: [
      "Descriptive Links",
      "Captioning & Transcripts",
      "Accessible Documents/Presentations/PDFs",
    ],
    assessmentDomainGaps: ["Stem Quality", "Cognitive Level & Alignment"],
  },
  {
    id: "8",
    facultyId: "FAC-2024-008",
    riskLevel: "Low",
    masteryScore: 12,
    maxMasteryScore: 14,
    timelineRatio: 88,
    improvementTrend: "Improving",
    daysUntilDeadline: calculateDaysUntilDeadline(),
    lastUpdated: "2026-02-04",
    assessmentDate: "2026-02-04",
    agentSuggestion:
      "On track for successful completion. Optional: Offer opportunity to become peer mentor after training completion.",
    rationale:
      "Strong progress with consistent improvement. Faculty demonstrates commitment to training and is expected to complete all objectives ahead of schedule.",
    learningObjectiveGaps: ["Color and Flashing"],
    assessmentDomainGaps: [],
  },
]

export const mockDecisionLogs: DecisionLog[] = [
  {
    id: "1",
    facultyId: "FAC-2024-001",
    flagDate: "2026-01-15",
    riskLevel: "High",
    agentSuggestion:
      "Schedule consultation to address emerging gaps in Alt Text comprehension.",
    chairDecision: "Acted on Suggestion",
    chairRationale:
      "Agreed with agent assessment. Scheduled 30-minute consultation for January 20th to review Alt Text requirements and provide additional examples.",
    responseTimeHours: 4,
    outcome: "Pending",
    createdAt: "2026-01-15T14:30:00Z",
  },
  {
    id: "2",
    facultyId: "FAC-2024-002",
    flagDate: "2026-01-10",
    riskLevel: "Medium",
    agentSuggestion:
      "Recommend supplemental workshop on document accessibility.",
    chairDecision: "Dismissed Flag",
    chairRationale:
      "Faculty is on sabbatical until January 25th. Will reassess after return. Current flag not actionable due to circumstances.",
    responseTimeHours: 12,
    outcome: "Pending",
    createdAt: "2026-01-10T16:45:00Z",
  },
  {
    id: "3",
    facultyId: "FAC-2024-005",
    flagDate: "2026-01-08",
    riskLevel: "Critical",
    agentSuggestion:
      "Urgent intervention required. Recommend immediate meeting with faculty to discuss training barriers.",
    chairDecision: "Acted on Suggestion",
    chairRationale:
      "Met with faculty on January 9th. Identified technical issues with LMS access. IT support engaged to resolve. Follow-up scheduled.",
    responseTimeHours: 2,
    outcome: "Pending",
    createdAt: "2026-01-08T10:15:00Z",
  },
  {
    id: "4",
    facultyId: "FAC-2024-003",
    flagDate: "2026-01-05",
    riskLevel: "Medium",
    agentSuggestion: "Provide additional resources on list structure accessibility.",
    chairDecision: "Override Agent Assessment",
    chairRationale:
      "Faculty has prior accessibility certification. Current assessment may not reflect actual competency. Requested skills verification assessment instead.",
    responseTimeHours: 24,
    outcome: "Yes",
    createdAt: "2026-01-05T09:00:00Z",
  },
  {
    id: "5",
    facultyId: "FAC-2024-007",
    flagDate: "2026-01-20",
    riskLevel: "High",
    agentSuggestion:
      "Recommend structured check-in schedule to monitor declining progress.",
    chairDecision: "Request More Information",
    chairRationale:
      "Need to understand faculty workload this semester before determining appropriate intervention. Requested teaching schedule from admin.",
    responseTimeHours: 8,
    outcome: "Pending",
    createdAt: "2026-01-20T11:30:00Z",
  },
]

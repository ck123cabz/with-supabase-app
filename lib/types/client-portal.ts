import { LucideIcon } from "lucide-react"

// Base types for the client portal system
export interface CampaignData {
  id: string
  title: string
  company: string
  position: string
  status: "draft" | "active" | "paused" | "completed" | "cancelled"
  createdAt: Date
  updatedAt: Date
  currentPhase: number
  progress: number
  estimatedCompletion: Date
  budget: {
    min: number
    max: number
    currency: string
  }
  location: string
  workType: "remote" | "hybrid" | "onsite"
  urgency: "low" | "medium" | "high" | "urgent"
}

// Phase management types
export interface PhaseData {
  id: number
  title: string
  description: string
  icon: LucideIcon
  status: "locked" | "active" | "completed" | "skipped"
  estimatedTime: string
  actualTime?: string
  currentStep?: string
  progress?: number
  completedAt?: Date
  dueDate?: Date
  requirements?: string[]
  deliverables?: string[]
  dependencies?: number[] // Phase IDs that must be completed first
}

export interface PhaseProgress {
  phaseId: number
  status: PhaseData['status']
  startedAt?: Date
  completedAt?: Date
  progress: number
  currentStep?: string
  timeSpent?: number // in minutes
  notes?: string
}

// Candidate-related types
export interface CandidateProfile {
  id: string
  name: string
  email: string
  phone?: string
  title: string
  company: string
  location: string
  timezone: string
  experience: string
  education: string
  matchScore: number
  avatar?: string
  linkedinUrl?: string
  githubUrl?: string
  portfolioUrl?: string
  
  // Skills and expertise
  skills: string[]
  certifications: string[]
  languages: Array<{
    name: string
    proficiency: "basic" | "intermediate" | "advanced" | "native"
  }>
  
  // Profile content
  summary: string
  highlights: string[]
  videoIntroUrl?: string
  resumeUrl?: string
  
  // Availability and preferences
  availability: {
    status: "available" | "interviewing" | "not-looking" | "considering"
    noticePeriod: string
    preferredTimes: string[]
    unavailableDates: Date[]
    workingHours: {
      start: string
      end: string
    }
  }
  
  // Compensation
  compensation: {
    current?: string
    expected: string
    flexible: boolean
    negotiable: boolean
    benefits?: string[]
  }
  
  // Work preferences
  workStyle: {
    remote: boolean
    hybrid: boolean
    onsite: boolean
    timezone: string
    preferredLocation?: string
  }
  
  // Portfolio and achievements
  portfolio: {
    projects: Array<{
      name: string
      description: string
      technologies: string[]
      link?: string
      imageUrl?: string
      role: string
      duration: string
    }>
    achievements: string[]
    publications?: string[]
    awards?: string[]
  }
  
  // AI insights
  aiInsights: {
    personalityProfile: {
      communicationStyle: string
      workPreferences: string[]
      teamFit: number
      cultureFit: number
    }
    technicalAssessment: {
      overallScore: number
      strengths: string[]
      areasForGrowth: string[]
      recommendations: string[]
    }
    riskFactors: Array<{
      factor: string
      severity: "low" | "medium" | "high"
      description: string
    }>
  }
  
  // Interaction history
  interactions: Array<{
    id: string
    type: "email" | "call" | "meeting" | "interview" | "note"
    date: Date
    summary: string
    outcome?: string
    nextSteps?: string
    rating?: number
  }>
  
  // Status and tracking
  status: "sourced" | "contacted" | "responded" | "interviewing" | "offer" | "hired" | "rejected" | "withdrawn"
  source: "ai-sourcing" | "referral" | "application" | "headhunting" | "linkedin"
  tags: string[]
  isFavorited: boolean
  isSelected: boolean
  createdAt: Date
  updatedAt: Date
}

// Interview and scheduling types
export interface InterviewData {
  id: string
  candidateId: string
  candidate: Pick<CandidateProfile, 'id' | 'name' | 'title' | 'avatar' | 'email' | 'phone' | 'timezone'>
  type: "screening" | "technical" | "behavioral" | "cultural" | "panel" | "final" | "reference"
  round: number
  
  // Scheduling
  date: Date
  startTime: string
  endTime: string
  duration: number // in minutes
  timezone: string
  
  // Location and format
  format: "video" | "phone" | "in-person"
  location?: string
  meetingLink?: string
  meetingPassword?: string
  
  // Participants
  interviewers: Array<{
    id: string
    name: string
    title: string
    email: string
    avatar?: string
    role: "primary" | "secondary" | "observer"
  }>
  
  // Content and preparation
  agenda?: string[]
  questions?: Array<{
    question: string
    category: "technical" | "behavioral" | "cultural" | "situational"
    expectedDuration: number
  }>
  materials?: Array<{
    name: string
    type: "document" | "code" | "presentation"
    url: string
  }>
  
  // Status and outcomes
  status: "scheduled" | "confirmed" | "in-progress" | "completed" | "cancelled" | "rescheduled"
  outcome?: {
    rating: number
    feedback: string
    decision: "advance" | "reject" | "hold" | "needs-more-info"
    strengths: string[]
    concerns: string[]
    nextSteps: string[]
  }
  
  // Administrative
  notes?: string
  recordingUrl?: string
  transcriptUrl?: string
  createdAt: Date
  updatedAt: Date
  createdBy: string
}

// Job description and requirements
export interface JobDescription {
  id: string
  campaignId: string
  title: string
  company: string
  department?: string
  location: string
  workType: "remote" | "hybrid" | "onsite"
  employmentType: "full-time" | "part-time" | "contract" | "temporary" | "internship"
  
  // Content
  summary: string
  description: string
  responsibilities: string[]
  requirements: string[]
  preferredQualifications: string[]
  
  // Compensation and benefits
  salary: {
    min: number
    max: number
    currency: string
    basis: "hourly" | "monthly" | "yearly"
    negotiable: boolean
  }
  benefits: string[]
  
  // Team and culture
  teamSize: number
  reportingStructure: string
  workEnvironment: string
  companySize: string
  industry: string
  
  // Technical requirements
  technologies: string[]
  tools: string[]
  methodologies: string[]
  
  // AI optimization data
  aiOptimizations: {
    keywordOptimization: number
    clarityScore: number
    appealScore: number
    inclusivityScore: number
    marketCompetitiveness: number
    lastOptimized: Date
    suggestions: Array<{
      category: string
      suggestion: string
      impact: "low" | "medium" | "high"
      implemented: boolean
    }>
  }
  
  // Version control
  version: number
  status: "draft" | "review" | "approved" | "published" | "archived"
  approvedBy?: string
  approvedAt?: Date
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
}

// Analytics and reporting types
export interface CampaignAnalytics {
  campaignId: string
  period: {
    start: Date
    end: Date
  }
  
  // Phase metrics
  phaseMetrics: Array<{
    phaseId: number
    phaseName: string
    avgTimeToComplete: number
    completionRate: number
    dropoffRate: number
    satisfactionScore?: number
  }>
  
  // Candidate metrics
  candidateMetrics: {
    totalSourced: number
    totalContacted: number
    responseRate: number
    interviewRate: number
    offerRate: number
    acceptanceRate: number
    avgMatchScore: number
    topSources: Array<{
      source: string
      count: number
      quality: number
    }>
  }
  
  // Performance metrics
  performance: {
    timeToFirstCandidate: number // in hours
    timeToInterview: number // in days
    timeToOffer: number // in days
    timeToHire: number // in days
    costPerHire: number
    qualityScore: number
  }
  
  // AI effectiveness
  aiMetrics: {
    matchAccuracy: number
    optimizationImpact: number
    automationRate: number
    timesSaved: number // in hours
  }
}

// Notification and communication types
export interface NotificationData {
  id: string
  campaignId: string
  type: "phase-update" | "candidate-match" | "interview-scheduled" | "action-required" | "milestone" | "reminder"
  priority: "low" | "medium" | "high" | "urgent"
  title: string
  message: string
  actionUrl?: string
  actionLabel?: string
  metadata?: Record<string, any>
  isRead: boolean
  createdAt: Date
  expiresAt?: Date
}

// API response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: Record<string, any>
  }
  meta?: {
    page?: number
    limit?: number
    total?: number
    hasMore?: boolean
  }
}

// Form and validation types
export interface FormFieldError {
  field: string
  message: string
  code?: string
}

export interface ValidationResult {
  isValid: boolean
  errors: FormFieldError[]
  warnings?: FormFieldError[]
}

// Settings and preferences
export interface UserPreferences {
  notifications: {
    email: boolean
    browser: boolean
    sms: boolean
    frequency: "immediate" | "daily" | "weekly"
  }
  dashboard: {
    defaultView: "overview" | "phases" | "candidates" | "analytics"
    showTutorials: boolean
    compactMode: boolean
  }
  privacy: {
    shareAnalytics: boolean
    allowCookies: boolean
  }
}

// Export all types for easy importing
export type {
  CampaignData,
  PhaseData,
  PhaseProgress,
  CandidateProfile,
  InterviewData,
  JobDescription,
  CampaignAnalytics,
  NotificationData,
  ApiResponse,
  FormFieldError,
  ValidationResult,
  UserPreferences
}
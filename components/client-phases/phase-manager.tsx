"use client"

import * as React from "react"
import { 
  CheckCircle2, 
  Clock, 
  Lock, 
  ChevronRight,
  Calendar,
  Users,
  FileText,
  Target,
  Star,
  Video,
  Handshake,
  Trophy
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

// Phase Components
import { PhaseActivation } from "./phase-activation"
import { PhaseCampaignProcessing } from "./phase-campaign-processing"
import { PhaseJobReview } from "./phase-job-review"
import { PhaseCandidateDirection } from "./phase-candidate-direction"
import { PhaseTalentInvestment } from "./phase-talent-investment"
import { PhaseCandidateProfiles } from "./phase-candidate-profiles"
import { PhaseInterviewCoordination } from "./phase-interview-coordination"
import { PhaseHireCompletion } from "./phase-hire-completion"

export interface Phase {
  id: number
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  status: "locked" | "active" | "completed"
  estimatedTime: string
  currentStep?: string
}

interface PhaseManagerProps {
  campaignId: string
}

export function PhaseManager({ campaignId }: PhaseManagerProps) {
  // Mock data - in real app this would come from Supabase
  const [currentPhase, setCurrentPhase] = React.useState(1)
  const [phases, setPhases] = React.useState<Phase[]>([
    {
      id: 1,
      title: "Activation & Onboarding",
      description: "Welcome and partnership agreement setup",
      icon: Handshake,
      status: "active",
      estimatedTime: "15 min",
      currentStep: "Review partnership agreement"
    },
    {
      id: 2,
      title: "Campaign Processing",
      description: "AI optimization of your job requirements",
      icon: Target,
      status: "locked",
      estimatedTime: "2-4 hours"
    },
    {
      id: 3,
      title: "Job Description Review",
      description: "Review and approve optimized job description",
      icon: FileText,
      status: "locked", 
      estimatedTime: "30 min"
    },
    {
      id: 4,
      title: "Initial Candidate Direction",
      description: "Rate your first 3 candidate matches",
      icon: Users,
      status: "locked",
      estimatedTime: "45 min"
    },
    {
      id: 5,
      title: "Strategic Talent Investment",
      description: "Review premium talent sourcing options",
      icon: Star,
      status: "locked",
      estimatedTime: "20 min"
    },
    {
      id: 6,
      title: "Comprehensive Candidate Profiles",
      description: "Deep dive into candidate profiles with videos",
      icon: Video,
      status: "locked",
      estimatedTime: "1-2 hours"
    },
    {
      id: 7,
      title: "Interview Coordination",
      description: "Schedule interviews with smart recommendations",
      icon: Calendar,
      status: "locked",
      estimatedTime: "30 min"
    },
    {
      id: 8,
      title: "Hire Completion",
      description: "Finalize hire and process payment",
      icon: Trophy,
      status: "locked",
      estimatedTime: "15 min"
    }
  ])

  const handlePhaseComplete = (phaseId: number) => {
    setPhases(prev => prev.map(phase => {
      if (phase.id === phaseId) {
        return { ...phase, status: "completed" as const }
      }
      if (phase.id === phaseId + 1) {
        return { ...phase, status: "active" as const }
      }
      return phase
    }))
    
    if (phaseId < 8) {
      setCurrentPhase(phaseId + 1)
    }
  }

  const getStatusIcon = (phase: Phase) => {
    switch (phase.status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-600" />
      case "active":
        return <Clock className="w-5 h-5 text-blue-600" />
      default:
        return <Lock className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusBadge = (phase: Phase) => {
    switch (phase.status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>
      case "active":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Active</Badge>
      default:
        return <Badge variant="secondary">Locked</Badge>
    }
  }

  const completedPhases = phases.filter(p => p.status === "completed").length
  const progressPercentage = (completedPhases / phases.length) * 100

  const renderCurrentPhase = () => {
    const phase = phases.find(p => p.id === currentPhase)
    if (!phase || phase.status !== "active") return null

    switch (currentPhase) {
      case 1:
        return <PhaseActivation onComplete={() => handlePhaseComplete(1)} campaignId={campaignId} />
      case 2:
        return <PhaseCampaignProcessing onComplete={() => handlePhaseComplete(2)} campaignId={campaignId} />
      case 3:
        return <PhaseJobReview onComplete={() => handlePhaseComplete(3)} campaignId={campaignId} />
      case 4:
        return <PhaseCandidateDirection onComplete={() => handlePhaseComplete(4)} campaignId={campaignId} />
      case 5:
        return <PhaseTalentInvestment onComplete={() => handlePhaseComplete(5)} campaignId={campaignId} />
      case 6:
        return <PhaseCandidateProfiles onComplete={() => handlePhaseComplete(6)} campaignId={campaignId} />
      case 7:
        return <PhaseInterviewCoordination onComplete={() => handlePhaseComplete(7)} campaignId={campaignId} />
      case 8:
        return <PhaseHireCompletion onComplete={() => handlePhaseComplete(8)} campaignId={campaignId} />
      default:
        return null
    }
  }

  return (
    <div className="space-y-8 p-6">
      {/* Overall Progress Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Campaign Progress
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Phase {currentPhase} of 8 • {completedPhases} completed
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 dark:text-gray-400">Overall Progress</p>
            <p className="text-2xl font-bold text-blue-600">{Math.round(progressPercentage)}%</p>
          </div>
        </div>
        
        <Progress value={progressPercentage} className="h-3" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Phase Overview Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-600" />
                Journey Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {phases.map((phase, index) => {
                const Icon = phase.icon
                const isActive = phase.id === currentPhase
                
                return (
                  <div key={phase.id}>
                    <div className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                      isActive 
                        ? "bg-blue-50 border border-blue-200 dark:bg-blue-900/20 dark:border-blue-800" 
                        : "hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}>
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <div className={`p-2 rounded-lg ${
                          phase.status === "completed" ? "bg-green-100 dark:bg-green-900/20" :
                          phase.status === "active" ? "bg-blue-100 dark:bg-blue-900/20" :
                          "bg-gray-100 dark:bg-gray-800"
                        }`}>
                          <Icon className={`w-4 h-4 ${
                            phase.status === "completed" ? "text-green-600" :
                            phase.status === "active" ? "text-blue-600" :
                            "text-gray-400"
                          }`} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className={`font-medium text-sm ${
                              isActive ? "text-blue-900 dark:text-blue-100" : "text-gray-900 dark:text-white"
                            }`}>
                              {phase.title}
                            </p>
                            {getStatusIcon(phase)}
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {phase.estimatedTime}
                          </p>
                          {phase.currentStep && (
                            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                              {phase.currentStep}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(phase)}
                        {isActive && <ChevronRight className="w-4 h-4 text-blue-600" />}
                      </div>
                    </div>
                    {index < phases.length - 1 && (
                      <div className="flex justify-center py-2">
                        <div className={`w-px h-6 ${
                          phase.status === "completed" ? "bg-green-300" : "bg-gray-200 dark:bg-gray-700"
                        }`} />
                      </div>
                    )}
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>

        {/* Current Phase Content */}
        <div className="lg:col-span-2">
          {renderCurrentPhase()}
        </div>
      </div>
    </div>
  )
}
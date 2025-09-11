"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  AlertCircle,
  HelpCircle,
  Share2
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

// Phase-specific components
import { PhaseActivation } from "@/components/client-phases/phase-activation"
import { PhaseCampaignProcessing } from "@/components/client-phases/phase-campaign-processing"
import { PhaseJobReview } from "@/components/client-phases/phase-job-review"
import { PhaseCandidateDirection } from "@/components/client-phases/phase-candidate-direction"
import { PhaseTalentInvestment } from "@/components/client-phases/phase-talent-investment"
import { PhaseCandidateProfiles } from "@/components/client-phases/phase-candidate-profiles"
import { PhaseInterviewCoordination } from "@/components/client-phases/phase-interview-coordination"
import { PhaseHireCompletion } from "@/components/client-phases/phase-hire-completion"

import { useClientPortal } from "@/lib/hooks/use-client-portal"
// import { PhaseData } from "@/lib/types/client-portal" // Type available but not used in this component
import { cn } from "@/lib/utils"

interface PhasePageParams {
  phaseId: string
}

// interface PhasePageSearchParams {
//   campaignId?: string
// } // Type definition for future use

export default function PhasePage() {
  const router = useRouter()
  const params = useParams<PhasePageParams>()
  const [searchParams] = React.useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search)
    }
    return new URLSearchParams()
  })
  
  const phaseId = parseInt(params.phaseId)
  const campaignId = searchParams.get('campaignId') || 'demo-campaign-001'
  
  const { 
    isLoading, 
    error, 
    phases, 
    completePhase 
  } = useClientPortal(campaignId)
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const phase = phases.find(p => p.id === phaseId)
  const isPhaseAccessible = phase && (phase.status === "active" || phase.status === "completed")
  
  useEffect(() => {
    // Redirect if phase is not accessible
    if (!isLoading && phase && !isPhaseAccessible) {
      router.push(`/(client)/${campaignId}`)
    }
  }, [isLoading, phase, isPhaseAccessible, router, campaignId])
  
  const handlePhaseComplete = async () => {
    if (!phase) return
    
    setIsSubmitting(true)
    try {
      const result = await completePhase(phase.id)
      if (result.success) {
        // Navigate to next phase or back to dashboard
        const nextPhase = phases.find(p => p.id === phase.id + 1)
        if (nextPhase) {
          router.push(`/(client)/phases/${nextPhase.id}?campaignId=${campaignId}`)
        } else {
          router.push(`/(client)/${campaignId}`)
        }
      }
    } catch (err) {
      console.error('Failed to complete phase:', err)
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const renderPhaseContent = () => {
    if (!phase) return null
    
    const commonProps = {
      onComplete: handlePhaseComplete,
      campaignId,
      isSubmitting
    }
    
    switch (phaseId) {
      case 1:
        return <PhaseActivation {...commonProps} />
      case 2:
        return <PhaseCampaignProcessing {...commonProps} />
      case 3:
        return <PhaseJobReview {...commonProps} />
      case 4:
        return <PhaseCandidateDirection {...commonProps} />
      case 5:
        return <PhaseTalentInvestment {...commonProps} />
      case 6:
        return <PhaseCandidateProfiles {...commonProps} />
      case 7:
        return <PhaseInterviewCoordination {...commonProps} />
      case 8:
        return <PhaseHireCompletion {...commonProps} />
      default:
        return (
          <Card>
            <CardContent className="p-6 text-center">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Phase Not Found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                The requested phase could not be found.
              </p>
              <Button onClick={() => router.push(`/(client)/${campaignId}`)}>
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        )
    }
  }
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-blue-600/30 border-t-blue-600 rounded-full animate-spin mx-auto" />
              <p className="text-lg text-gray-600 dark:text-gray-400">Loading phase...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-8">
          <Alert className="border-red-200 bg-red-50 dark:bg-red-900/10 max-w-2xl mx-auto">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800 dark:text-red-200">
              <strong>Error:</strong> {error}
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }
  
  if (!phase) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-8">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-6 text-center">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Phase Not Found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Phase {phaseId} could not be found for this campaign.
              </p>
              <Button onClick={() => router.push(`/(client)/${campaignId}`)}>
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Navigation */}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink 
                href="/(client)"
                className="flex items-center gap-2 hover:text-blue-600"
              >
                <ArrowLeft className="w-4 h-4" />
                Dashboard
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={`/(client)/${campaignId}`}>
                Campaign {campaignId.toUpperCase()}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Phase {phaseId}: {phase.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        
        {/* Phase Header */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "p-3 rounded-lg",
                  phase.status === "completed" ? "bg-green-100 text-green-600 dark:bg-green-900/20" :
                  phase.status === "active" ? "bg-blue-100 text-blue-600 dark:bg-blue-900/20" :
                  "bg-gray-100 text-gray-400 dark:bg-gray-800"
                )}>
                  {phase.status === "completed" ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : (
                    <Clock className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <CardTitle className="text-2xl">
                    Phase {phase.id}: {phase.title}
                  </CardTitle>
                  <CardDescription className="text-lg">
                    {phase.description}
                  </CardDescription>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Badge 
                  className={cn(
                    phase.status === "completed" ? "bg-green-100 text-green-800 border-green-200" :
                    phase.status === "active" ? "bg-blue-100 text-blue-800 border-blue-200" :
                    "bg-gray-100 text-gray-800 border-gray-200"
                  )}
                >
                  {phase.status === "completed" ? "Completed" :
                   phase.status === "active" ? "Active" : "Locked"}
                </Badge>
                
                <Button variant="outline" size="sm" className="gap-2">
                  <HelpCircle className="w-4 h-4" />
                  Help
                </Button>
                
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </div>
            </div>
            
            {/* Progress bar for active phase */}
            {phase.status === "active" && phase.progress !== undefined && (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Progress
                  </span>
                  <span className="text-sm text-gray-500">
                    {phase.progress}% complete
                  </span>
                </div>
                <Progress value={phase.progress} className="h-2" />
              </div>
            )}
            
            {/* Phase metadata */}
            <div className="flex items-center gap-6 text-sm text-gray-500 mt-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Estimated: {phase.estimatedTime}</span>
              </div>
              {phase.actualTime && (
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Actual: {phase.actualTime}</span>
                </div>
              )}
              {phase.completedAt && (
                <div className="flex items-center gap-2">
                  <span>Completed: {phase.completedAt.toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </CardHeader>
        </Card>
        
        {/* Phase Content */}
        <div className="space-y-6">
          {renderPhaseContent()}
        </div>
        
        {/* Phase Navigation */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {phaseId > 1 && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      const prevPhase = phases.find(p => p.id === phaseId - 1)
                      if (prevPhase) {
                        router.push(`/(client)/phases/${prevPhase.id}?campaignId=${campaignId}`)
                      }
                    }}
                    className="gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous Phase
                  </Button>
                )}
                
                <Button
                  variant="outline"
                  onClick={() => router.push(`/(client)/${campaignId}`)}
                >
                  Back to Dashboard
                </Button>
              </div>
              
              <div className="flex items-center gap-3">
                {phase.status === "completed" && phaseId < 8 && (
                  <Button
                    onClick={() => {
                      const nextPhase = phases.find(p => p.id === phaseId + 1)
                      if (nextPhase && nextPhase.status === "active") {
                        router.push(`/(client)/phases/${nextPhase.id}?campaignId=${campaignId}`)
                      }
                    }}
                    className="gap-2"
                  >
                    Next Phase
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                )}
                
                {phase.status === "active" && (
                  <Button
                    onClick={handlePhaseComplete}
                    disabled={isSubmitting || (phase.progress || 0) < 100}
                    className="gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Completing...
                      </>
                    ) : (
                      <>
                        Complete Phase
                        <CheckCircle2 className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
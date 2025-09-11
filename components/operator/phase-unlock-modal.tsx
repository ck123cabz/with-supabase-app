"use client"

import * as React from "react"
import { 
  Brain,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  Send,
  Calendar,
  X,
  Zap,
  Target,
  Users,
  MessageSquare
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

interface Campaign {
  id: number
  client: string
  company: string
  position: string
  phase: number
  health: string
  responseTime: string
  aiRecommendation: string
  created: string
  value: string
  location: string
}

interface PhaseUnlockModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  campaign: Campaign | null
  onUnlock?: (campaignId: number, message: string, scheduleAuto: boolean) => void
}

// Phase labels for the 8-phase workflow
const phaseLabels = [
  "Activation & Onboarding",
  "Campaign Processing", 
  "Job Description Review",
  "Initial Candidate Direction",
  "Strategic Talent Investment",
  "Comprehensive Candidate Profiles",
  "Interview Coordination",
  "Hire Completion"
]

// Mock AI analysis data
const getAIAnalysis = (campaign: Campaign | null) => {
  if (!campaign) return null
  
  const baseScore = 85
  const healthModifier = campaign.health === 'green' ? 10 : campaign.health === 'yellow' ? 0 : -15
  const responseModifier = parseFloat(campaign.responseTime) < 4 ? 5 : parseFloat(campaign.responseTime) > 12 ? -10 : 0
  const phaseModifier = campaign.phase >= 5 ? 5 : 0
  
  const successProbability = Math.max(45, Math.min(95, baseScore + healthModifier + responseModifier + phaseModifier))
  
  return {
    successProbability,
    risks: [
      ...(campaign.health === 'red' ? ['Client engagement is critical - immediate attention required'] : []),
      ...(parseFloat(campaign.responseTime) > 12 ? ['Response time indicates potential disengagement'] : []),
      ...(campaign.phase < 3 ? ['Early phase - limited client commitment demonstrated'] : []),
    ],
    recommendations: [
      ...(campaign.phase === 4 ? ['Next phase involves significant candidate investment - ensure alignment'] : []),
      ...(campaign.phase === 6 ? ['Interview coordination requires careful scheduling'] : []),
      'Send personalized update highlighting recent progress',
      'Schedule brief alignment call within 24 hours',
    ],
    estimatedTimeToComplete: campaign.phase < 4 ? '14-21 days' : campaign.phase < 7 ? '7-14 days' : '3-7 days',
    confidenceLevel: successProbability > 80 ? 'High' : successProbability > 60 ? 'Medium' : 'Low'
  }
}

export function PhaseUnlockModal({
  open,
  onOpenChange,
  campaign,
  onUnlock
}: PhaseUnlockModalProps) {
  const [message, setMessage] = React.useState("")
  const [scheduleAuto, setScheduleAuto] = React.useState(false)
  const [isAnalyzing, setIsAnalyzing] = React.useState(false)
  
  const aiAnalysis = getAIAnalysis(campaign)
  const nextPhase = campaign ? campaign.phase + 1 : 1
  const nextPhaseLabel = campaign ? phaseLabels[nextPhase - 1] : ""
  
  React.useEffect(() => {
    if (open && campaign) {
      setIsAnalyzing(true)
      // Simulate AI analysis delay
      const timer = setTimeout(() => {
        setIsAnalyzing(false)
        setMessage(`Hi ${campaign.client},\n\nGreat news! We're ready to move forward to the next phase of your recruitment campaign. ${aiAnalysis?.recommendations[0] || 'We\'re excited to continue this journey with you.'}\n\nBest regards,\nYour Genius Revenue Team`)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [open, campaign, aiAnalysis])

  const handleUnlock = () => {
    if (campaign) {
      onUnlock?.(campaign.id, message, scheduleAuto)
      onOpenChange(false)
      setMessage("")
      setScheduleAuto(false)
    }
  }

  if (!campaign || !aiAnalysis) {
    return null
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-green-100 text-green-800 border-green-200">High Confidence</Badge>
    if (score >= 60) return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Medium Confidence</Badge>
    return <Badge className="bg-red-100 text-red-800 border-red-200">Needs Review</Badge>
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-600" />
            Unlock Phase {nextPhase}: {nextPhaseLabel}
          </DialogTitle>
          <DialogDescription>
            AI analysis for {campaign.client} - {campaign.company}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* AI Analysis Header */}
          {isAnalyzing ? (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="animate-spin">
                    <Brain className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Analyzing campaign data...</p>
                    <p className="text-sm text-muted-foreground">Running AI assessment on client engagement, timing, and success factors</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Success Probability */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      Success Probability
                    </span>
                    {getScoreBadge(aiAnalysis.successProbability)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-2xl font-bold ${getScoreColor(aiAnalysis.successProbability)}`}>
                        {aiAnalysis.successProbability}%
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {aiAnalysis.confidenceLevel} Confidence
                      </span>
                    </div>
                    <Progress value={aiAnalysis.successProbability} className="h-2" />
                    <div className="text-sm text-muted-foreground">
                      Estimated time to completion: {aiAnalysis.estimatedTimeToComplete}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{campaign.phase}/8</div>
                      <div className="text-xs text-muted-foreground">Current Phase</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{campaign.responseTime}</div>
                      <div className="text-xs text-muted-foreground">Response Time</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{campaign.value}</div>
                      <div className="text-xs text-muted-foreground">Campaign Value</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Risks & Recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {aiAnalysis.risks.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-sm">
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                        Risk Factors
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {aiAnalysis.risks.map((risk, index) => (
                          <li key={index} className="text-sm text-red-700 flex items-start gap-2">
                            <div className="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                            {risk}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      AI Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {aiAnalysis.recommendations.map((rec, index) => (
                        <li key={index} className="text-sm text-green-700 flex items-start gap-2">
                          <div className="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Separator />

              {/* Message Customization */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="message" className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Client Notification Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Enter a custom message to send with the phase unlock..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 min-h-[120px]"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="schedule-auto"
                    checked={scheduleAuto}
                    onCheckedChange={(checked) => setScheduleAuto(checked as boolean)}
                  />
                  <Label htmlFor="schedule-auto" className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4" />
                    Schedule automatic unlock for next phase in 7 days
                  </Label>
                </div>
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleUnlock} disabled={isAnalyzing} className="min-w-[120px]">
            {isAnalyzing ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin">
                  <Brain className="h-4 w-4" />
                </div>
                Analyzing...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Unlock Phase {nextPhase}
              </div>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
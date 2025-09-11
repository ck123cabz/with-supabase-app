"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { 
  Target, 
  Users, 
  Sparkles, 
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Award,
  Bell
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge" // Will be used for campaign status
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { PhaseCard, PhaseData } from "@/components/client/phase-card"
import { CandidateCard, CandidateData } from "@/components/client/candidate-card"
// import { createClient } from "@/lib/supabase/client" // For future Supabase integration
// import { cn } from "@/lib/utils" // For conditional classnames

// Mock data - In production, this would come from Supabase
const mockPhases: PhaseData[] = [
  {
    id: 1,
    title: "Activation & Onboarding",
    description: "Welcome and partnership agreement setup",
    icon: Target,
    status: "completed",
    estimatedTime: "15 min",
    progress: 100,
    completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    title: "Campaign Processing",
    description: "AI optimization of your job requirements",
    icon: Sparkles,
    status: "completed",
    estimatedTime: "2-4 hours",
    progress: 100,
    completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },
  {
    id: 3,
    title: "Job Description Review",
    description: "Review and approve optimized job description",
    icon: CheckCircle2,
    status: "active",
    estimatedTime: "30 min",
    progress: 75,
    currentStep: "Review AI optimizations"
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
    icon: Award,
    status: "locked",
    estimatedTime: "20 min"
  },
  {
    id: 6,
    title: "Comprehensive Candidate Profiles",
    description: "Deep dive into candidate profiles with videos",
    icon: BarChart3,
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
    icon: TrendingUp,
    status: "locked",
    estimatedTime: "15 min"
  }
]

const mockTopCandidates: CandidateData[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Senior React Developer",
    company: "Digital Dynamics",
    location: "San Francisco, CA",
    experience: "6 years",
    education: "BS Computer Science, Stanford",
    matchScore: 96,
    skills: ["React", "TypeScript", "Next.js", "GraphQL", "AWS"],
    summary: "Passionate full-stack developer with expertise in React ecosystem. Led development of high-traffic e-commerce platform.",
    availability: "Available in 3 weeks",
    videoIntroUrl: "/placeholder-video.mp4",
    salary: {
      current: "$135,000",
      expected: "$150,000 - $165,000",
      flexible: true
    },
    workStyle: {
      remote: true,
      hybrid: true,
      onsite: false,
      timezone: "PST"
    },
    highlights: [
      "Reduced page load times by 60% through performance optimization",
      "Led team of 5 developers on successful product launch"
    ]
  },
  {
    id: "2",
    name: "Marcus Johnson",
    title: "Frontend Architect",
    company: "TechFlow Solutions",
    location: "Remote (Austin, TX)",
    experience: "8 years",
    education: "MS Software Engineering, UT Austin",
    matchScore: 94,
    skills: ["React", "Vue.js", "Node.js", "Docker", "CI/CD"],
    summary: "Experienced frontend architect with strong leadership skills. Built and scaled development teams.",
    availability: "Available immediately",
    salary: {
      current: "$145,000",
      expected: "$160,000 - $180,000",
      flexible: false
    },
    workStyle: {
      remote: true,
      hybrid: false,
      onsite: false,
      timezone: "CST"
    },
    highlights: [
      "Architected system handling 50M+ API calls daily",
      "Mentored 12 junior developers to senior level"
    ]
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    title: "Senior React Developer",
    company: "StartupCo",
    location: "New York, NY",
    experience: "5 years",
    education: "Bootcamp Graduate + Self-taught",
    matchScore: 91,
    skills: ["React", "JavaScript", "Redux", "Sass", "Jest"],
    summary: "Creative developer with strong design sensibility. Led frontend development for multiple successful product launches.",
    availability: "Available in 2 weeks",
    salary: {
      current: "$125,000",
      expected: "$140,000 - $155,000",
      flexible: true
    },
    workStyle: {
      remote: false,
      hybrid: true,
      onsite: true,
      timezone: "EST"
    },
    highlights: [
      "Improved user engagement by 85% through UX improvements",
      "Built accessibility-first components (WCAG 2.1 AA)"
    ]
  }
]

export default function ClientPortalDashboard() {
  const router = useRouter()
  const [campaignId] = useState("demo-campaign-001")
  const [isLoading, setIsLoading] = useState(true)
  
  useEffect(() => {
    // Simulate loading campaign data
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])
  
  const completedPhases = mockPhases.filter(p => p.status === "completed").length
  const currentPhase = mockPhases.find(p => p.status === "active")
  const progressPercentage = (completedPhases / mockPhases.length) * 100
  
  const handlePhaseClick = (phaseId: number) => {
    router.push(`/(client)/${campaignId}?phase=${phaseId}`)
  }
  
  const handleViewCandidate = (candidateId: string) => {
    router.push(`/(client)/${campaignId}/candidates/${candidateId}`)
  }
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-blue-600/30 border-t-blue-600 rounded-full animate-spin mx-auto" />
              <p className="text-lg text-gray-600 dark:text-gray-400">Loading your campaign...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Your Recruitment Journey
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Track your campaign progress through our AI-powered 8-phase process
            </p>
          </div>
          
          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="text-center">
              <p className="text-gray-500 dark:text-gray-400">Campaign ID</p>
              <p className="font-mono font-medium text-gray-900 dark:text-white">
                {campaignId.toUpperCase()}
              </p>
            </div>
            <Separator orientation="vertical" className="h-8" />
            <div className="text-center">
              <p className="text-gray-500 dark:text-gray-400">Progress</p>
              <p className="text-2xl font-bold text-blue-600">{Math.round(progressPercentage)}%</p>
            </div>
            <Separator orientation="vertical" className="h-8" />
            <div className="text-center">
              <p className="text-gray-500 dark:text-gray-400">Phase</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {currentPhase ? currentPhase.id : completedPhases} of 8
              </p>
            </div>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Progress value={progressPercentage} className="h-3" />
          </div>
        </div>
        
        {/* Current Phase Alert */}
        {currentPhase && (
          <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10 max-w-4xl mx-auto">
            <Bell className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800 dark:text-blue-200">
              <strong>Action Required:</strong> {currentPhase.title} - {currentPhase.currentStep || currentPhase.description}
              <Button 
                variant="link" 
                className="ml-2 p-0 h-auto text-blue-600 hover:text-blue-700"
                onClick={() => handlePhaseClick(currentPhase.id)}
              >
                Continue <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </AlertDescription>
          </Alert>
        )}
        
        {/* Phase Overview */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Journey Overview
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Track your progress through each phase of the recruitment process
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockPhases.map((phase) => (
              <PhaseCard
                key={phase.id}
                phase={phase}
                onClick={() => handlePhaseClick(phase.id)}
                variant="detailed"
                className="transition-all duration-300 hover:scale-105"
              />
            ))}
          </div>
        </div>
        
        {/* Top Candidates Preview */}
        {mockTopCandidates.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Top Candidate Matches
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  AI-selected candidates based on your requirements
                </p>
              </div>
              <Button variant="outline" className="gap-2">
                View All Candidates
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockTopCandidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onViewProfile={handleViewCandidate}
                  variant="grid"
                  className="transition-all duration-300 hover:scale-105"
                />
              ))}
            </div>
          </div>
        )}
        
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Phases Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">{completedPhases}</p>
              <p className="text-sm text-gray-500">out of 8 phases</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Candidates Found
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">{mockTopCandidates.length}</p>
              <p className="text-sm text-gray-500">top matches</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                AI Match Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-purple-600">
                {Math.round(mockTopCandidates.reduce((acc, c) => acc + c.matchScore, 0) / mockTopCandidates.length)}%
              </p>
              <p className="text-sm text-gray-500">average score</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-center gap-2">
                <Clock className="w-5 h-5 text-orange-600" />
                Time to Hire
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-orange-600">12</p>
              <p className="text-sm text-gray-500">days estimated</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-600" />
              Recent Activity
            </CardTitle>
            <CardDescription>
              Latest updates on your recruitment campaign
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/10">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-green-800 dark:text-green-200">
                    Campaign Processing Completed
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    AI optimization improved job description by 23% for better candidate matching
                  </p>
                  <p className="text-xs text-green-500 mt-1">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/10">
                <Users className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-blue-800 dark:text-blue-200">
                    New Candidate Matches Available
                  </p>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    3 high-quality candidates found with 90%+ match scores
                  </p>
                  <p className="text-xs text-blue-500 mt-1">4 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-900/10">
                <Bell className="w-5 h-5 text-orange-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-orange-800 dark:text-orange-200">
                    Action Required: Job Description Review
                  </p>
                  <p className="text-sm text-orange-600 dark:text-orange-400">
                    Please review and approve the AI-optimized job description to proceed
                  </p>
                  <p className="text-xs text-orange-500 mt-1">Pending</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Quick Actions */}
        <div className="flex items-center justify-center gap-4">
          {currentPhase && (
            <Button 
              size="lg"
              onClick={() => handlePhaseClick(currentPhase.id)}
              className="gap-2"
            >
              Continue {currentPhase.title}
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
          <Button 
            variant="outline" 
            size="lg"
            className="gap-2"
          >
            <Calendar className="w-4 h-4" />
            Schedule Call
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="gap-2"
          >
            <BarChart3 className="w-4 h-4" />
            View Analytics
          </Button>
        </div>
      </div>
    </div>
  )
}
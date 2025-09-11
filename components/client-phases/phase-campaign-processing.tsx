"use client"

import * as React from "react"
import { 
  Target, 
  Brain, 
  CheckCircle2, 
  Clock,
  Zap,
  FileText,
  Users,
  BarChart3,
  Search,
  Sparkles,
  ArrowRight,
  Cpu
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface PhaseCampaignProcessingProps {
  onComplete: () => void
  campaignId: string
}

interface ProcessingStep {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  status: "pending" | "processing" | "completed"
  estimatedTime: string
}

export function PhaseCampaignProcessing({ onComplete, campaignId }: PhaseCampaignProcessingProps) {
  const [currentStep, setCurrentStep] = React.useState(0)
  const [isComplete, setIsComplete] = React.useState(false)
  
  const [steps, setSteps] = React.useState<ProcessingStep[]>([
    {
      id: "analysis",
      title: "Job Requirements Analysis",
      description: "AI analyzing your job description and requirements",
      icon: Brain,
      status: "processing",
      estimatedTime: "45 sec"
    },
    {
      id: "optimization", 
      title: "JD Optimization",
      description: "Enhancing job description for maximum candidate attraction",
      icon: Sparkles,
      status: "pending",
      estimatedTime: "90 sec"
    },
    {
      id: "market",
      title: "Market Analysis",
      description: "Researching current market conditions and salary benchmarks",
      icon: BarChart3,
      status: "pending", 
      estimatedTime: "60 sec"
    },
    {
      id: "sourcing",
      title: "Sourcing Strategy",
      description: "Developing targeted candidate sourcing approach",
      icon: Search,
      status: "pending",
      estimatedTime: "75 sec"
    },
    {
      id: "matching",
      title: "AI Matching Setup", 
      description: "Configuring AI algorithms for optimal candidate matching",
      icon: Cpu,
      status: "pending",
      estimatedTime: "30 sec"
    }
  ])

  React.useEffect(() => {
    const processSteps = async () => {
      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        setSteps(prev => prev.map((step, index) => {
          if (index === i) {
            return { ...step, status: "processing" }
          }
          return step
        }))
        
        setCurrentStep(i)
        
        // Simulate processing time for each step
        const stepTime = [2500, 3000, 2000, 2500, 1500][i]
        await new Promise(resolve => setTimeout(resolve, stepTime))
        
        setSteps(prev => prev.map((step, index) => {
          if (index === i) {
            return { ...step, status: "completed" }
          }
          return step
        }))
      }
      
      // All steps completed
      await new Promise(resolve => setTimeout(resolve, 1000))
      setIsComplete(true)
    }

    processSteps()
  }, [])

  const getStepIcon = (step: ProcessingStep) => {
    const Icon = step.icon
    
    if (step.status === "completed") {
      return <CheckCircle2 className="w-5 h-5 text-green-600" />
    } else if (step.status === "processing") {
      return (
        <div className="relative">
          <Icon className="w-5 h-5 text-blue-600" />
          <div className="absolute -inset-1 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
        </div>
      )
    } else {
      return <Icon className="w-5 h-5 text-gray-400" />
    }
  }

  const completedSteps = steps.filter(s => s.status === "completed").length
  const processingProgress = (completedSteps / steps.length) * 100

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-100 rounded-lg dark:bg-purple-900/20">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <CardTitle className="text-xl">AI Campaign Processing</CardTitle>
            <CardDescription>
              Our AI is optimizing your campaign for maximum success
            </CardDescription>
          </div>
        </div>
        
        {/* Overall Progress */}
        <div className="space-y-2 mt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              Processing Progress
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {completedSteps} of {steps.length} completed
            </span>
          </div>
          <Progress value={processingProgress} className="h-3" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {!isComplete ? (
          <>
            <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
              <Brain className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800 dark:text-blue-200">
                <strong>AI Processing Active:</strong> Our advanced algorithms are analyzing your requirements 
                and market conditions to create the optimal recruitment strategy.
              </AlertDescription>
            </Alert>

            {/* Processing Steps */}
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={step.id}>
                  <div className={`flex items-center gap-4 p-4 rounded-lg border transition-all ${
                    step.status === "processing" 
                      ? "border-blue-200 bg-blue-50 dark:bg-blue-900/10" 
                      : step.status === "completed"
                      ? "border-green-200 bg-green-50 dark:bg-green-900/10"
                      : "border-gray-200 bg-gray-50 dark:bg-gray-800"
                  }`}>
                    <div className="flex-shrink-0">
                      {getStepIcon(step)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className={`font-medium ${
                          step.status === "processing" ? "text-blue-900 dark:text-blue-100" :
                          step.status === "completed" ? "text-green-900 dark:text-green-100" :
                          "text-gray-600 dark:text-gray-400"
                        }`}>
                          {step.title}
                        </h3>
                        {step.status === "processing" && (
                          <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                            Processing...
                          </Badge>
                        )}
                        {step.status === "completed" && (
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            Completed
                          </Badge>
                        )}
                      </div>
                      <p className={`text-sm mt-1 ${
                        step.status === "processing" ? "text-blue-700 dark:text-blue-300" :
                        step.status === "completed" ? "text-green-700 dark:text-green-300" :
                        "text-gray-500 dark:text-gray-400"
                      }`}>
                        {step.description}
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {step.estimatedTime}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Real-time Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <Card className="border-dashed">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-medium">JD Score</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-600">
                    {completedSteps >= 2 ? "94%" : "—"}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Optimization rating</p>
                </CardContent>
              </Card>

              <Card className="border-dashed">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium">Market Fit</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">
                    {completedSteps >= 3 ? "87%" : "—"}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Candidate availability</p>
                </CardContent>
              </Card>

              <Card className="border-dashed">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Zap className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium">AI Confidence</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">
                    {completedSteps >= 4 ? "96%" : "—"}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Match prediction</p>
                </CardContent>
              </Card>
            </div>
          </>
        ) : (
          /* Processing Complete */
          <div className="space-y-6">
            <Alert className="border-green-200 bg-green-50 dark:bg-green-900/10">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800 dark:text-green-200">
                <strong>Processing Complete!</strong> Your campaign has been fully optimized and is ready for review. 
                Our AI has identified key improvements and created a comprehensive sourcing strategy.
              </AlertDescription>
            </Alert>

            {/* Results Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    Optimization Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Job Description Score</span>
                    <Badge className="bg-purple-100 text-purple-800">94% Excellent</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Market Competitiveness</span>
                    <Badge className="bg-blue-100 text-blue-800">87% Strong</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Salary Benchmark</span>
                    <Badge className="bg-green-100 text-green-800">Well-positioned</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Brain className="w-5 h-5 text-blue-600" />
                    AI Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <p>Enhanced technical requirements for better matches</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <p>Optimized company culture description</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <p>Competitive analysis completed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button onClick={onComplete} className="gap-2">
                Review Optimized Job Description <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
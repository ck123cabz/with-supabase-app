"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Lightbulb,
  Zap,
  Target,
  ArrowRight
} from "lucide-react"
import { cn } from "@/lib/utils"

interface AIInsight {
  id: string
  title: string
  description: string
  confidence: number
  type: "success" | "warning" | "info" | "prediction"
  impact: "high" | "medium" | "low"
  actionable: boolean
  createdAt: Date
}

export function AIInsightsPanel() {
  const [insights] = useState<AIInsight[]>([
    {
      id: "1",
      title: "High Conversion Opportunity",
      description: "Campaign 'Senior Software Engineer - FinTech' has 94% completion probability. 3 candidates showing exceptional interest.",
      confidence: 94,
      type: "success",
      impact: "high",
      actionable: true,
      createdAt: new Date()
    },
    {
      id: "2", 
      title: "Scheduling Optimization Alert",
      description: "AI recommends Tuesday 2-4 PM for client interviews. 87% higher response rate in this time slot.",
      confidence: 87,
      type: "info",
      impact: "medium",
      actionable: true,
      createdAt: new Date()
    },
    {
      id: "3",
      title: "Pipeline Risk Detection",
      description: "Campaign 'Marketing Director' may face delays. Client hasn't responded to candidate profiles in 5 days.",
      confidence: 78,
      type: "warning", 
      impact: "high",
      actionable: true,
      createdAt: new Date()
    },
    {
      id: "4",
      title: "Revenue Prediction Update",
      description: "Q4 revenue tracking ahead of target by 15.3%. Projected completion: $2.8M (vs $2.4M target).",
      confidence: 91,
      type: "prediction",
      impact: "high",
      actionable: false,
      createdAt: new Date()
    }
  ])

  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'info':
        return <Lightbulb className="h-4 w-4 text-blue-500" />
      case 'prediction':
        return <TrendingUp className="h-4 w-4 text-purple-500" />
    }
  }

  const getInsightVariant = (type: AIInsight['type']) => {
    switch (type) {
      case 'success':
        return 'default'
      case 'warning':
        return 'destructive'
      case 'info':
        return 'secondary'
      case 'prediction':
        return 'outline'
    }
  }

  const getImpactColor = (impact: AIInsight['impact']) => {
    switch (impact) {
      case 'high':
        return 'text-red-600'
      case 'medium':
        return 'text-yellow-600'
      case 'low':
        return 'text-green-600'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Brain className="h-5 w-5 mr-2 text-purple-600" />
          AI Insights & Recommendations
        </CardTitle>
        <CardDescription>
          Real-time intelligence and actionable recommendations from your AI assistant
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight) => (
          <Alert key={insight.id} variant={getInsightVariant(insight.type)} className="relative">
            <div className="flex items-start space-x-3">
              {getInsightIcon(insight.type)}
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{insight.title}</h4>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {insight.confidence}% confidence
                    </Badge>
                    <Badge 
                      variant="secondary" 
                      className={cn("text-xs", getImpactColor(insight.impact))}
                    >
                      {insight.impact} impact
                    </Badge>
                  </div>
                </div>
                
                <AlertDescription className="text-sm">
                  {insight.description}
                </AlertDescription>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-2">
                    <Progress value={insight.confidence} className="w-20 h-2" />
                    <span className="text-xs text-muted-foreground">
                      {insight.createdAt.toLocaleTimeString()}
                    </span>
                  </div>
                  
                  {insight.actionable && (
                    <Button variant="outline" size="sm">
                      <Target className="h-3 w-3 mr-1" />
                      Take Action
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Alert>
        ))}

        {/* AI Performance Summary */}
        <div className="border-t pt-4 mt-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">127</div>
              <div className="text-xs text-muted-foreground">Insights Generated</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">89%</div>
              <div className="text-xs text-muted-foreground">Prediction Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">34</div>
              <div className="text-xs text-muted-foreground">Actions Taken</div>
            </div>
          </div>
        </div>

        <Button variant="ghost" className="w-full">
          <Zap className="h-4 w-4 mr-2" />
          View All AI Analytics
        </Button>
      </CardContent>
    </Card>
  )
}
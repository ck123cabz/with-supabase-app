"use client"

import * as React from "react"
import { LucideIcon } from "lucide-react"
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface PhaseData {
  id: number
  title: string
  description: string
  icon: LucideIcon
  status: "locked" | "active" | "completed"
  estimatedTime: string
  currentStep?: string
  progress?: number
  completedAt?: Date
  dueDate?: Date
}

interface PhaseCardProps {
  phase: PhaseData
  onClick?: () => void
  className?: string
  variant?: "compact" | "detailed"
}

export function PhaseCard({ 
  phase, 
  onClick, 
  className,
  variant = "detailed"
}: PhaseCardProps) {
  const Icon = phase.icon
  
  const getStatusColor = () => {
    switch (phase.status) {
      case "completed":
        return "text-green-600 bg-green-100 dark:bg-green-900/20"
      case "active":
        return "text-blue-600 bg-blue-100 dark:bg-blue-900/20"
      default:
        return "text-gray-400 bg-gray-100 dark:bg-gray-800"
    }
  }
  
  const getStatusBadge = () => {
    switch (phase.status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>
      case "active":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Active</Badge>
      default:
        return <Badge variant="secondary">Locked</Badge>
    }
  }
  
  if (variant === "compact") {
    return (
      <Card 
        className={cn(
          "cursor-pointer transition-all duration-300 hover:shadow-lg",
          phase.status === "active" && "ring-2 ring-blue-500 ring-opacity-50",
          className
        )}
        onClick={onClick}
      >
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg", getStatusColor())}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">{phase.title}</h3>
              <p className="text-xs text-gray-500 truncate">{phase.description}</p>
            </div>
            {getStatusBadge()}
          </div>
          {phase.progress !== undefined && (
            <Progress value={phase.progress} className="mt-3 h-2" />
          )}
        </CardContent>
      </Card>
    )
  }
  
  return (
    <CardContainer containerClassName="py-0" className="w-full max-w-sm">
      <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-auto rounded-xl p-6 border">
        <CardItem
          translateZ="50"
          className="text-xl font-bold text-neutral-600 dark:text-white w-full"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={cn("p-3 rounded-lg", getStatusColor())}>
              <Icon className="w-6 h-6" />
            </div>
            {getStatusBadge()}
          </div>
        </CardItem>
        
        <CardItem
          as="h3"
          translateZ="60"
          className="text-lg font-semibold text-neutral-600 dark:text-white mb-2"
        >
          {phase.title}
        </CardItem>
        
        <CardItem
          as="p"
          translateZ="40"
          className="text-neutral-500 text-sm dark:text-neutral-300 mb-4"
        >
          {phase.description}
        </CardItem>
        
        <CardItem translateZ="30" className="w-full space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Estimated time:</span>
            <span className="font-medium">{phase.estimatedTime}</span>
          </div>
          
          {phase.currentStep && (
            <div className="text-sm">
              <span className="text-gray-500">Current step:</span>
              <p className="text-blue-600 dark:text-blue-400 mt-1">{phase.currentStep}</p>
            </div>
          )}
          
          {phase.progress !== undefined && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Progress:</span>
                <span className="font-medium">{phase.progress}%</span>
              </div>
              <Progress value={phase.progress} className="h-2" />
            </div>
          )}
          
          {phase.completedAt && (
            <div className="text-sm">
              <span className="text-gray-500">Completed:</span>
              <p className="text-green-600 dark:text-green-400 mt-1">
                {phase.completedAt.toLocaleDateString()}
              </p>
            </div>
          )}
          
          {phase.dueDate && phase.status !== "completed" && (
            <div className="text-sm">
              <span className="text-gray-500">Due:</span>
              <p className="text-orange-600 dark:text-orange-400 mt-1">
                {phase.dueDate.toLocaleDateString()}
              </p>
            </div>
          )}
        </CardItem>
        
        {onClick && (
          <CardItem translateZ="60" className="w-full mt-6">
            <Button 
              className="w-full"
              disabled={phase.status === "locked"}
              variant={phase.status === "active" ? "default" : "outline"}
              onClick={onClick}
            >
              {phase.status === "active" ? "Continue" : 
               phase.status === "completed" ? "Review" : "Locked"}
            </Button>
          </CardItem>
        )}
      </CardBody>
    </CardContainer>
  )
}
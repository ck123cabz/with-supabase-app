"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  CheckCircle,
  Clock,
  User,
  Calendar,
  FileText,
  MessageSquare,
  TrendingUp,
  AlertCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface TimelineItem {
  id: string
  title: string
  description: string
  timestamp: Date
  type: "success" | "pending" | "info" | "warning"
  actor: string
  campaign: string
}

export function CampaignTimeline() {
  const timelineItems: TimelineItem[] = [
    {
      id: "1",
      title: "Campaign Completed",
      description: "Senior Software Engineer position successfully filled",
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      type: "success",
      actor: "Sarah Chen",
      campaign: "SWE-2024-001"
    },
    {
      id: "2", 
      title: "Interview Scheduled",
      description: "Final round interview set for Marketing Director role",
      timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
      type: "info",
      actor: "Mike Rodriguez",
      campaign: "MKT-2024-015"
    },
    {
      id: "3",
      title: "Candidate Shortlisted",
      description: "3 candidates moved to final round for Product Manager",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      type: "info",
      actor: "AI Assistant",
      campaign: "PM-2024-008"
    },
    {
      id: "4",
      title: "Client Feedback Pending",
      description: "Awaiting response on UX Designer candidate profiles",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      type: "warning",
      actor: "Jessica Wong",
      campaign: "UX-2024-003"
    },
    {
      id: "5",
      title: "New Campaign Started",
      description: "DevOps Engineer search initiated with AI analysis",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      type: "info",
      actor: "David Kim",
      campaign: "DEV-2024-012"
    },
    {
      id: "6",
      title: "Phase Transition",
      description: "Data Scientist campaign moved to Interview Coordination",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
      type: "info",
      actor: "AI Automation",
      campaign: "DS-2024-007"
    }
  ]

  const getIcon = (type: TimelineItem['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'info':
        return <TrendingUp className="h-4 w-4 text-blue-500" />
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-red-500" />
    }
  }

  const getBadgeVariant = (type: TimelineItem['type']) => {
    switch (type) {
      case 'success':
        return 'default'
      case 'pending':
        return 'secondary'
      case 'info':
        return 'outline'
      case 'warning':
        return 'destructive'
    }
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    
    if (diffMins < 60) {
      return `${diffMins}m ago`
    } else {
      return `${diffHours}h ago`
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        {timelineItems.map((item, index) => (
          <div key={item.id} className="relative flex items-start space-x-3 pb-4">
            {/* Timeline line */}
            {index !== timelineItems.length - 1 && (
              <div className="absolute left-2 top-6 w-px h-full bg-border" />
            )}
            
            {/* Icon */}
            <div className="relative z-10 flex items-center justify-center w-4 h-4 bg-background border border-border rounded-full">
              {getIcon(item.type)}
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{item.title}</p>
                <div className="flex items-center space-x-2">
                  <Badge variant={getBadgeVariant(item.type)} className="text-xs">
                    {item.campaign}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {formatTimeAgo(item.timestamp)}
                  </span>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground">
                {item.description}
              </p>
              
              <div className="flex items-center text-xs text-muted-foreground">
                <User className="h-3 w-3 mr-1" />
                {item.actor}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <Button variant="ghost" size="sm" className="w-full">
          View Complete Timeline
        </Button>
      </div>
    </div>
  )
}
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  UserPlus,
  Calendar,
  MessageSquare,
  FileText,
  Zap,
  Settings,
  Bell
} from "lucide-react"

export function QuickActions() {
  const quickActions = [
    {
      title: "New Campaign",
      description: "Create a new recruitment campaign",
      icon: Plus,
      variant: "default" as const,
      badge: null,
      urgent: false
    },
    {
      title: "Add Candidate",
      description: "Add candidate to existing campaign", 
      icon: UserPlus,
      variant: "outline" as const,
      badge: null,
      urgent: false
    },
    {
      title: "Schedule Interview",
      description: "Book interview slots",
      icon: Calendar,
      variant: "outline" as const,
      badge: "3 pending",
      urgent: true
    },
    {
      title: "Team Chat",
      description: "Join team discussions",
      icon: MessageSquare,
      variant: "outline" as const,
      badge: "5 new",
      urgent: false
    },
    {
      title: "Generate Report",
      description: "Create performance reports",
      icon: FileText,
      variant: "outline" as const,
      badge: null,
      urgent: false
    },
    {
      title: "AI Automation",
      description: "Set up smart workflows",
      icon: Zap,
      variant: "outline" as const,
      badge: "Beta",
      urgent: false
    },
    {
      title: "System Settings",
      description: "Configure dashboard preferences",
      icon: Settings,
      variant: "ghost" as const,
      badge: null,
      urgent: false
    },
    {
      title: "Notifications",
      description: "View all system alerts",
      icon: Bell,
      variant: "ghost" as const,
      badge: "7 new",
      urgent: true
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>
          Frequently used actions and shortcuts
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {quickActions.map((action, index) => (
          <div key={index} className="relative">
            <Button
              variant={action.variant}
              className="w-full justify-start h-auto p-3"
              size="sm"
            >
              <div className="flex items-center w-full">
                <action.icon className="h-4 w-4 mr-3" />
                <div className="flex-1 text-left">
                  <div className="font-medium text-sm">{action.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {action.description}
                  </div>
                </div>
                {action.badge && (
                  <Badge 
                    variant={action.urgent ? "destructive" : "secondary"}
                    className="ml-2 text-xs"
                  >
                    {action.badge}
                  </Badge>
                )}
              </div>
            </Button>
            {action.urgent && (
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full animate-pulse" />
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
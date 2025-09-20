"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  MessageSquare,
  Phone,
  Video,
  Clock,
  Zap,
  Trophy
} from "lucide-react"
import { cn } from "@/lib/utils"

interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  status: "online" | "busy" | "away" | "offline"
  currentTask: string
  activeCampaigns: number
  completedToday: number
  lastActive: Date
}

export function TeamPresence() {
  const teamMembers: TeamMember[] = [
    {
      id: "1",
      name: "Sarah Chen",
      role: "Senior Recruiter",
      avatar: "/avatars/sarah.jpg",
      status: "online",
      currentTask: "Interviewing candidates for PM-2024-008",
      activeCampaigns: 5,
      completedToday: 2,
      lastActive: new Date()
    },
    {
      id: "2",
      name: "Mike Rodriguez", 
      role: "Technical Recruiter",
      avatar: "/avatars/mike.jpg",
      status: "busy",
      currentTask: "Client presentation for SWE roles",
      activeCampaigns: 7,
      completedToday: 1,
      lastActive: new Date(Date.now() - 1000 * 60 * 15)
    },
    {
      id: "3",
      name: "Jessica Wong",
      role: "Lead Recruiter",
      avatar: "/avatars/jessica.jpg", 
      status: "online",
      currentTask: "Reviewing candidate profiles",
      activeCampaigns: 4,
      completedToday: 3,
      lastActive: new Date(Date.now() - 1000 * 60 * 5)
    },
    {
      id: "4",
      name: "David Kim",
      role: "Junior Recruiter",
      avatar: "/avatars/david.jpg",
      status: "away",
      currentTask: "Lunch break",
      activeCampaigns: 3,
      completedToday: 1,
      lastActive: new Date(Date.now() - 1000 * 60 * 30)
    },
    {
      id: "5",
      name: "Emma Thompson",
      role: "Research Specialist",
      avatar: "/avatars/emma.jpg",
      status: "online",
      currentTask: "Market research for new campaigns",
      activeCampaigns: 2,
      completedToday: 4,
      lastActive: new Date()
    }
  ]

  const getStatusColor = (status: TeamMember['status']) => {
    switch (status) {
      case 'online':
        return 'bg-green-500'
      case 'busy':
        return 'bg-red-500'
      case 'away':
        return 'bg-yellow-500'
      case 'offline':
        return 'bg-gray-400'
    }
  }

  const getStatusText = (status: TeamMember['status']) => {
    switch (status) {
      case 'online':
        return 'Online'
      case 'busy':
        return 'Busy'
      case 'away':
        return 'Away'
      case 'offline':
        return 'Offline'
    }
  }

  const formatLastActive = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    
    if (diffMins === 0) return 'Now'
    if (diffMins < 60) return `${diffMins}m ago`
    const diffHours = Math.floor(diffMins / 60)
    return `${diffHours}h ago`
  }

  const onlineMembers = teamMembers.filter(m => m.status === 'online').length
  const totalCampaigns = teamMembers.reduce((sum, m) => sum + m.activeCampaigns, 0)
  const totalCompletedToday = teamMembers.reduce((sum, m) => sum + m.completedToday, 0)

  return (
    <div className="space-y-4">
      {/* Team Summary */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="text-lg font-bold text-green-600">{onlineMembers}</div>
          <div className="text-xs text-muted-foreground">Online</div>
        </div>
        <div>
          <div className="text-lg font-bold text-blue-600">{totalCampaigns}</div>
          <div className="text-xs text-muted-foreground">Active Campaigns</div>
        </div>
        <div>
          <div className="text-lg font-bold text-purple-600">{totalCompletedToday}</div>
          <div className="text-xs text-muted-foreground">Completed Today</div>
        </div>
      </div>

      {/* Team Members */}
      <div className="space-y-3">
        {teamMembers.map((member) => (
          <Card key={member.id} className="hover:shadow-sm transition-shadow">
            <CardContent className="p-3">
              <div className="flex items-center space-x-3">
                {/* Avatar with status */}
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-100 to-purple-100 text-blue-700">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn(
                    "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background",
                    getStatusColor(member.status)
                  )} />
                </div>

                {/* Member Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium truncate">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Badge variant="outline" className="text-xs">
                        {getStatusText(member.status)}
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mt-1 truncate">
                    {member.currentTask}
                  </p>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <span>{member.activeCampaigns} campaigns</span>
                      <span>•</span>
                      <span className="flex items-center">
                        <Trophy className="h-3 w-3 mr-1" />
                        {member.completedToday} today
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatLastActive(member.lastActive)}
                    </span>
                  </div>
                </div>

                {/* Quick Actions */}
                {member.status === 'online' && (
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MessageSquare className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Video className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Team Actions */}
      <div className="border-t pt-4 space-y-2">
        <Button variant="outline" size="sm" className="w-full">
          <MessageSquare className="h-4 w-4 mr-2" />
          Team Chat
        </Button>
        <Button variant="ghost" size="sm" className="w-full">
          <Zap className="h-4 w-4 mr-2" />
          View Team Analytics
        </Button>
      </div>
    </div>
  )
}
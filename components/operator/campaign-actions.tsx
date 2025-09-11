"use client"

import * as React from "react"
import { 
  MoreHorizontal,
  User,
  MessageSquare,
  Calendar,
  Brain,
  Unlock,
  FileText,
  Phone,
  Archive,
  Pause,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Eye,
  Edit,
  Copy,
  ExternalLink
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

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

interface CampaignActionsProps {
  campaign: Campaign
  onViewDetail?: (campaignId: number) => void
  onViewClientJourney?: (campaignId: number) => void
  onEditClientJourney?: (campaignId: number) => void
  onCopyClientLink?: (campaignId: number) => void
  onUnlockPhase?: (campaignId: number) => void
  onSendMessage?: (campaignId: number) => void
  onScheduleCall?: (campaignId: number) => void
  onGenerateReport?: (campaignId: number) => void
  onArchive?: (campaignId: number) => void
  onPause?: (campaignId: number) => void
}

export function CampaignActions({
  campaign,
  onViewDetail,
  onViewClientJourney,
  onEditClientJourney,
  onCopyClientLink,
  onUnlockPhase,
  onSendMessage,
  onScheduleCall,
  onGenerateReport,
  onArchive,
  onPause
}: CampaignActionsProps) {
  const handleAction = (action: string) => {
    switch (action) {
      case 'detail':
        onViewDetail?.(campaign.id)
        break
      case 'view-client':
        onViewClientJourney?.(campaign.id)
        break
      case 'edit-client':
        onEditClientJourney?.(campaign.id)
        break
      case 'copy-link':
        onCopyClientLink?.(campaign.id)
        break
      case 'unlock':
        onUnlockPhase?.(campaign.id)
        break
      case 'message':
        onSendMessage?.(campaign.id)
        break
      case 'call':
        onScheduleCall?.(campaign.id)
        break
      case 'report':
        onGenerateReport?.(campaign.id)
        break
      case 'archive':
        onArchive?.(campaign.id)
        break
      case 'pause':
        onPause?.(campaign.id)
        break
    }
  }

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'green':
        return <CheckCircle className="h-3 w-3 text-green-500" />
      case 'yellow':
        return <Clock className="h-3 w-3 text-yellow-500" />
      case 'red':
        return <AlertTriangle className="h-3 w-3 text-red-500" />
      default:
        return <AlertTriangle className="h-3 w-3 text-gray-500" />
    }
  }

  const canUnlockNextPhase = campaign.phase < 8
  const isHealthy = campaign.health === 'green'
  const needsAttention = campaign.health === 'red' || parseFloat(campaign.responseTime) > 12

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="px-2 py-1.5">
          <div className="flex items-center gap-2">
            {getHealthIcon(campaign.health)}
            <span className="font-medium">{campaign.client}</span>
          </div>
          <div className="text-xs text-muted-foreground font-normal">
            Phase {campaign.phase}/8 • {campaign.company}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {/* Primary Actions */}
        <DropdownMenuItem onClick={() => handleAction('detail')}>
          <Eye className="h-4 w-4 mr-2" />
          View Campaign Detail
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => handleAction('view-client')}>
          <User className="h-4 w-4 mr-2" />
          View Client Journey
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => handleAction('edit-client')}>
          <Edit className="h-4 w-4 mr-2" />
          Edit Client Journey
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => handleAction('copy-link')}>
          <Copy className="h-4 w-4 mr-2" />
          Copy Client Link
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem 
          onClick={() => handleAction('unlock')}
          disabled={!canUnlockNextPhase}
        >
          <Unlock className="h-4 w-4 mr-2" />
          {canUnlockNextPhase ? 'Unlock Next Phase' : 'All Phases Complete'}
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Communication Actions */}
        <DropdownMenuItem onClick={() => handleAction('message')}>
          <MessageSquare className="h-4 w-4 mr-2" />
          Send Message
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => handleAction('call')}>
          <Phone className="h-4 w-4 mr-2" />
          Schedule Call
        </DropdownMenuItem>

        {/* Calendar Actions */}
        {campaign.phase >= 7 && (
          <DropdownMenuItem>
            <Calendar className="h-4 w-4 mr-2" />
            Interview Coordination
          </DropdownMenuItem>
        )}

        <DropdownMenuSeparator />

        {/* AI & Analytics */}
        <DropdownMenuItem>
          <Brain className="h-4 w-4 mr-2" />
          AI Analysis
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => handleAction('report')}>
          <FileText className="h-4 w-4 mr-2" />
          Generate Report
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Management Actions */}
        {needsAttention && (
          <DropdownMenuItem className="text-red-600">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Needs Attention
          </DropdownMenuItem>
        )}
        
        <DropdownMenuItem onClick={() => handleAction('pause')}>
          <Pause className="h-4 w-4 mr-2" />
          Pause Campaign
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => handleAction('archive')}
          className="text-destructive"
        >
          <Archive className="h-4 w-4 mr-2" />
          Archive Campaign
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
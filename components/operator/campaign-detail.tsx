"use client"

import * as React from "react"
import { 
  ArrowLeft,
  User,
  Building,
  MapPin,
  Calendar,
  Clock,
  DollarSign,
  TrendingUp,
  Brain,
  MessageSquare,
  Phone,
  Mail,
  FileText,
  Target,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  Zap,
  Edit,
  Send,
  Plus,
  MoreHorizontal,
  ExternalLink,
  Unlock,
  Timer
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { PhaseUnlockModal } from "./phase-unlock-modal"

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

interface CampaignDetailProps {
  campaign: Campaign
  onBack?: () => void
  onPhaseUnlock?: (campaignId: number) => void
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

// Mock data for timeline, team, revenue tracking
const getMockData = (campaign: Campaign) => ({
  timeline: [
    {
      id: 1,
      phase: 1,
      title: "Campaign Activation",
      description: "Initial client onboarding and requirements gathering",
      status: "completed",
      date: "2024-01-15",
      time: "09:30 AM",
      user: "John Doe",
      notes: "Client provided detailed requirements and signed agreement"
    },
    {
      id: 2,
      phase: 2,
      title: "Campaign Processing",
      description: "AI analysis and strategy development",
      status: "completed",
      date: "2024-01-16",
      time: "02:15 PM",
      user: "AI System",
      notes: "Automated processing completed with 94% confidence score"
    },
    {
      id: 3,
      phase: 3,
      title: "Job Description Review",
      description: "Client feedback and refinement",
      status: "completed",
      date: "2024-01-17",
      time: "11:45 AM",
      user: "Sarah Johnson",
      notes: "Client approved with minor adjustments to tech stack requirements"
    },
    {
      id: 4,
      phase: 4,
      title: "Candidate Direction",
      description: "Initial talent sourcing strategy",
      status: "completed",
      date: "2024-01-18",
      time: "03:20 PM",
      user: "AI System",
      notes: "Identified 127 potential candidates matching criteria"
    },
    {
      id: 5,
      phase: 5,
      title: "Talent Investment",
      description: "Deep candidate research and outreach",
      status: campaign.phase >= 5 ? "current" : "pending",
      date: campaign.phase >= 5 ? "2024-01-19" : "",
      time: campaign.phase >= 5 ? "10:00 AM" : "",
      user: "Alice Miller",
      notes: campaign.phase >= 5 ? "Engaging with top 15 candidates, 8 responses so far" : ""
    },
    {
      id: 6,
      phase: 6,
      title: "Candidate Profiles",
      description: "Comprehensive evaluation and presentation",
      status: campaign.phase >= 6 ? "current" : "pending",
      date: "",
      time: "",
      user: "",
      notes: ""
    },
    {
      id: 7,
      phase: 7,
      title: "Interview Coordination",
      description: "Schedule and manage interview process",
      status: campaign.phase >= 7 ? "current" : "pending",
      date: "",
      time: "",
      user: "",
      notes: ""
    },
    {
      id: 8,
      phase: 8,
      title: "Hire Completion",
      description: "Final negotiations and onboarding",
      status: campaign.phase >= 8 ? "completed" : "pending",
      date: "",
      time: "",
      user: "",
      notes: ""
    }
  ],
  teamMembers: [
    {
      id: 1,
      name: "John Doe",
      role: "Lead Operator",
      avatar: "/placeholder.svg",
      status: "online",
      currentTask: "Campaign oversight",
      contributions: 12
    },
    {
      id: 2,
      name: "Alice Miller",
      role: "Talent Researcher",
      avatar: "/placeholder.svg", 
      status: "busy",
      currentTask: "Candidate outreach",
      contributions: 8
    },
    {
      id: 3,
      name: "Bob Smith",
      role: "Interview Coordinator",
      avatar: "/placeholder.svg",
      status: "away",
      currentTask: "Scheduling prep",
      contributions: 3
    }
  ],
  revenueTracking: {
    projected: 125000,
    current: 0,
    probability: 87,
    breakdown: {
      placementFee: 100000,
      bonusIncentives: 15000,
      rushFee: 10000
    },
    milestones: [
      { phase: 5, amount: 25000, status: "pending", description: "Talent Investment Milestone" },
      { phase: 7, amount: 50000, status: "pending", description: "Interview Coordination" },
      { phase: 8, amount: 50000, status: "pending", description: "Successful Placement" }
    ]
  },
  quickActions: [
    { id: 1, label: "Send Client Update", icon: MessageSquare, color: "blue" },
    { id: 2, label: "Schedule Call", icon: Phone, color: "green" },
    { id: 3, label: "Unlock Next Phase", icon: Unlock, color: "purple" },
    { id: 4, label: "Generate Report", icon: FileText, color: "orange" },
    { id: 5, label: "AI Analysis", icon: Brain, color: "indigo" },
    { id: 6, label: "Add Note", icon: Edit, color: "gray" }
  ]
})

export function CampaignDetail({ campaign, onBack, onPhaseUnlock }: CampaignDetailProps) {
  const [showPhaseUnlockModal, setShowPhaseUnlockModal] = React.useState(false)
  const [newNote, setNewNote] = React.useState("")
  
  const mockData = getMockData(campaign)
  
  const getHealthColor = (health: string) => {
    switch (health) {
      case 'green': return 'bg-green-500'
      case 'yellow': return 'bg-yellow-500' 
      case 'red': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getHealthBadge = (health: string) => {
    switch (health) {
      case 'green': return <Badge className="bg-green-100 text-green-800 border-green-200">Healthy</Badge>
      case 'yellow': return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">At Risk</Badge>
      case 'red': return <Badge className="bg-red-100 text-red-800 border-red-200">Critical</Badge>
      default: return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'current': return <Activity className="h-4 w-4 text-blue-500" />
      case 'pending': return <Clock className="h-4 w-4 text-gray-400" />
      default: return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const handleQuickAction = (actionId: number) => {
    switch (actionId) {
      case 3: // Unlock Next Phase
        setShowPhaseUnlockModal(true)
        break
      default:
        console.log(`Action ${actionId} clicked`)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{campaign.client} Campaign</h1>
            <p className="text-muted-foreground">{campaign.company} • {campaign.position}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${getHealthColor(campaign.health)}`} />
          {getHealthBadge(campaign.health)}
        </div>
      </div>

      {/* Campaign Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Phase</p>
                <p className="text-2xl font-bold">{campaign.phase}/8</p>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <Progress value={(campaign.phase / 8) * 100} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Response Time</p>
                <p className="text-2xl font-bold">{campaign.responseTime}</p>
              </div>
              <Timer className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {parseFloat(campaign.responseTime) < 4 ? 'Excellent' : parseFloat(campaign.responseTime) < 12 ? 'Good' : 'Needs Attention'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Campaign Value</p>
                <p className="text-2xl font-bold">{campaign.value}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {mockData.revenueTracking.probability}% success probability
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Days Active</p>
                <p className="text-2xl font-bold">
                  {Math.floor((new Date().getTime() - new Date(campaign.created).getTime()) / (1000 * 60 * 60 * 24))}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-purple-600" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Started {campaign.created}</p>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights Alert */}
      <Alert className="border-blue-200 bg-blue-50">
        <Brain className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-800">
          <strong>AI Recommendation:</strong> {campaign.aiRecommendation}
          <Button variant="link" className="p-0 h-auto text-blue-700 font-medium ml-2">
            View Analysis <ExternalLink className="h-3 w-3 ml-1" />
          </Button>
        </AlertDescription>
      </Alert>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {mockData.quickActions.map((action) => (
              <Button
                key={action.id}
                variant="outline"
                className="h-auto p-4 flex flex-col items-center gap-2"
                onClick={() => handleQuickAction(action.id)}
              >
                <action.icon className={`h-5 w-5 text-${action.color}-600`} />
                <span className="text-xs text-center">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="timeline" className="space-y-4">
        <TabsList>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Timeline</CardTitle>
              <CardDescription>Track progress through all 8 phases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockData.timeline.map((item, index) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      {getStatusIcon(item.status)}
                      {index < mockData.timeline.length - 1 && (
                        <div className={`w-px h-16 ${item.status === 'completed' ? 'bg-green-200' : 'bg-gray-200'} mt-2`} />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{item.title}</h4>
                        <Badge variant={item.status === 'completed' ? 'secondary' : item.status === 'current' ? 'default' : 'outline'}>
                          Phase {item.phase}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      {item.date && (
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {item.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {item.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {item.user}
                          </span>
                        </div>
                      )}
                      {item.notes && (
                        <p className="text-sm bg-gray-50 p-2 rounded border">{item.notes}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Team Collaboration
              </CardTitle>
              <CardDescription>Team members working on this campaign</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockData.teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                          member.status === 'online' ? 'bg-green-500' : 
                          member.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-400'
                        }`} />
                      </div>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                        <p className="text-xs text-muted-foreground">{member.currentTask}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">{member.contributions} contributions</Badge>
                      <p className="text-xs text-muted-foreground mt-1 capitalize">{member.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Add Team Note */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Team Communication
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Add a note for the team..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
              />
              <Button size="sm">
                <Send className="h-4 w-4 mr-2" />
                Add Note
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  Revenue Projection
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">${mockData.revenueTracking.projected.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">Projected Total Revenue</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Placement Fee</span>
                    <span className="font-medium">${mockData.revenueTracking.breakdown.placementFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bonus Incentives</span>
                    <span className="font-medium">${mockData.revenueTracking.breakdown.bonusIncentives.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rush Fee</span>
                    <span className="font-medium">${mockData.revenueTracking.breakdown.rushFee.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Success Probability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-3">
                  <div className="text-3xl font-bold text-blue-600">{mockData.revenueTracking.probability}%</div>
                  <Progress value={mockData.revenueTracking.probability} className="h-3" />
                  <p className="text-sm text-muted-foreground">Based on AI analysis and historical data</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Milestones</CardTitle>
              <CardDescription>Payments tied to phase completion</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Phase</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockData.revenueTracking.milestones.map((milestone, index) => (
                    <TableRow key={index}>
                      <TableCell>Phase {milestone.phase}</TableCell>
                      <TableCell>{milestone.description}</TableCell>
                      <TableCell className="font-medium">${milestone.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={milestone.status === 'completed' ? 'default' : 'secondary'}>
                          {milestone.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Client Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{campaign.client}</p>
                    <p className="text-sm text-muted-foreground">Primary Contact</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{campaign.company}</p>
                    <p className="text-sm text-muted-foreground">Company</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{campaign.location}</p>
                    <p className="text-sm text-muted-foreground">Location</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{campaign.position}</p>
                    <p className="text-sm text-muted-foreground">Position</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Campaign Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Created</span>
                  <span className="font-medium">{campaign.created}</span>
                </div>
                <div className="flex justify-between">
                  <span>Current Phase</span>
                  <span className="font-medium">{campaign.phase}/8</span>
                </div>
                <div className="flex justify-between">
                  <span>Health Status</span>
                  {getHealthBadge(campaign.health)}
                </div>
                <div className="flex justify-between">
                  <span>Response Time</span>
                  <span className="font-medium">{campaign.responseTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>Campaign Value</span>
                  <span className="font-medium text-green-600">{campaign.value}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Phase Unlock Modal */}
      <PhaseUnlockModal
        open={showPhaseUnlockModal}
        onOpenChange={setShowPhaseUnlockModal}
        campaign={campaign}
        onUnlock={(campaignId, message, scheduleAuto) => {
          console.log('Unlocking phase for campaign:', campaignId, message, scheduleAuto)
          onPhaseUnlock?.(campaignId)
        }}
      />
    </div>
  )
}
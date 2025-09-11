"use client"

import * as React from "react"
import { 
  Bell,
  Search, 
  Plus,
  Filter,
  Target,
  Users,
  TrendingUp,
  Brain,
  Clock,
  Calendar,
  MessageSquare,
  Settings,
  BarChart3,
  FileText,
  Zap,
  Home,
  FolderOpen,
  Building,
  MapPin,
  ChevronRight,
  Activity,
  Briefcase,
  DollarSign
} from "lucide-react"

import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
  SidebarMenuBadge,
  SidebarRail
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command"
import { CampaignActions } from "@/components/operator/campaign-actions"
import { CampaignDetail } from "@/components/operator/campaign-detail"
import { InterviewCoordinator } from "@/components/operator/interview-coordinator"
import { PhaseUnlockModal } from "@/components/operator/phase-unlock-modal"
import { NewCampaignModal } from "@/components/operator/new-campaign-modal"

// Mock data for campaigns
const campaigns = [
  {
    id: 1,
    client: "Sarah Johnson",
    company: "TechCorp Inc.",
    position: "Senior React Developer", 
    phase: 5,
    health: "green",
    responseTime: "2.3h",
    aiRecommendation: "Schedule technical interview",
    created: "2024-01-15",
    value: "$125,000",
    location: "San Francisco, CA"
  },
  {
    id: 2,
    client: "Michael Chen",
    company: "DataFlow Systems",
    position: "ML Engineer",
    phase: 3,
    health: "yellow", 
    responseTime: "6.8h",
    aiRecommendation: "Follow up on job description feedback",
    created: "2024-01-14",
    value: "$140,000",
    location: "Seattle, WA"
  },
  {
    id: 3,
    client: "Emma Williams",
    company: "CloudScale",
    position: "DevOps Lead",
    phase: 7,
    health: "green",
    responseTime: "1.2h",
    aiRecommendation: "Prepare final offer package",
    created: "2024-01-12",
    value: "$160,000",
    location: "Remote"
  },
  {
    id: 4,
    client: "David Rodriguez",
    company: "FinTech Solutions",
    position: "Frontend Architect",
    phase: 2,
    health: "red",
    responseTime: "24.1h",
    aiRecommendation: "Urgent: Client has not responded to campaign kickoff",
    created: "2024-01-10",
    value: "$135,000",
    location: "New York, NY"
  }
]

// Sidebar navigation items
interface NavigationItem {
  title: string
  url: string
  icon: React.ComponentType<{ className?: string }>
  isActive?: boolean
  badge?: string
  onClick?: () => void
}

interface NavigationGroup {
  title: string
  items: NavigationItem[]
}

const sidebarNavigation: NavigationGroup[] = [
  {
    title: "Platform",
    items: [
      {
        title: "Dashboard",
        url: "/",
        icon: Home,
        isActive: true,
      },
      {
        title: "Campaigns",
        url: "/campaigns",
        icon: Target,
        badge: "12",
      },
      {
        title: "Candidates", 
        url: "/candidates",
        icon: Users,
        badge: "47",
      },
      {
        title: "Interviews",
        url: "#",
        icon: Calendar,
        badge: "8",
        onClick: () => setCurrentView('interview-coordinator'),
      },
    ],
  },
  {
    title: "Analytics",
    items: [
      {
        title: "Performance",
        url: "/analytics",
        icon: BarChart3,
      },
      {
        title: "Reports",
        url: "/reports", 
        icon: FileText,
      },
      {
        title: "Revenue Tracking",
        url: "/revenue",
        icon: DollarSign,
      },
    ],
  },
  {
    title: "AI Tools",
    items: [
      {
        title: "AI Insights",
        url: "/ai-insights",
        icon: Brain,
        badge: "3",
      },
      {
        title: "Automation",
        url: "/automation",
        icon: Zap,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        title: "Projects",
        url: "/projects",
        icon: FolderOpen,
      },
      {
        title: "Team",
        url: "/team",
        icon: Users,
      },
      {
        title: "Settings",
        url: "/settings",
        icon: Settings,
      },
    ],
  },
]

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

function getHealthColor(health: string) {
  switch (health) {
    case 'green': return 'bg-green-500'
    case 'yellow': return 'bg-yellow-500' 
    case 'red': return 'bg-red-500'
    default: return 'bg-gray-500'
  }
}

function getHealthBadge(health: string) {
  switch (health) {
    case 'green': return <Badge className="bg-green-100 text-green-800 border-green-200">Healthy</Badge>
    case 'yellow': return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">At Risk</Badge>
    case 'red': return <Badge className="bg-red-100 text-red-800 border-red-200">Critical</Badge>
    default: return <Badge variant="secondary">Unknown</Badge>
  }
}

export default function OperatorDashboard() {
  const [open, setOpen] = React.useState(false)
  const [currentView, setCurrentView] = React.useState<'dashboard' | 'campaign-detail' | 'interview-coordinator'>('dashboard')
  const [selectedCampaign, setSelectedCampaign] = React.useState<typeof campaigns[0] | null>(null)
  const [showPhaseUnlockModal, setShowPhaseUnlockModal] = React.useState(false)
  const [showNewCampaignModal, setShowNewCampaignModal] = React.useState(false)
  
  // Command palette keyboard shortcut
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  // Navigation handlers
  const handleViewCampaignDetail = (campaignId: number) => {
    const campaign = campaigns.find(c => c.id === campaignId)
    if (campaign) {
      setSelectedCampaign(campaign)
      setCurrentView('campaign-detail')
    }
  }

  const handleViewClientJourney = (campaignId: number) => {
    // Open client journey in new tab
    window.open(`/client/${campaignId}`, '_blank')
  }

  const handleEditClientJourney = (campaignId: number) => {
    // Navigate to edit mode for client journey
    window.location.href = `/client/${campaignId}?edit=true`
  }

  const handleCopyClientLink = (campaignId: number) => {
    // Copy client link to clipboard
    const clientUrl = `${window.location.origin}/client/${campaignId}`
    navigator.clipboard.writeText(clientUrl)
    alert(`Client link copied to clipboard: ${clientUrl}`)
  }

  const handleBackToDashboard = () => {
    setCurrentView('dashboard')
    setSelectedCampaign(null)
  }

  const handleViewInterviewCoordinator = () => {
    setCurrentView('interview-coordinator')
  }

  const handleUnlockPhase = (campaignId: number) => {
    const campaign = campaigns.find(c => c.id === campaignId)
    if (campaign) {
      setSelectedCampaign(campaign)
      setShowPhaseUnlockModal(true)
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        {/* Sidebar */}
        <Sidebar collapsible="icon" className="bg-white dark:bg-gray-900 border-r">
          <SidebarHeader className="border-b p-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <div className="group-data-[collapsible=icon]:hidden">
                <h2 className="font-semibold text-sm">Genius Revenue</h2>
                <p className="text-xs text-gray-500">Intelligence Platform</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            {sidebarNavigation.map((group) => (
              <SidebarGroup key={group.title}>
                <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          asChild={!item.onClick}
                          isActive={item.isActive}
                          tooltip={item.title}
                          onClick={item.onClick}
                        >
                          {item.onClick ? (
                            <div className="flex items-center w-full cursor-pointer">
                              <item.icon className="h-4 w-4" />
                              <span>{item.title}</span>
                              {item.badge && (
                                <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                              )}
                            </div>
                          ) : (
                            <a href={item.url}>
                              <item.icon className="h-4 w-4" />
                              <span>{item.title}</span>
                              {item.badge && (
                                <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                              )}
                            </a>
                          )}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>

          <SidebarFooter className="p-4 border-t">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="group-data-[collapsible=icon]:hidden">
                <p className="text-sm font-medium">John Doe</p>
                <p className="text-xs text-gray-500">Senior Operator</p>
              </div>
            </div>
          </SidebarFooter>
          
          <SidebarRail />
        </Sidebar>

        {/* Main Content */}
        <SidebarInset className="flex-1 bg-gray-50 dark:bg-gray-950">
          {/* Header */}
          <header className="bg-white dark:bg-gray-900 border-b px-6 py-4 sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Operator Dashboard</h1>
                  <p className="text-sm text-gray-500">Monitor and manage all campaigns from here</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    placeholder="Search campaigns... (⌘K)"
                    className="w-80 pl-10"
                    onClick={() => setOpen(true)}
                    readOnly
                  />
                </div>

                {/* Notifications */}
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
                </Button>

                {/* User Menu */}
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 p-6 space-y-6">
            {currentView === 'dashboard' && (
              <>
            {/* AI Insights Alert */}
            <Alert className="border-blue-200 bg-blue-50">
              <Brain className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800">
                <strong>AI Insight:</strong> 3 campaigns need immediate attention. David Rodriguez&apos;s campaign has been stalled for 24+ hours.
                <Button variant="link" className="p-0 h-auto text-blue-700 font-medium ml-2">
                  Take Action <ChevronRight className="h-3 w-3 ml-1" />
                </Button>
              </AlertDescription>
            </Alert>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
                  <Target className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">+2 from last week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Time to Hire</CardTitle>
                  <Clock className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">18.2 days</div>
                  <p className="text-xs text-muted-foreground">-3.1 days from avg</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">94.7%</div>
                  <p className="text-xs text-muted-foreground">+2.3% this month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">AI Efficiency</CardTitle>
                  <Brain className="h-4 w-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">87%</div>
                  <p className="text-xs text-muted-foreground">+12% optimization</p>
                </CardContent>
              </Card>
            </div>

            {/* Campaign Management Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Active Campaigns</CardTitle>
                    <CardDescription>Monitor and manage all ongoing recruitment campaigns</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button size="sm" onClick={() => setShowNewCampaignModal(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      New Campaign
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client & Company</TableHead>
                      <TableHead>Position</TableHead>
                      <TableHead>Phase</TableHead>
                      <TableHead>Health</TableHead>
                      <TableHead>Response Time</TableHead>
                      <TableHead>AI Recommendation</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead className="w-[50px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {campaigns.map((campaign) => (
                      <TableRow key={campaign.id}>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium">{campaign.client}</div>
                            <div className="flex items-center text-sm text-gray-500">
                              <Building className="h-3 w-3 mr-1" />
                              {campaign.company}
                            </div>
                            <div className="flex items-center text-xs text-gray-400">
                              <MapPin className="h-3 w-3 mr-1" />
                              {campaign.location}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium">{campaign.position}</div>
                            <div className="text-xs text-gray-500">
                              Created {campaign.created}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">Phase {campaign.phase}/8</span>
                            </div>
                            <Progress value={(campaign.phase / 8) * 100} className="w-20" />
                            <div className="text-xs text-gray-500">
                              {phaseLabels[campaign.phase - 1]}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getHealthColor(campaign.health)}`} />
                            {getHealthBadge(campaign.health)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-gray-400" />
                            <span className={`text-sm ${
                              parseFloat(campaign.responseTime) > 12 ? 'text-red-600 font-medium' : 'text-gray-600'
                            }`}>
                              {campaign.responseTime}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs">
                            <p className="text-sm text-gray-600 truncate" title={campaign.aiRecommendation}>
                              {campaign.aiRecommendation}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-green-600">{campaign.value}</div>
                        </TableCell>
                        <TableCell>
                          <CampaignActions
                            campaign={campaign}
                            onViewDetail={handleViewCampaignDetail}
                            onViewClientJourney={handleViewClientJourney}
                            onEditClientJourney={handleEditClientJourney}
                            onCopyClientLink={handleCopyClientLink}
                            onUnlockPhase={handleUnlockPhase}
                            onSendMessage={(id) => console.log('Send message to campaign:', id)}
                            onScheduleCall={(id) => console.log('Schedule call for campaign:', id)}
                            onGenerateReport={(id) => console.log('Generate report for campaign:', id)}
                            onArchive={(id) => console.log('Archive campaign:', id)}
                            onPause={(id) => console.log('Pause campaign:', id)}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Team Presence & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Team Presence */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-green-500" />
                    Team Presence
                  </CardTitle>
                  <CardDescription>See who&apos;s online and working on campaigns</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>AM</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Alice Miller</p>
                        <p className="text-xs text-gray-500">Working on TechCorp campaign</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">Online</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>BS</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full border-2 border-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Bob Smith</p>
                        <p className="text-xs text-gray-500">In meeting - CloudScale interview</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">Busy</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>CJ</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-gray-400 rounded-full border-2 border-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Carol Johnson</p>
                        <p className="text-xs text-gray-500">Last seen 2 hours ago</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">Away</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-500" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Latest updates across all campaigns</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                    <div>
                      <p className="text-sm font-medium">Interview scheduled</p>
                      <p className="text-xs text-gray-500">Sarah Johnson - TechCorp interview set for tomorrow 2PM</p>
                      <p className="text-xs text-gray-400">5 minutes ago</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                    <div>
                      <p className="text-sm font-medium">Candidate profile updated</p>
                      <p className="text-xs text-gray-500">AI enhanced profile for Emma Williams with new skills analysis</p>
                      <p className="text-xs text-gray-400">12 minutes ago</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2" />
                    <div>
                      <p className="text-sm font-medium">Response overdue</p>
                      <p className="text-xs text-gray-500">Michael Chen has not responded to job description review</p>
                      <p className="text-xs text-gray-400">2 hours ago</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2" />
                    <div>
                      <p className="text-sm font-medium">Critical alert</p>
                      <p className="text-xs text-gray-500">David Rodriguez campaign stalled - needs immediate attention</p>
                      <p className="text-xs text-gray-400">1 day ago</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
              </>
            )}

            {currentView === 'campaign-detail' && selectedCampaign && (
              <CampaignDetail
                campaign={selectedCampaign}
                onBack={handleBackToDashboard}
                onPhaseUnlock={handleUnlockPhase}
              />
            )}

            {currentView === 'interview-coordinator' && (
              <InterviewCoordinator
                onBack={handleBackToDashboard}
              />
            )}
          </main>
        </SidebarInset>
      </div>

      {/* Phase Unlock Modal */}
      <PhaseUnlockModal
        open={showPhaseUnlockModal}
        onOpenChange={setShowPhaseUnlockModal}
        campaign={selectedCampaign}
        onUnlock={(campaignId, message, scheduleAuto) => {
          console.log('Phase unlocked for campaign:', campaignId, message, scheduleAuto)
          // Here you would typically update the campaign phase in your state/database
        }}
      />

      {/* New Campaign Modal */}
      <NewCampaignModal
        open={showNewCampaignModal}
        onOpenChange={setShowNewCampaignModal}
        onCreateCampaign={(campaign) => {
          console.log('New campaign created:', campaign)
          // Here you would typically add the campaign to your state/database
          // For now, just log it
          alert(`Campaign created for ${campaign.clientName} at ${campaign.companyName}`)
        }}
      />

      {/* Command Palette */}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Quick Actions">
            <CommandItem onSelect={() => {
              setOpen(false)
              setShowNewCampaignModal(true)
            }}>
              <Plus className="mr-2 h-4 w-4" />
              <span>Create New Campaign</span>
            </CommandItem>
            <CommandItem onSelect={() => {
              setOpen(false)
              console.log('Send client update')
            }}>
              <MessageSquare className="mr-2 h-4 w-4" />
              <span>Send Client Update</span>
            </CommandItem>
            <CommandItem onSelect={() => {
              setOpen(false)
              handleViewInterviewCoordinator()
            }}>
              <Calendar className="mr-2 h-4 w-4" />
              <span>Interview Coordinator</span>
            </CommandItem>
            <CommandItem onSelect={() => {
              setOpen(false)
              console.log('Run AI analysis')
            }}>
              <Brain className="mr-2 h-4 w-4" />
              <span>Run AI Analysis</span>
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Recent Campaigns">
            {campaigns.map((campaign) => (
              <CommandItem 
                key={campaign.id}
                onSelect={() => {
                  setOpen(false)
                  handleViewCampaignDetail(campaign.id)
                }}
              >
                <Briefcase className="mr-2 h-4 w-4" />
                <span>{campaign.client} - {campaign.position}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Navigation">
            <CommandItem onSelect={() => {
              setOpen(false)
              window.location.href = '/analytics'
            }}>
              <BarChart3 className="mr-2 h-4 w-4" />
              <span>Analytics Dashboard</span>
            </CommandItem>
            <CommandItem onSelect={() => {
              setOpen(false)
              window.location.href = '/reports'
            }}>
              <FileText className="mr-2 h-4 w-4" />
              <span>Reports</span>
            </CommandItem>
            <CommandItem onSelect={() => {
              setOpen(false)
              window.location.href = '/settings'
            }}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </SidebarProvider>
  )
}
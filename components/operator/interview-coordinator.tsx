"use client"

import * as React from "react"
import { 
  Calendar,
  Clock,
  Users,
  User,
  Building,
  MapPin,
  Phone,
  Video,
  Mail,
  MessageSquare,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  Send,
  Copy,
  ExternalLink,
  CalendarDays,
  Timer,
  Target,
  TrendingUp
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"

interface Interview {
  id: number
  campaignId: number
  client: string
  company: string
  position: string
  candidate: string
  candidateEmail: string
  candidatePhone: string
  interviewType: 'initial' | 'technical' | 'final' | 'cultural'
  status: 'scheduled' | 'confirmed' | 'pending' | 'completed' | 'cancelled' | 'needs_reschedule'
  date: string
  time: string
  duration: number
  location: 'remote' | 'onsite' | 'hybrid'
  meetingLink?: string
  interviewers: string[]
  notes: string
  priority: 'high' | 'medium' | 'low'
  conflicts: string[]
}

interface InterviewCoordinatorProps {
  onBack?: () => void
}

// Mock interview data
const mockInterviews: Interview[] = [
  {
    id: 1,
    campaignId: 1,
    client: "Sarah Johnson",
    company: "TechCorp Inc.",
    position: "Senior React Developer",
    candidate: "Alex Chen",
    candidateEmail: "alex.chen@email.com",
    candidatePhone: "+1 (555) 123-4567",
    interviewType: "technical",
    status: "scheduled",
    date: "2024-09-12",
    time: "14:00",
    duration: 90,
    location: "remote",
    meetingLink: "https://meet.google.com/abc-def-ghi",
    interviewers: ["Sarah Johnson", "Tech Lead"],
    notes: "Focus on React performance optimization and state management",
    priority: "high",
    conflicts: []
  },
  {
    id: 2,
    campaignId: 2,
    client: "Michael Chen",
    company: "DataFlow Systems",
    position: "ML Engineer",
    candidate: "Jessica Rodriguez",
    candidateEmail: "j.rodriguez@email.com",
    candidatePhone: "+1 (555) 987-6543",
    interviewType: "initial",
    status: "confirmed",
    date: "2024-09-13",
    time: "10:30",
    duration: 60,
    location: "remote",
    meetingLink: "https://zoom.us/j/123456789",
    interviewers: ["Michael Chen"],
    notes: "Initial screening - cover ML experience and Python skills",
    priority: "medium",
    conflicts: []
  },
  {
    id: 3,
    campaignId: 3,
    client: "Emma Williams",
    company: "CloudScale",
    position: "DevOps Lead",
    candidate: "Robert Kim",
    candidateEmail: "robert.kim@email.com",
    candidatePhone: "+1 (555) 456-7890",
    interviewType: "final",
    status: "pending",
    date: "2024-09-14",
    time: "16:00",
    duration: 120,
    location: "onsite",
    interviewers: ["Emma Williams", "CTO", "Team Lead"],
    notes: "Final interview - culture fit and leadership assessment",
    priority: "high",
    conflicts: ["Interviewer availability conflict"]
  },
  {
    id: 4,
    campaignId: 1,
    client: "Sarah Johnson",
    company: "TechCorp Inc.",
    position: "Senior React Developer",
    candidate: "Maria Santos",
    candidateEmail: "maria.santos@email.com",
    candidatePhone: "+1 (555) 321-0987",
    interviewType: "cultural",
    status: "needs_reschedule",
    date: "2024-09-11",
    time: "11:00",
    duration: 45,
    location: "remote",
    interviewers: ["HR Manager", "Team Lead"],
    notes: "Cultural fit assessment - candidate requested reschedule",
    priority: "medium",
    conflicts: ["Candidate scheduling conflict"]
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'scheduled': return 'bg-blue-100 text-blue-800 border-blue-200'
    case 'confirmed': return 'bg-green-100 text-green-800 border-green-200'
    case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200'
    case 'cancelled': return 'bg-red-100 text-red-800 border-red-200'
    case 'needs_reschedule': return 'bg-orange-100 text-orange-800 border-orange-200'
    default: return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'scheduled': return <Calendar className="h-3 w-3" />
    case 'confirmed': return <CheckCircle className="h-3 w-3" />
    case 'pending': return <Clock className="h-3 w-3" />
    case 'completed': return <CheckCircle className="h-3 w-3" />
    case 'cancelled': return <AlertTriangle className="h-3 w-3" />
    case 'needs_reschedule': return <AlertTriangle className="h-3 w-3" />
    default: return <Clock className="h-3 w-3" />
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-red-500'
    case 'medium': return 'bg-yellow-500'
    case 'low': return 'bg-green-500'
    default: return 'bg-gray-500'
  }
}

const getInterviewTypeColor = (type: string) => {
  switch (type) {
    case 'initial': return 'bg-blue-100 text-blue-800'
    case 'technical': return 'bg-purple-100 text-purple-800'
    case 'final': return 'bg-green-100 text-green-800'
    case 'cultural': return 'bg-orange-100 text-orange-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

export function InterviewCoordinator({ onBack }: InterviewCoordinatorProps) {
  const [selectedInterviews, setSelectedInterviews] = React.useState<number[]>([])
  const [currentWeek, setCurrentWeek] = React.useState(new Date())
  
  // Calculate metrics
  const totalInterviews = mockInterviews.length
  const upcomingInterviews = mockInterviews.filter(i => new Date(i.date) >= new Date()).length
  const confirmedInterviews = mockInterviews.filter(i => i.status === 'confirmed').length
  const conflictCount = mockInterviews.filter(i => i.conflicts.length > 0).length
  
  // Get week view data
  const getWeekDays = (date: Date) => {
    const week = []
    const startOfWeek = new Date(date)
    startOfWeek.setDate(date.getDate() - date.getDay()) // Start from Sunday
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek)
      day.setDate(startOfWeek.getDate() + i)
      week.push(day)
    }
    return week
  }

  const weekDays = getWeekDays(currentWeek)
  
  const getInterviewsForDate = (date: Date) => {
    return mockInterviews.filter(interview => {
      const interviewDate = new Date(interview.date)
      return interviewDate.toDateString() === date.toDateString()
    })
  }

  const handleSelectInterview = (interviewId: number) => {
    setSelectedInterviews(prev => 
      prev.includes(interviewId) 
        ? prev.filter(id => id !== interviewId)
        : [...prev, interviewId]
    )
  }

  const handleBulkAction = (action: string) => {
    console.log(`Bulk action: ${action} for interviews:`, selectedInterviews)
    // Implement bulk actions here
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Interview Coordination</h1>
            <p className="text-muted-foreground">Manage interviews across all campaigns</p>
          </div>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Schedule Interview
        </Button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Interviews</p>
                <p className="text-2xl font-bold">{totalInterviews}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Across all campaigns</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Upcoming</p>
                <p className="text-2xl font-bold">{upcomingInterviews}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Next 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Confirmed</p>
                <p className="text-2xl font-bold">{confirmedInterviews}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <Progress value={(confirmedInterviews / totalInterviews) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Conflicts</p>
                <p className="text-2xl font-bold">{conflictCount}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Need attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Conflicts Alert */}
      {conflictCount > 0 && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>{conflictCount} interview conflicts</strong> need immediate attention. 
            <Button variant="link" className="p-0 h-auto text-red-700 font-medium ml-2">
              Resolve Conflicts <ExternalLink className="h-3 w-3 ml-1" />
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Main Content */}
      <Tabs defaultValue="calendar" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="availability">Availability Matrix</TabsTrigger>
          <TabsTrigger value="suggestions">AI Suggestions</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-4">
          {/* Week Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentWeek(new Date(currentWeek.setDate(currentWeek.getDate() - 7)))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h3 className="text-lg font-semibold">
                {weekDays[0].toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} - {weekDays[6].toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentWeek(new Date(currentWeek.setDate(currentWeek.getDate() + 7)))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <CalendarDays className="h-4 w-4 mr-2" />
              Today
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-4">
            {weekDays.map((day, index) => {
              const dayInterviews = getInterviewsForDate(day)
              const isToday = day.toDateString() === new Date().toDateString()
              
              return (
                <Card key={index} className={`min-h-[300px] ${isToday ? 'border-blue-500 bg-blue-50' : ''}`}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">
                      {day.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      {isToday && <Badge className="ml-2" variant="default">Today</Badge>}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {dayInterviews.map((interview) => (
                      <div
                        key={interview.id}
                        className={`p-2 rounded border text-xs space-y-1 ${getStatusColor(interview.status)}`}
                      >
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${getPriorityColor(interview.priority)}`} />
                          <span className="font-medium">{interview.time}</span>
                        </div>
                        <p className="font-medium truncate">{interview.candidate}</p>
                        <p className="text-xs opacity-75 truncate">{interview.company}</p>
                        <Badge className={`text-xs ${getInterviewTypeColor(interview.interviewType)}`} variant="secondary">
                          {interview.interviewType}
                        </Badge>
                      </div>
                    ))}
                    {dayInterviews.length === 0 && (
                      <p className="text-xs text-muted-foreground text-center py-8">No interviews</p>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          {/* Bulk Actions */}
          {selectedInterviews.length > 0 && (
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{selectedInterviews.length} interviews selected</p>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleBulkAction('reschedule')}>
                      <Calendar className="h-4 w-4 mr-2" />
                      Bulk Reschedule
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleBulkAction('confirm')}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Bulk Confirm
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleBulkAction('send_reminders')}>
                      <Send className="h-4 w-4 mr-2" />
                      Send Reminders
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Interviews Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>All Interviews</CardTitle>
                  <CardDescription>Comprehensive list of scheduled interviews</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">
                      <Checkbox
                        checked={selectedInterviews.length === mockInterviews.length}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedInterviews(mockInterviews.map(i => i.id))
                          } else {
                            setSelectedInterviews([])
                          }
                        }}
                      />
                    </TableHead>
                    <TableHead>Interview</TableHead>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead className="w-[50px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockInterviews.map((interview) => (
                    <TableRow key={interview.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedInterviews.includes(interview.id)}
                          onCheckedChange={() => handleSelectInterview(interview.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{interview.client}</div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Building className="h-3 w-3 mr-1" />
                            {interview.company}
                          </div>
                          <div className="text-xs text-muted-foreground">{interview.position}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{interview.candidate}</div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Mail className="h-3 w-3 mr-1" />
                            {interview.candidateEmail}
                          </div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Phone className="h-3 w-3 mr-1" />
                            {interview.candidatePhone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{interview.date}</div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-3 w-3 mr-1" />
                            {interview.time} ({interview.duration}min)
                          </div>
                          <div className="flex items-center text-xs">
                            {interview.location === 'remote' ? <Video className="h-3 w-3 mr-1" /> : <MapPin className="h-3 w-3 mr-1" />}
                            {interview.location}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(interview.status)}>
                          {getStatusIcon(interview.status)}
                          <span className="ml-1 capitalize">{interview.status.replace('_', ' ')}</span>
                        </Badge>
                        {interview.conflicts.length > 0 && (
                          <div className="mt-1">
                            <Badge variant="destructive" className="text-xs">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              Conflict
                            </Badge>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge className={getInterviewTypeColor(interview.interviewType)} variant="secondary">
                          {interview.interviewType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getPriorityColor(interview.priority)}`} />
                          <span className="text-xs capitalize">{interview.priority}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Interview
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Send className="h-4 w-4 mr-2" />
                              Send Reminder
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Copy className="h-4 w-4 mr-2" />
                              Copy Details
                            </DropdownMenuItem>
                            {interview.meetingLink && (
                              <DropdownMenuItem>
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Join Meeting
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Cancel Interview
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="availability" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Candidate Availability Matrix</CardTitle>
              <CardDescription>View and manage candidate availability across time slots</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4" />
                <p>Availability matrix feature coming soon</p>
                <p className="text-sm">This will show a comprehensive view of candidate and interviewer availability</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                AI Scheduling Suggestions
              </CardTitle>
              <CardDescription>Automated recommendations for optimal interview scheduling</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert className="border-blue-200 bg-blue-50">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-800">
                  <strong>Optimization Opportunity:</strong> Moving 3 interviews to Tuesday morning would improve interviewer availability by 40%.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Alex Chen - Technical Interview</h4>
                    <Badge className="bg-green-100 text-green-800">High Priority</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Suggested time: Tomorrow 2:00 PM (optimal for both parties)
                  </p>
                  <Button size="sm">Apply Suggestion</Button>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Robert Kim - Final Interview</h4>
                    <Badge className="bg-yellow-100 text-yellow-800">Conflict Detected</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Suggested alternatives: Friday 10:00 AM or Monday 3:00 PM
                  </p>
                  <Button size="sm" variant="outline">View Options</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
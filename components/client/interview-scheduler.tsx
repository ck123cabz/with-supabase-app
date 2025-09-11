"use client"

import * as React from "react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { format, addDays, isSameDay, startOfDay, endOfDay, addHours } from "date-fns"
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  MapPin, 
  Users,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Send,
  ArrowRight,
  Bell,
  Settings,
  Link as LinkIcon
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel,
  FormMessage 
} from "@/components/ui/form"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const interviewScheduleSchema = z.object({
  candidateId: z.string().min(1, "Please select a candidate"),
  interviewType: z.enum(["technical", "behavioral", "cultural", "final"], {
    required_error: "Please select an interview type"
  }),
  date: z.date({
    required_error: "Please select a date"
  }),
  startTime: z.string().min(1, "Please select a start time"),
  duration: z.number().min(15).max(180),
  location: z.enum(["video", "office", "phone"], {
    required_error: "Please select a location type"
  }),
  interviewers: z.array(z.string()).min(1, "Please select at least one interviewer"),
  notes: z.string().optional(),
  sendConfirmation: z.boolean().default(true)
})

type InterviewScheduleData = z.infer<typeof interviewScheduleSchema>

export interface CandidateInfo {
  id: string
  name: string
  title: string
  avatar?: string
  email: string
  phone?: string
  timezone: string
  availability: {
    preferredTimes: string[]
    unavailableDates: Date[]
    workingHours: {
      start: string
      end: string
    }
  }
}

export interface InterviewerInfo {
  id: string
  name: string
  title: string
  avatar?: string
  email: string
  calendar: {
    busySlots: Array<{
      start: Date
      end: Date
      title: string
    }>
    workingHours: {
      start: string
      end: string
    }
  }
}

export interface ScheduledInterview {
  id: string
  candidateId: string
  candidate: CandidateInfo
  type: "technical" | "behavioral" | "cultural" | "final"
  date: Date
  startTime: string
  duration: number
  location: "video" | "office" | "phone"
  meetingLink?: string
  interviewers: InterviewerInfo[]
  status: "scheduled" | "confirmed" | "completed" | "cancelled"
  notes?: string
  createdAt: Date
}

interface InterviewSchedulerProps {
  candidates: CandidateInfo[]
  interviewers: InterviewerInfo[]
  scheduledInterviews?: ScheduledInterview[]
  onSchedule: (data: InterviewScheduleData) => void
  onUpdate: (interviewId: string, data: Partial<InterviewScheduleData>) => void
  onCancel: (interviewId: string) => void
  isSubmitting?: boolean
  className?: string
}

const mockCandidates: CandidateInfo[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Senior React Developer",
    email: "sarah.chen@email.com",
    phone: "+1 (555) 123-4567",
    timezone: "PST",
    availability: {
      preferredTimes: ["9:00 AM", "10:00 AM", "2:00 PM", "3:00 PM"],
      unavailableDates: [addDays(new Date(), 3), addDays(new Date(), 10)],
      workingHours: {
        start: "9:00",
        end: "17:00"
      }
    }
  },
  {
    id: "2",
    name: "Marcus Johnson",
    title: "Frontend Architect",
    email: "marcus.johnson@email.com",
    timezone: "CST",
    availability: {
      preferredTimes: ["10:00 AM", "11:00 AM", "1:00 PM", "4:00 PM"],
      unavailableDates: [addDays(new Date(), 7)],
      workingHours: {
        start: "8:00",
        end: "16:00"
      }
    }
  }
]

const mockInterviewers: InterviewerInfo[] = [
  {
    id: "1",
    name: "Alex Rivera",
    title: "Engineering Manager",
    email: "alex.rivera@company.com",
    calendar: {
      busySlots: [
        {
          start: addHours(new Date(), 2),
          end: addHours(new Date(), 3),
          title: "Team Meeting"
        }
      ],
      workingHours: {
        start: "9:00",
        end: "18:00"
      }
    }
  },
  {
    id: "2",
    name: "Lisa Zhang",
    title: "Senior Frontend Developer",
    email: "lisa.zhang@company.com",
    calendar: {
      busySlots: [
        {
          start: addHours(new Date(), 4),
          end: addHours(new Date(), 5),
          title: "Code Review"
        }
      ],
      workingHours: {
        start: "9:00",
        end: "17:00"
      }
    }
  },
  {
    id: "3",
    name: "David Kim",
    title: "Technical Lead",
    email: "david.kim@company.com",
    calendar: {
      busySlots: [],
      workingHours: {
        start: "10:00",
        end: "19:00"
      }
    }
  }
]

export function InterviewScheduler({
  candidates = mockCandidates,
  interviewers = mockInterviewers,
  scheduledInterviews = [],
  onSchedule,
  onUpdate,
  onCancel,
  isSubmitting = false,
  className
}: InterviewSchedulerProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [viewMode, setViewMode] = useState<"calendar" | "list">("calendar")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingInterview, setEditingInterview] = useState<ScheduledInterview | null>(null)
  
  const form = useForm<InterviewScheduleData>({
    resolver: zodResolver(interviewScheduleSchema),
    defaultValues: {
      duration: 60,
      location: "video",
      interviewers: [],
      sendConfirmation: true
    }
  })
  
  const selectedCandidate = form.watch("candidateId")
  const selectedInterviewers = form.watch("interviewers")
  const selectedLocationn = form.watch("location")
  
  const candidate = candidates.find(c => c.id === selectedCandidate)
  
  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"
  ]
  
  const interviewTypes = [
    { value: "technical", label: "Technical Interview", description: "Coding and technical skills assessment" },
    { value: "behavioral", label: "Behavioral Interview", description: "Culture fit and soft skills evaluation" },
    { value: "cultural", label: "Cultural Interview", description: "Team dynamics and company culture alignment" },
    { value: "final", label: "Final Interview", description: "Executive interview and final decision" }
  ]
  
  const onSubmit = async (data: InterviewScheduleData) => {
    if (editingInterview) {
      onUpdate(editingInterview.id, data)
    } else {
      onSchedule(data)
    }
    setIsDialogOpen(false)
    setEditingInterview(null)
    form.reset()
  }
  
  const handleEditInterview = (interview: ScheduledInterview) => {
    setEditingInterview(interview)
    form.reset({
      candidateId: interview.candidateId,
      interviewType: interview.type,
      date: interview.date,
      startTime: interview.startTime,
      duration: interview.duration,
      location: interview.location,
      interviewers: interview.interviewers.map(i => i.id),
      notes: interview.notes,
      sendConfirmation: true
    })
    setIsDialogOpen(true)
  }
  
  const getInterviewColor = (type: string) => {
    switch (type) {
      case "technical": return "bg-blue-100 text-blue-800 border-blue-200"
      case "behavioral": return "bg-green-100 text-green-800 border-green-200"
      case "cultural": return "bg-purple-100 text-purple-800 border-purple-200"
      case "final": return "bg-orange-100 text-orange-800 border-orange-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed": return <CheckCircle2 className="w-4 h-4 text-green-600" />
      case "scheduled": return <Clock className="w-4 h-4 text-blue-600" />
      case "completed": return <CheckCircle2 className="w-4 h-4 text-gray-600" />
      case "cancelled": return <AlertCircle className="w-4 h-4 text-red-600" />
      default: return <Clock className="w-4 h-4 text-gray-600" />
    }
  }
  
  const InterviewCard = ({ interview }: { interview: ScheduledInterview }) => (
    <Card className="hover:shadow-md transition-all">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={interview.candidate.avatar} />
              <AvatarFallback>
                {interview.candidate.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-semibold text-sm">{interview.candidate.name}</h4>
              <p className="text-xs text-gray-500">{interview.candidate.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon(interview.status)}
            <Badge className={getInterviewColor(interview.type)}>
              {interview.type.charAt(0).toUpperCase() + interview.type.slice(1)}
            </Badge>
          </div>
        </div>
        
        <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-3 h-3" />
            {format(interview.date, "MMM dd, yyyy")}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3 h-3" />
            {interview.startTime} ({interview.duration} min)
          </div>
          <div className="flex items-center gap-2">
            {interview.location === "video" ? (
              <Video className="w-3 h-3" />
            ) : interview.location === "office" ? (
              <MapPin className="w-3 h-3" />
            ) : (
              <LinkIcon className="w-3 h-3" />
            )}
            {interview.location === "video" ? "Video Call" : 
             interview.location === "office" ? "Office" : "Phone Call"}
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-3 h-3" />
            {interview.interviewers.length} interviewer{interview.interviewers.length !== 1 ? 's' : ''}
          </div>
        </div>
        
        <div className="flex items-center gap-2 mt-3">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEditInterview(interview)}
            className="text-xs"
          >
            <Edit3 className="w-3 h-3 mr-1" />
            Edit
          </Button>
          {interview.status === "scheduled" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onCancel(interview.id)}
              className="text-xs text-red-600 hover:text-red-700"
            >
              <Trash2 className="w-3 h-3 mr-1" />
              Cancel
            </Button>
          )}
          {interview.meetingLink && (
            <Button
              size="sm"
              variant="ghost"
              className="text-xs"
              onClick={() => window.open(interview.meetingLink, '_blank')}
            >
              <LinkIcon className="w-3 h-3 mr-1" />
              Join
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
  
  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg dark:bg-blue-900/20">
                <CalendarIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-xl">Interview Scheduling</CardTitle>
                <CardDescription>
                  Schedule and manage interviews with selected candidates
                </CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as "calendar" | "list")}>
                <TabsList>
                  <TabsTrigger value="calendar">Calendar</TabsTrigger>
                  <TabsTrigger value="list">List</TabsTrigger>
                </TabsList>
              </Tabs>
              
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Schedule Interview
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      {editingInterview ? "Edit Interview" : "Schedule New Interview"}
                    </DialogTitle>
                    <DialogDescription>
                      {editingInterview ? "Update interview details" : "Schedule an interview with a selected candidate"}
                    </DialogDescription>
                  </DialogHeader>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      {/* Candidate Selection */}
                      <FormField
                        control={form.control}
                        name="candidateId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Candidate</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a candidate" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {candidates.map((candidate) => (
                                  <SelectItem key={candidate.id} value={candidate.id}>
                                    <div className="flex items-center gap-2">
                                      <Avatar className="w-6 h-6">
                                        <AvatarImage src={candidate.avatar} />
                                        <AvatarFallback className="text-xs">
                                          {candidate.name.split(' ').map(n => n[0]).join('')}
                                        </AvatarFallback>
                                      </Avatar>
                                      <div>
                                        <p className="font-medium">{candidate.name}</p>
                                        <p className="text-xs text-gray-500">{candidate.title}</p>
                                      </div>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      {/* Interview Type */}
                      <FormField
                        control={form.control}
                        name="interviewType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Interview Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select interview type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {interviewTypes.map((type) => (
                                  <SelectItem key={type.value} value={type.value}>
                                    <div>
                                      <p className="font-medium">{type.label}</p>
                                      <p className="text-xs text-gray-500">{type.description}</p>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      {/* Date and Time */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="date"
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel>Date</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant={"outline"}
                                      className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                      )}
                                    >
                                      {field.value ? (
                                        format(field.value, "PPP")
                                      ) : (
                                        <span>Pick a date</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) =>
                                      date < new Date() || 
                                      candidate?.availability.unavailableDates.some(unavailableDate => 
                                        isSameDay(date, unavailableDate)
                                      ) || false
                                    }
                                    initialFocus
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="startTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Start Time</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select time" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {timeSlots.map((time) => {
                                    const isPreferred = candidate?.availability.preferredTimes.includes(time)
                                    return (
                                      <SelectItem key={time} value={time}>
                                        <div className="flex items-center gap-2">
                                          <span>{time}</span>
                                          {isPreferred && (
                                            <Badge className="bg-green-100 text-green-800 text-xs">
                                              Preferred
                                            </Badge>
                                          )}
                                        </div>
                                      </SelectItem>
                                    )
                                  })}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      {/* Duration and Location */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="duration"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Duration (minutes)</FormLabel>
                              <Select onValueChange={(value) => field.onChange(parseInt(value))} defaultValue={field.value?.toString()}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select duration" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="30">30 minutes</SelectItem>
                                  <SelectItem value="45">45 minutes</SelectItem>
                                  <SelectItem value="60">1 hour</SelectItem>
                                  <SelectItem value="90">1.5 hours</SelectItem>
                                  <SelectItem value="120">2 hours</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="location"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Location</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select location" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="video">
                                    <div className="flex items-center gap-2">
                                      <Video className="w-4 h-4" />
                                      <span>Video Call</span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="office">
                                    <div className="flex items-center gap-2">
                                      <MapPin className="w-4 h-4" />
                                      <span>Office</span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="phone">
                                    <div className="flex items-center gap-2">
                                      <LinkIcon className="w-4 h-4" />
                                      <span>Phone Call</span>
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      {/* Interviewers */}
                      <FormField
                        control={form.control}
                        name="interviewers"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Interviewers</FormLabel>
                            <FormDescription>
                              Select team members who will conduct the interview
                            </FormDescription>
                            <div className="grid grid-cols-1 gap-3">
                              {interviewers.map((interviewer) => (
                                <div
                                  key={interviewer.id}
                                  className={cn(
                                    "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                                    field.value?.includes(interviewer.id)
                                      ? "bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800"
                                      : "hover:bg-gray-50 dark:hover:bg-gray-800"
                                  )}
                                  onClick={() => {
                                    const currentValue = field.value || []
                                    const newValue = currentValue.includes(interviewer.id)
                                      ? currentValue.filter(id => id !== interviewer.id)
                                      : [...currentValue, interviewer.id]
                                    field.onChange(newValue)
                                  }}
                                >
                                  <input
                                    type="checkbox"
                                    checked={field.value?.includes(interviewer.id) || false}
                                    onChange={() => {}} // Handled by onClick above
                                    className="rounded"
                                  />
                                  <Avatar className="w-10 h-10">
                                    <AvatarImage src={interviewer.avatar} />
                                    <AvatarFallback>
                                      {interviewer.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <p className="font-medium text-sm">{interviewer.name}</p>
                                    <p className="text-xs text-gray-500">{interviewer.title}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      {/* Notes */}
                      <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Notes (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Any special instructions or notes for the interview..."
                                className="min-h-20"
                              />
                            </FormControl>
                            <FormDescription>
                              Add any special instructions, topics to cover, or preparation notes
                            </FormDescription>
                          </FormItem>
                        )}
                      />
                      
                      {/* Send Confirmation */}
                      <FormField
                        control={form.control}
                        name="sendConfirmation"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                              <input
                                type="checkbox"
                                checked={field.value}
                                onChange={field.onChange}
                                className="mt-1"
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-base">
                                Send confirmation emails
                              </FormLabel>
                              <FormDescription>
                                Automatically send calendar invites and confirmation emails to all participants
                              </FormDescription>
                            </div>
                          </FormItem>
                        )}
                      />
                      
                      {/* Candidate Availability Alert */}
                      {candidate && (
                        <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
                          <Bell className="h-4 w-4 text-blue-600" />
                          <AlertDescription className="text-blue-800 dark:text-blue-200">
                            <strong>{candidate.name}'s preferences:</strong> Available {candidate.availability.workingHours.start} - {candidate.availability.workingHours.end} ({candidate.timezone}). 
                            Preferred times: {candidate.availability.preferredTimes.join(", ")}
                          </AlertDescription>
                        </Alert>
                      )}
                      
                      <div className="flex items-center justify-end gap-3">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setIsDialogOpen(false)
                            setEditingInterview(null)
                            form.reset()
                          }}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="gap-2"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              {editingInterview ? "Updating..." : "Scheduling..."}
                            </>
                          ) : (
                            <>
                              {editingInterview ? "Update Interview" : "Schedule Interview"}
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      {/* Content */}
      <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as "calendar" | "list")}>
        <TabsContent value="calendar" className="space-y-6">
          {/* Calendar View */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Calendar */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Calendar</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border-0"
                  />
                </CardContent>
              </Card>
            </div>
            
            {/* Daily Schedule */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">
                      {selectedDate ? format(selectedDate, "EEEE, MMMM dd, yyyy") : "Select a date"}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedDate(addDays(selectedDate || new Date(), -1))}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedDate(addDays(selectedDate || new Date(), 1))}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {selectedDate ? (
                    <div className="space-y-4">
                      {scheduledInterviews
                        .filter(interview => isSameDay(interview.date, selectedDate))
                        .map(interview => (
                          <InterviewCard key={interview.id} interview={interview} />
                        ))
                      }
                      {scheduledInterviews.filter(interview => isSameDay(interview.date, selectedDate)).length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                          <CalendarIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                          <p>No interviews scheduled for this day</p>
                          <Button
                            variant="outline"
                            className="mt-3"
                            onClick={() => {
                              form.setValue("date", selectedDate)
                              setIsDialogOpen(true)
                            }}
                          >
                            Schedule Interview
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <CalendarIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Select a date to view scheduled interviews</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="list" className="space-y-6">
          {/* List View */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">All Scheduled Interviews</CardTitle>
              <CardDescription>
                {scheduledInterviews.length} interview{scheduledInterviews.length !== 1 ? 's' : ''} scheduled
              </CardDescription>
            </CardHeader>
            <CardContent>
              {scheduledInterviews.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {scheduledInterviews
                    .sort((a, b) => a.date.getTime() - b.date.getTime())
                    .map(interview => (
                      <InterviewCard key={interview.id} interview={interview} />
                    ))
                  }
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <CalendarIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">No interviews scheduled</h3>
                  <p className="mb-4">Start by scheduling your first interview with a candidate</p>
                  <Button onClick={() => setIsDialogOpen(true)}>
                    Schedule Interview
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
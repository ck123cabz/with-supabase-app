"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  Calendar, 
  Clock, 
  Video,
  MapPin,
  Users,
  CheckCircle2,
  ArrowRight,
  Brain,
  Star,
  Phone,
  MessageSquare,
  AlertTriangle,
  Plus,
  Edit,
  Trash2,
  Copy
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"

const interviewScheduleSchema = z.object({
  interviews: z.array(z.object({
    candidateId: z.string(),
    format: z.enum(["video", "phone", "in-person"]),
    duration: z.enum(["30", "45", "60", "90"]),
    interviewers: z.array(z.string()),
    preferredTimes: z.array(z.string()),
    specialRequests: z.string().optional()
  })),
  coordinationPreferences: z.object({
    autoScheduling: z.boolean(),
    bufferTime: z.enum(["15", "30", "45"]),
    timeZone: z.string(),
    availableDays: z.array(z.string())
  })
})

type InterviewScheduleData = z.infer<typeof interviewScheduleSchema>

interface PhaseInterviewCoordinationProps {
  onComplete: () => void
  campaignId: string
}

interface Candidate {
  id: string
  name: string
  title: string
  company: string
  matchScore: number
  avatar?: string
  timeZone: string
  availability: string[]
}

interface TimeSlot {
  id: string
  day: string
  time: string
  available: boolean
  recommended?: boolean
}

const mockCandidates: Candidate[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Senior React Developer",
    company: "Digital Dynamics",
    matchScore: 96,
    timeZone: "PST",
    availability: ["Morning preferred", "Flexible weekdays"]
  },
  {
    id: "2", 
    name: "Marcus Johnson",
    title: "Frontend Architect",
    company: "TechFlow Solutions",
    matchScore: 94,
    timeZone: "CST",
    availability: ["Afternoons only", "Monday-Thursday"]
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    title: "Senior React Developer", 
    company: "StartupCo",
    matchScore: 91,
    timeZone: "EST",
    availability: ["Flexible", "Prefers Tuesday-Thursday"]
  }
]

const interviewers = [
  { id: "1", name: "John Smith", role: "Engineering Manager", email: "john@company.com" },
  { id: "2", name: "Sarah Wilson", role: "Senior Developer", email: "sarah@company.com" },
  { id: "3", name: "Mike Davis", role: "CTO", email: "mike@company.com" },
  { id: "4", name: "Lisa Brown", role: "Product Manager", email: "lisa@company.com" }
]

const timeSlots: TimeSlot[] = [
  { id: "1", day: "Monday", time: "9:00 AM", available: true, recommended: true },
  { id: "2", day: "Monday", time: "2:00 PM", available: true },
  { id: "3", day: "Tuesday", time: "10:00 AM", available: true, recommended: true },
  { id: "4", day: "Tuesday", time: "3:00 PM", available: false },
  { id: "5", day: "Wednesday", time: "11:00 AM", available: true },
  { id: "6", day: "Wednesday", time: "4:00 PM", available: true },
  { id: "7", day: "Thursday", time: "9:00 AM", available: true, recommended: true },
  { id: "8", day: "Thursday", time: "1:00 PM", available: true },
  { id: "9", day: "Friday", time: "10:00 AM", available: true },
  { id: "10", day: "Friday", time: "2:00 PM", available: false }
]

export function PhaseInterviewCoordination({ onComplete, campaignId }: PhaseInterviewCoordinationProps) {
  const [selectedCandidate, setSelectedCandidate] = React.useState<string>(mockCandidates[0].id)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [currentStep, setCurrentStep] = React.useState<"setup" | "schedule" | "review">("setup")
  
  const form = useForm<InterviewScheduleData>({
    resolver: zodResolver(interviewScheduleSchema),
    defaultValues: {
      interviews: mockCandidates.map(candidate => ({
        candidateId: candidate.id,
        format: "video",
        duration: "60",
        interviewers: ["1"],
        preferredTimes: [],
        specialRequests: ""
      })),
      coordinationPreferences: {
        autoScheduling: true,
        bufferTime: "15",
        timeZone: "PST",
        availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
      }
    }
  })

  const interviews = form.watch("interviews")
  const currentInterview = interviews.find(i => i.candidateId === selectedCandidate)

  const onSubmit = async (data: InterviewScheduleData) => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    onComplete()
  }

  const updateInterview = (candidateId: string, updates: Partial<typeof currentInterview>) => {
    const currentInterviews = form.getValues("interviews")
    const updatedInterviews = currentInterviews.map(interview => 
      interview.candidateId === candidateId 
        ? { ...interview, ...updates }
        : interview
    )
    form.setValue("interviews", updatedInterviews)
  }

  const currentCandidate = mockCandidates.find(c => c.id === selectedCandidate)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-green-100 rounded-lg dark:bg-green-900/20">
            <Calendar className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Interview Coordination</CardTitle>
            <CardDescription>
              Schedule interviews with your selected candidates
            </CardDescription>
          </div>
        </div>
        
        {/* Step Progress */}
        <div className="flex items-center gap-2 mt-4">
          <div className="flex items-center gap-2">
            {["setup", "schedule", "review"].map((step, index) => (
              <React.Fragment key={step}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === step 
                    ? "bg-blue-600 text-white" 
                    : "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                }`}>
                  {index + 1}
                </div>
                {index < 2 && (
                  <div className={`w-8 h-px ${
                    currentStep === "review" || (currentStep === "schedule" && index === 0)
                      ? "bg-blue-600" 
                      : "bg-gray-200 dark:bg-gray-700"
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
            Step {currentStep === "setup" ? "1" : currentStep === "schedule" ? "2" : "3"} of 3
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {currentStep === "setup" && (
          <>
            <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
              <Brain className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800 dark:text-blue-200">
                <strong>Smart Scheduling:</strong> Our AI will suggest optimal interview times based on 
                candidate availability, interviewer schedules, and time zone considerations.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Candidate Selection */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Selected Candidates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockCandidates.map((candidate) => (
                      <div
                        key={candidate.id}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                          selectedCandidate === candidate.id
                            ? "bg-blue-50 border border-blue-200 dark:bg-blue-900/20"
                            : "hover:bg-gray-50 dark:hover:bg-gray-800"
                        }`}
                        onClick={() => setSelectedCandidate(candidate.id)}
                      >
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={candidate.avatar} />
                          <AvatarFallback>
                            {candidate.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{candidate.name}</p>
                          <p className="text-xs text-gray-500 truncate">{candidate.company}</p>
                          <Badge className="bg-green-100 text-green-800 text-xs mt-1">
                            {candidate.matchScore}% Match
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Interview Setup */}
              <div className="lg:col-span-2">
                {currentCandidate && currentInterview && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Interview Setup - {currentCandidate.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Interview Format */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                            Interview Format
                          </label>
                          <Select
                            value={currentInterview.format}
                            onValueChange={(value: "video" | "phone" | "in-person") => 
                              updateInterview(selectedCandidate, { format: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="video">
                                <div className="flex items-center gap-2">
                                  <Video className="w-4 h-4" />
                                  Video Call
                                </div>
                              </SelectItem>
                              <SelectItem value="phone">
                                <div className="flex items-center gap-2">
                                  <Phone className="w-4 h-4" />
                                  Phone Call
                                </div>
                              </SelectItem>
                              <SelectItem value="in-person">
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4" />
                                  In Person
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                            Duration
                          </label>
                          <Select
                            value={currentInterview.duration}
                            onValueChange={(value: "30" | "45" | "60" | "90") => 
                              updateInterview(selectedCandidate, { duration: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="30">30 minutes</SelectItem>
                              <SelectItem value="45">45 minutes</SelectItem>
                              <SelectItem value="60">1 hour</SelectItem>
                              <SelectItem value="90">1.5 hours</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Interviewers */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                          Interviewers
                        </label>
                        <div className="space-y-2">
                          {interviewers.map((interviewer) => (
                            <div key={interviewer.id} className="flex items-center space-x-2">
                              <Checkbox
                                id={`interviewer-${interviewer.id}`}
                                checked={currentInterview.interviewers.includes(interviewer.id)}
                                onCheckedChange={(checked) => {
                                  const current = currentInterview.interviewers
                                  const updated = checked
                                    ? [...current, interviewer.id]
                                    : current.filter(id => id !== interviewer.id)
                                  updateInterview(selectedCandidate, { interviewers: updated })
                                }}
                              />
                              <label
                                htmlFor={`interviewer-${interviewer.id}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              >
                                {interviewer.name} - {interviewer.role}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Candidate Availability */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                          Candidate Availability
                        </label>
                        <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium">Time Zone: {currentCandidate.timeZone}</span>
                          </div>
                          <div className="space-y-1">
                            {currentCandidate.availability.map((avail, index) => (
                              <p key={index} className="text-sm text-gray-600 dark:text-gray-400">
                                • {avail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Special Requests */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                          Special Requests (Optional)
                        </label>
                        <Textarea
                          placeholder="Any special accommodations or requests for this interview..."
                          value={currentInterview.specialRequests || ""}
                          onChange={(e) => 
                            updateInterview(selectedCandidate, { specialRequests: e.target.value })
                          }
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => setCurrentStep("schedule")} className="gap-2">
                Continue to Scheduling
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </>
        )}

        {currentStep === "schedule" && (
          <>
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Smart Schedule Suggestions</h3>
              
              <Alert className="border-green-200 bg-green-50 dark:bg-green-900/10">
                <Star className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800 dark:text-green-200">
                  <strong>AI Optimization:</strong> Based on candidate availability and interviewer calendars, 
                  we've identified the best time slots with minimal conflicts.
                </AlertDescription>
              </Alert>

              {/* Coordination Preferences */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Coordination Preferences</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="coordinationPreferences.timeZone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Primary Time Zone</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="PST">Pacific (PST)</SelectItem>
                                <SelectItem value="MST">Mountain (MST)</SelectItem>
                                <SelectItem value="CST">Central (CST)</SelectItem>
                                <SelectItem value="EST">Eastern (EST)</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="coordinationPreferences.bufferTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Buffer Between Interviews</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="15">15 minutes</SelectItem>
                                <SelectItem value="30">30 minutes</SelectItem>
                                <SelectItem value="45">45 minutes</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="coordinationPreferences.autoScheduling"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-center space-x-3 space-y-0 pt-6">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>Enable Auto-Scheduling</FormLabel>
                              <FormDescription className="text-xs">
                                Automatically find optimal times
                              </FormDescription>
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>
                  </Form>
                </CardContent>
              </Card>

              {/* Suggested Time Slots */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockCandidates.map((candidate) => {
                  const interview = interviews.find(i => i.candidateId === candidate.id)
                  
                  return (
                    <Card key={candidate.id}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={candidate.avatar} />
                            <AvatarFallback className="text-xs">
                              {candidate.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-sm">{candidate.name}</CardTitle>
                            <p className="text-xs text-gray-500">{interview?.format} • {interview?.duration}min</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-xs text-gray-500 mb-2">Recommended times:</div>
                        {timeSlots.filter(slot => slot.available && slot.recommended).slice(0, 3).map((slot) => (
                          <div
                            key={slot.id}
                            className="flex items-center justify-between p-2 rounded border hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                          >
                            <div>
                              <p className="text-sm font-medium">{slot.day}</p>
                              <p className="text-xs text-gray-500">{slot.time}</p>
                            </div>
                            <Button size="sm" variant="outline">
                              Select
                            </Button>
                          </div>
                        ))}
                        
                        <Button variant="ghost" size="sm" className="w-full gap-2">
                          <Plus className="w-4 h-4" />
                          View More Times
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep("setup")}>
                Back to Setup
              </Button>
              <Button onClick={() => setCurrentStep("review")} className="gap-2">
                Review Schedule
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </>
        )}

        {currentStep === "review" && (
          <>
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Interview Schedule Review</h3>
              
              <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-800 dark:text-blue-200">
                  <strong>Schedule Optimized:</strong> All interviews have been scheduled with optimal timing 
                  and minimal conflicts. Calendar invites will be sent automatically.
                </AlertDescription>
              </Alert>

              {/* Schedule Summary */}
              <div className="space-y-4">
                {mockCandidates.map((candidate) => {
                  const interview = interviews.find(i => i.candidateId === candidate.id)
                  const selectedInterviewers = interviewers.filter(int => 
                    interview?.interviewers.includes(int.id)
                  )
                  
                  return (
                    <Card key={candidate.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src={candidate.avatar} />
                              <AvatarFallback>
                                {candidate.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            
                            <div className="space-y-2">
                              <div>
                                <h4 className="font-semibold">{candidate.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{candidate.title}</p>
                              </div>
                              
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                <div>
                                  <p className="text-gray-500">Format</p>
                                  <div className="flex items-center gap-1 capitalize">
                                    {interview?.format === "video" && <Video className="w-4 h-4" />}
                                    {interview?.format === "phone" && <Phone className="w-4 h-4" />}
                                    {interview?.format === "in-person" && <MapPin className="w-4 h-4" />}
                                    {interview?.format}
                                  </div>
                                </div>
                                
                                <div>
                                  <p className="text-gray-500">Duration</p>
                                  <p className="font-medium">{interview?.duration} min</p>
                                </div>
                                
                                <div>
                                  <p className="text-gray-500">Scheduled</p>
                                  <p className="font-medium">Tue, 2:00 PM</p>
                                </div>
                                
                                <div>
                                  <p className="text-gray-500">Interviewers</p>
                                  <p className="font-medium">{selectedInterviewers.length} selected</p>
                                </div>
                              </div>
                              
                              <div>
                                <p className="text-gray-500 text-sm">Interviewers:</p>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {selectedInterviewers.map((interviewer) => (
                                    <Badge key={interviewer.id} variant="secondary" className="text-xs">
                                      {interviewer.name}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Copy className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Next Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What Happens Next</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Calendar invites sent automatically</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          All participants will receive calendar invites with video links and interview details
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Interview prep materials provided</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Suggested questions and candidate profiles shared with interviewers
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Real-time coordination support</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Our team will handle any scheduling conflicts or last-minute changes
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep("schedule")}>
                Back to Schedule
              </Button>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Confirming Interviews...
                      </>
                    ) : (
                      <>
                        Confirm & Send Invites
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
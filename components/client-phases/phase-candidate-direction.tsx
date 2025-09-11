"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  Users, 
  Star, 
  ThumbsUp, 
  ThumbsDown,
  MapPin,
  Briefcase,
  GraduationCap,
  Clock,
  ChevronRight,
  ArrowRight,
  Brain,
  TrendingUp,
  Eye,
  Download,
  ExternalLink
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form"
import { Separator } from "@/components/ui/separator"

const candidateRatingSchema = z.object({
  candidate1Rating: z.enum(["thumbs_up", "thumbs_down", ""]).refine(val => val !== "", {
    message: "Please rate this candidate"
  }),
  candidate1Feedback: z.string().optional(),
  candidate2Rating: z.enum(["thumbs_up", "thumbs_down", ""]).refine(val => val !== "", {
    message: "Please rate this candidate"
  }),
  candidate2Feedback: z.string().optional(),
  candidate3Rating: z.enum(["thumbs_up", "thumbs_down", ""]).refine(val => val !== "", {
    message: "Please rate this candidate"
  }),
  candidate3Feedback: z.string().optional(),
  generalFeedback: z.string().optional()
})

type CandidateRatingData = z.infer<typeof candidateRatingSchema>

interface PhaseCandidateDirectionProps {
  onComplete: () => void
  campaignId: string
}

interface Candidate {
  id: string
  name: string
  title: string
  company: string
  location: string
  experience: string
  education: string
  matchScore: number
  avatar?: string
  skills: string[]
  summary: string
  availability: string
}

const mockCandidates: Candidate[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Senior React Developer",
    company: "Digital Dynamics",
    location: "San Francisco, CA",
    experience: "6 years",
    education: "BS Computer Science, Stanford",
    matchScore: 94,
    skills: ["React", "TypeScript", "Next.js", "GraphQL", "AWS"],
    summary: "Passionate full-stack developer with expertise in React ecosystem. Led development of high-traffic e-commerce platform serving 2M+ users. Strong advocate for clean code and testing practices.",
    availability: "Available in 3 weeks"
  },
  {
    id: "2", 
    name: "Marcus Johnson",
    title: "Frontend Architect",
    company: "TechFlow Solutions",
    location: "Remote (Austin, TX)",
    experience: "7 years",
    education: "MS Software Engineering, UT Austin",
    matchScore: 89,
    skills: ["React", "Vue.js", "Node.js", "Docker", "CI/CD"],
    summary: "Experienced frontend architect with strong leadership skills. Built and scaled development teams. Expertise in performance optimization and modern tooling.",
    availability: "Available immediately"
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    title: "React Developer",
    company: "StartupCo",
    location: "New York, NY",
    experience: "5 years",
    education: "Bootcamp Graduate",
    matchScore: 87,
    skills: ["React", "JavaScript", "Redux", "Sass", "Jest"],
    summary: "Creative developer with strong design sensibility. Led frontend development for multiple successful product launches. Excellent collaboration with design teams.",
    availability: "Available in 2 weeks"
  }
]

export function PhaseCandidateDirection({ onComplete, campaignId }: PhaseCandidateDirectionProps) {
  const [currentCandidate, setCurrentCandidate] = React.useState(0)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  
  const form = useForm<CandidateRatingData>({
    resolver: zodResolver(candidateRatingSchema),
    defaultValues: {
      candidate1Rating: "",
      candidate1Feedback: "",
      candidate2Rating: "",
      candidate2Feedback: "",
      candidate3Rating: "",
      candidate3Feedback: "",
      generalFeedback: ""
    }
  })

  const onSubmit = async (data: CandidateRatingData) => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    onComplete()
  }

  const getRatingKey = (candidateIndex: number, field: "rating" | "feedback") => {
    const candidateNum = candidateIndex + 1
    return `candidate${candidateNum}${field === "rating" ? "Rating" : "Feedback"}` as keyof CandidateRatingData
  }

  const CandidateCard = ({ candidate, index }: { candidate: Candidate; index: number }) => {
    const ratingKey = getRatingKey(index, "rating")
    const feedbackKey = getRatingKey(index, "feedback")
    const currentRating = form.watch(ratingKey)
    
    return (
      <Card className="relative">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={candidate.avatar} />
                <AvatarFallback className="text-lg">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-lg">{candidate.name}</h3>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                    {candidate.matchScore}% Match
                  </Badge>
                </div>
                <p className="text-gray-600 dark:text-gray-400 font-medium">{candidate.title}</p>
                <p className="text-sm text-gray-500">{candidate.company}</p>
                
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {candidate.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {candidate.experience}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {candidate.availability}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Match Score Circle */}
            <div className="text-center">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-200"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${candidate.matchScore * 2.51} 251`}
                    className="text-green-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold">{candidate.matchScore}%</span>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Skills */}
          <div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Key Skills</p>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* Summary */}
          <div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Summary</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{candidate.summary}</p>
          </div>
          
          {/* Education */}
          <div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Education</p>
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <GraduationCap className="w-4 h-4" />
              {candidate.education}
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Eye className="w-4 h-4" />
              View Profile
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Download Resume
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <ExternalLink className="w-4 h-4" />
              LinkedIn
            </Button>
          </div>
          
          <Separator />
          
          {/* Rating Section */}
          <div className="space-y-4">
            <FormField
              control={form.control}
              name={ratingKey}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-medium">
                    Your Rating for {candidate.name}
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-3">
                      <Button
                        type="button"
                        variant={field.value === "thumbs_up" ? "default" : "outline"}
                        className={`flex-1 gap-2 ${
                          field.value === "thumbs_up" 
                            ? "bg-green-600 hover:bg-green-700 text-white" 
                            : ""
                        }`}
                        onClick={() => field.onChange("thumbs_up")}
                      >
                        <ThumbsUp className="w-4 h-4" />
                        Good Fit
                      </Button>
                      <Button
                        type="button"
                        variant={field.value === "thumbs_down" ? "default" : "outline"}
                        className={`flex-1 gap-2 ${
                          field.value === "thumbs_down" 
                            ? "bg-red-600 hover:bg-red-700 text-white" 
                            : ""
                        }`}
                        onClick={() => field.onChange("thumbs_down")}
                      >
                        <ThumbsDown className="w-4 h-4" />
                        Not a Fit
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name={feedbackKey}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">
                    Feedback (Optional)
                  </FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="What do you like or dislike about this candidate? Any specific concerns or highlights?"
                      className="min-h-[80px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Your feedback helps us understand your preferences better.
                  </FormDescription>
                </FormItem>
              )}
            />
          </div>
        </CardContent>
      </Card>
    )
  }

  const candidatesRated = [
    form.watch("candidate1Rating"),
    form.watch("candidate2Rating"), 
    form.watch("candidate3Rating")
  ].filter(rating => rating !== "").length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-orange-100 rounded-lg dark:bg-orange-900/20">
            <Users className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Initial Candidate Direction</CardTitle>
            <CardDescription>
              Rate these 3 carefully selected candidates to guide our search
            </CardDescription>
          </div>
        </div>
        
        {/* Progress */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-sm font-medium">Progress: {candidatesRated} of 3 rated</span>
          <Progress value={(candidatesRated / 3) * 100} className="flex-1 h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
          <Brain className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-800 dark:text-blue-200">
            <strong>AI Pre-Selection:</strong> These candidates were chosen from our database of 50,000+ 
            professionals using advanced matching algorithms. Your ratings will help refine future matches.
          </AlertDescription>
        </Alert>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Candidates */}
            <div className="space-y-6">
              {mockCandidates.map((candidate, index) => (
                <CandidateCard key={candidate.id} candidate={candidate} index={index} />
              ))}
            </div>
            
            {/* General Feedback */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Overall Feedback</CardTitle>
                <CardDescription>
                  Help us understand what you're looking for in your ideal candidate
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="generalFeedback"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-medium">
                        What patterns do you notice? What would make a candidate perfect for your role?
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Share your thoughts about the candidates, what you liked, what you'd change, or any specific requirements that are important to you..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        This feedback is crucial for finding better matches in the next phase.
                      </FormDescription>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Separator />

            {/* Submit */}
            <div className="flex justify-end">
              <Button 
                type="submit" 
                disabled={isSubmitting || candidatesRated < 3}
                className="gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing Ratings...
                  </>
                ) : (
                  <>
                    Submit Ratings & Continue
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>

        {/* AI Insights */}
        {candidatesRated > 0 && (
          <Alert className="border-purple-200 bg-purple-50 dark:bg-purple-900/10">
            <TrendingUp className="h-4 w-4 text-purple-600" />
            <AlertDescription className="text-purple-800 dark:text-purple-200">
              <strong>AI Learning:</strong> Based on your ratings so far, our AI is learning that you value 
              {candidatesRated >= 1 && form.watch("candidate1Rating") === "thumbs_up" && " strong technical leadership"} 
              {candidatesRated >= 2 && form.watch("candidate2Rating") === "thumbs_up" && ", architectural experience"} 
              {candidatesRated >= 3 && form.watch("candidate3Rating") === "thumbs_up" && ", and design collaboration"}. 
              We'll use this to find even better matches.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
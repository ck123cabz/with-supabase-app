"use client"

import * as React from "react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  FileText, 
  Edit3, 
  Save, 
  Undo, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Target,
  Users,
  DollarSign,
  MapPin,
  Clock,
  ArrowRight,
  RefreshCw,
  Download,
  Share2
} from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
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
import { ShiftCard } from "@/components/ui/shift-card"
import { cn } from "@/lib/utils"

const jobReviewSchema = z.object({
  jobDescription: z.string().min(100, "Job description must be at least 100 characters"),
  requirements: z.string().min(50, "Requirements must be at least 50 characters"),
  benefits: z.string().min(30, "Benefits section must be at least 30 characters"),
  approved: z.boolean().refine(val => val === true, {
    message: "You must approve the job description to proceed"
  }),
  feedback: z.string().optional()
})

type JobReviewData = z.infer<typeof jobReviewSchema>

export interface JobDescriptionData {
  id: string
  title: string
  company: string
  location: string
  type: "full-time" | "part-time" | "contract" | "remote"
  salaryRange: {
    min: number
    max: number
    currency: string
  }
  description: string
  requirements: string[]
  preferredQualifications: string[]
  benefits: string[]
  workArrangement: string[]
  reportingStructure: string
  teamSize: number
  technologies: string[]
  aiOptimizations: {
    keywordOptimization: number
    clarityScore: number
    appealScore: number
    inclusivityScore: number
  }
  lastUpdated: Date
  version: number
}

interface JobReviewProps {
  jobData: JobDescriptionData
  onApprove: (data: JobReviewData) => void
  onRequestChanges: (feedback: string) => void
  isSubmitting?: boolean
  className?: string
}

const mockJobData: JobDescriptionData = {
  id: "job-001",
  title: "Senior React Developer",
  company: "TechCorp Inc.",
  location: "San Francisco, CA (Hybrid)",
  type: "full-time",
  salaryRange: {
    min: 120000,
    max: 150000,
    currency: "USD"
  },
  description: `We are seeking a passionate Senior React Developer to join our growing engineering team. You'll be responsible for building and maintaining our customer-facing web applications that serve millions of users worldwide. This role offers the opportunity to work with cutting-edge technologies and contribute to products that make a real impact on people's lives.

As a Senior React Developer, you'll collaborate closely with our design, product, and backend teams to deliver exceptional user experiences. You'll have the autonomy to make technical decisions and the support to grow your skills in a fast-paced, innovative environment.`,
  requirements: [
    "5+ years of experience in frontend development",
    "Strong proficiency in React, TypeScript, and modern JavaScript",
    "Experience with state management libraries (Redux, Zustand, or similar)",
    "Solid understanding of RESTful APIs and GraphQL",
    "Experience with testing frameworks (Jest, React Testing Library)",
    "Familiarity with CI/CD pipelines and version control (Git)",
    "Strong problem-solving skills and attention to detail",
    "Excellent communication and collaboration abilities"
  ],
  preferredQualifications: [
    "Experience with Next.js or other React frameworks",
    "Knowledge of cloud platforms (AWS, GCP, or Azure)",
    "Experience with microservices architecture",
    "Familiarity with Docker and containerization",
    "Previous experience in a senior or lead role",
    "Open source contributions or personal projects to showcase"
  ],
  benefits: [
    "Competitive salary with equity package",
    "Comprehensive health, dental, and vision insurance",
    "401(k) with company matching",
    "Unlimited PTO and flexible working hours",
    "$3,000 annual learning and development budget",
    "Latest MacBook Pro and equipment setup",
    "Catered lunches and fully stocked kitchen",
    "Mental health and wellness programs"
  ],
  workArrangement: ["Hybrid (3 days in office)", "Flexible hours", "Remote-friendly culture"],
  reportingStructure: "Reports to Engineering Manager",
  teamSize: 8,
  technologies: ["React", "TypeScript", "Next.js", "Node.js", "GraphQL", "AWS", "Docker", "PostgreSQL"],
  aiOptimizations: {
    keywordOptimization: 94,
    clarityScore: 88,
    appealScore: 92,
    inclusivityScore: 85
  },
  lastUpdated: new Date(),
  version: 2
}

export function JobReview({ 
  jobData = mockJobData, 
  onApprove, 
  onRequestChanges, 
  isSubmitting = false,
  className 
}: JobReviewProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState("preview")
  const [hasChanges, setHasChanges] = useState(false)
  
  const form = useForm<JobReviewData>({
    resolver: zodResolver(jobReviewSchema),
    defaultValues: {
      jobDescription: jobData.description,
      requirements: jobData.requirements.join('\n'),
      benefits: jobData.benefits.join('\n'),
      approved: false,
      feedback: ""
    }
  })
  
  const watchedValues = form.watch()
  
  React.useEffect(() => {
    const hasChangedFromOriginal = 
      watchedValues.jobDescription !== jobData.description ||
      watchedValues.requirements !== jobData.requirements.join('\n') ||
      watchedValues.benefits !== jobData.benefits.join('\n')
    setHasChanges(hasChangedFromOriginal)
  }, [watchedValues, jobData])
  
  const onSubmit = async (data: JobReviewData) => {
    onApprove(data)
  }
  
  const handleRequestChanges = () => {
    const feedback = form.getValues('feedback')
    if (feedback) {
      onRequestChanges(feedback)
    }
  }
  
  const resetToOriginal = () => {
    form.reset({
      jobDescription: jobData.description,
      requirements: jobData.requirements.join('\n'),
      benefits: jobData.benefits.join('\n'),
      approved: false,
      feedback: ""
    })
    setHasChanges(false)
  }
  
  const OptimizationCard = ({ title, score, description, icon: Icon }: {
    title: string
    score: number
    description: string
    icon: React.ComponentType<{ className?: string }>
  }) => (
    <ShiftCard
      topContent={
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-sm">{title}</span>
          </div>
          <Badge className={cn(
            "text-xs",
            score >= 90 ? "bg-green-100 text-green-800" :
            score >= 80 ? "bg-blue-100 text-blue-800" :
            score >= 70 ? "bg-yellow-100 text-yellow-800" :
            "bg-red-100 text-red-800"
          )}>
            {score}%
          </Badge>
        </div>
      }
      topAnimateContent={
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2"
        >
          <Progress value={score} className="h-2" />
        </motion.div>
      }
      middleContent={
        <div className="text-center px-4">
          <div className="text-4xl font-bold text-blue-600 mb-2">{score}%</div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Optimization Score</p>
        </div>
      }
      bottomContent={
        <div className="px-4 pb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {description}
          </p>
        </div>
      }
      className="h-auto"
    />
  )
  
  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg dark:bg-green-900/20">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-xl">AI-Optimized Job Description</CardTitle>
              <CardDescription>
                Review and approve your optimized job posting for {jobData.title}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                Version {jobData.version}
              </Badge>
              <Badge className="bg-blue-100 text-blue-800">
                AI Enhanced
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      {/* AI Optimization Scores */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          AI Optimization Analysis
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <OptimizationCard
            title="Keywords"
            score={jobData.aiOptimizations.keywordOptimization}
            description="Optimized for maximum visibility in job searches and ATS systems."
            icon={Target}
          />
          <OptimizationCard
            title="Clarity"
            score={jobData.aiOptimizations.clarityScore}
            description="Clear, concise language that effectively communicates role expectations."
            icon={FileText}
          />
          <OptimizationCard
            title="Appeal"
            score={jobData.aiOptimizations.appealScore}
            description="Compelling content that attracts top-tier candidates to apply."
            icon={Users}
          />
          <OptimizationCard
            title="Inclusivity"
            score={jobData.aiOptimizations.inclusivityScore}
            description="Inclusive language that welcomes diverse candidates to apply."
            icon={CheckCircle2}
          />
        </div>
      </div>
      
      {/* Job Preview & Edit */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Job Description Content</CardTitle>
              <CardDescription>
                Review the AI-optimized content and make any necessary adjustments
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {hasChanges && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetToOriginal}
                  className="gap-2"
                >
                  <Undo className="w-4 h-4" />
                  Reset
                </Button>
              )}
              <Button
                variant={isEditing ? "default" : "outline"}
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
                className="gap-2"
              >
                {isEditing ? (
                  <>Save <Save className="w-4 h-4" /></>
                ) : (
                  <>Edit <Edit3 className="w-4 h-4" /></>
                )}
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="edit">Edit Content</TabsTrigger>
            </TabsList>
            
            <TabsContent value="preview" className="space-y-6 mt-6">
              {/* Job Header */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold">{jobData.title}</h2>
                  <p className="text-lg text-gray-600 dark:text-gray-400">{jobData.company}</p>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {jobData.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {jobData.type.charAt(0).toUpperCase() + jobData.type.slice(1)}
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    ${jobData.salaryRange.min.toLocaleString()} - ${jobData.salaryRange.max.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    Team of {jobData.teamSize}
                  </div>
                </div>
              </div>
              
              <Separator />
              
              {/* Description */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">About the Role</h3>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  {watchedValues.jobDescription.split('\n').map((paragraph, index) => (
                    <p key={index} className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              
              <Separator />
              
              {/* Requirements */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Requirements</h3>
                <ul className="space-y-2">
                  {watchedValues.requirements.split('\n').filter(req => req.trim()).map((requirement, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Preferred Qualifications */}
              {jobData.preferredQualifications.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold">Preferred Qualifications</h3>
                    <ul className="space-y-2">
                      {jobData.preferredQualifications.map((qualification, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">{qualification}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
              
              <Separator />
              
              {/* Benefits */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Benefits & Perks</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {watchedValues.benefits.split('\n').filter(benefit => benefit.trim()).map((benefit, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Technologies */}
              {jobData.technologies.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold">Technologies You'll Work With</h3>
                    <div className="flex flex-wrap gap-2">
                      {jobData.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </TabsContent>
            
            <TabsContent value="edit" className="space-y-6 mt-6">
              <Form {...form}>
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="jobDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job Description</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Enter the main job description..."
                            className="min-h-32"
                          />
                        </FormControl>
                        <FormDescription>
                          Describe the role, responsibilities, and what makes it exciting
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="requirements"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Requirements</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Enter requirements (one per line)..."
                            className="min-h-24"
                          />
                        </FormControl>
                        <FormDescription>
                          List essential requirements, one per line
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="benefits"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Benefits & Perks</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Enter benefits (one per line)..."
                            className="min-h-24"
                          />
                        </FormControl>
                        <FormDescription>
                          List company benefits and perks, one per line
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </Form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
      {/* Approval Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Final Approval</CardTitle>
          <CardDescription>
            Once approved, this job description will be used for candidate sourcing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {hasChanges && (
                <Alert className="border-orange-200 bg-orange-50 dark:bg-orange-900/10">
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                  <AlertDescription className="text-orange-800 dark:text-orange-200">
                    You have unsaved changes to the job description. Make sure to save your edits before approving.
                  </AlertDescription>
                </Alert>
              )}
              
              <FormField
                control={form.control}
                name="feedback"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Feedback (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Any additional feedback or specific changes you'd like to request..."
                        className="min-h-20"
                      />
                    </FormControl>
                    <FormDescription>
                      Share any specific feedback or requests for our team
                    </FormDescription>
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="approved"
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
                      <FormLabel className="text-base font-medium">
                        I approve this job description for publication
                      </FormLabel>
                      <FormDescription>
                        By checking this box, you approve the job description for candidate sourcing and confirm that all information is accurate.
                      </FormDescription>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
              
              <div className="flex items-center gap-3">
                <Button
                  type="submit"
                  disabled={isSubmitting || !form.watch('approved')}
                  className="gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Approving...
                    </>
                  ) : (
                    <>
                      Approve & Continue
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleRequestChanges}
                  disabled={isSubmitting}
                  className="gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Request Changes
                </Button>
                
                <Button
                  type="button"
                  variant="ghost"
                  className="gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Share Draft
                </Button>
                
                <Button
                  type="button"
                  variant="ghost"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export PDF
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
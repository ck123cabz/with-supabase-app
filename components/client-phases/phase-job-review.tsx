"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  FileText, 
  CheckCircle2, 
  Edit3, 
  Eye,
  Sparkles,
  Brain,
  TrendingUp,
  Users,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  ThumbsUp,
  MessageSquare
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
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

const reviewSchema = z.object({
  feedback: z.string().optional(),
  approved: z.boolean(),
  requestedChanges: z.string().optional()
})

type ReviewFormData = z.infer<typeof reviewSchema>

interface PhaseJobReviewProps {
  onComplete: () => void
  campaignId: string
}

const originalJD = `Senior React Developer
Join our growing tech team!

Requirements:
- 3+ years React experience
- JavaScript knowledge
- Team player
- Bachelor's degree preferred

We offer competitive salary and benefits.`

const optimizedJD = `Senior React Developer - Shape the Future of Web Technology

🚀 About TechCorp Inc.
We're a fast-growing technology company revolutionizing how businesses manage their digital presence. Our team of 75+ engineers builds cutting-edge solutions used by thousands of companies worldwide.

💡 The Role
As a Senior React Developer, you'll lead the development of our next-generation platform, mentoring junior developers while architecting scalable solutions that impact millions of users.

🎯 What You'll Do
• Architect and develop complex React applications using modern practices
• Lead technical decisions for front-end infrastructure and tooling
• Mentor junior developers and conduct code reviews
• Collaborate with product managers and designers to deliver exceptional UX
• Optimize application performance and implement best practices
• Contribute to our engineering culture and technical standards

⚡ Required Skills & Experience
• 5+ years of professional React development experience
• Expert knowledge of JavaScript/TypeScript, ES6+, and modern web standards
• Experience with state management (Redux, Zustand, or Context API)
• Proficiency with React ecosystem tools (Next.js, React Router, etc.)
• Strong understanding of responsive design and CSS-in-JS solutions
• Experience with testing frameworks (Jest, React Testing Library)
• Familiarity with modern build tools and CI/CD pipelines
• Experience with version control (Git) and collaborative development

🌟 Bonus Points
• Experience with Node.js and full-stack development
• Knowledge of GraphQL and modern API design
• Experience with cloud platforms (AWS, Azure, or GCP)
• Open source contributions or technical blog writing
• Experience mentoring or leading technical teams

💰 Compensation & Benefits
• Competitive salary range: $120,000 - $150,000 (based on experience)
• Equity package with high growth potential
• Comprehensive health, dental, and vision coverage
• $3,000 annual learning & development budget
• Flexible PTO and hybrid work options
• Top-tier equipment and home office stipend

🌈 Our Culture
We believe in work-life balance, continuous learning, and building products that make a real difference. Our engineering team values collaboration, innovation, and technical excellence.

Ready to join our mission? We'd love to hear from you!`

export function PhaseJobReview({ onComplete, campaignId }: PhaseJobReviewProps) {
  const [currentView, setCurrentView] = React.useState<"review" | "feedback">("review")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  
  const form = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      feedback: "",
      approved: false,
      requestedChanges: ""
    }
  })

  const onApprove = async () => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    onComplete()
  }

  const onRequestChanges = () => {
    setCurrentView("feedback")
  }

  const onSubmitFeedback = async (data: ReviewFormData) => {
    setIsSubmitting(true)
    
    // Simulate API call for feedback submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    // After feedback, go back to review with updated JD
    setCurrentView("review")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-green-100 rounded-lg dark:bg-green-900/20">
            <FileText className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Job Description Review</CardTitle>
            <CardDescription>
              Review your AI-optimized job description and provide feedback
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {currentView === "review" ? (
          <>
            <Alert className="border-green-200 bg-green-50 dark:bg-green-900/10">
              <Sparkles className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800 dark:text-green-200">
                <strong>Optimization Complete!</strong> Your job description has been enhanced with AI insights 
                to attract 40% more qualified candidates and improve response rates.
              </AlertDescription>
            </Alert>

            {/* Improvement Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-blue-200">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-blue-600">+40%</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Expected Applications</p>
                </CardContent>
              </Card>

              <Card className="border-purple-200">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-purple-600">+65%</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Quality Score</p>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardContent className="p-4 text-center">
                  <Brain className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">94%</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">AI Optimization Score</p>
                </CardContent>
              </Card>
            </div>

            {/* Before/After Comparison */}
            <Tabs defaultValue="optimized" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="optimized" className="gap-2">
                  <Sparkles className="w-4 h-4" />
                  AI Optimized
                </TabsTrigger>
                <TabsTrigger value="original" className="gap-2">
                  <Eye className="w-4 h-4" />
                  Original
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="optimized" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          Optimized Version
                        </Badge>
                      </CardTitle>
                      <Badge variant="outline" className="text-sm">
                        94% AI Score
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none text-sm">
                      <div className="whitespace-pre-line font-mono bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        {optimizedJD}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="original" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Badge variant="outline">
                          Original Version
                        </Badge>
                      </CardTitle>
                      <Badge variant="outline" className="text-sm bg-yellow-100 text-yellow-800">
                        48% AI Score
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none text-sm">
                      <div className="whitespace-pre-line font-mono bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        {originalJD}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Key Improvements */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  AI Improvements Applied
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Enhanced Technical Requirements</p>
                        <p className="text-gray-600 dark:text-gray-400">More specific skills and experience levels</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Company Culture Description</p>
                        <p className="text-gray-600 dark:text-gray-400">Added compelling culture and mission details</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Competitive Compensation</p>
                        <p className="text-gray-600 dark:text-gray-400">Market-competitive salary range and benefits</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Engaging Format</p>
                        <p className="text-gray-600 dark:text-gray-400">Visual elements and clear structure</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Growth Opportunities</p>
                        <p className="text-gray-600 dark:text-gray-400">Clear career development paths</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">SEO Optimization</p>
                        <p className="text-gray-600 dark:text-gray-400">Keywords for better search visibility</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Separator />

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <Button 
                variant="outline" 
                onClick={onRequestChanges}
                className="gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Request Changes
              </Button>
              <Button 
                onClick={onApprove}
                disabled={isSubmitting}
                className="gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Approving...
                  </>
                ) : (
                  <>
                    <ThumbsUp className="w-4 h-4" />
                    Approve & Continue
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </>
        ) : (
          /* Feedback Form */
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmitFeedback)} className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-4">Request Changes</h3>
                
                <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10 mb-6">
                  <Edit3 className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-blue-800 dark:text-blue-200">
                    Our AI will incorporate your feedback and regenerate the job description. 
                    Please be specific about the changes you'd like to see.
                  </AlertDescription>
                </Alert>

                <FormField
                  control={form.control}
                  name="requestedChanges"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-medium">
                        What changes would you like to see?
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Please describe the specific changes you'd like to see in the job description. For example: 'Add more details about remote work options' or 'Adjust the experience level requirements'..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Be as specific as possible to help our AI understand your preferences.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="feedback"
                  render={({ field }) => (
                    <FormItem className="mt-6">
                      <FormLabel className="text-base font-medium">
                        Additional feedback (optional)
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Any other thoughts or suggestions about the job description..."
                          className="min-h-[80px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Share any other feedback that might help improve the job description.
                      </FormDescription>
                    </FormItem>
                  )}
                />
              </div>

              <Separator />

              <div className="flex justify-between">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setCurrentView("review")}
                >
                  Back to Review
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Processing Feedback...
                    </>
                  ) : (
                    <>
                      Submit Feedback
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  )
}
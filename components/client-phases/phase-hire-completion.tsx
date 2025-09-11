"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  Trophy, 
  CheckCircle2, 
  Star,
  CreditCard,
  Calendar,
  DollarSign,
  FileText,
  Users,
  Clock,
  Award,
  Handshake,
  Download,
  Mail,
  Phone,
  MessageSquare,
  Confetti,
  Target,
  TrendingUp,
  Zap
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

const hireCompletionSchema = z.object({
  selectedCandidate: z.string().min(1, "Please select the candidate you'd like to hire"),
  startDate: z.string().min(1, "Please select a start date"),
  salary: z.string().min(1, "Please confirm the agreed salary"),
  paymentMethod: z.enum(["credit_card", "bank_transfer", "invoice"], {
    required_error: "Please select a payment method"
  }),
  referenceCheck: z.boolean(),
  backgroundCheck: z.boolean(),
  onboardingSupport: z.boolean().optional(),
  testimonialPermission: z.boolean().optional(),
  feedback: z.string().optional()
})

type HireCompletionData = z.infer<typeof hireCompletionSchema>

interface PhaseHireCompletionProps {
  onComplete: () => void
  campaignId: string
}

interface HiredCandidate {
  id: string
  name: string
  title: string
  company: string
  matchScore: number
  avatar?: string
  email: string
  phone: string
  finalInterviewDate: string
  agreedSalary: string
  startDate: string
}

const mockHiredCandidate: HiredCandidate = {
  id: "1",
  name: "Sarah Chen",
  title: "Senior React Developer",
  company: "Digital Dynamics",
  matchScore: 96,
  email: "sarah.chen@email.com",
  phone: "+1 (555) 123-4567",
  finalInterviewDate: "2024-01-20",
  agreedSalary: "$155,000",
  startDate: "2024-02-05"
}

const campaignStats = {
  totalTimeToHire: "14 days",
  candidatesReviewed: 23,
  interviewsCompleted: 3,
  successRate: "100%",
  clientSatisfaction: 98,
  placementFee: "$31,000"
}

export function PhaseHireCompletion({ onComplete, campaignId }: PhaseHireCompletionProps) {
  const [currentStep, setCurrentStep] = React.useState<"selection" | "payment" | "celebration">("selection")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  
  const form = useForm<HireCompletionData>({
    resolver: zodResolver(hireCompletionSchema),
    defaultValues: {
      selectedCandidate: mockHiredCandidate.id,
      startDate: "2024-02-05",
      salary: "$155,000",
      paymentMethod: "credit_card",
      referenceCheck: true,
      backgroundCheck: true,
      onboardingSupport: true,
      testimonialPermission: false,
      feedback: ""
    }
  })

  const onSubmit = async (data: HireCompletionData) => {
    setIsSubmitting(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setIsSubmitting(false)
    setCurrentStep("celebration")
    
    // Complete the entire journey after celebration
    setTimeout(() => {
      onComplete()
    }, 5000)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-yellow-100 rounded-lg dark:bg-yellow-900/20">
            <Trophy className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Hire Completion</CardTitle>
            <CardDescription>
              Finalize your successful hire and complete the campaign
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {currentStep === "selection" && (
          <>
            <Alert className="border-green-200 bg-green-50 dark:bg-green-900/10">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800 dark:text-green-200">
                <strong>Congratulations!</strong> You've successfully completed the interview process. 
                Let's finalize the hire and get your new team member started.
              </AlertDescription>
            </Alert>

            {/* Hire Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Selected Candidate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={mockHiredCandidate.avatar} />
                    <AvatarFallback className="text-lg">
                      {mockHiredCandidate.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-xl font-semibold">{mockHiredCandidate.name}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{mockHiredCandidate.title}</p>
                      <p className="text-sm text-gray-500">Previously at {mockHiredCandidate.company}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">AI Match Score</p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-800">
                            {mockHiredCandidate.matchScore}% Match
                          </Badge>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-500">Agreed Salary</p>
                        <p className="font-semibold text-green-600">{mockHiredCandidate.agreedSalary}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-500">Start Date</p>
                        <p className="font-medium">{mockHiredCandidate.startDate}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-500">Final Interview</p>
                        <p className="font-medium">{mockHiredCandidate.finalInterviewDate}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Mail className="w-4 h-4" />
                        {mockHiredCandidate.email}
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Phone className="w-4 h-4" />
                        {mockHiredCandidate.phone}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Campaign Success Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Campaign Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-green-600">{campaignStats.totalTimeToHire}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Time to Hire</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{campaignStats.candidatesReviewed}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Candidates Reviewed</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <MessageSquare className="w-5 h-5 text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-purple-600">{campaignStats.interviewsCompleted}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Interviews</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-green-600">{campaignStats.successRate}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Success Rate</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Star className="w-5 h-5 text-yellow-600" />
                    </div>
                    <p className="text-2xl font-bold text-yellow-600">{campaignStats.clientSatisfaction}%</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Satisfaction</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <DollarSign className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-green-600">{campaignStats.placementFee}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Placement Fee</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => setCurrentStep("payment")} className="gap-2">
                Proceed to Payment
                <CreditCard className="w-4 h-4" />
              </Button>
            </div>
          </>
        )}

        {currentStep === "payment" && (
          <>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Payment Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-blue-600" />
                      Payment & Final Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="salary"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirmed Salary</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                  {...field}
                                  className="pl-10 w-full h-10 px-3 py-2 border border-input rounded-md bg-background text-sm"
                                  placeholder="155,000"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="startDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Start Date</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                  {...field}
                                  type="date"
                                  className="pl-10 w-full h-10 px-3 py-2 border border-input rounded-md bg-background text-sm"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="paymentMethod"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Payment Method</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select payment method" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="credit_card">
                                <div className="flex items-center gap-2">
                                  <CreditCard className="w-4 h-4" />
                                  Credit Card
                                </div>
                              </SelectItem>
                              <SelectItem value="bank_transfer">
                                <div className="flex items-center gap-2">
                                  <DollarSign className="w-4 h-4" />
                                  Bank Transfer
                                </div>
                              </SelectItem>
                              <SelectItem value="invoice">
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4" />
                                  Invoice (Net 30)
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Additional Services */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Additional Services</CardTitle>
                    <CardDescription>
                      Optional services to ensure a smooth transition
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      control={form.control}
                      name="referenceCheck"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>Professional Reference Check</FormLabel>
                            <FormDescription>
                              Verify employment history and professional references (Included)
                            </FormDescription>
                          </div>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="backgroundCheck"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>Background Check</FormLabel>
                            <FormDescription>
                              Standard background verification (Included)
                            </FormDescription>
                          </div>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="onboardingSupport"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>30-Day Onboarding Support</FormLabel>
                            <FormDescription>
                              Dedicated support during first month (+$2,500)
                            </FormDescription>
                          </div>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="testimonialPermission"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>Permission to use as testimonial</FormLabel>
                            <FormDescription>
                              Allow us to share your success story (with anonymization if preferred)
                            </FormDescription>
                          </div>
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Feedback */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Campaign Feedback</CardTitle>
                    <CardDescription>
                      Help us improve our service for future clients
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <FormField
                      control={form.control}
                      name="feedback"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Experience (Optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Share your thoughts about the recruitment process, what worked well, and any suggestions for improvement..."
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Your feedback helps us provide even better service to future clients.
                          </FormDescription>
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Payment Summary */}
                <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
                  <CardHeader>
                    <CardTitle className="text-lg">Payment Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Placement Fee (20% of annual salary)</span>
                        <span className="font-semibold">$31,000</span>
                      </div>
                      {form.watch("onboardingSupport") && (
                        <div className="flex justify-between items-center">
                          <span>30-Day Onboarding Support</span>
                          <span className="font-semibold">$2,500</span>
                        </div>
                      )}
                      <Separator />
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total Amount</span>
                        <span className="text-blue-600">
                          ${form.watch("onboardingSupport") ? "33,500" : "31,000"}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Separator />

                <div className="flex justify-between">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setCurrentStep("selection")}
                  >
                    Back to Summary
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing Payment...
                      </>
                    ) : (
                      <>
                        Complete Hire & Process Payment
                        <Trophy className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </>
        )}

        {currentStep === "celebration" && (
          <>
            <div className="text-center space-y-6">
              {/* Success Animation */}
              <div className="relative">
                <div className="mx-auto w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center animate-pulse">
                  <Trophy className="w-16 h-16 text-white" />
                </div>
                <div className="absolute -top-4 -right-4">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                    <Star className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-green-600">Congratulations!</h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  You've successfully completed your recruitment campaign
                </p>
                <p className="text-lg">
                  <strong>{mockHiredCandidate.name}</strong> will be joining your team on{" "}
                  <strong>{mockHiredCandidate.startDate}</strong>
                </p>
              </div>

              {/* Success Stats */}
              <Card className="max-w-2xl mx-auto">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      </div>
                      <p className="text-2xl font-bold text-green-600">96%</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">AI Match Score</p>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Zap className="w-5 h-5 text-blue-600" />
                      </div>
                      <p className="text-2xl font-bold text-blue-600">14 days</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Time to Hire</p>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Award className="w-5 h-5 text-purple-600" />
                      </div>
                      <p className="text-2xl font-bold text-purple-600">100%</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Success Rate</p>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Star className="w-5 h-5 text-yellow-600" />
                      </div>
                      <p className="text-2xl font-bold text-yellow-600">Premium</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Service Level</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What Happens Next</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-left">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Welcome email sent to candidate</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {mockHiredCandidate.name} will receive onboarding information and next steps
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Documentation package prepared</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Contract templates, reference checks, and start date confirmation
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">30-day follow-up scheduled</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          We'll check in to ensure smooth integration and address any concerns
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4 justify-center">
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Summary
                </Button>
                <Button className="gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Contact Support
                </Button>
              </div>

              <Alert className="border-green-200 bg-green-50 dark:bg-green-900/10 max-w-2xl mx-auto">
                <Handshake className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800 dark:text-green-200">
                  <strong>Thank you for choosing Genius Revenue!</strong> We're here to support you 
                  throughout the onboarding process and beyond. Your success is our success.
                </AlertDescription>
              </Alert>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
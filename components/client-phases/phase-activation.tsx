"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  Handshake, 
  CheckCircle2, 
  FileText, 
  Clock, 
  Users,
  Shield,
  Star,
  ArrowRight,
  Building,
  Mail,
  Phone
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form"
import { Alert, AlertDescription } from "@/components/ui/alert"

const activationSchema = z.object({
  agreementAccepted: z.boolean().refine(val => val === true, {
    message: "You must accept the partnership agreement to proceed"
  }),
  communicationPreferences: z.boolean().optional(),
  exclusivityAgreed: z.boolean().refine(val => val === true, {
    message: "Exclusivity agreement is required for this service"
  })
})

type ActivationFormData = z.infer<typeof activationSchema>

interface PhaseActivationProps {
  onComplete: () => void
  campaignId: string
}

export function PhaseActivation({ onComplete, campaignId }: PhaseActivationProps) {
  const [step, setStep] = React.useState(1)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  
  const form = useForm<ActivationFormData>({
    resolver: zodResolver(activationSchema),
    defaultValues: {
      agreementAccepted: false,
      communicationPreferences: true,
      exclusivityAgreed: false
    }
  })

  const onSubmit = async (data: ActivationFormData) => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    onComplete()
  }

  const nextStep = () => {
    if (step < 3) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 rounded-lg dark:bg-blue-900/20">
            <Handshake className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Welcome to Your Journey</CardTitle>
            <CardDescription>
              Let&apos;s get started with your recruitment campaign
            </CardDescription>
          </div>
        </div>
        
        {/* Progress Indicator */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-sm font-medium">Step {step} of 3</span>
          <Progress value={(step / 3) * 100} className="flex-1 h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Step 1: Welcome & Overview */}
        {step === 1 && (
          <div className="space-y-6">
            <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
              <Star className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800 dark:text-blue-200">
                <strong>Welcome!</strong> You&apos;re about to experience our premium 8-phase recruitment process. 
                We&apos;ll guide you through each step to find your perfect candidate.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-dashed">
                <CardContent className="p-4 text-center">
                  <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-sm">Guaranteed Quality</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    94.7% success rate with our AI-powered matching
                  </p>
                </CardContent>
              </Card>

              <Card className="border-dashed">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-sm">Fast Turnaround</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Average 18.2 days from start to successful hire
                  </p>
                </CardContent>
              </Card>

              <Card className="border-dashed">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-sm">Expert Support</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Dedicated team with AI insights at every step
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Your 8-Phase Journey:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                {[
                  "1. Activation & Onboarding",
                  "2. Campaign Processing", 
                  "3. Job Description Review",
                  "4. Initial Candidate Direction",
                  "5. Strategic Talent Investment",
                  "6. Comprehensive Candidate Profiles",
                  "7. Interview Coordination",
                  "8. Hire Completion"
                ].map((phase, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>{phase}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={nextStep} className="gap-2">
                Get Started <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Partnership Details */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-4">Campaign Overview</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Building className="w-5 h-5 text-blue-600" />
                      Your Company
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Company Name</p>
                      <p className="font-medium">TechCorp Inc.</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Industry</p>
                      <p className="font-medium">Technology & Software</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Size</p>
                      <p className="font-medium">50-200 employees</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Users className="w-5 h-5 text-green-600" />
                      Position Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Role</p>
                      <p className="font-medium">Senior React Developer</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Level</p>
                      <p className="font-medium">Senior (5+ years)</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Budget Range</p>
                      <p className="font-medium">$120,000 - $150,000</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Alert className="mt-6">
                <FileText className="h-4 w-4" />
                <AlertDescription>
                  These details were collected during your initial consultation. We&apos;ll optimize and refine 
                  them in the next phase using our AI analysis.
                </AlertDescription>
              </Alert>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={prevStep}>
                Back
              </Button>
              <Button onClick={nextStep} className="gap-2">
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Agreement & Activation */}
        {step === 3 && (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-4">Partnership Agreement</h3>
                
                <Card className="border-blue-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Service Agreement Terms</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                        <p>30-day guarantee period for all placements</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                        <p>Exclusive partnership during active campaign period</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                        <p>Payment due upon successful hire completion</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                        <p>Regular progress updates and AI insights included</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-4 mt-6">
                  <FormField
                    control={form.control}
                    name="agreementAccepted"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm font-medium">
                            I accept the partnership agreement terms
                          </FormLabel>
                          <FormDescription>
                            By checking this box, you agree to our terms of service and partnership agreement.
                          </FormDescription>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="exclusivityAgreed"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm font-medium">
                            I agree to work exclusively with Genius Revenue during this campaign
                          </FormLabel>
                          <FormDescription>
                            This ensures we can dedicate our full resources to your search and provide the best results.
                          </FormDescription>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="communicationPreferences"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm font-medium">
                            Send me progress updates and AI insights via email
                          </FormLabel>
                          <FormDescription>
                            Stay informed about your campaign progress and receive valuable AI-generated insights.
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <Separator />

              <div className="flex justify-between">
                <Button type="button" variant="outline" onClick={prevStep}>
                  Back
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Activating Campaign...
                    </>
                  ) : (
                    <>
                      Activate Campaign <ArrowRight className="w-4 h-4" />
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
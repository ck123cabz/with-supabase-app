"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  Star, 
  Crown,
  Target,
  TrendingUp,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
  Zap,
  Sparkles,
  Brain,
  Shield,
  Trophy,
  Rocket,
  Search
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"

const investmentSchema = z.object({
  tierSelection: z.enum(["standard", "premium", "executive"], {
    required_error: "Please select a talent sourcing tier"
  }),
  additionalServices: z.array(z.string()).optional(),
  expeditedSearch: z.boolean().optional(),
  executiveHeadhunting: z.boolean().optional()
})

type InvestmentFormData = z.infer<typeof investmentSchema>

interface PhaseTalentInvestmentProps {
  onComplete: () => void
  campaignId: string
}

interface TalentTier {
  id: string
  name: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  features: string[]
  candidateCount: string
  searchTime: string
  price: string
  popular?: boolean
  recommended?: boolean
}

const talentTiers: TalentTier[] = [
  {
    id: "standard",
    name: "Standard Search", 
    description: "Comprehensive candidate search with AI optimization",
    icon: Target,
    features: [
      "AI-powered candidate matching",
      "10-15 qualified candidates",
      "Basic background verification",
      "Standard communication timeline",
      "Email progress updates"
    ],
    candidateCount: "10-15 candidates",
    searchTime: "2-3 weeks",
    price: "Included in base fee",
    popular: true
  },
  {
    id: "premium",
    name: "Premium Sourcing",
    description: "Enhanced search with passive candidate outreach",
    icon: Star,
    features: [
      "Everything in Standard Search",
      "20-30 high-quality candidates",
      "Passive candidate headhunting",
      "Enhanced background verification",
      "Priority support and faster responses",
      "Weekly video progress calls",
      "Custom candidate scoring reports"
    ],
    candidateCount: "20-30 candidates",
    searchTime: "1-2 weeks",
    price: "+$5,000",
    recommended: true
  },
  {
    id: "executive",
    name: "Executive Headhunting",
    description: "White-glove service for senior and C-level positions",
    icon: Crown,
    features: [
      "Everything in Premium Sourcing",
      "30+ top-tier candidates",
      "Dedicated senior recruiter",
      "Personal executive outreach",
      "Complete candidate portfolios",
      "Market salary intelligence",
      "Daily communication and updates",
      "6-month placement guarantee"
    ],
    candidateCount: "30+ candidates",
    searchTime: "1 week",
    price: "+$15,000"
  }
]

const additionalServices = [
  {
    id: "expedited",
    name: "Expedited 48-Hour Search",
    description: "Rush delivery of initial candidates within 48 hours",
    price: "+$2,500",
    icon: Zap
  },
  {
    id: "market_analysis",
    name: "Comprehensive Market Analysis",
    description: "Detailed report on talent availability and compensation benchmarks",
    price: "+$1,500",
    icon: TrendingUp
  },
  {
    id: "competitor_intelligence",
    name: "Competitor Talent Intelligence",
    description: "Analysis of talent at competing companies in your space",
    price: "+$2,000",
    icon: Brain
  },
  {
    id: "retention_consulting",
    name: "Retention Strategy Consulting",
    description: "Post-hire consulting to ensure successful candidate integration",
    price: "+$3,000",
    icon: Shield
  }
]

export function PhaseTalentInvestment({ onComplete, campaignId }: PhaseTalentInvestmentProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  
  const form = useForm<InvestmentFormData>({
    resolver: zodResolver(investmentSchema),
    defaultValues: {
      tierSelection: "premium", // Default to recommended option
      additionalServices: [],
      expeditedSearch: false,
      executiveHeadhunting: false
    }
  })

  const selectedTier = form.watch("tierSelection")
  const selectedServices = form.watch("additionalServices") || []

  const onSubmit = async (data: InvestmentFormData) => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    onComplete()
  }

  const calculateTotalInvestment = () => {
    const tier = talentTiers.find(t => t.id === selectedTier)
    if (!tier) return "$0"
    
    if (tier.id === "standard") {
      const additionalCosts = selectedServices.reduce((total, serviceId) => {
        const service = additionalServices.find(s => s.id === serviceId)
        if (service) {
          return total + parseInt(service.price.replace(/[+$,]/g, ''))
        }
        return total
      }, 0)
      
      return additionalCosts > 0 ? `+$${additionalCosts.toLocaleString()}` : "Included"
    }
    
    const baseCost = parseInt(tier.price.replace(/[+$,]/g, ''))
    const additionalCosts = selectedServices.reduce((total, serviceId) => {
      const service = additionalServices.find(s => s.id === serviceId)
      if (service) {
        return total + parseInt(service.price.replace(/[+$,]/g, ''))
      }
      return total
    }, 0)
    
    return `+$${(baseCost + additionalCosts).toLocaleString()}`
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-yellow-100 rounded-lg dark:bg-yellow-900/20">
            <Star className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Strategic Talent Investment</CardTitle>
            <CardDescription>
              Choose your preferred level of talent sourcing and additional services
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
          <Rocket className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-800 dark:text-blue-200">
            <strong>Investment in Excellence:</strong> Higher-tier searches access exclusive talent pools 
            and provide additional candidate options, significantly increasing your chances of finding 
            the perfect fit faster.
          </AlertDescription>
        </Alert>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Tier Selection */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Select Your Sourcing Level</h3>
                
                <FormField
                  control={form.control}
                  name="tierSelection"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="space-y-4"
                        >
                          {talentTiers.map((tier) => {
                            const Icon = tier.icon
                            const isSelected = field.value === tier.id
                            
                            return (
                              <div key={tier.id} className="relative">
                                <RadioGroupItem
                                  value={tier.id}
                                  id={tier.id}
                                  className="sr-only"
                                />
                                <label
                                  htmlFor={tier.id}
                                  className={`flex cursor-pointer rounded-lg border-2 p-6 transition-all ${
                                    isSelected
                                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                                      : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600"
                                  }`}
                                >
                                  <div className="flex w-full items-start gap-4">
                                    <div className={`p-3 rounded-lg ${
                                      tier.id === "standard" ? "bg-green-100 dark:bg-green-900/20" :
                                      tier.id === "premium" ? "bg-purple-100 dark:bg-purple-900/20" :
                                      "bg-orange-100 dark:bg-orange-900/20"
                                    }`}>
                                      <Icon className={`w-6 h-6 ${
                                        tier.id === "standard" ? "text-green-600" :
                                        tier.id === "premium" ? "text-purple-600" :
                                        "text-orange-600"
                                      }`} />
                                    </div>
                                    
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-2">
                                        <h4 className="text-lg font-semibold">{tier.name}</h4>
                                        {tier.popular && (
                                          <Badge className="bg-green-100 text-green-800 border-green-200 text-xs">
                                            Most Popular
                                          </Badge>
                                        )}
                                        {tier.recommended && (
                                          <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-xs">
                                            Recommended
                                          </Badge>
                                        )}
                                      </div>
                                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                                        {tier.description}
                                      </p>
                                      
                                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                        <div>
                                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Candidate Pool
                                          </p>
                                          <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {tier.candidateCount}
                                          </p>
                                        </div>
                                        <div>
                                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Timeline
                                          </p>
                                          <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {tier.searchTime}
                                          </p>
                                        </div>
                                        <div>
                                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Investment
                                          </p>
                                          <p className={`text-sm font-semibold ${
                                            tier.price.includes("Included") ? "text-green-600" : "text-blue-600"
                                          }`}>
                                            {tier.price}
                                          </p>
                                        </div>
                                      </div>
                                      
                                      <div className="space-y-2">
                                        {tier.features.map((feature, index) => (
                                          <div key={index} className="flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">
                                              {feature}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </label>
                              </div>
                            )
                          })}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Additional Services */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Additional Services (Optional)</h3>
              
              <FormField
                control={form.control}
                name="additionalServices"
                render={() => (
                  <FormItem>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {additionalServices.map((service) => {
                        const Icon = service.icon
                        
                        return (
                          <FormField
                            key={service.id}
                            control={form.control}
                            name="additionalServices"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={service.id}
                                  className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                  <Card className={`flex-1 transition-all cursor-pointer ${
                                    field.value?.includes(service.id)
                                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                                      : "hover:border-gray-300 dark:hover:border-gray-600"
                                  }`}>
                                    <CardContent className="p-4">
                                      <div className="flex items-start gap-3">
                                        <FormControl>
                                          <Checkbox
                                            checked={field.value?.includes(service.id)}
                                            onCheckedChange={(checked) => {
                                              return checked
                                                ? field.onChange([...field.value || [], service.id])
                                                : field.onChange(
                                                    field.value?.filter(
                                                      (value) => value !== service.id
                                                    )
                                                  )
                                            }}
                                          />
                                        </FormControl>
                                        
                                        <div className="flex-1 min-w-0">
                                          <div className="flex items-center gap-2 mb-2">
                                            <Icon className="w-5 h-5 text-blue-600" />
                                            <h4 className="font-medium text-sm">{service.name}</h4>
                                            <Badge variant="outline" className="text-xs">
                                              {service.price}
                                            </Badge>
                                          </div>
                                          <p className="text-xs text-gray-600 dark:text-gray-400">
                                            {service.description}
                                          </p>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                </FormItem>
                              )
                            }}
                          />
                        )
                      })}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Investment Summary */}
            <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-blue-600" />
                  Investment Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Selected Tier:</span>
                    <span className="text-blue-600 font-semibold">
                      {talentTiers.find(t => t.id === selectedTier)?.name}
                    </span>
                  </div>
                  
                  {selectedServices.length > 0 && (
                    <div>
                      <span className="font-medium block mb-2">Additional Services:</span>
                      <div className="space-y-1">
                        {selectedServices.map(serviceId => {
                          const service = additionalServices.find(s => s.id === serviceId)
                          return (
                            <div key={serviceId} className="flex justify-between items-center text-sm">
                              <span>{service?.name}</span>
                              <span>{service?.price}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                  
                  <Separator />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Total Additional Investment:</span>
                    <span className="text-lg font-bold text-blue-600">
                      {calculateTotalInvestment()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Separator />

            {/* Submit */}
            <div className="flex justify-end">
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Confirming Investment...
                  </>
                ) : (
                  <>
                    Confirm & Begin Enhanced Search
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>

        {/* Success Prediction */}
        {selectedTier && (
          <Alert className="border-green-200 bg-green-50 dark:bg-green-900/10">
            <Sparkles className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              <strong>Success Prediction:</strong> Based on your selection, our AI predicts a{" "}
              {selectedTier === "standard" ? "87%" : selectedTier === "premium" ? "94%" : "98%"}
              {" "}probability of finding your ideal candidate within the estimated timeframe.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
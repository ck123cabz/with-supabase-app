"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  Video, 
  Star, 
  Play,
  Pause,
  Volume2,
  Download,
  Eye,
  Heart,
  MessageSquare,
  Calendar,
  ExternalLink,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowRight,
  Filter,
  Search,
  BarChart3
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel 
} from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"

const profileSelectionSchema = z.object({
  selectedCandidates: z.array(z.string()).min(1, "Please select at least one candidate to move forward"),
  interviewNotes: z.array(z.string()).optional()
})

type ProfileSelectionData = z.infer<typeof profileSelectionSchema>

interface PhaseCandidateProfilesProps {
  onComplete: () => void
  campaignId: string
}

interface CandidateProfile {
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
  videoIntroUrl?: string
  portfolio: {
    projects: Array<{
      name: string
      description: string
      tech: string[]
      link?: string
    }>
    achievements: string[]
    certifications: string[]
  }
  compensation: {
    current: string
    expected: string
    flexible: boolean
  }
  workStyle: {
    remote: boolean
    hybrid: boolean
    onsite: boolean
    timezone: string
  }
  personalityInsights: {
    communicationStyle: string
    workPreferences: string[]
    teamFit: number
  }
}

const mockProfiles: CandidateProfile[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Senior React Developer",
    company: "Digital Dynamics",
    location: "San Francisco, CA",
    experience: "6 years",
    education: "BS Computer Science, Stanford",
    matchScore: 96,
    skills: ["React", "TypeScript", "Next.js", "GraphQL", "AWS", "Node.js"],
    summary: "Passionate full-stack developer with expertise in React ecosystem. Led development of high-traffic e-commerce platform serving 2M+ users.",
    availability: "Available in 3 weeks",
    videoIntroUrl: "/placeholder-video.mp4",
    portfolio: {
      projects: [
        {
          name: "E-commerce Platform Rebuild",
          description: "Complete redesign and rebuild of legacy system using React and microservices",
          tech: ["React", "Node.js", "PostgreSQL", "AWS"],
          link: "https://example.com"
        },
        {
          name: "Real-time Analytics Dashboard",
          description: "Built real-time dashboard processing 100k+ events per minute",
          tech: ["React", "TypeScript", "WebSockets", "Redis"]
        }
      ],
      achievements: [
        "Reduced page load times by 60% through performance optimization",
        "Led team of 5 developers on successful product launch",
        "Implemented testing practices that reduced bugs by 40%"
      ],
      certifications: ["AWS Solutions Architect", "React Certification"]
    },
    compensation: {
      current: "$135,000",
      expected: "$150,000 - $165,000",
      flexible: true
    },
    workStyle: {
      remote: true,
      hybrid: true,
      onsite: false,
      timezone: "PST"
    },
    personalityInsights: {
      communicationStyle: "Direct and collaborative",
      workPreferences: ["Agile development", "Pair programming", "Code reviews"],
      teamFit: 94
    }
  },
  {
    id: "2", 
    name: "Marcus Johnson",
    title: "Frontend Architect",
    company: "TechFlow Solutions",
    location: "Remote (Austin, TX)",
    experience: "8 years",
    education: "MS Software Engineering, UT Austin",
    matchScore: 94,
    skills: ["React", "Vue.js", "Node.js", "Docker", "CI/CD", "TypeScript"],
    summary: "Experienced frontend architect with strong leadership skills. Built and scaled development teams while maintaining technical excellence.",
    availability: "Available immediately",
    videoIntroUrl: "/placeholder-video-2.mp4",
    portfolio: {
      projects: [
        {
          name: "Multi-tenant SaaS Platform",
          description: "Architected scalable frontend for B2B SaaS serving 10,000+ companies",
          tech: ["React", "TypeScript", "Webpack", "Docker"],
          link: "https://techflow.com"
        },
        {
          name: "Design System & Component Library",
          description: "Created comprehensive design system used across 15+ products",
          tech: ["React", "Storybook", "Figma", "npm"]
        }
      ],
      achievements: [
        "Architected system handling 50M+ API calls daily",
        "Mentored 12 junior developers to senior level",
        "Reduced deployment time from 2 hours to 15 minutes"
      ],
      certifications: ["Google Cloud Architect", "Kubernetes Administrator"]
    },
    compensation: {
      current: "$145,000",
      expected: "$160,000 - $180,000",
      flexible: false
    },
    workStyle: {
      remote: true,
      hybrid: false,
      onsite: false,
      timezone: "CST"
    },
    personalityInsights: {
      communicationStyle: "Thoughtful and strategic",
      workPreferences: ["Architecture design", "Mentoring", "Technical strategy"],
      teamFit: 88
    }
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    title: "Senior React Developer",
    company: "StartupCo",
    location: "New York, NY",
    experience: "5 years",
    education: "Bootcamp Graduate + Self-taught",
    matchScore: 91,
    skills: ["React", "JavaScript", "Redux", "Sass", "Jest", "Python"],
    summary: "Creative developer with strong design sensibility. Led frontend development for multiple successful product launches with focus on user experience.",
    availability: "Available in 2 weeks",
    videoIntroUrl: "/placeholder-video-3.mp4",
    portfolio: {
      projects: [
        {
          name: "Mobile-First Web Application",
          description: "Built responsive PWA with 99% mobile usability score",
          tech: ["React", "PWA", "Redux", "Styled Components"]
        },
        {
          name: "Design System Implementation",
          description: "Translated Figma designs into reusable React components",
          tech: ["React", "Styled Components", "Storybook"]
        }
      ],
      achievements: [
        "Improved user engagement by 85% through UX improvements",
        "Built accessibility-first components (WCAG 2.1 AA)",
        "Contributed to 3 open-source React libraries"
      ],
      certifications: ["UX Design Certificate", "Accessibility Specialist"]
    },
    compensation: {
      current: "$125,000",
      expected: "$140,000 - $155,000",
      flexible: true
    },
    workStyle: {
      remote: false,
      hybrid: true,
      onsite: true,
      timezone: "EST"
    },
    personalityInsights: {
      communicationStyle: "Creative and detail-oriented",
      workPreferences: ["Design collaboration", "User research", "Frontend innovation"],
      teamFit: 92
    }
  }
]

export function PhaseCandidateProfiles({ onComplete, campaignId }: PhaseCandidateProfilesProps) {
  const [selectedProfile, setSelectedProfile] = React.useState<string>(mockProfiles[0].id)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [videoStates, setVideoStates] = React.useState<Record<string, { playing: boolean }>>({})
  
  const form = useForm<ProfileSelectionData>({
    resolver: zodResolver(profileSelectionSchema),
    defaultValues: {
      selectedCandidates: [],
      interviewNotes: []
    }
  })

  const selectedCandidates = form.watch("selectedCandidates")

  const onSubmit = async (data: ProfileSelectionData) => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    onComplete()
  }

  const toggleVideo = (candidateId: string) => {
    setVideoStates(prev => ({
      ...prev,
      [candidateId]: {
        playing: !prev[candidateId]?.playing
      }
    }))
  }

  const currentProfile = mockProfiles.find(p => p.id === selectedProfile)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-100 rounded-lg dark:bg-purple-900/20">
            <Video className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Comprehensive Candidate Profiles</CardTitle>
            <CardDescription>
              Deep dive into detailed profiles with video introductions
            </CardDescription>
          </div>
        </div>
        
        {/* Selection Progress */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-sm font-medium">
            Selected: {selectedCandidates.length} of {mockProfiles.length}
          </span>
          <Progress value={(selectedCandidates.length / mockProfiles.length) * 100} className="flex-1 h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <Alert className="border-purple-200 bg-purple-50 dark:bg-purple-900/10">
          <Star className="h-4 w-4 text-purple-600" />
          <AlertDescription className="text-purple-800 dark:text-purple-200">
            <strong>Premium Profiles:</strong> These comprehensive profiles include video introductions, 
            detailed project portfolios, and AI-generated personality insights to help you make the best decision.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Candidate List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Candidates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockProfiles.map((candidate) => (
                  <div
                    key={candidate.id}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                      selectedProfile === candidate.id
                        ? "bg-blue-50 border border-blue-200 dark:bg-blue-900/20 dark:border-blue-800"
                        : "hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                    onClick={() => setSelectedProfile(candidate.id)}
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
                      <div className="flex items-center gap-1 mt-1">
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          {candidate.matchScore}%
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Detailed Profile */}
          <div className="lg:col-span-3">
            {currentProfile && (
              <div className="space-y-6">
                {/* Profile Header */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="w-20 h-20">
                          <AvatarImage src={currentProfile.avatar} />
                          <AvatarFallback className="text-lg">
                            {currentProfile.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div>
                          <h2 className="text-2xl font-bold">{currentProfile.name}</h2>
                          <p className="text-lg text-gray-600 dark:text-gray-400">{currentProfile.title}</p>
                          <p className="text-gray-500">{currentProfile.company}</p>
                          
                          <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {currentProfile.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="w-4 h-4" />
                              {currentProfile.experience}
                            </div>
                            <div className="flex items-center gap-1">
                              <GraduationCap className="w-4 h-4" />
                              {currentProfile.education}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Match Score */}
                      <div className="text-center">
                        <div className="relative w-20 h-20">
                          <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                            <circle
                              cx="50"
                              cy="50"
                              r="35"
                              stroke="currentColor"
                              strokeWidth="8"
                              fill="transparent"
                              className="text-gray-200"
                            />
                            <circle
                              cx="50"
                              cy="50"
                              r="35"
                              stroke="currentColor"
                              strokeWidth="8"
                              fill="transparent"
                              strokeDasharray={`${currentProfile.matchScore * 2.2} 220`}
                              className="text-green-500"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-lg font-bold">{currentProfile.matchScore}%</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">AI Match</p>
                      </div>
                    </div>
                    
                    {/* Summary */}
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{currentProfile.summary}</p>
                    
                    {/* Skills */}
                    <div className="space-y-2">
                      <p className="font-medium text-gray-700 dark:text-gray-300">Core Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {currentProfile.skills.map((skill) => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Detailed Tabs */}
                <Tabs defaultValue="video" className="w-full">
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="video" className="gap-2">
                      <Video className="w-4 h-4" />
                      Video
                    </TabsTrigger>
                    <TabsTrigger value="portfolio" className="gap-2">
                      <Award className="w-4 h-4" />
                      Portfolio
                    </TabsTrigger>
                    <TabsTrigger value="compensation" className="gap-2">
                      <TrendingUp className="w-4 h-4" />
                      Compensation
                    </TabsTrigger>
                    <TabsTrigger value="workstyle" className="gap-2">
                      <MapPin className="w-4 h-4" />
                      Work Style
                    </TabsTrigger>
                    <TabsTrigger value="insights" className="gap-2">
                      <BarChart3 className="w-4 h-4" />
                      AI Insights
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="video" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Personal Introduction</CardTitle>
                        <CardDescription>
                          2-minute video introduction from {currentProfile.name}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="relative aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                          {/* Placeholder Video Player */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Button
                              size="lg"
                              className="gap-2"
                              onClick={() => toggleVideo(currentProfile.id)}
                            >
                              {videoStates[currentProfile.id]?.playing ? (
                                <>
                                  <Pause className="w-5 h-5" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="w-5 h-5" />
                                  Play Introduction
                                </>
                              )}
                            </Button>
                          </div>
                          
                          {/* Video Controls Overlay */}
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                            <div className="flex items-center gap-2">
                              <Volume2 className="w-4 h-4" />
                              <span className="text-sm">2:15</span>
                            </div>
                            <Button variant="ghost" size="sm" className="text-white hover:text-white hover:bg-white/20">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="mt-4 space-y-2">
                          <h4 className="font-medium">Video Highlights:</h4>
                          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                            <li>• Discusses recent project leading React team</li>
                            <li>• Explains approach to technical problem-solving</li>
                            <li>• Shares motivation for seeking new opportunities</li>
                            <li>• Demonstrates communication style and personality</li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="portfolio" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Projects */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Recent Projects</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {currentProfile.portfolio.projects.map((project, index) => (
                            <div key={index} className="space-y-2">
                              <div className="flex items-start justify-between">
                                <h4 className="font-medium">{project.name}</h4>
                                {project.link && (
                                  <Button variant="ghost" size="sm" className="h-auto p-0">
                                    <ExternalLink className="w-4 h-4" />
                                  </Button>
                                )}
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {project.description}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {project.tech.map((tech) => (
                                  <Badge key={tech} variant="outline" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                              {index < currentProfile.portfolio.projects.length - 1 && (
                                <Separator className="mt-4" />
                              )}
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                      
                      {/* Achievements */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Key Achievements</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {currentProfile.portfolio.achievements.map((achievement, index) => (
                              <div key={index} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                                <p className="text-sm">{achievement}</p>
                              </div>
                            ))}
                          </div>
                          
                          <Separator className="my-4" />
                          
                          <div>
                            <h4 className="font-medium mb-2">Certifications</h4>
                            <div className="space-y-1">
                              {currentProfile.portfolio.certifications.map((cert, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <Award className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm">{cert}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="compensation" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Compensation Details</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <p className="font-medium text-gray-700 dark:text-gray-300">Current Salary</p>
                              <p className="text-lg font-semibold">{currentProfile.compensation.current}</p>
                            </div>
                            <div>
                              <p className="font-medium text-gray-700 dark:text-gray-300">Expected Range</p>
                              <p className="text-lg font-semibold text-blue-600">
                                {currentProfile.compensation.expected}
                              </p>
                            </div>
                            <div>
                              <p className="font-medium text-gray-700 dark:text-gray-300">Flexibility</p>
                              <Badge className={
                                currentProfile.compensation.flexible 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-yellow-100 text-yellow-800"
                              }>
                                {currentProfile.compensation.flexible ? "Flexible" : "Fixed Range"}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <h4 className="font-medium">Compensation Notes</h4>
                            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                              <p>• Open to equity discussions</p>
                              <p>• Values comprehensive benefits package</p>
                              <p>• Interested in professional development budget</p>
                              <p>• Prioritizes work-life balance over maximum salary</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="workstyle" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Work Preferences</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <p className="font-medium text-gray-700 dark:text-gray-300 mb-2">Work Location</p>
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className={`w-4 h-4 ${
                                    currentProfile.workStyle.remote ? "text-green-600" : "text-gray-400"
                                  }`} />
                                  <span className="text-sm">Remote</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className={`w-4 h-4 ${
                                    currentProfile.workStyle.hybrid ? "text-green-600" : "text-gray-400"
                                  }`} />
                                  <span className="text-sm">Hybrid</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className={`w-4 h-4 ${
                                    currentProfile.workStyle.onsite ? "text-green-600" : "text-gray-400"
                                  }`} />
                                  <span className="text-sm">On-site</span>
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <p className="font-medium text-gray-700 dark:text-gray-300">Timezone</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {currentProfile.workStyle.timezone}
                              </p>
                            </div>
                          </div>
                          
                          <div>
                            <p className="font-medium text-gray-700 dark:text-gray-300 mb-2">Availability</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                              {currentProfile.availability}
                            </p>
                            
                            <div className="space-y-2">
                              <p className="font-medium text-gray-700 dark:text-gray-300">Work Preferences</p>
                              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                <p>• Prefers small to medium-sized teams</p>
                                <p>• Values autonomous work environment</p>
                                <p>• Enjoys collaborative problem-solving</p>
                                <p>• Committed to continuous learning</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="insights" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <BarChart3 className="w-5 h-5 text-purple-600" />
                          AI Personality & Fit Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium">Team Fit Score</p>
                              <span className="text-lg font-bold text-green-600">
                                {currentProfile.personalityInsights.teamFit}%
                              </span>
                            </div>
                            <Progress value={currentProfile.personalityInsights.teamFit} className="h-2" />
                          </div>
                          
                          <div>
                            <p className="font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Communication Style
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {currentProfile.personalityInsights.communicationStyle}
                            </p>
                          </div>
                          
                          <div>
                            <p className="font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Work Preferences
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {currentProfile.personalityInsights.workPreferences.map((pref, index) => (
                                <Badge key={index} variant="outline">
                                  {pref}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/10">
                            <Star className="h-4 w-4 text-blue-600" />
                            <AlertDescription className="text-blue-800 dark:text-blue-200">
                              <strong>AI Recommendation:</strong> This candidate shows strong alignment with your team culture 
                              and technical requirements. Their communication style and work preferences suggest excellent 
                              integration potential.
                            </AlertDescription>
                          </Alert>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
                
                {/* Selection Checkbox */}
                <Form {...form}>
                  <Card>
                    <CardContent className="p-4">
                      <FormField
                        control={form.control}
                        name="selectedCandidates"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(currentProfile.id)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value || [], currentProfile.id])
                                    : field.onChange(
                                        field.value?.filter((value) => value !== currentProfile.id)
                                      )
                                }}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-base font-medium">
                                Select {currentProfile.name} for interview consideration
                              </FormLabel>
                              <FormDescription>
                                Add this candidate to your interview shortlist
                              </FormDescription>
                            </div>
                          </FormItem>
                        )}
                      />
                    </CardContent>
                  </Card>
                </Form>
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Submit Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedCandidates.length} candidate{selectedCandidates.length !== 1 ? 's' : ''} selected for interviews
                </p>
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting || selectedCandidates.length === 0}
                className="gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing Selection...
                  </>
                ) : (
                  <>
                    Continue to Interview Coordination
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
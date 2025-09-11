"use client"

import * as React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { 
  Star, 
  MapPin, 
  Briefcase, 
  Calendar,
  Video,
  ExternalLink,
  Heart,
  MessageSquare,
  Award,
  TrendingUp,
  CheckCircle2
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

export interface CandidateData {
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
  salary: {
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
  highlights: string[]
  isSelected?: boolean
  isFavorited?: boolean
}

interface CandidateCardProps {
  candidate: CandidateData
  onSelect?: (candidateId: string) => void
  onFavorite?: (candidateId: string) => void
  onViewProfile?: (candidateId: string) => void
  onScheduleInterview?: (candidateId: string) => void
  variant?: "grid" | "list" | "compact"
  showActions?: boolean
  className?: string
}

export function CandidateCard({
  candidate,
  onSelect,
  onFavorite,
  onViewProfile,
  onScheduleInterview,
  variant = "grid",
  showActions = true,
  className
}: CandidateCardProps) {
  const [hoveredIndex, setHoveredIndex] = useState<boolean>(false)
  const [isExpanded, setIsExpanded] = useState(false)
  
  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100 dark:bg-green-900/20"
    if (score >= 80) return "text-blue-600 bg-blue-100 dark:bg-blue-900/20"
    if (score >= 70) return "text-orange-600 bg-orange-100 dark:bg-orange-900/20"
    return "text-red-600 bg-red-100 dark:bg-red-900/20"
  }
  
  const getWorkStyleBadges = () => {
    const styles = []
    if (candidate.workStyle.remote) styles.push("Remote")
    if (candidate.workStyle.hybrid) styles.push("Hybrid")
    if (candidate.workStyle.onsite) styles.push("On-site")
    return styles
  }
  
  if (variant === "compact") {
    return (
      <Card className={cn("hover:shadow-md transition-all cursor-pointer", className)}>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={candidate.avatar} />
              <AvatarFallback>
                {candidate.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">{candidate.name}</h3>
              <p className="text-xs text-gray-500 truncate">{candidate.title}</p>
            </div>
            
            <Badge className={cn("text-xs", getMatchScoreColor(candidate.matchScore))}>
              {candidate.matchScore}%
            </Badge>
          </div>
        </CardContent>
      </Card>
    )
  }
  
  if (variant === "list") {
    return (
      <Card className={cn("hover:shadow-lg transition-all", className)}>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={candidate.avatar} />
              <AvatarFallback className="text-lg">
                {candidate.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold">{candidate.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{candidate.title}</p>
                  <p className="text-sm text-gray-500">{candidate.company}</p>
                </div>
                
                <div className="text-center">
                  <div className={cn("inline-flex items-center px-3 py-1 rounded-full text-sm font-medium", getMatchScoreColor(candidate.matchScore))}>
                    {candidate.matchScore}% Match
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {candidate.location}
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  {candidate.experience}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {candidate.availability}
                </div>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                {candidate.summary}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {candidate.skills.slice(0, 4).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {candidate.skills.length > 4 && (
                  <Badge variant="outline" className="text-xs">
                    +{candidate.skills.length - 4} more
                  </Badge>
                )}
              </div>
              
              {showActions && (
                <div className="flex items-center gap-2">
                  <Button size="sm" onClick={() => onViewProfile?.(candidate.id)}>
                    View Profile
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onScheduleInterview?.(candidate.id)}>
                    Schedule Interview
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => onFavorite?.(candidate.id)}
                    className={candidate.isFavorited ? "text-red-500" : ""}
                  >
                    <Heart className={cn("w-4 h-4", candidate.isFavorited && "fill-current")} />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }
  
  // Grid variant with hover effect
  return (
    <div
      className={cn("relative group block p-2 h-full w-full", className)}
      onMouseEnter={() => setHoveredIndex(true)}
      onMouseLeave={() => setHoveredIndex(false)}
    >
      <AnimatePresence>
        {hoveredIndex && (
          <motion.span
            className="absolute inset-0 h-full w-full bg-neutral-200 dark:bg-slate-800/[0.8] block rounded-3xl"
            layoutId="hoverBackground"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.15 },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.15, delay: 0.2 },
            }}
          />
        )}
      </AnimatePresence>
      
      <Card className="rounded-2xl h-full w-full p-4 overflow-hidden bg-white dark:bg-black border border-transparent dark:border-white/[0.2] group-hover:border-slate-700 relative z-20">
        <div className="relative z-50">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between mb-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src={candidate.avatar} />
                <AvatarFallback>
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex items-center gap-2">
                {candidate.videoIntroUrl && (
                  <Badge variant="outline" className="gap-1">
                    <Video className="w-3 h-3" />
                    Video
                  </Badge>
                )}
                <div className={cn("px-2 py-1 rounded-full text-xs font-medium", getMatchScoreColor(candidate.matchScore))}>
                  {candidate.matchScore}%
                </div>
              </div>
            </div>
            
            <CardTitle className="text-lg font-bold tracking-wide">
              {candidate.name}
            </CardTitle>
            <CardDescription className="text-sm">
              {candidate.title} at {candidate.company}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {candidate.location}
              </div>
              <div className="flex items-center gap-1">
                <Briefcase className="w-3 h-3" />
                {candidate.experience}
              </div>
            </div>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
              {candidate.summary}
            </p>
            
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Key Skills</p>
                <div className="flex flex-wrap gap-1">
                  {candidate.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {candidate.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{candidate.skills.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
              
              <div>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Work Style</p>
                <div className="flex flex-wrap gap-1">
                  {getWorkStyleBadges().map((style) => (
                    <Badge key={style} variant="outline" className="text-xs">
                      {style}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Availability</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">{candidate.availability}</p>
              </div>
              
              <div>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Expected Salary</p>
                <p className="text-xs text-green-600 dark:text-green-400 font-medium">{candidate.salary.expected}</p>
              </div>
            </div>
            
            {candidate.highlights && candidate.highlights.length > 0 && (
              <div>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Key Highlights</p>
                <div className="space-y-1">
                  {candidate.highlights.slice(0, 2).map((highlight, index) => (
                    <div key={index} className="flex items-start gap-1">
                      <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {showActions && (
              <div className="flex items-center gap-2 pt-2">
                <Button 
                  size="sm" 
                  className="flex-1 text-xs" 
                  onClick={() => onViewProfile?.(candidate.id)}
                >
                  View Profile
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => onScheduleInterview?.(candidate.id)}
                  className="gap-1"
                >
                  <Calendar className="w-3 h-3" />
                  Interview
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => onFavorite?.(candidate.id)}
                  className={candidate.isFavorited ? "text-red-500" : ""}
                >
                  <Heart className={cn("w-3 h-3", candidate.isFavorited && "fill-current")} />
                </Button>
              </div>
            )}
          </CardContent>
        </div>
      </Card>
    </div>
  )
}
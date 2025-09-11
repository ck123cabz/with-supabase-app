"use client"

import { useState, useEffect, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import { 
  CampaignData, 
  PhaseData, 
  PhaseProgress, 
  CandidateProfile, 
  InterviewData,
  JobDescription,
  NotificationData,
  ApiResponse
} from "@/lib/types/client-portal"

// Custom hook for client portal data management
export function useClientPortal(campaignId?: string) {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [campaign, setCampaign] = useState<CampaignData | null>(null)
  const [phases, setPhases] = useState<PhaseData[]>([])
  const [phaseProgress, setPhaseProgress] = useState<PhaseProgress[]>([])
  const [candidates, setCandidates] = useState<CandidateProfile[]>([])
  const [interviews, setInterviews] = useState<InterviewData[]>([])
  const [jobDescription, setJobDescription] = useState<JobDescription | null>(null)
  const [notifications, setNotifications] = useState<NotificationData[]>([])
  
  const supabase = createClient()
  
  // Fetch campaign data
  const fetchCampaign = useCallback(async (id: string) => {
    try {
      setIsLoading(true)
      setError(null)
      
      // In a real implementation, this would fetch from Supabase
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock campaign data
      const mockCampaign: CampaignData = {
        id,
        title: "Senior React Developer Position",
        company: "TechCorp Inc.",
        position: "Senior React Developer",
        status: "active",
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(),
        currentPhase: 3,
        progress: 37.5,
        estimatedCompletion: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        budget: {
          min: 120000,
          max: 150000,
          currency: "USD"
        },
        location: "San Francisco, CA",
        workType: "hybrid",
        urgency: "medium"
      }
      
      setCampaign(mockCampaign)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch campaign")
    } finally {
      setIsLoading(false)
    }
  }, [])
  
  // Fetch phases data
  const fetchPhases = useCallback(async () => {
    try {
      // Mock phases data - in production this would come from Supabase
      const mockPhases: PhaseData[] = [
        {
          id: 1,
          title: "Activation & Onboarding",
          description: "Welcome and partnership agreement setup",
          icon: () => null, // This would be properly typed in real implementation
          status: "completed",
          estimatedTime: "15 min",
          actualTime: "12 min",
          progress: 100,
          completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        },
        {
          id: 2,
          title: "Campaign Processing",
          description: "AI optimization of your job requirements",
          icon: () => null,
          status: "completed",
          estimatedTime: "2-4 hours",
          actualTime: "3 hours",
          progress: 100,
          completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
        },
        {
          id: 3,
          title: "Job Description Review",
          description: "Review and approve optimized job description",
          icon: () => null,
          status: "active",
          estimatedTime: "30 min",
          progress: 75,
          currentStep: "Review AI optimizations"
        },
        // ... other phases would be defined here
      ]
      
      setPhases(mockPhases)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch phases")
    }
  }, [])
  
  // Fetch candidates
  const fetchCandidates = useCallback(async (campaignId: string) => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // In production, this would be a real Supabase query:
      // const { data, error } = await supabase
      //   .from('candidates')
      //   .select('*')
      //   .eq('campaign_id', campaignId)
      //   .order('match_score', { ascending: false })
      
      const mockCandidates: CandidateProfile[] = [
        // Mock candidate data would go here
      ]
      
      setCandidates(mockCandidates)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch candidates")
    }
  }, [])
  
  // Update phase progress
  const updatePhaseProgress = useCallback(async (phaseId: number, progress: Partial<PhaseProgress>) => {
    try {
      // In production, this would update Supabase:
      // const { error } = await supabase
      //   .from('phase_progress')
      //   .upsert({ 
      //     campaign_id: campaignId, 
      //     phase_id: phaseId, 
      //     ...progress 
      //   })
      
      // Mock update
      setPhaseProgress(prev => {
        const existing = prev.find(p => p.phaseId === phaseId)
        if (existing) {
          return prev.map(p => p.phaseId === phaseId ? { ...p, ...progress } : p)
        } else {
          return [...prev, { phaseId, ...progress } as PhaseProgress]
        }
      })
      
      return { success: true }
    } catch (err) {
      return { 
        success: false, 
        error: {
          code: "UPDATE_FAILED",
          message: err instanceof Error ? err.message : "Failed to update phase progress"
        }
      }
    }
  }, [campaignId])
  
  // Complete a phase
  const completePhase = useCallback(async (phaseId: number) => {
    try {
      const result = await updatePhaseProgress(phaseId, {
        status: "completed",
        progress: 100,
        completedAt: new Date()
      })
      
      if (result.success) {
        // Update the phases state to reflect completion
        setPhases(prev => prev.map(phase => {
          if (phase.id === phaseId) {
            return { ...phase, status: "completed", progress: 100, completedAt: new Date() }
          }
          // Unlock the next phase
          if (phase.id === phaseId + 1) {
            return { ...phase, status: "active" }
          }
          return phase
        }))
        
        // Update campaign progress
        if (campaign) {
          const completedPhases = phases.filter(p => p.status === "completed").length + 1
          const newProgress = (completedPhases / phases.length) * 100
          setCampaign(prev => prev ? { ...prev, progress: newProgress, currentPhase: phaseId + 1 } : null)
        }
      }
      
      return result
    } catch (err) {
      return { 
        success: false, 
        error: {
          code: "COMPLETE_FAILED",
          message: err instanceof Error ? err.message : "Failed to complete phase"
        }
      }
    }
  }, [campaign, phases, updatePhaseProgress])
  
  // Schedule interview
  const scheduleInterview = useCallback(async (interviewData: Omit<InterviewData, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>) => {
    try {
      // In production, this would insert into Supabase:
      // const { data, error } = await supabase
      //   .from('interviews')
      //   .insert({ 
      //     ...interviewData,
      //     campaign_id: campaignId,
      //     created_by: user.id 
      //   })
      //   .select()
      //   .single()
      
      // Mock interview creation
      const newInterview: InterviewData = {
        ...interviewData,
        id: `interview_${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: "user_123" // Would be actual user ID
      }
      
      setInterviews(prev => [...prev, newInterview])
      
      return { success: true, data: newInterview }
    } catch (err) {
      return { 
        success: false, 
        error: {
          code: "SCHEDULE_FAILED",
          message: err instanceof Error ? err.message : "Failed to schedule interview"
        }
      }
    }
  }, [campaignId])
  
  // Real-time subscriptions (for production)
  useEffect(() => {
    if (!campaignId) return
    
    // In production, set up real-time subscriptions:
    // const subscription = supabase
    //   .channel(`campaign_${campaignId}`)
    //   .on('postgres_changes', 
    //     { event: '*', schema: 'public', table: 'phase_progress', filter: `campaign_id=eq.${campaignId}` },
    //     (payload) => {
    //       // Handle real-time updates
    //     }
    //   )
    //   .subscribe()
    
    // return () => {
    //   subscription.unsubscribe()
    // }
  }, [campaignId])
  
  // Initialize data when campaignId changes
  useEffect(() => {
    if (campaignId) {
      Promise.all([
        fetchCampaign(campaignId),
        fetchPhases(),
        fetchCandidates(campaignId)
      ])
    }
  }, [campaignId, fetchCampaign, fetchPhases, fetchCandidates])
  
  return {
    // State
    isLoading,
    error,
    campaign,
    phases,
    phaseProgress,
    candidates,
    interviews,
    jobDescription,
    notifications,
    
    // Actions
    updatePhaseProgress,
    completePhase,
    scheduleInterview,
    
    // Refresh functions
    refetch: () => {
      if (campaignId) {
        fetchCampaign(campaignId)
        fetchPhases()
        fetchCandidates(campaignId)
      }
    },
    
    // Computed values
    currentPhase: phases.find(p => p.status === "active"),
    completedPhases: phases.filter(p => p.status === "completed"),
    progressPercentage: campaign?.progress || 0,
    topCandidates: candidates
      .filter(c => c.matchScore >= 85)
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5)
  }
}

// Hook for managing candidate interactions
export function useCandidateActions() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const selectCandidate = useCallback(async (candidateId: string) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // In production: update candidate status in Supabase
      await new Promise(resolve => setTimeout(resolve, 500))
      
      return { success: true }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to select candidate"
      setError(errorMessage)
      return { success: false, error: { code: "SELECT_FAILED", message: errorMessage } }
    } finally {
      setIsLoading(false)
    }
  }, [])
  
  const favoriteCandidate = useCallback(async (candidateId: string, isFavorited: boolean) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // In production: update favorite status in Supabase
      await new Promise(resolve => setTimeout(resolve, 300))
      
      return { success: true }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to update favorite status"
      setError(errorMessage)
      return { success: false, error: { code: "FAVORITE_FAILED", message: errorMessage } }
    } finally {
      setIsLoading(false)
    }
  }, [])
  
  return {
    isLoading,
    error,
    selectCandidate,
    favoriteCandidate
  }
}

// Hook for notifications
export function useNotifications() {
  const [notifications, setNotifications] = useState<NotificationData[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  
  const markAsRead = useCallback(async (notificationId: string) => {
    // In production: update notification in Supabase
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
    )
  }, [])
  
  const markAllAsRead = useCallback(async () => {
    // In production: batch update in Supabase
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
    setUnreadCount(0)
  }, [])
  
  useEffect(() => {
    const unread = notifications.filter(n => !n.isRead).length
    setUnreadCount(unread)
  }, [notifications])
  
  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead
  }
}
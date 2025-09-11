// Mock client data for the Genius Revenue Intelligence Platform
// In production, this would be replaced with Supabase database queries

export interface ClientCampaign {
  id: string;
  clientName: string;
  company: string;
  position: string;
  phase: number;
  health: 'green' | 'yellow' | 'red';
  progress: number;
  nextStep: string;
  responseTime: string;
  value: string;
  location: string;
  startDate: string;
  estimatedCompletion: string;
  candidatesSubmitted: number;
  interviewsScheduled: number;
  aiInsights: string[];
  recentActivity: Array<{
    type: 'update' | 'message' | 'interview' | 'submission';
    title: string;
    description: string;
    timestamp: string;
  }>;
}

// Phase labels for the 8-phase workflow
export const phaseLabels = [
  "Activation & Onboarding",
  "Campaign Processing", 
  "Job Description Review",
  "Initial Candidate Direction",
  "Strategic Talent Investment",
  "Comprehensive Candidate Profiles",
  "Interview Coordination",
  "Hire Completion"
];

// Mock client campaigns with UUID-style IDs for security
export const mockClientCampaigns: Record<string, ClientCampaign> = {
  "a4f2c8d9-3b7e-4a6f-9c1d-8e5f7b2a3d4e": {
    id: "a4f2c8d9-3b7e-4a6f-9c1d-8e5f7b2a3d4e",
    clientName: "Sarah Johnson",
    company: "TechCorp Inc.",
    position: "Senior React Developer",
    phase: 5,
    health: "green",
    progress: 62,
    nextStep: "Review candidate profiles and provide feedback",
    responseTime: "2.3h",
    value: "$125,000",
    location: "San Francisco, CA",
    startDate: "2024-01-15",
    estimatedCompletion: "2024-02-28",
    candidatesSubmitted: 8,
    interviewsScheduled: 3,
    aiInsights: [
      "Campaign is progressing well with strong candidate pipeline",
      "Response times are excellent - keep momentum going",
      "3 high-quality candidates ready for technical interviews"
    ],
    recentActivity: [
      {
        type: "submission",
        title: "New candidate profiles submitted",
        description: "3 senior React developers with strong portfolio reviews",
        timestamp: "2 hours ago"
      },
      {
        type: "update",
        title: "AI analysis completed",
        description: "Technical skill matching shows 95% compatibility",
        timestamp: "4 hours ago"
      },
      {
        type: "message",
        title: "Message from your recruiter",
        description: "Technical interviews scheduled for this week",
        timestamp: "1 day ago"
      }
    ]
  },
  "b8e3f7a2-6c9d-4b8f-7a3e-9d2c5f8b1e4a": {
    id: "b8e3f7a2-6c9d-4b8f-7a3e-9d2c5f8b1e4a",
    clientName: "Michael Chen", 
    company: "DataFlow Systems",
    position: "ML Engineer",
    phase: 3,
    health: "yellow",
    progress: 35,
    nextStep: "Please review and approve the updated job description",
    responseTime: "6.8h",
    value: "$140,000",
    location: "Seattle, WA",
    startDate: "2024-01-14",
    estimatedCompletion: "2024-03-05",
    candidatesSubmitted: 2,
    interviewsScheduled: 0,
    aiInsights: [
      "Waiting on job description feedback - campaign paused",
      "Strong initial candidate pool identified",
      "Consider expanding technical requirements for better matching"
    ],
    recentActivity: [
      {
        type: "update",
        title: "Job description requires your review",
        description: "Please provide feedback on updated technical requirements",
        timestamp: "6 hours ago"
      },
      {
        type: "message",
        title: "Follow-up from recruiter",
        description: "Waiting on your input to proceed with candidate sourcing",
        timestamp: "1 day ago"
      }
    ]
  },
  "c5d8e1b4-7f2a-4c6e-8b1d-3a7f9e4c2b5d": {
    id: "c5d8e1b4-7f2a-4c6e-8b1d-3a7f9e4c2b5d",
    clientName: "Emma Williams",
    company: "CloudScale",
    position: "DevOps Lead", 
    phase: 7,
    health: "green",
    progress: 88,
    nextStep: "Final interview feedback and offer preparation",
    responseTime: "1.2h",
    value: "$160,000",
    location: "Remote",
    startDate: "2024-01-12",
    estimatedCompletion: "2024-02-15",
    candidatesSubmitted: 12,
    interviewsScheduled: 6,
    aiInsights: [
      "Excellent campaign performance - ahead of schedule",
      "Top candidate identified with exceptional cultural fit",
      "Ready to proceed with final offer negotiation"
    ],
    recentActivity: [
      {
        type: "interview",
        title: "Final interview completed",
        description: "CEO interview with top candidate went exceptionally well",
        timestamp: "1 hour ago"
      },
      {
        type: "update",
        title: "Offer package prepared", 
        description: "Competitive offer ready for your review and approval",
        timestamp: "3 hours ago"
      },
      {
        type: "message",
        title: "Urgent: Candidate decision needed",
        description: "Top candidate has another offer - need quick response",
        timestamp: "5 hours ago"
      }
    ]
  },
  "d9f4a7b2-8e5c-4d9f-6b3a-2c8e1f5a9b7d": {
    id: "d9f4a7b2-8e5c-4d9f-6b3a-2c8e1f5a9b7d",
    clientName: "David Rodriguez",
    company: "FinTech Solutions",
    position: "Frontend Architect",
    phase: 2,
    health: "red",
    progress: 15,
    nextStep: "URGENT: Please complete campaign onboarding process",
    responseTime: "24.1h",
    value: "$135,000",
    location: "New York, NY",
    startDate: "2024-01-10",
    estimatedCompletion: "2024-03-15",
    candidatesSubmitted: 0,
    interviewsScheduled: 0,
    aiInsights: [
      "CRITICAL: Campaign stalled for 24+ hours",
      "Missing required onboarding information",
      "Immediate action needed to prevent further delays"
    ],
    recentActivity: [
      {
        type: "update",
        title: "Campaign activation required",
        description: "Please complete onboarding to begin candidate sourcing",
        timestamp: "1 day ago"
      },
      {
        type: "message",
        title: "Multiple follow-up attempts",
        description: "Our team has tried to reach you - please respond",
        timestamp: "1 day ago"
      }
    ]
  }
};

export function getClientCampaign(id: string): ClientCampaign | null {
  return mockClientCampaigns[id] || null;
}

export function isValidClientId(id: string): boolean {
  return id in mockClientCampaigns;
}

export function getPhaseDescription(phase: number): string {
  return phaseLabels[phase - 1] || "Unknown Phase";
}

export function getHealthColor(health: string): string {
  switch (health) {
    case 'green': return 'bg-green-500';
    case 'yellow': return 'bg-yellow-500';
    case 'red': return 'bg-red-500';
    default: return 'bg-gray-500';
  }
}

export function getHealthBadge(health: string): {
  variant: "default" | "secondary" | "destructive" | "outline";
  className: string;
  text: string;
} {
  switch (health) {
    case 'green': 
      return { 
        variant: "default", 
        className: "bg-green-100 text-green-800 border-green-200 hover:bg-green-100", 
        text: "Healthy" 
      };
    case 'yellow': 
      return { 
        variant: "default", 
        className: "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100", 
        text: "At Risk" 
      };
    case 'red': 
      return { 
        variant: "destructive", 
        className: "bg-red-100 text-red-800 border-red-200 hover:bg-red-100", 
        text: "Critical" 
      };
    default: 
      return { 
        variant: "secondary", 
        className: "", 
        text: "Unknown" 
      };
  }
}
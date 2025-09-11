# Operator Dashboard Components

This directory contains the operator-side campaign management interfaces for the Genius Revenue Intelligence Platform.

## Components Overview

### 1. CampaignActions (`campaign-actions.tsx`)
Quick actions dropdown for campaign management table rows.

**Features:**
- Context-aware actions based on campaign health and phase
- Phase unlock controls with validation
- Communication actions (message, call scheduling)
- AI analysis and reporting options
- Campaign lifecycle management (pause, archive)

**Usage:**
```tsx
<CampaignActions
  campaign={campaign}
  onViewDetail={handleViewDetail}
  onUnlockPhase={handleUnlockPhase}
  onSendMessage={handleSendMessage}
  // ... other handlers
/>
```

### 2. PhaseUnlockModal (`phase-unlock-modal.tsx`)
AI-powered modal for unlocking the next campaign phase.

**Features:**
- Real-time AI analysis of campaign success probability
- Risk assessment and recommendations
- Custom client notification message
- Schedule auto-unlock option
- Progress visualization

**Usage:**
```tsx
<PhaseUnlockModal
  open={showModal}
  onOpenChange={setShowModal}
  campaign={selectedCampaign}
  onUnlock={handlePhaseUnlock}
/>
```

### 3. CampaignDetail (`campaign-detail.tsx`)
Comprehensive deep-dive view for individual campaigns.

**Features:**
- Campaign overview with key metrics
- Timeline tracking through all 8 phases
- Team collaboration features
- Revenue tracking and projections
- Quick action buttons
- Tabbed interface (Timeline, Team, Revenue, Details)

**Usage:**
```tsx
<CampaignDetail
  campaign={campaign}
  onBack={handleBack}
  onPhaseUnlock={handlePhaseUnlock}
/>
```

### 4. InterviewCoordinator (`interview-coordinator.tsx`)
Centralized interview management across all campaigns.

**Features:**
- Calendar view with weekly navigation
- List view with bulk actions
- Candidate availability matrix (placeholder)
- AI scheduling suggestions
- Conflict detection and resolution
- Multiple interview types and statuses

**Usage:**
```tsx
<InterviewCoordinator
  onBack={handleBack}
/>
```

## Integration with Main Dashboard

The components are integrated into the main operator dashboard (`/app/page.tsx`) with:

1. **State Management**: View switching between dashboard, campaign detail, and interview coordinator
2. **Navigation**: Sidebar integration and command palette shortcuts
3. **Data Flow**: Consistent campaign data structure across components

## Key Features

### 8-Phase Workflow Integration
All components understand the 8-phase recruitment workflow:
1. Activation & Onboarding
2. Campaign Processing
3. Job Description Review
4. Initial Candidate Direction
5. Strategic Talent Investment
6. Comprehensive Candidate Profiles
7. Interview Coordination
8. Hire Completion

### AI-Powered Insights
- Success probability calculations
- Risk assessment
- Automated recommendations
- Scheduling optimization

### Real-time Status Tracking
- Campaign health monitoring
- Response time analysis
- Team collaboration status
- Interview coordination

## Data Structures

### Campaign Interface
```typescript
interface Campaign {
  id: number
  client: string
  company: string
  position: string
  phase: number
  health: 'green' | 'yellow' | 'red'
  responseTime: string
  aiRecommendation: string
  created: string
  value: string
  location: string
}
```

### Interview Interface
```typescript
interface Interview {
  id: number
  campaignId: number
  candidate: string
  interviewType: 'initial' | 'technical' | 'final' | 'cultural'
  status: 'scheduled' | 'confirmed' | 'pending' | 'completed' | 'cancelled' | 'needs_reschedule'
  date: string
  time: string
  // ... additional fields
}
```

## Styling and UI

- Built with ShadCN UI components
- Tailwind CSS for responsive design
- Dark mode support through next-themes
- Consistent color scheme and typography
- Mobile-first responsive design

## Future Enhancements

1. **Real-time Updates**: Supabase Realtime integration
2. **Advanced Analytics**: More detailed campaign insights
3. **Automation**: Workflow automation based on AI recommendations
4. **Integration**: Calendar and communication platform integrations
5. **Accessibility**: Enhanced keyboard navigation and screen reader support
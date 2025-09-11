# Product Requirements Document (PRD)
## Genius Revenue Intelligence Platform v2.0

**Version:** 2.0  
**Date:** January 2025  
**Tech Stack:** Next.js 14 + Supabase + TypeScript  

---

## 1. Executive Summary

### 1.1 Product Vision
Build a dual-interface recruiting platform that combines an AI-powered client portal with a sophisticated operator dashboard, creating a seamless collaborative hiring experience that maximizes conversion rates and operational efficiency.

### 1.2 Business Objectives
- **Revenue Growth**: 23% increase in conversion rates through AI-optimized workflows
- **Operational Efficiency**: 60% reduction in manual operator tasks via automation
- **Client Satisfaction**: 95% client satisfaction through proactive communication
- **Scalability**: Support 10x growth in concurrent campaigns without degradation

### 1.3 Success Metrics
- **Conversion Rate**: 78% (current) → 85% (target)
- **Time to Hire**: 45 days → 12 days average
- **Operator Efficiency**: 25% faster task completion
- **Client Response Time**: <8 hours average

---

## 2. Product Architecture

### 2.1 Technical Stack
```typescript
// Core Technologies
- Frontend: Next.js 14 (App Router)
- Backend: Supabase (Database + Auth + Edge Functions)
- Language: TypeScript
- Styling: Tailwind CSS + ShadCN UI
- State Management: Zustand
- Real-time: Supabase Realtime
- AI Integration: OpenAI API + Custom ML Models
```

### 2.2 Database Schema (Supabase)
```sql
-- Core Tables
campaigns (id, client_id, phase, status, created_at, updated_at)
clients (id, company, contact_info, preferences, created_at)
candidates (id, campaign_id, profile_data, stage, rating)
operators (id, name, role, permissions, presence_status)
phase_transitions (id, campaign_id, from_phase, to_phase, trigger_type)
ai_insights (id, campaign_id, type, confidence, recommendation)
interactions (id, campaign_id, type, timestamp, response_time)

-- Real-time Tables
team_presence (operator_id, campaign_id, activity, last_seen)
notifications (id, recipient_id, type, content, read_status)
campaign_events (id, campaign_id, event_type, data, timestamp)
```

### 2.3 Application Structure
```
/src
  /app
    /(client)           # Client Portal Routes
      /[campaignId]     # Dynamic campaign routes
        /page.tsx       # Phase-specific content
    /(operator)         # Operator Dashboard Routes
      /dashboard        # Main operator interface
      /campaigns        # Campaign management
      /analytics        # Revenue intelligence
    /api               # API routes
  /components
    /ui               # ShadCN components
    /client           # Client-specific components
    /operator         # Operator-specific components
  /lib
    /supabase         # Database utilities
    /ai               # AI integration utilities
    /utils            # Shared utilities
  /types              # TypeScript definitions
```

---

## 3. Feature Specifications

### 3.1 Client Portal Features

#### 3.1.1 Phase Management System
```typescript
interface CampaignPhase {
  id: number;
  name: string;
  status: 'locked' | 'active' | 'completed';
  requirements: string[];
  timeEstimate: string;
  clientActions: ClientAction[];
}

interface ClientAction {
  type: 'review' | 'rate' | 'approve' | 'feedback';
  required: boolean;
  timeLimit: number; // hours
}
```

**Requirements:**
- **R1.1**: Support 8-phase progressive workflow with conditional unlocking
- **R1.2**: Real-time phase status updates without page refresh
- **R1.3**: Automatic phase transition based on client actions
- **R1.4**: Visual progress indicators with completion percentages
- **R1.5**: Mobile-responsive interface for all phases

#### 3.1.2 Candidate Rating & Feedback System
```typescript
interface CandidateRating {
  candidateId: string;
  overallRating: 1 | 2 | 3 | 4 | 5;
  questions: InterviewQuestion[];
  notes: string;
  interestLevel: 'pass' | 'backup' | 'interview' | 'priority';
}
```

**Requirements:**
- **R1.6**: Star-based rating system (1-5 stars)
- **R1.7**: Custom question input for candidate deep-dive
- **R1.8**: Side-by-side candidate comparison mode
- **R1.9**: Auto-save draft progress every 30 seconds
- **R1.10**: Export candidate data as PDF

#### 3.1.3 Smart Edge Case Handling
**Requirements:**
- **R1.11**: Automatic link expiration detection and renewal
- **R1.12**: Graceful error recovery with user-friendly messages
- **R1.13**: Offline mode support for viewing saved content
- **R1.14**: Cross-device session synchronization

### 3.2 Operator Dashboard Features

#### 3.2.1 AI-Powered Campaign Intelligence
```typescript
interface AIInsight {
  campaignId: string;
  type: 'success_probability' | 'intervention_needed' | 'pattern_match';
  confidence: number; // 0-100
  recommendation: string;
  expectedImpact: {
    conversionRate: number;
    timelineChange: number;
    revenueImpact: number;
  };
}
```

**Requirements:**
- **R2.1**: Real-time success probability scoring for all campaigns
- **R2.2**: Automated intervention recommendations when campaigns stall
- **R2.3**: Pattern recognition from historical successful campaigns
- **R2.4**: Revenue forecasting with confidence intervals
- **R2.5**: Smart scheduling optimization for interviews

#### 3.2.2 Modern Interface Architecture
```typescript
interface DashboardLayout {
  sidebar: {
    collapsed: boolean;
    sections: SidebarSection[];
  };
  commandPalette: {
    isOpen: boolean;
    recentCommands: Command[];
    aiSuggestions: AISuggestion[];
  };
  workspace: {
    activeView: string;
    preservedState: Record<string, any>;
  };
}
```

**Requirements:**
- **R2.6**: Collapsible left sidebar navigation with ShadCN components
- **R2.7**: Universal command palette with Cmd+K activation
- **R2.8**: Real-time team presence indicators
- **R2.9**: Workspace state preservation across sessions
- **R2.10**: Dark/light mode toggle with system preference detection

#### 3.2.3 Real-Time Collaboration
```typescript
interface TeamPresence {
  operatorId: string;
  campaignId?: string;
  activity: 'viewing' | 'editing' | 'calling' | 'away';
  lastSeen: Date;
  currentAction?: string;
}
```

**Requirements:**
- **R2.11**: Live cursor tracking for collaborative editing
- **R2.12**: Real-time campaign status updates across all operators
- **R2.13**: Instant messaging system integrated into campaign views
- **R2.14**: Notification system with smart batching
- **R2.15**: Activity logging with operator attribution

### 3.3 AI Integration Features

#### 3.3.1 Intelligent Automation
**Requirements:**
- **R3.1**: Auto-generate personalized email templates based on client behavior
- **R3.2**: Smart candidate matching using ML models
- **R3.3**: Predictive analytics for campaign success probability
- **R3.4**: Automated scheduling with conflict resolution
- **R3.5**: Natural language processing for client feedback analysis

#### 3.3.2 Revenue Intelligence
**Requirements:**
- **R3.6**: Pattern recognition from successful conversion workflows
- **R3.7**: A/B testing framework for campaign optimization
- **R3.8**: Revenue attribution and forecasting models
- **R3.9**: Client behavior analysis and segmentation
- **R3.10**: Automated reporting with executive summaries

---

## 4. Technical Implementation Plan

### 4.1 Phase 1: Foundation (Weeks 1-2)
```typescript
// Core Setup Tasks
1. Next.js 14 project initialization with App Router
2. Supabase project setup with authentication
3. Database schema implementation with RLS policies
4. Basic TypeScript types and interfaces
5. ShadCN UI component library integration
6. Basic routing structure for client and operator interfaces
```

### 4.2 Phase 2: Client Portal (Weeks 3-4)
```typescript
// Client Portal Implementation
1. Phase management system with state persistence
2. Candidate rating and feedback interfaces
3. Real-time updates using Supabase Realtime
4. Mobile-responsive design implementation
5. Error handling and edge case management
6. Basic authentication and session management
```

### 4.3 Phase 3: Operator Dashboard Core (Weeks 5-6)
```typescript
// Operator Dashboard Foundation
1. Modern sidebar navigation with ShadCN components
2. Campaign overview dashboard with metrics
3. Real-time campaign status monitoring
4. Command palette implementation
5. Team presence system
6. Basic AI integration for insights
```

### 4.4 Phase 4: AI Integration (Weeks 7-8)
```typescript
// AI-Powered Features
1. OpenAI API integration for content generation
2. Success probability scoring algorithms
3. Pattern recognition system implementation
4. Automated intervention recommendations
5. Smart scheduling optimization
6. Revenue forecasting models
```

### 4.5 Phase 5: Advanced Features (Weeks 9-10)
```typescript
// Advanced Functionality
1. Real-time collaboration features
2. Advanced analytics and reporting
3. A/B testing framework
4. Mobile app optimization
5. Performance optimization
6. Security hardening
```

### 4.6 Phase 6: Polish & Launch (Weeks 11-12)
```typescript
// Final Preparation
1. End-to-end testing
2. Performance monitoring setup
3. Error tracking and logging
4. Documentation completion
5. Training material creation
6. Production deployment
```

---

## 5. Database Architecture (Supabase)

### 5.1 Core Tables with RLS Policies
```sql
-- Campaigns table with row-level security
CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id),
  operator_id UUID REFERENCES operators(id),
  title TEXT NOT NULL,
  phase INTEGER DEFAULT 1 CHECK (phase >= 1 AND phase <= 8),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'cancelled')),
  job_description JSONB,
  budget_range JSONB,
  timeline_days INTEGER,
  ai_insights JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

-- Clients can only see their own campaigns
CREATE POLICY "Clients can view own campaigns" ON campaigns
  FOR SELECT USING (client_id = auth.uid());

-- Operators can see campaigns they're assigned to
CREATE POLICY "Operators can view assigned campaigns" ON campaigns
  FOR ALL USING (
    operator_id = auth.uid() OR 
    auth.uid() IN (SELECT id FROM operators WHERE role = 'admin')
  );
```

### 5.2 Real-time Subscriptions
```typescript
// Real-time campaign updates
const { data, error } = await supabase
  .from('campaigns')
  .select('*')
  .eq('id', campaignId)
  .single();

// Subscribe to campaign changes
const subscription = supabase
  .channel('campaign-changes')
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'campaigns' },
    (payload) => handleCampaignUpdate(payload)
  )
  .subscribe();
```

### 5.3 Edge Functions for AI Integration
```typescript
// Edge Function for AI insights generation
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { OpenAI } from 'https://esm.sh/openai@4.0.0';

serve(async (req) => {
  const { campaignId, clientBehavior } = await req.json();
  
  // Generate AI insights based on campaign data
  const insights = await generateAIInsights(campaignId, clientBehavior);
  
  // Update campaign with new insights
  const { error } = await supabaseAdmin
    .from('campaigns')
    .update({ ai_insights: insights })
    .eq('id', campaignId);
    
  return new Response(JSON.stringify({ insights }), {
    headers: { 'Content-Type': 'application/json' }
  });
});
```

---

## 6. User Stories

### 6.1 Client User Stories
```typescript
// Epic: Client Campaign Management
{
  id: 'C001',
  title: 'As a hiring manager, I want to see my campaign progress clearly',
  acceptance_criteria: [
    'I can see all 8 phases with visual progress indicators',
    'Completed phases show green checkmarks',
    'Current phase is highlighted and shows required actions',
    'Future phases are greyed out but show estimates'
  ],
  priority: 'high',
  effort: 5
}

{
  id: 'C002', 
  title: 'As a client, I want to rate candidates efficiently',
  acceptance_criteria: [
    'I can rate candidates using 1-5 star system',
    'I can compare candidates side by side',
    'I can add custom questions for follow-up',
    'My progress auto-saves every 30 seconds'
  ],
  priority: 'high',
  effort: 8
}
```

### 6.2 Operator User Stories
```typescript
// Epic: Operator Dashboard Management
{
  id: 'O001',
  title: 'As an operator, I want AI recommendations for campaign actions',
  acceptance_criteria: [
    'I see success probability scores for all campaigns',
    'System suggests when to unlock next phases',
    'I get intervention alerts for stalled campaigns',
    'AI provides reasoning for all recommendations'
  ],
  priority: 'high',
  effort: 13
}

{
  id: 'O002',
  title: 'As an operator, I want real-time collaboration with my team',
  acceptance_criteria: [
    'I can see which campaigns teammates are working on',
    'I receive instant notifications for important updates',
    'I can send quick messages within campaign contexts',
    'System prevents conflicts when multiple people edit'
  ],
  priority: 'medium',
  effort: 8
}
```

---

## 7. API Specifications

### 7.1 Client Portal APIs
```typescript
// Campaign Phase Management
GET    /api/campaigns/:id/phases
POST   /api/campaigns/:id/phases/:phase/complete
PUT    /api/campaigns/:id/phases/:phase/feedback

// Candidate Management  
GET    /api/campaigns/:id/candidates
POST   /api/campaigns/:id/candidates/:candidateId/rating
GET    /api/campaigns/:id/candidates/compare

// File Management
POST   /api/campaigns/:id/upload
GET    /api/campaigns/:id/exports/pdf
```

### 7.2 Operator Dashboard APIs
```typescript
// Campaign Management
GET    /api/operator/campaigns
POST   /api/operator/campaigns/:id/phase-unlock
PUT    /api/operator/campaigns/:id/intervention

// AI Insights
GET    /api/operator/ai-insights/:campaignId
POST   /api/operator/ai-insights/generate
PUT    /api/operator/ai-insights/feedback

// Team Collaboration
GET    /api/operator/team/presence
POST   /api/operator/team/messages
GET    /api/operator/notifications
```

### 7.3 AI Integration APIs
```typescript
// Supabase Edge Functions
POST   /functions/v1/generate-insights
POST   /functions/v1/predict-success
POST   /functions/v1/optimize-schedule
POST   /functions/v1/generate-content

// Example implementation
const generateInsights = async (campaignData: CampaignData) => {
  const response = await fetch('/functions/v1/generate-insights', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ campaignData })
  });
  
  return response.json();
};
```

---

## 8. Performance Requirements

### 8.1 Speed Requirements
- **Page Load Time**: <2 seconds for initial load
- **API Response Time**: <500ms for 95% of requests
- **Real-time Updates**: <100ms latency for collaborative features
- **Database Queries**: <200ms for complex operations

### 8.2 Scalability Requirements
- **Concurrent Users**: Support 1000+ simultaneous users
- **Campaign Volume**: Handle 10,000+ active campaigns
- **Data Storage**: Efficient handling of 1TB+ campaign data
- **API Throughput**: 10,000+ requests per minute

### 8.3 Reliability Requirements
- **Uptime**: 99.9% availability
- **Data Backup**: Real-time backup with point-in-time recovery
- **Error Rate**: <0.1% error rate for critical operations
- **Recovery Time**: <5 minutes for system recovery

---

## 9. Security Requirements

### 9.1 Authentication & Authorization
```typescript
// Supabase Auth Configuration
{
  providers: ['email', 'google', 'microsoft'],
  sessions: {
    timebox: '24h',
    refresh: 'automatic'
  },
  rls: {
    enabled: true,
    policies: ['client_isolation', 'operator_permissions']
  }
}
```

### 9.2 Data Protection
- **Encryption**: AES-256 for data at rest, TLS 1.3 for data in transit
- **PII Handling**: GDPR compliance with data anonymization
- **Access Logging**: Comprehensive audit trail for all data access
- **Backup Security**: Encrypted backups with separate key management

### 9.3 Compliance Requirements
- **GDPR**: Data portability and deletion rights
- **SOC 2**: Security controls and monitoring
- **CCPA**: California privacy law compliance
- **ISO 27001**: Information security management

---

## 10. Testing Strategy

### 10.1 Unit Testing (Jest + Testing Library)
```typescript
// Example test structure
describe('Campaign Phase Management', () => {
  test('should unlock phase 4 when requirements met', async () => {
    const campaign = await createTestCampaign();
    await completePahse3Requirements(campaign.id);
    
    const result = await unlockPhase(campaign.id, 4);
    
    expect(result.phase).toBe(4);
    expect(result.status).toBe('active');
  });
});
```

### 10.2 Integration Testing (Playwright)
```typescript
// E2E test for client workflow
test('client can complete full campaign workflow', async ({ page }) => {
  await page.goto('/campaigns/test-campaign-id');
  
  // Test phase progression
  await page.click('[data-testid="approve-job-description"]');
  await expect(page.locator('[data-testid="phase-4"]')).toBeVisible();
  
  // Test candidate rating
  await page.click('[data-testid="rate-candidate-1"]');
  await page.fill('[data-testid="rating-stars"]', '5');
  await page.click('[data-testid="submit-rating"]');
  
  await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
});
```

### 10.3 Performance Testing
- **Load Testing**: Simulate 1000+ concurrent users
- **Stress Testing**: Test system limits and failure points
- **Database Performance**: Query optimization and indexing validation
- **Real-time Feature Testing**: WebSocket connection stress testing

---

## 11. Deployment Strategy

### 11.1 Environments
```typescript
// Environment Configuration
{
  development: {
    supabase: 'local',
    database: 'local-postgres',
    ai: 'openai-playground'
  },
  staging: {
    supabase: 'staging-project',
    database: 'supabase-postgres',
    ai: 'openai-api'
  },
  production: {
    supabase: 'prod-project',
    database: 'supabase-postgres',
    ai: 'openai-api'
  }
}
```

### 11.2 CI/CD Pipeline (GitHub Actions)
```yaml
name: Deploy to Production
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run tests
        run: npm test
      
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Vercel
        uses: vercel/action@v1
      - name: Update Supabase
        run: supabase db push
```

### 11.3 Monitoring & Observability
- **Error Tracking**: Sentry integration for error monitoring
- **Performance Monitoring**: Vercel Analytics for Core Web Vitals
- **Database Monitoring**: Supabase built-in metrics and alerts
- **AI Usage Tracking**: OpenAI usage monitoring and cost optimization

---

## 12. Risk Assessment

### 12.1 Technical Risks
| Risk | Probability | Impact | Mitigation |
|------|-------------|---------|------------|
| AI API Rate Limits | Medium | High | Implement caching, request batching |
| Real-time Performance | High | Medium | Optimize subscriptions, use edge caching |
| Database Scaling | Low | High | Implement read replicas, query optimization |
| Security Vulnerabilities | Medium | High | Regular security audits, automated scanning |

### 12.2 Business Risks
| Risk | Probability | Impact | Mitigation |
|------|-------------|---------|------------|
| User Adoption | Medium | High | Comprehensive onboarding, training |
| Competition | High | Medium | Focus on AI differentiation, user experience |
| Regulatory Changes | Low | High | Legal compliance review, adaptable architecture |
| Key Personnel Loss | Medium | Medium | Documentation, knowledge sharing |

---

## 13. Success Metrics & KPIs

### 13.1 Product Metrics
```typescript
interface ProductMetrics {
  conversionRate: number;        // Target: 85%
  timeToHire: number;           // Target: 12 days
  clientSatisfaction: number;    // Target: 95%
  operatorEfficiency: number;    // Target: 25% improvement
  systemUptime: number;         // Target: 99.9%
  apiResponseTime: number;      // Target: <500ms
}
```

### 13.2 Business Metrics
```typescript
interface BusinessMetrics {
  revenueGrowth: number;        // Target: 23% increase
  customerRetention: number;     // Target: 90%
  operatorProductivity: number;  // Target: 60% task reduction
  marketShare: number;          // Target: 15% in segment
  profitMargin: number;         // Target: 40%
}
```

### 13.3 Technical Metrics
```typescript
interface TechnicalMetrics {
  codeQuality: number;          // Target: >90% test coverage
  deploymentFrequency: number;   // Target: Daily deployments
  leadTime: number;             // Target: <2 hours
  mttr: number;                 // Target: <5 minutes
  errorRate: number;            // Target: <0.1%
}
```

---

## 14. Appendices

### 14.1 Technology Decision Matrix
| Criteria | Next.js | React SPA | Weight | Score |
|----------|---------|-----------|---------|--------|
| SEO Requirements | 9 | 6 | 0.2 | Next.js wins |
| Development Speed | 8 | 7 | 0.3 | Next.js wins |
| Performance | 9 | 8 | 0.3 | Next.js wins |
| Team Expertise | 8 | 9 | 0.2 | Tie |

### 14.2 Supabase vs. Alternatives
| Feature | Supabase | Firebase | Custom API | Decision |
|---------|----------|----------|------------|----------|
| Real-time | ✅ | ✅ | ❌ | Supabase |
| SQL Support | ✅ | ❌ | ✅ | Supabase |
| Developer Experience | ✅ | ✅ | ❌ | Supabase |
| Cost | ✅ | ⚠️ | ❌ | Supabase |

### 14.3 Component Library Evaluation
```typescript
// ShadCN vs Alternatives
const componentComparison = {
  shadcn: {
    customizable: 10,
    designSystem: 9,
    accessibility: 9,
    bundle_size: 8
  },
  materialUI: {
    customizable: 6,
    designSystem: 10,
    accessibility: 10,
    bundle_size: 6
  },
  chakraUI: {
    customizable: 8,
    designSystem: 8,
    accessibility: 9,
    bundle_size: 7
  }
};
// Winner: ShadCN for maximum customization needs
```

---

**Document Status:** Final Draft  
**Technical Review:** Required  
**Stakeholder Approval:** Pending  
**Implementation Start:** Pending Approval
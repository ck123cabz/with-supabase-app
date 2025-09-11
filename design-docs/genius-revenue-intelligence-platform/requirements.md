# Feature: Genius Revenue Intelligence Platform v2.0
## Complete UI Component Requirements Analysis

Based on the PRD and Complete End-to-End Flow v2 documentation, this recruiting platform requires a comprehensive set of UI components for both the client portal and operator dashboard.

## Core Architecture
- **Dual Interface**: Client Portal (8-phase workflow) + Operator Dashboard (AI-powered control center)
- **Tech Stack**: Next.js 14, Supabase, TypeScript, ShadCN UI, Tailwind CSS
- **Registry**: @shadcn (confirmed available)

## Components Required

### 1. Core UI Foundation
- **form** (validation and submission across all phases)
- **input** (text fields, email, password, search, candidate details)
- **button** (primary actions, secondary actions, loading states)
- **card** (containers for phases, candidate profiles, campaign cards)
- **alert** (error messages, success notifications, warnings)
- **badge** (status indicators, phase markers, priority levels)

### 2. Layout & Navigation
- **sidebar** (modern left-sidebar for operator dashboard)
- **dialog** (modals for confirmations, detailed views)
- **tabs** (organize content within phases and dashboard sections)
- **select** (dropdowns for filters, preferences, scheduling)

### 3. Data Display & Management
- **table** (campaign lists, candidate comparisons, analytics)
- **data-table-demo** (advanced tables with sorting/filtering)
- **progress** (phase completion indicators, campaign progress)
- **calendar** (interview scheduling, timeline management)

### 4. Complex Interface Elements
- **dashboard-01** (complete dashboard layout with sidebar and data table)
- **login-01** / **login-04** (authentication interfaces)
- **card-with-form** (combined form containers)
- **calendar-28** (input with date picker for scheduling)

## Component Hierarchy by Feature Area

### CLIENT PORTAL FEATURES

#### Phase Management System (Phases 1-8)
```
Card (Phase Container)
└── Form (Progress tracking)
    ├── Progress (Visual phase indicators)
    ├── Badge (Phase status: locked/active/completed)
    ├── Alert (Phase-specific messaging)
    └── Button (Phase transitions)
```

#### Candidate Rating & Feedback System
```
Card (Candidate Container)
├── Form (Rating system)
│   ├── Input (Star ratings 1-5)
│   ├── Input (Custom questions)
│   ├── Select (Interest level dropdown)
│   └── Button (Save, Compare, Export)
├── Dialog (Full profile view)
└── Table (Side-by-side comparison)
```

#### Job Description Review Interface
```
Card (Review Container)
├── Form (Approval workflow)
│   ├── Input (Job requirements editing)
│   ├── Alert (Market positioning analysis)
│   ├── Button (Approve/Request Changes)
│   └── Input (Additional context textarea)
└── Progress (Review completion status)
```

#### Interview Coordination
```
Card (Scheduling Container)
├── Calendar (Date/time selection)
├── Form (Interview preferences)
│   ├── Select (Duration, format, platform)
│   ├── Input (Special requests)
│   └── Button (Confirm schedule)
└── Alert (Scheduling conflicts/confirmations)
```

### OPERATOR DASHBOARD FEATURES

#### Main Dashboard Layout
```
Sidebar (AI Command Center)
├── Form (Universal search - ⌘K activation)
├── Badge (Notification indicators)
└── Button (Navigation items)

Card (Campaign Management)
├── Table (Live campaign status)
│   ├── Badge (Health indicators: 🟢🟡🔴)
│   ├── Progress (Phase completion)
│   └── Button (Quick actions)
├── Alert (AI recommendations)
└── Card (Metrics dashboard)
    ├── Progress (Revenue pipeline)
    └── Badge (Status indicators)
```

#### AI-Powered Campaign Intelligence
```
Card (AI Insights Panel)
├── Alert (Smart recommendations)
├── Badge (Success probability scores)
├── Button (One-click actions)
└── Progress (Confidence indicators)
```

#### Campaign Deep-Dive Interface
```
Tabs (Campaign sections)
├── Tab (Timeline & Phase Control)
│   ├── Progress (Phase progression)
│   ├── Badge (Phase status)
│   └── Button (Smart unlock controls)
├── Tab (AI Analysis)
│   ├── Card (Pre-unlock analysis)
│   ├── Alert (AI recommendations)
│   └── Form (Operator notes)
└── Tab (Team Collaboration)
    ├── Badge (Team presence indicators)
    ├── Form (Quick messaging)
    └── Button (Communication actions)
```

#### Interview Coordination Dashboard
```
Card (Scheduling Management)
├── Table (Interview matrix)
│   ├── Badge (Confirmation status)
│   ├── Calendar (Time slots)
│   └── Button (Coordination controls)
├── Form (Candidate preparation)
│   ├── Input (AI talking points)
│   ├── Select (Interview preferences)
│   └── Button (Send materials)
└── Alert (Scheduling conflicts/updates)
```

#### Technical Issue Resolution
```
Dialog (Issue Management)
├── Alert (AI diagnostic analysis)
├── Form (Resolution workflow)
│   ├── Button (One-click fixes)
│   ├── Input (Custom messaging)
│   └── Select (Resolution options)
└── Progress (Issue resolution status)
```

### SHARED COMPONENTS

#### Authentication System
```
Card (Login Container)
└── Form (Authentication)
    ├── Input (Email/username)
    ├── Input (Password)
    ├── Button (Login/Register)
    └── Alert (Error messages)
```

#### Payment Processing
```
Card (Payment Container)
├── Form (Payment details)
│   ├── Input (Card information)
│   ├── Select (Payment method)
│   └── Button (Process payment)
├── Alert (Payment status)
└── Progress (Processing indicator)
```

## Advanced Component Requirements

### Real-Time Features
- **Sidebar with live presence** (team activity indicators)
- **Alert with auto-refresh** (campaign updates)
- **Progress with real-time sync** (phase transitions)
- **Badge with dynamic updates** (status changes)

### AI Integration Points
- **Form with AI assistance** (smart suggestions)
- **Alert with AI insights** (recommendation display)
- **Button with AI actions** (one-click operations)
- **Select with AI optimization** (smart scheduling)

### Mobile Responsiveness
- **Card with responsive layout** (mobile-first design)
- **Sidebar with mobile adaptation** (collapsible on mobile)
- **Table with horizontal scroll** (mobile data display)
- **Dialog with mobile optimization** (full-screen on mobile)

## Implementation Priority

### Phase 1: Foundation (Weeks 1-2)
- form, input, button, card, alert, badge
- Basic layout components

### Phase 2: Client Portal (Weeks 3-4) 
- progress, select, calendar
- Phase-specific form combinations

### Phase 3: Operator Dashboard Core (Weeks 5-6)
- sidebar, table, data-table-demo, tabs
- Dashboard layout implementation

### Phase 4: Advanced Features (Weeks 7-8)
- dialog, complex calendar integrations
- AI-powered component enhancements

### Phase 5: Polish & Integration (Weeks 9-10)
- Real-time component upgrades
- Mobile optimization
- Performance optimization

## Success Metrics Integration
- **Progress indicators**: Track 85% conversion rate target
- **Badge systems**: Visualize 12-day average time to hire
- **Alert notifications**: Support <8 hours response time
- **Dashboard metrics**: Display 25% efficiency improvements

## ShadCN Registry Status
✅ All core components available in @shadcn registry
✅ Advanced dashboard layouts available (dashboard-01)
✅ Complete form systems available
✅ Calendar and scheduling components available
✅ Sidebar implementations available (sidebar-01 through sidebar-16)

This comprehensive component analysis ensures full coverage of both client and operator interfaces as specified in the PRD and flow documentation.
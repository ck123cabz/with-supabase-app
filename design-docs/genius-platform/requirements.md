# Genius Revenue Intelligence Platform - UI Component Requirements

## Project Overview
**Platform:** Genius Revenue Intelligence Platform v2.0  
**Architecture:** Dual-interface system (Client Portal + Operator Dashboard)  
**Tech Stack:** Next.js 14 + Supabase + TypeScript + ShadCN UI  
**Registry:** @shadcn

---

## 1. CLIENT PORTAL FEATURES

### 1.1 Phase Management System (8-Phase Workflow)

#### Components Required:
- **card** (phase containers and content areas)
- **progress** (phase completion indicators)
- **badge** (phase status indicators)
- **button** (phase action buttons)
- **alert** (phase notifications and warnings)
- **separator** (visual phase dividers)
- **tabs** (phase navigation)

#### Component Hierarchy:
```
Card (Phase Container)
├── Progress (Completion Indicator)
├── Badge (Status: Active/Completed/Locked)
├── Separator (Visual Divider)
├── Card (Phase Content)
│   ├── Form (Phase Actions)
│   │   ├── Label + Input (Feedback Fields)
│   │   ├── Textarea (Notes/Comments)
│   │   └── Button (Submit Actions)
│   └── Alert (Phase Notifications)
└── Button (Next Phase/Unlock)
```

### 1.2 Candidate Rating & Feedback System

#### Components Required:
- **card** (candidate profile containers)
- **form** (rating and feedback forms)
- **input** (custom question fields)
- **textarea** (notes and feedback)
- **button** (rating actions)
- **badge** (candidate status and ratings)
- **table** (candidate comparison view)
- **avatar** (candidate profile images)
- **tabs** (candidate view modes)

#### Component Hierarchy:
```
Card (Candidate Profile)
├── Avatar (Profile Image)
├── Badge (Match Score/Status)
├── Tabs (View Modes: Quick/Full/Compare)
│   ├── Card (Quick View)
│   │   ├── Form (Rating)
│   │   │   ├── Input (Star Rating)
│   │   │   ├── Textarea (Notes)
│   │   │   └── Button (Save Rating)
│   │   └── Button (View Full Profile)
│   ├── Card (Full Profile)
│   │   ├── Table (Experience/Education)
│   │   ├── Progress (Skill Ratings)
│   │   └── Button (Add Questions)
│   └── Table (Compare Mode)
│       ├── Table (Side-by-side comparison)
│       └── Button (Submit Direction)
└── Button (Next/Previous Candidate)
```

### 1.3 Smart Edge Case Handling

#### Components Required:
- **alert** (error messages and recovery)
- **dialog** (confirmation dialogs)
- **button** (recovery actions)
- **card** (error state containers)
- **badge** (error status indicators)

#### Component Hierarchy:
```
Dialog (Error Recovery)
├── Alert (Error Message)
├── Card (Recovery Options)
│   ├── Button (Retry Action)
│   ├── Button (Contact Support)
│   └── Button (Alternative Action)
└── Badge (Error Status)
```

---

## 2. OPERATOR DASHBOARD FEATURES

### 2.1 Modern Left-Sidebar Navigation

#### Components Required:
- **sidebar** (main navigation container)
- **button** (navigation items and actions)
- **badge** (notification counts and status)
- **avatar** (operator profile)
- **separator** (section dividers)
- **collapsible** (expandable sections)

#### Component Hierarchy:
```
Sidebar (Main Navigation)
├── Avatar (Operator Profile)
├── Button (Search/Command Palette)
├── Separator (Section Divider)
├── Collapsible (Campaign Management)
│   ├── Button (Active Campaigns)
│   ├── Button (Templates)
│   └── Button (Phase Controls)
├── Collapsible (Analytics & Intelligence)
│   ├── Button (Revenue Tracking)
│   ├── Button (Pattern Recognition)
│   └── Button (Conversion Analytics)
├── Collapsible (Collaboration)
│   ├── Button (Team Presence)
│   ├── Button (Messages)
│   └── Badge (Notification Count)
└── Collapsible (System)
    ├── Button (Settings)
    ├── Button (Help & Training)
    └── Button (Dark Mode Toggle)
```

### 2.2 AI-Powered Campaign Intelligence

#### Components Required:
- **card** (insight containers)
- **badge** (success probability indicators)
- **progress** (campaign health meters)
- **table** (campaign status grid)
- **alert** (AI recommendations)
- **button** (AI actions)
- **tabs** (insight categories)

#### Component Hierarchy:
```
Card (AI Insights Panel)
├── Badge (Success Probability)
├── Alert (Smart Recommendations)
├── Button (Quick Actions)
└── Tabs (Insight Categories)
    ├── Table (Live Campaign Status)
    │   ├── Badge (Health Status)
    │   ├── Progress (Completion)
    │   └── Button (Intervention Actions)
    ├── Card (Revenue Pipeline)
    │   ├── Progress (Revenue Progress)
    │   └── Badge (Growth Indicators)
    └── Card (Intelligent Metrics)
        ├── Progress (Response Time)
        ├── Badge (Conversion Rate)
        └── Alert (Risk Alerts)
```

### 2.3 Command Palette (Universal AI Assistant)

#### Components Required:
- **command** (search and command interface)
- **dialog** (command palette modal)
- **button** (command actions)
- **badge** (command categories)
- **separator** (command grouping)

#### Component Hierarchy:
```
Dialog (Command Palette)
├── Command (Search Interface)
│   ├── Input (Search Field)
│   ├── Separator (Category Divider)
│   ├── Badge (AI Suggestions)
│   ├── Button (Quick Actions)
│   ├── Badge (Recent Commands)
│   └── Badge (AI Insights)
└── Button (Close/Execute)
```

### 2.4 Real-Time Collaboration

#### Components Required:
- **avatar** (team member presence)
- **badge** (activity status)
- **card** (team activity feed)
- **button** (collaboration actions)
- **dialog** (messaging interface)
- **textarea** (message input)

#### Component Hierarchy:
```
Card (Team Presence)
├── Avatar (Team Members)
│   ├── Badge (Activity Status)
│   └── Badge (Current Action)
├── Card (Activity Feed)
│   ├── Avatar (Activity User)
│   ├── Badge (Activity Type)
│   └── Button (View Details)
└── Dialog (Quick Message)
    ├── Textarea (Message Input)
    └── Button (Send Message)
```

### 2.5 Campaign Deep-Dive Interface

#### Components Required:
- **card** (campaign details)
- **tabs** (campaign sections)
- **table** (phase timeline)
- **progress** (phase completion)
- **button** (phase controls)
- **alert** (AI recommendations)
- **badge** (success indicators)

#### Component Hierarchy:
```
Card (Campaign Deep-Dive)
├── Tabs (Campaign Sections)
│   ├── Card (AI Intelligence)
│   │   ├── Badge (Success Probability)
│   │   ├── Alert (Recommendations)
│   │   └── Button (AI Actions)
│   ├── Table (Phase Timeline)
│   │   ├── Progress (Phase Progress)
│   │   ├── Badge (Phase Status)
│   │   └── Button (Phase Controls)
│   ├── Card (Smart Controls)
│   │   ├── Alert (Pre-unlock Analysis)
│   │   ├── Button (Unlock Actions)
│   │   └── Button (Custom Messages)
│   └── Card (Team Collaboration)
│       ├── Avatar (Team Members)
│       ├── Badge (Activity Status)
│       └── Button (Team Actions)
└── Card (Success Celebration)
    ├── Badge (Achievement)
    └── Button (Share Success)
```

---

## 3. SHARED COMPONENTS

### 3.1 Authentication & Security

#### Components Required:
- **form** (login/signup forms)
- **input** (email/password fields)
- **button** (auth actions)
- **card** (auth containers)
- **alert** (auth messages)
- **label** (field labels)

#### Component Hierarchy:
```
Card (Auth Container)
├── Form (Auth Form)
│   ├── Label + Input (Email)
│   ├── Label + Input (Password)
│   ├── Button (Submit)
│   └── Alert (Error Messages)
└── Button (Alternative Auth)
```

### 3.2 Data Visualization

#### Components Required:
- **chart** (revenue and analytics charts)
- **table** (data tables)
- **card** (metric containers)
- **badge** (metric indicators)
- **progress** (progress bars)

#### Component Hierarchy:
```
Card (Metrics Container)
├── Chart (Revenue/Conversion Charts)
├── Table (Data Tables)
├── Badge (Key Metrics)
└── Progress (Progress Indicators)
```

### 3.3 Notification System

#### Components Required:
- **alert** (notifications)
- **badge** (notification counts)
- **dialog** (notification details)
- **button** (notification actions)

#### Component Hierarchy:
```
Alert (Notification)
├── Badge (Notification Count)
├── Dialog (Notification Details)
│   ├── Alert (Notification Content)
│   └── Button (Notification Actions)
└── Button (Dismiss/View All)
```

---

## 4. COMPONENT VERIFICATION STATUS

### ✅ Available in @shadcn Registry:
- **card** - UI component
- **form** - UI component  
- **input** - UI component
- **button** - UI component
- **badge** - UI component
- **alert** - UI component
- **dialog** - UI component
- **table** - UI component
- **tabs** - UI component
- **progress** - UI component
- **avatar** - UI component
- **command** - UI component
- **sidebar** - UI component
- **textarea** - UI component
- **label** - UI component
- **separator** - UI component
- **collapsible** - UI component
- **chart** - UI component

### 📦 Available as Blocks/Examples:
- **sidebar-01** - Simple sidebar with navigation
- **sidebar-08** - Inset sidebar with secondary navigation
- **command-dialog** - Command palette example
- **dashboard-01** - Dashboard with sidebar, charts and data table
- **login-01** - Simple login form
- **data-table-demo** - Data table example
- **form examples** - Various form implementations

### 🎯 Key Implementation Notes:

1. **Command Palette**: Use `command` + `dialog` components for universal search
2. **Sidebar Navigation**: Use `sidebar-01` or `sidebar-08` as base, customize with collapsible sections
3. **Rating System**: Custom implementation using `button` components with star icons
4. **Real-time Updates**: Integrate with Supabase Realtime using existing components
5. **AI Integration**: Use `alert` and `badge` components for AI insights and recommendations
6. **Responsive Design**: All components support responsive design out of the box

---

## 5. IMPLEMENTATION PRIORITY

### Phase 1 (Foundation):
1. **sidebar** - Main navigation
2. **card** - Content containers
3. **button** - Basic interactions
4. **form** - Data input
5. **input** - Form fields

### Phase 2 (Core Features):
1. **command** - Command palette
2. **table** - Data display
3. **tabs** - Content organization
4. **progress** - Status indicators
5. **badge** - Status labels

### Phase 3 (Advanced Features):
1. **dialog** - Modal interactions
2. **alert** - Notifications
3. **avatar** - User presence
4. **chart** - Data visualization
5. **collapsible** - Expandable content

### Phase 4 (Polish):
1. **separator** - Visual dividers
2. **textarea** - Long-form input
3. **label** - Form labels
4. Custom rating components
5. Advanced AI integration components

---

**Total Components Required:** 18 core UI components + 6 block examples  
**Registry Coverage:** 100% - All required components available  
**Implementation Complexity:** Medium - Well-supported by ShadCN ecosystem  
**Estimated Development Time:** 6-8 weeks for full implementation

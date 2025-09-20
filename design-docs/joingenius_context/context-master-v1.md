# JoinGenius Revenue Intelligence Platform — Context Master V1

> **Purpose**  
> Single source of truth combining product vision, client workflow, and current operator UI implementation status. Supersedes legacy briefs (`docs/brief-enhanced-v3.0.md`, `docs/complete-end-to-end-flow-v2.md`) which now reference this document.

---

## 1. Metadata & Sources

- **Repository**: JoinGenius operator experience (`.superdesign/design_iterations/joingenius_minimal_monochrome_4_1.html`).
- **Theme Layers**: 
  - Base tokens: `joingenius_minimal_monochrome_theme_1.css`
  - Action surfaces (Phase 2): `joingenius_minimal_monochrome_theme_phase2.css`
  - Narrative flow (Phase 3): `joingenius_minimal_monochrome_theme_phase3.css`
- **Progress Tracker**: `design-docs/joingenius_context/joingenius_minimal_monochrome_todo.md`
- **Historical Briefs**: `docs/brief-enhanced-v3.0.md`, `docs/complete-end-to-end_flow-v2.md` (retained for version history; see §7.4).

---

## 2. Product Vision (from v3.0 brief)

- **Concept**: AI-powered revenue intelligence engine that transforms recruiting from reactive vendor servicing into predictive partnership optimization.
- **Value Proposition**: Increase recruitment close rates from 20% to 78% with AI success scoring (94% accuracy), modern collaboration, and intelligent automation.
- **Target Audience**: Boutique recruiting firms and hiring managers embracing AI-first operations.
- **Architecture**: 
  1. Intelligence Engine (predictive analytics & scoring).
  2. Modern Interface (ShadCN/Tailwind command center).
  3. Automation Layer (smart interventions & workflow optimization).
  4. Learning System (continuous pattern recognition feeding revenue intelligence).

---

## 3. Client Journey (8-Phase, unchanged from v2)

| Phase | Focus | AI Enhancements | Operator Trigger |
| --- | --- | --- | --- |
| 1. Activation | Client intake & profiling | Success probability estimation, personalized portal | Auto upon submission |
| 2. Processing | Commitment micro-interactions | Pattern matching vs successful conversions | Auto post analysis |
| 3. Job Description Review | Collaborative JD refinement | Market intelligence + priority prediction | Operator after AI draft |
| 4. Candidate Sourcing | Initial slate delivery | AI scoring & feedback loops | Operator when slate ready |
| 5. Strategic Value-Add | Pricing & sourcing strategy | ROI benchmarking & recommendation | Operator after analysis |
| 6. Endorsement | Candidate presentation | Predictive engagement tracking | Operator once profiles complete |
| 7. Interview Coordination | Scheduling & prep | Conflict prediction, smart prep | Operator after selections |
| 8. Hire Completion | Offer & contract | Offer optimization, revenue forecasting | Operator on signature |

> Client-facing wireframes remain as defined in `docs/complete-end-to-end-flow-v2.md`; updates pending integration of new operator metrics (see §6.3).

---

## 4. Operator Platform — Implementation Status

### 4.1 Phased Delivery Overview

| Phase | Scope | Status | Evidence |
| --- | --- | --- | --- |
| 1. Navigation & Orientation | Sidebar context cards, workspace header, breadcrumbs | ✅ Complete | HTML lines 1746-1908 |
| 2. Action Surface Consolidation | Command hub, command palette primacy, toast feedback, contextual assistant | ✅ Complete | HTML lines 1868-1906, 3215-3280 |
| 3. AI Narrative Flow | Alert rail → insight storyline → action canvas → impact tracker | ✅ Complete | HTML lines 1951-2225 |
| 4. View Transformations | Performance, pipeline, campaign, analytics redesigns | 🔄 In progress (not yet implemented) | TODO doc §3 |
| 5. Layout & Rhythm | Grid/token harmonization, skeleton states | 🔄 In progress | TODO doc §4 |
| 6. Settings & Modals | Tabbed layouts, confirmation feedback | 🔄 Not started | TODO doc §5 |
| 7. System Feedback & Guidance | Activity feeds, onboarding assistant | 🔄 Not started | TODO doc §6 |
| 8. Design System Documentation | Component + token docs | 🔄 Not started | TODO doc §7 |

### 4.2 Current Shell Composition

- **Sidebar** — Navigation items with inline status meta plus orientation snapshots. Future work: replace duplicated metrics with SLA/status cues (TODO 1.3).
- **Workspace Header** — Breadcrumb, live meta pills, highlight cards, consolidated action toolbar, command hub with contextual actions.
- **Content Canvas** — View containers (`#ai-intelligence`, `#performance`, `#pipeline`, `#campaigns`, `#analytics`). Only AI view converted to narrative flow; others pending redesign.
- **Support Layers** — Contextual assistant (sticky), automation chips, toast stack, command palette (primary action surface), modal suite.

---

## 5. Action Model & Interaction Patterns

| Layer | Description | Status |
| --- | --- | --- |
| Command Palette (`⌘K`) | Primary omnibox for navigation and commands | Implemented; palette closes other surfaces (§3215-3280) |
| Command Hub (Header) | 3–4 contextual quick actions with shortcuts | Implemented; redundant menu items removed |
| Automation Chips | Inline micro-automations for actionable steps | Implemented in AI view; needs rollout to pipeline/campaigns |
| Contextual Assistant | Sticky panel with suggestions, automations, recent history | Implemented (lines 2652-2756); dynamic data pending |
| Toast Feedback | Undo-capable confirmations for major actions | Implemented; extend to pipeline/campaign operations |
| FAB & Quick Panel | Deprecated in favor of above | Removed |

Consistency guidelines: all new action entry points must register in command palette, use shared iconography, and emit toast feedback on completion.

---

## 6. Outstanding Gaps & Next Actions

- **Performance Monitoring Update** — ✅ Talent-centric KPIs, benchmarks, and intervention feed live (TODO 3.2 complete); analytics view still pending redesign (TODO 3.5).
- **Candidate Pipeline Enhancements** — ✅ Summary rows, SLA indicators, quick actions, health feed implemented; monitor adoption before layering advanced automation (TODO 3.3 complete).
- **Campaign Management** — Standardize card anatomy, update filter bar to segmented controls & chips, add bulk actions (TODO 3.4).
- **Settings Modal** — Introduce section tabs, inline confirmation states, toast summary (TODO 5.1).
- **Layout Harmonization** — Apply 4pt spacing scale via `--gg-gap` tokens, add skeleton/empty states (TODO 4.1).
- **Documentation** — Publish component specs once view revamps complete (TODO 7.x).

Dependencies: Future phases should reference this doc before initiating redesign to ensure alignment.

---

## 7. Doc Governance

### 7.1 Maintenance
- Update this file after each major phase (Phase 4+).
- Mirror status changes in `joingenius_minimal_monochrome_todo.md` and `AGENTS.md` progress log.

### 7.2 Related Artifacts
- Design snapshot HTML/CSS (see §1).
- Context assistant logic & toast utilities (lines 3215-3435).
- Command palette commands (lines 3230-3445).

### 7.3 Contribution Workflow
1. Implement feature in `.superdesign/design_iterations/joingenius_minimal_monochrome_4_1.html`.
2. Update corresponding theme sheet if tokens/styles added.
3. Mark TODO items complete/updated.
4. Append summary to `AGENTS.md` (See latest Phase updates).
5. Revise this context master.

### 7.4 Superseded Docs
- `docs/brief-enhanced-v3.0.md` — Retain for historical vision; prefaced with note referencing this master document.
- `docs/complete-end-to-end-flow-v2.md` — Client flow reference; add pointer to this doc for operator-state updates.

---

## 8. Revision History

| Date | Author | Notes |
| --- | --- | --- |
| 2025-01-XX | Superdesign | Initial consolidation of product brief + operator implementation (Phases 1-3). |


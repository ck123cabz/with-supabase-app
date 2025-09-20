# JoinGenius Monochrome UI Revamp TODO

## Status Legend
- [ ] Not started
- [~] In progress
- [x] Completed

## 1. Navigation & Orientation
1.1 Sidebar Orientation
- [x] Replace quick stats with summarized view status cards tied to main views
- [x] Add inline progress/alerts badges to nav items
- [x] Remove redundant quick action tiles in sidebar

1.2 Header Framework
- [x] Introduce workspace header component per view (title, description, key metric, timestamp)
- [x] Relocate highlight chips into workspace header with contextual copy
- [x] Align date/time selector and view toggles within header grid

1.3 Breadcrumb & Context cues
- [x] Add breadcrumb trail with current view + parent context
- [ ] Provide inline “What’s new” or onboarding tooltip per view (dismissible)

## 2. Action Surface Consolidation
2.1 Command Structure
- [x] Design unified command palette experience (primary action surface)
- [x] Reduce header quick menu to top 3 contextual actions + link to full palette
- [x] Convert quick actions panel into contextual assistant (suggestions tied to current view)

2.2 FAB Rationalization
- [x] Evaluate responsive requirement; replace FAB with inline “Create” button on desktop
- [x] If retained, ensure FAB actions are unique to FAB (no duplication)

2.3 Action Feedback
- [x] Implement toast/snackbar pattern for key actions (create campaign, save settings)
- [x] Add confirmation + undo where relevant

## 3. View Transformations
3.1 AI Intelligence Center
- [ ] Reframe page as narrative flow (Alert → Insight → Action → Impact)
- [ ] Add “Why recommended” context blocks with trust badges
- [ ] Introduce progress tracker showing tasks completed vs pending

3.2 Performance Monitoring
- [x] Replace CPU/Memory gauges with talent-centric KPIs
- [x] Provide benchmark comparisons + trend arrows
- [x] Add CTA blocks linking to remediation actions

3.3 Candidate Pipeline
- [x] Add column summary row (count, avg age, SLA status)
- [x] Introduce quick actions per candidate card
- [x] Display pipeline health indicators (e.g., stagnant phases)

3.4 Campaign Management
- [~] Card anatomy normalization
  - [ ] Inventory existing campaign card data points (#campaigns HTML lines 2369-2668)
  - [ ] Lock canonical layout: status ribbon -> title or role summary -> narrative snippet
  - [ ] Define primary CTA plus secondary action stack per card
  - [ ] Align supporting stats row to consistent order and token spacing
  - [ ] Update hover and focus states using phase3 theme tokens (`.superdesign/design_iterations/joingenius_minimal_monochrome_theme_phase3.css`)
- [ ] Filter and view controls overhaul
  - [ ] Replace select inputs with segmented view toggles plus pill filters
  - [ ] Surface active filter chips with inline clear control
  - [ ] Sync filter state with command palette quick filters
- [ ] Bulk and search enhancements
  - [ ] Introduce bulk action bar with contextual counts
  - [ ] Wire inline search suggestions to recommended campaigns
  - [ ] Ensure toast feedback and undo coverage for bulk operations

3.5 Analytics Dashboard
- [ ] Enhance charts with interactive legends and comparative toggles
- [ ] Link insights to other views via direct navigation buttons
- [ ] Surface forecast accuracy & assumptions explicitly

## 4. Layout & Rhythm
4.1 Grid & Spacing
- [ ] Audit all views for consistent use of `--gg-gap` tokens
- [ ] Align section headers, cards, and tables to unified column grid
- [ ] Add skeleton states / empty states that respect spacing system

4.2 Typography & Tokens
- [ ] Document typography scale for titles, labels, supporting text
- [ ] Ensure status colors (success/warning/critical) consistent across components

## 5. Settings & Modals
5.1 Settings Modal
- [ ] Introduce tabbed sidebar or sticky subnav for sections
- [ ] Add inline descriptions + confirmation states per toggle
- [ ] Provide summary banner on save with undo capability

5.2 Other Modals
- [ ] Review new campaign modal for progressive disclosure (steps, validation)
- [ ] Standardize modal headers & footers (icon, title, supporting text)

## 6. System Feedback & Guidance
6.1 Notifications
- [ ] Implement change log / activity feed surfacing contextual updates
- [x] Add “recent actions” recall pane tied to actual history (replace static list)

6.2 Onboarding & Help
- [ ] Create lightweight onboarding tour tied to key views
- [ ] Embed inline help hotspots linking to documentation or AI assistant

## 7. Design System Documentation
7.1 Component Guidelines
- [ ] Document new workspace header, campaign card, pipeline column components
- [ ] Update action surfaces spec (palette, assistant, inline CTAs)

7.2 Token Library
- [ ] Capture updated spacing, color, motion tokens in centrally accessible doc

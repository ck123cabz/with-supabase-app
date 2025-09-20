# Context Index

- [SEC-0] Metadata & Scope
- [SEC-1] Application Overview
- [SEC-2] Primary Workflows
- [SEC-3] Navigation & Orientation Audit
- [SEC-4] View-Level Findings
- [SEC-5] Systemwide Layout & Rhythm
- [SEC-6] Action Surface Consolidation
- [SEC-7] Experience Principles & Success Criteria
- [SEC-8] Outstanding Risks & Next Steps

---

## [SEC-0] Metadata & Scope

- **Repository Artifacts**
  - Current working design: `.superdesign/design_iterations/joingenius_minimal_monochrome_4_1.html`.
  - Companion theme layers: `joingenius_minimal_monochrome_theme_1.css`, `joingenius_minimal_monochrome_theme_phase2.css`, `joingenius_minimal_monochrome_theme_phase3.css`.
  - Progress tracker: `design-docs/joingenius_context/joingenius_minimal_monochrome_todo.md`.
- **Objective** – Re-imagine the JoinGenius console for low-or-no-context operators while retaining existing data structures and interaction hooks.
- **Method** – Heuristic review of each shell and view, cross-referenced with HTML line numbers and theme tokens; findings mapped to phased implementation plan.

---

## [SEC-1] Application Overview

- **Core shells**
  - Sidebar navigation with contextual cards (lines 1746-1808).
  - Workspace header and command hub (lines 1814-1908).
  - Content canvas containing five primary view containers:
    - AI Intelligence Center (`#ai-intelligence`, lines 1951-2225).
    - Performance Monitoring (`#performance`, lines 2228-2318).
    - Candidate Pipeline (`#pipeline`, lines 2323-2424).
    - Campaign Management (`#campaigns`, lines 2427-2812).
    - Analytics Dashboard (`#analytics`, lines 2820-3020).
- **Supporting layers** – Contextual assistant (lines 2652-2756), command hub/dropdown (lines 1868-1906), toast stack + notification utilities (lines 3215-3280), command palette (lines 3174-3425), and modal suite (lines 3032-3172).

---

## [SEC-2] Primary Workflows

1. **Campaign Orchestration** – Filter & inspect campaigns (`#campaigns`, 2427-2812), open detail modals, adjust settings.
2. **Talent Pipeline Management** – Review column health and act on candidates (`#pipeline`, 2323-2424).
3. **Insight-to-Action Loop** – Consume alerts, rationale, and impact metrics (`#ai-intelligence`, 1951-2225) then trigger automations.
4. **Operational Pulse** – Track KPIs and forecasts (`#performance`, `#analytics`, 2228-3020) and export insights.

Pain points remain where workflows traverse multiple redundant action surfaces (see [SEC-6]) and where narrative handoff between sections is incomplete (see [SEC-4]).

---

## [SEC-3] Navigation & Orientation Audit

### [SEC-3.1] Sidebar (lines 1746-1808)
- **Findings** – Inline meta chips now surface activity counts, yet orientation snapshot cards mirror metrics found elsewhere.
- **Opportunities** – Replace duplicated stats with status cues (e.g., view completion, alerts) and align with workspace header vocabulary (see [SEC-5.2]).

### [SEC-3.2] Header Cluster (lines 1814-1910)
- **Findings** – Breadcrumb + workspace header established; command hub trimmed to contextual actions.
- **Gaps** – Need explicit view descriptions for modes beyond AI Intelligence and dynamic meta updates tied to data freshness.
- **Action** – Document header component in design system and ensure palette/command hub remain in sync with TODO (Phase 2 tracking).

---

## [SEC-4] View-Level Findings

### [SEC-4.1] AI Intelligence Center (1951-2225)
- **Status** – Narrative funnel implemented (alert rail → insight storyline → action canvas → impact tracker).
- **Remaining Work** – Integrate live data binding for impact metrics and surface trust badges dynamically. Add empty/error states for alert rail.

### [SEC-4.2] Performance Monitoring (2228-2318)
- **Issues** – KPI mix still includes infrastructure gauges competing with talent metrics; benchmark context absent.
- **Recommendation** – Swap CPU/memory cards for hiring-health KPIs or tuck under secondary “System Health” panel.

### [SEC-4.3] Candidate Pipeline (2323-2424)
- **Issues** – Columns lack SLA indicators and candidate cards remain passive.
- **Recommendation** – Introduce column summary rows and quick action affordances per card; align spacing with token scale.

### [SEC-4.4] Campaign Management (2427-2812)
- **Issues** – Card anatomy inconsistent; filter bar uses raw selects without chip summary.
- **Recommendation** – Standardize card layout (status badge, primary CTA, key metrics), migrate filters to pill+segmented controls, add bulk action affordances.

### [SEC-4.5] Analytics Dashboard (2820-3020)
- **Issues** – Charts lack comparative toggles and insight list doesn’t deep-link back to other views.
- **Recommendation** – Layer interactive legend/benchmark toggles and add “Investigate” CTAs pointing into related modules.

### [SEC-4.6] Modals & Contextual Assistant (3032-3172, 2652-2756)
- **Status** – Settings modal still mono-column; contextual assistant now houses automations and recent actions feed.
- **Next Steps** – Add tabbed navigation inside modal with inline confirmation states; ensure assistant suggestions adapt per active view.

---

## [SEC-5] Systemwide Layout & Rhythm

### [SEC-5.1] Alignment Grid
- Mixed Tailwind spacing persists (e.g., `gap-4` within cards versus `--gg-gap` stacks). Standardize layout spacing to 4pt scale (`--gg-gap-xs/sm/default/lg`) across views.

### [SEC-5.2] Orientation Framework
- Workspace header pattern established; replicate description/meta structure for all views and reflect same metrics in sidebar context cards to reduce redundancy.

### [SEC-5.3] Feedback & Trust
- Toast stack + undo affordances implemented (3215-3280). Extend to campaign actions and pipeline updates; log trust badge taxonomy in design system.

---

## [SEC-6] Action Surface Consolidation

- **Primary surfaces** – Command hub (1868-1906), automation chips (2048-2090), contextual assistant (2652-2756), command palette (3174-3425), and toast feedback (3215-3280).
- **Status** – Previous FAB/quick panel removed; palette elevated as omnibox.
- **Next Actions** – Document guardrails so new surfaces route through command hub/palette; ensure TODO checklist reflects completion (Phase 2 items marked in `joingenius_minimal_monochrome_todo.md`).

---

## [SEC-7] Experience Principles & Success Criteria

1. **Narrative Clarity** – Maintain sequential storytelling (alert → rationale → action → impact) for each intelligence view.
2. **Progressive Disclosure** – Lead with high-priority insights; relegate secondary details to expandable patterns.
3. **Unified Action Model** – Promote command palette + command hub as single entry points; automation chips handle micro-actions in context.
4. **Consistent Rhythm** – Apply shared token scale and typography for fast recognition.
5. **Feedback & Trust** – Every critical action offers confirmation, undo, and rationale (trust badges, recent actions log).

---

## [SEC-8] Outstanding Risks & Next Steps

- **Performance & Analytics redesign** – Requires redefinition of metric set and visualization patterns.
- **Pipeline interactivity** – Needs quick actions per candidate and SLA instrumentation.
- **Campaign card & filter overhaul** – Align with new action model, ensuring no duplicate entry points.
- **Settings modal** – Introduce section tabs and live feedback before rolling out.
- **Documentation** – Convert this context index into a living RAG source; update after each phase deliverable and log in `AGENTS.md`.


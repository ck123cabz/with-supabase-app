# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Genius Revenue Intelligence Platform** - an AI-powered recruiting platform with dual interfaces (Client Portal & Operator Dashboard) built with Next.js 14 App Router, Supabase, TypeScript, and ShadCN UI.

## Essential Commands

```bash
# Development (runs on port 3000 with Turbopack)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Linting
npm run lint

# Install ShadCN components
npx shadcn@latest add [component-name]

# Install all core ShadCN components at once
npx shadcn@latest add form input button card alert badge sidebar dialog tabs select table progress calendar label checkbox dropdown-menu avatar separator breadcrumb
```

## Required Environment Variables

Create `.env.local` with:
```
NEXT_PUBLIC_SUPABASE_URL=[INSERT SUPABASE PROJECT URL]
NEXT_PUBLIC_SUPABASE_ANON_KEY=[INSERT SUPABASE PROJECT API ANON KEY]
```

Both can be found in your Supabase project's API settings.

## Architecture & Core Patterns

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Database & Auth**: Supabase (Postgres + Auth + Realtime)
- **Language**: TypeScript with strict mode
- **UI Framework**: ShadCN UI (New York style) + Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables
- **Forms**: React Hook Form + Zod validation
- **Tables**: @tanstack/react-table for advanced data grids
- **State**: Component state (no global state management)

### Project Structure
```
/app                  # Next.js App Router
  /auth              # Authentication pages (login, signup, etc.)
  /protected         # Protected routes requiring authentication
  /(client)          # Client portal routes (to be implemented)
  /(operator)        # Operator dashboard routes (to be implemented)
  
/components
  /ui                # ShadCN UI components (auto-generated)
  /tutorial          # Demo/tutorial components
  
/lib
  /supabase         # Supabase client configurations
    client.ts       # Browser client
    server.ts       # Server client (IMPORTANT: Always create new instance)
    middleware.ts   # Session refresh middleware
  utils.ts          # Utility functions and cn() helper

/design-docs        # Component requirements and research
/docs              # Product requirements (PRD) and flow documentation
```

### Supabase Integration Patterns

**CRITICAL**: Never store Supabase clients in global variables. Always create new instances:

```typescript
// Server Components & Server Actions
import { createClient } from "@/lib/supabase/server";

export async function someServerAction() {
  const supabase = await createClient(); // Always create new instance
  // ... use supabase
}

// Client Components
import { createClient } from "@/lib/supabase/client";

export function ClientComponent() {
  const supabase = createClient(); // Create per component
  // ... use supabase
}
```

### Authentication Flow
- Middleware (`/middleware.ts`) refreshes sessions on every request
- Protected routes check authentication in layouts
- Auth pages handle login, signup, password reset flows
- Use server actions for auth operations (not API routes)

### ShadCN UI Configuration
- Style: "new-york"
- Base color: "neutral"
- CSS variables enabled
- Components path: `@/components/ui`
- All components support dark mode via `next-themes`

### Form Validation Pattern
```typescript
const FormSchema = z.object({
  field: z.string().min(2, "Error message"),
});

const form = useForm<z.infer<typeof FormSchema>>({
  resolver: zodResolver(FormSchema),
  defaultValues: { field: "" },
});
```

### Component Import Aliases
- `@/components` - Component files
- `@/lib` - Library and utilities
- `@/hooks` - Custom React hooks
- `@/app` - App router files

## Platform-Specific Implementation Notes

### Client Portal (8-phase workflow)
Phases tracked in Supabase with RLS policies:
1. Activation & Onboarding
2. Campaign Processing
3. Job Description Review
4. Initial Candidate Direction
5. Strategic Talent Investment
6. Comprehensive Candidate Profiles
7. Interview Coordination
8. Hire Completion

### Operator Dashboard Features
- Modern left-sidebar navigation (use sidebar-07 pattern)
- Real-time campaign status with Supabase Realtime
- AI insights panels with alert components
- Command palette (Cmd+K) for quick actions
- Team presence indicators

## Key Development Considerations

1. **Real-time Updates**: Use Supabase Realtime subscriptions for live data
2. **Row Level Security**: Enable RLS on all tables from project start
3. **Mobile First**: All components must be responsive
4. **Performance**: Use React Server Components by default, client components only when needed
5. **Type Safety**: TypeScript strict mode is enabled - no `any` types
6. **Error Handling**: Always handle Supabase errors gracefully
7. **Session Management**: Middleware handles session refresh automatically

## Component Research Available

Comprehensive component research and implementation examples are available in:
- `/design-docs/genius-revenue-intelligence-platform/requirements.md` - Full component hierarchy
- `/design-docs/genius-revenue-intelligence-platform/component-research.md` - Implementation examples

## Testing Approach

No test framework is currently configured. When implementing tests:
1. Check for testing setup first
2. Suggest appropriate testing framework if needed (Jest, Vitest, or Playwright; Use Playwright MCP always if available)
3. Follow existing patterns if tests exist
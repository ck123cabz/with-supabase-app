"use client"

import * as React from "react"
import {
  BookOpen,
  Bot,
  LayoutDashboard,
  Settings2,
  SquareTerminal,
  Users,
  FileText,
  BarChart,
  Shield,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// Sample data - replace with actual data from your app
const data = {
  user: {
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatars/user.jpg",
  },
  teams: [
    {
      name: "My Organization",
      logo: LayoutDashboard,
      plan: "Pro",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/protected",
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: "Projects",
      url: "/protected/projects",
      icon: SquareTerminal,
      items: [
        {
          title: "All Projects",
          url: "/protected/projects",
        },
        {
          title: "Active",
          url: "/protected/projects/active",
        },
        {
          title: "Archived",
          url: "/protected/projects/archived",
        },
      ],
    },
    {
      title: "Users",
      url: "/protected/users",
      icon: Users,
      items: [
        {
          title: "Team Members",
          url: "/protected/users/team",
        },
        {
          title: "Clients",
          url: "/protected/users/clients",
        },
        {
          title: "Invitations",
          url: "/protected/users/invitations",
        },
      ],
    },
    {
      title: "Analytics",
      url: "/protected/analytics",
      icon: BarChart,
      items: [
        {
          title: "Overview",
          url: "/protected/analytics",
        },
        {
          title: "Reports",
          url: "/protected/analytics/reports",
        },
        {
          title: "Insights",
          url: "/protected/analytics/insights",
        },
      ],
    },
    {
      title: "Documentation",
      url: "/protected/docs",
      icon: BookOpen,
      items: [
        {
          title: "Getting Started",
          url: "/protected/docs/getting-started",
        },
        {
          title: "API Reference",
          url: "/protected/docs/api",
        },
        {
          title: "Tutorials",
          url: "/protected/docs/tutorials",
        },
      ],
    },
    {
      title: "Settings",
      url: "/protected/settings",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "/protected/settings",
        },
        {
          title: "Security",
          url: "/protected/settings/security",
        },
        {
          title: "Billing",
          url: "/protected/settings/billing",
        },
        {
          title: "Integrations",
          url: "/protected/settings/integrations",
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
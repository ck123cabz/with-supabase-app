"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuBadge,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Brain,
  LayoutDashboard,
  Target,
  Users,
  Settings,
  HelpCircle,
  LogOut,
  Bell,
  Search,
  Zap,
  TrendingUp,
  Calendar,
  MessageSquare,
  FileText,
  BarChart3,
  Command,
  ChevronDown,
  Sparkles
} from "lucide-react"

interface NavigationItem {
  title: string
  url: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string | number
  isActive?: boolean
  items?: NavigationItem[]
}

const navigationItems: NavigationItem[] = [
  {
    title: "AI Command Center",
    url: "/operator",
    icon: Brain,
    badge: "🔥"
  },
  {
    title: "Campaign Management",
    url: "/operator/campaigns",
    icon: Target,
    badge: 18
  },
  {
    title: "AI Intelligence Hub",
    url: "/operator/ai",
    icon: Sparkles,
    badge: "NEW"
  },
  {
    title: "Team Collaboration",
    url: "/operator/team",
    icon: Users,
    badge: 8
  }
]

const aiToolsItems: NavigationItem[] = [
  {
    title: "Smart Analytics",
    url: "/operator/analytics",
    icon: BarChart3
  },
  {
    title: "Predictions",
    url: "/operator/predictions",
    icon: TrendingUp
  },
  {
    title: "Automations",
    url: "/operator/automations",
    icon: Zap,
    badge: 12
  },
  {
    title: "Reports",
    url: "/operator/reports",
    icon: FileText
  }
]

const quickActionsItems: NavigationItem[] = [
  {
    title: "Schedule Meeting",
    url: "/operator/calendar",
    icon: Calendar
  },
  {
    title: "Team Chat",
    url: "/operator/chat",
    icon: MessageSquare,
    badge: 3
  },
  {
    title: "Quick Search",
    url: "/operator/search",
    icon: Search
  }
]

export function AICommandCenter() {
  const pathname = usePathname()
  const [notifications] = useState(7)
  const { state } = useSidebar()

  return (
    <Sidebar collapsible="icon" className="border-r bg-sidebar">
      <SidebarHeader className="border-b px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg">
            <Brain className="h-4 w-4 text-white" />
          </div>
          {state === "expanded" && (
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold whitespace-nowrap">Genius Revenue</span>
              <span className="text-xs text-muted-foreground whitespace-nowrap">AI Command Center</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url} className="flex items-center gap-3 w-full relative group">
                      <item.icon className="h-4 w-4 group-hover:text-primary transition-colors" />
                      {state === "expanded" && (
                        <span className="whitespace-nowrap overflow-hidden">
                          {item.title}
                        </span>
                      )}
                      {item.badge && (
                        <>
                          {state === "expanded" ? (
                            <SidebarMenuBadge className="bg-primary/10 text-primary border-primary/20">
                              {item.badge}
                            </SidebarMenuBadge>
                          ) : (
                            <div className="absolute -top-1 -right-1 h-2 w-2 bg-primary rounded-full" />
                          )}
                        </>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* AI Tools */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            AI Tools
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {aiToolsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url} className="flex items-center gap-3 w-full relative group">
                      <item.icon className="h-4 w-4 group-hover:text-primary transition-colors" />
                      {state === "expanded" && (
                        <span className="whitespace-nowrap overflow-hidden">
                          {item.title}
                        </span>
                      )}
                      {item.badge && (
                        <>
                          {state === "expanded" ? (
                            <SidebarMenuBadge className="bg-green-500/10 text-green-600 border-green-500/20">
                              {item.badge}
                            </SidebarMenuBadge>
                          ) : (
                            <div className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full" />
                          )}
                        </>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Quick Actions */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Quick Actions
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {quickActionsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url} className="flex items-center gap-3 w-full relative group">
                      <item.icon className="h-4 w-4 group-hover:text-primary transition-colors" />
                      {state === "expanded" && (
                        <span className="whitespace-nowrap overflow-hidden">
                          {item.title}
                        </span>
                      )}
                      {item.badge && (
                        <>
                          {state === "expanded" ? (
                            <SidebarMenuBadge className="bg-orange-500/10 text-orange-600 border-orange-500/20">
                              {item.badge}
                            </SidebarMenuBadge>
                          ) : (
                            <div className="absolute -top-1 -right-1 h-2 w-2 bg-orange-500 rounded-full" />
                          )}
                        </>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* AI Status Panel */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            AI Status
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="space-y-3 px-3 py-2">
              {state === "expanded" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">AI Engine</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700 text-xs border-green-200">
                      Active
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Predictions</span>
                    <span className="text-xs font-medium">94% Accuracy</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Automations</span>
                    <span className="text-xs font-medium">12 Running</span>
                  </div>
                  <Button size="sm" variant="ghost" className="w-full justify-start h-8 px-2 group">
                    <Zap className="h-3 w-3 mr-2 group-hover:text-yellow-500 transition-colors" />
                    <span className="text-xs">View AI Insights</span>
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse delay-75" />
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse delay-150" />
                </div>
              )}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t px-2 py-2">
        {/* Command Palette Trigger */}
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start mb-2 text-muted-foreground group"
        >
          <Command className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
          {state === "expanded" && (
            <>
              <span className="whitespace-nowrap overflow-hidden">
                Command Palette
              </span>
              <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-xs font-medium text-muted-foreground opacity-100">
                <span className="text-xs">⌘</span>K
              </kbd>
            </>
          )}
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start p-2 h-auto group">
              <div className="flex items-center gap-3 w-full">
                <Avatar className="h-8 w-8 ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
                  <AvatarImage src="/avatars/operator.jpg" />
                  <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white text-xs">
                    OP
                  </AvatarFallback>
                </Avatar>
                {state === "expanded" && (
                  <>
                    <div className="flex flex-col items-start flex-1 min-w-0 overflow-hidden">
                      <span className="text-sm font-medium truncate whitespace-nowrap">Operator</span>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">AI Command Center</span>
                    </div>
                    <div className="relative">
                      <Bell className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      {notifications > 0 && (
                        <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                          <span className="text-[8px] text-white font-bold">
                            {notifications > 9 ? "9+" : notifications}
                          </span>
                        </div>
                      )}
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </>
                )}
                {state === "collapsed" && notifications > 0 && (
                  <div className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                )}
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            align="end" 
            className="w-56"
            side="top"
          >
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Bell className="mr-2 h-4 w-4" />
              <span>Notifications</span>
              {notifications > 0 && (
                <Badge variant="secondary" className="ml-auto">
                  {notifications}
                </Badge>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <HelpCircle className="mr-2 h-4 w-4" />
              <span>Help & Support</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
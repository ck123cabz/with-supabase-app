"use client"

import { useState, useEffect } from "react"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { 
  Brain, 
  TrendingUp, 
  Target, 
  Users, 
  BarChart3, 
  Settings, 
  MessageSquare, 
  Plus, 
  Search, 
  Calculator, 
  Calendar, 
  CreditCard, 
  Smile, 
  User,
  Zap,
  Activity,
  DollarSign,
  Eye,
  Edit,
  Download,
  Filter,
  Bell,
  Home,
  Inbox
} from "lucide-react"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  context?: "client" | "operator" | "global"
}

interface CommandItem {
  id: string
  title: string
  description?: string
  icon: React.ComponentType<{ className?: string }>
  shortcut?: string
  category: string
  action: () => void
  keywords: string[]
}

export function CommandPalette({ open, onOpenChange, context = "global" }: CommandPaletteProps) {
  const [searchValue, setSearchValue] = useState("")

  // Define commands based on context
  const getCommands = (): CommandItem[] => {
    const baseCommands: CommandItem[] = [
      {
        id: "search",
        title: "Search",
        description: "Search across the platform",
        icon: Search,
        shortcut: "⌘K",
        category: "Navigation",
        action: () => console.log("Search triggered"),
        keywords: ["search", "find", "look"]
      },
      {
        id: "home",
        title: "Go to Home",
        description: "Navigate to dashboard home",
        icon: Home,
        shortcut: "⌘H",
        category: "Navigation",
        action: () => console.log("Navigate to home"),
        keywords: ["home", "dashboard", "main"]
      }
    ]

    const clientCommands: CommandItem[] = [
      {
        id: "rate-candidate",
        title: "Rate Candidate",
        description: "Rate and provide feedback for a candidate",
        icon: Users,
        category: "Actions",
        action: () => console.log("Rate candidate"),
        keywords: ["rate", "candidate", "feedback", "score"]
      },
      {
        id: "view-phase",
        title: "View Phase Progress",
        description: "Check current phase status and progress",
        icon: Activity,
        category: "Progress",
        action: () => console.log("View phase progress"),
        keywords: ["phase", "progress", "status", "workflow"]
      },
      {
        id: "submit-feedback",
        title: "Submit Feedback",
        description: "Submit candidate evaluation feedback",
        icon: MessageSquare,
        category: "Actions",
        action: () => console.log("Submit feedback"),
        keywords: ["submit", "feedback", "evaluation", "review"]
      }
    ]

    const operatorCommands: CommandItem[] = [
      {
        id: "analyze-campaign",
        title: "Analyze Campaign Performance",
        description: "Get AI-powered campaign analysis",
        icon: Brain,
        category: "AI Intelligence",
        action: () => console.log("Analyze campaign"),
        keywords: ["analyze", "campaign", "performance", "ai", "intelligence"]
      },
      {
        id: "optimize-timing",
        title: "Optimize Campaign Timing",
        description: "AI recommendation for optimal timing",
        icon: Zap,
        category: "AI Intelligence",
        action: () => console.log("Optimize timing"),
        keywords: ["optimize", "timing", "ai", "recommendation"]
      },
      {
        id: "revenue-forecast",
        title: "Generate Revenue Forecast",
        description: "AI-powered revenue prediction",
        icon: TrendingUp,
        category: "Analytics",
        action: () => console.log("Generate forecast"),
        keywords: ["revenue", "forecast", "prediction", "analytics"]
      },
      {
        id: "team-status",
        title: "View Team Status",
        description: "Check team member activity and presence",
        icon: Users,
        category: "Collaboration",
        action: () => console.log("View team status"),
        keywords: ["team", "status", "presence", "activity"]
      },
      {
        id: "create-campaign",
        title: "Create New Campaign",
        description: "Start a new revenue campaign",
        icon: Plus,
        category: "Campaign Management",
        action: () => console.log("Create campaign"),
        keywords: ["create", "new", "campaign", "start"]
      },
      {
        id: "export-data",
        title: "Export Campaign Data",
        description: "Download campaign analytics and reports",
        icon: Download,
        category: "Data",
        action: () => console.log("Export data"),
        keywords: ["export", "download", "data", "report"]
      }
    ]

    const globalCommands: CommandItem[] = [
      {
        id: "settings",
        title: "Open Settings",
        description: "Access platform settings and preferences",
        icon: Settings,
        shortcut: "⌘,",
        category: "System",
        action: () => console.log("Open settings"),
        keywords: ["settings", "preferences", "config"]
      },
      {
        id: "notifications",
        title: "View Notifications",
        description: "Check recent notifications and alerts",
        icon: Bell,
        category: "System",
        action: () => console.log("View notifications"),
        keywords: ["notifications", "alerts", "messages"]
      },
      {
        id: "help",
        title: "Get Help",
        description: "Access help documentation and support",
        icon: Smile,
        category: "Support",
        action: () => console.log("Get help"),
        keywords: ["help", "support", "documentation"]
      }
    ]

    let commands = [...baseCommands, ...globalCommands]

    if (context === "client") {
      commands = [...commands, ...clientCommands]
    } else if (context === "operator") {
      commands = [...commands, ...operatorCommands]
    } else {
      commands = [...commands, ...clientCommands, ...operatorCommands]
    }

    return commands
  }

  const commands = getCommands()

  // Filter commands based on search
  const filteredCommands = commands.filter(command => {
    if (!searchValue) return true
    
    const searchLower = searchValue.toLowerCase()
    return (
      command.title.toLowerCase().includes(searchLower) ||
      command.description?.toLowerCase().includes(searchLower) ||
      command.keywords.some(keyword => keyword.toLowerCase().includes(searchLower))
    )
  })

  // Group commands by category
  const groupedCommands = filteredCommands.reduce((acc, command) => {
    if (!acc[command.category]) {
      acc[command.category] = []
    }
    acc[command.category].push(command)
    return acc
  }, {} as Record<string, CommandItem[]>)

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault()
        onOpenChange(!open)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onOpenChange])

  const handleCommandSelect = (command: CommandItem) => {
    command.action()
    onOpenChange(false)
    setSearchValue("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Universal AI Assistant</DialogTitle>
          <DialogDescription>
            Search for commands, get AI insights, or ask questions. Press ⌘K to open anytime.
          </DialogDescription>
        </DialogHeader>
        
        <Command className="rounded-lg border shadow-md">
          <CommandInput 
            placeholder="Type a command or search..." 
            value={searchValue}
            onValueChange={setSearchValue}
          />
          <CommandList className="max-h-96 overflow-auto">
            <CommandEmpty>
              {searchValue ? "No commands found." : "Start typing to search commands..."}
            </CommandEmpty>
            
            {Object.entries(groupedCommands).map(([category, categoryCommands], index) => (
              <div key={category}>
                {index > 0 && <CommandSeparator />}
                <CommandGroup heading={category}>
                  {categoryCommands.map((command) => (
                    <CommandItem
                      key={command.id}
                      value={command.title}
                      onSelect={() => handleCommandSelect(command)}
                      className="flex items-center gap-3 p-3"
                    >
                      <command.icon className="h-4 w-4 text-gray-500" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{command.title}</span>
                          {command.category === "AI Intelligence" && (
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 text-xs">
                              AI
                            </Badge>
                          )}
                        </div>
                        {command.description && (
                          <p className="text-sm text-gray-500 mt-1">{command.description}</p>
                        )}
                      </div>
                      {command.shortcut && (
                        <CommandShortcut>{command.shortcut}</CommandShortcut>
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </div>
            ))}

            {/* AI Suggestions Section */}
            {!searchValue && (
              <>
                <CommandSeparator />
                <CommandGroup heading="AI Suggestions">
                  <CommandItem onSelect={() => console.log("AI suggestion 1")}>
                    <Brain className="h-4 w-4 mr-2" />
                    <span>Analyze current campaign performance</span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 text-xs ml-auto">
                      AI
                    </Badge>
                  </CommandItem>
                  <CommandItem onSelect={() => console.log("AI suggestion 2")}>
                    <TrendingUp className="h-4 w-4 mr-2" />
                    <span>Generate revenue forecast for next quarter</span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 text-xs ml-auto">
                      AI
                    </Badge>
                  </CommandItem>
                  <CommandItem onSelect={() => console.log("AI suggestion 3")}>
                    <Target className="h-4 w-4 mr-2" />
                    <span>Optimize campaign timing for better conversion</span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 text-xs ml-auto">
                      AI
                    </Badge>
                  </CommandItem>
                </CommandGroup>
              </>
            )}

            {/* Recent Commands */}
            {!searchValue && (
              <>
                <CommandSeparator />
                <CommandGroup heading="Recent Commands">
                  <CommandItem onSelect={() => console.log("Recent command 1")}>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    <span>View campaign analytics</span>
                  </CommandItem>
                  <CommandItem onSelect={() => console.log("Recent command 2")}>
                    <Users className="h-4 w-4 mr-2" />
                    <span>Check team status</span>
                  </CommandItem>
                  <CommandItem onSelect={() => console.log("Recent command 3")}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    <span>Send team message</span>
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}

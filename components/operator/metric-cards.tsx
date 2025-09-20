"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  Users, 
  Brain,
  Zap,
  Award,
  Clock,
  BarChart3
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardData {
  campaigns: {
    total: number
    active: number
    completed: number
    pending: number
  }
  revenue: {
    total: number
    thisMonth: number
    growth: number
  }
  team: {
    online: number
    total: number
    efficiency: number
  }
  ai: {
    insights: number
    automations: number
    predictions: number
  }
}

interface MetricCardsProps {
  data: DashboardData
}

export function MetricCards({ data }: MetricCardsProps) {
  const metrics = [
    {
      title: "Total Revenue",
      value: `$${data.revenue.total.toLocaleString()}`,
      description: "Lifetime platform revenue",
      icon: DollarSign,
      trend: data.revenue.growth,
      trendLabel: `${data.revenue.growth > 0 ? '+' : ''}${data.revenue.growth}% vs last month`,
      color: "text-green-600",
      bgColor: "bg-green-50",
      progress: Math.min((data.revenue.thisMonth / 500000) * 100, 100)
    },
    {
      title: "Active Campaigns",
      value: data.campaigns.active.toString(),
      description: `${data.campaigns.total} total campaigns`,
      icon: Target,
      trend: 12,
      trendLabel: "+12% this quarter",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      progress: (data.campaigns.active / data.campaigns.total) * 100
    },
    {
      title: "Team Efficiency",
      value: `${data.team.efficiency}%`,
      description: `${data.team.online}/${data.team.total} members online`,
      icon: Users,
      trend: 8.5,
      trendLabel: "+8.5% vs last week",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      progress: data.team.efficiency
    },
    {
      title: "AI Insights",
      value: data.ai.insights.toString(),
      description: `${data.ai.automations} automations running`,
      icon: Brain,
      trend: 23,
      trendLabel: "+23% insights generated",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      progress: Math.min((data.ai.insights / 200) * 100, 100)
    }
  ]

  const secondaryMetrics = [
    {
      title: "Monthly Revenue",
      value: `$${data.revenue.thisMonth.toLocaleString()}`,
      icon: BarChart3,
      color: "text-green-500"
    },
    {
      title: "Completed This Month",
      value: data.campaigns.completed.toString(),
      icon: Award,
      color: "text-blue-500"
    },
    {
      title: "Avg. Campaign Time",
      value: "45 days",
      icon: Clock,
      color: "text-purple-500"
    },
    {
      title: "AI Predictions",
      value: data.ai.predictions.toString(),
      icon: Zap,
      color: "text-orange-500"
    }
  ]

  return (
    <div className="space-y-4">
      {/* Primary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <div className={cn("rounded-full p-2", metric.bgColor)}>
                <metric.icon className={cn("h-4 w-4", metric.color)} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="flex items-center space-x-1">
                  {metric.trend > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className={cn(
                    "text-xs font-medium",
                    metric.trend > 0 ? "text-green-600" : "text-red-600"
                  )}>
                    {metric.trend > 0 ? '+' : ''}{metric.trend}%
                  </span>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground mb-3">
                {metric.description}
              </p>
              
              <div className="space-y-2">
                <Progress value={metric.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {metric.trendLabel}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {secondaryMetrics.map((metric, index) => (
          <Card key={index} className="hover:shadow-sm transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-medium">
                    {metric.title}
                  </p>
                  <p className="text-lg font-bold mt-1">{metric.value}</p>
                </div>
                <metric.icon className={cn("h-5 w-5", metric.color)} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats Summary */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-lg">Platform Performance Summary</CardTitle>
          <CardDescription>
            Real-time overview of key performance indicators
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {((data.campaigns.completed / data.campaigns.total) * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                ${Math.round(data.revenue.total / data.campaigns.completed).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Avg Revenue/Campaign</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round(data.campaigns.total / data.team.total)}
              </div>
              <div className="text-sm text-muted-foreground">Campaigns/Recruiter</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(data.ai.insights / data.campaigns.active)}
              </div>
              <div className="text-sm text-muted-foreground">AI Insights/Campaign</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
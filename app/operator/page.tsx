"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { MetricCards } from "@/components/operator/metric-cards"
import { AIInsightsPanel } from "@/components/operator/ai-insights-panel"
import { CampaignTimeline } from "@/components/operator/campaign-timeline"
import { QuickActions } from "@/components/operator/quick-actions"
import { TeamPresence } from "@/components/operator/team-presence"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw, TrendingUp, Users, Zap } from "lucide-react"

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

export default function OperatorDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())
  const supabase = createClient()

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch real-time dashboard metrics from Supabase
      // This would connect to your actual database tables
      const [campaignsResult, revenueResult] = await Promise.all([
        supabase.from('campaigns').select('*'),
        supabase.from('revenue_tracking').select('*')
      ])

      // Mock data for demonstration - replace with real data processing
      const mockData: DashboardData = {
        campaigns: {
          total: 45,
          active: 18,
          completed: 22,
          pending: 5
        },
        revenue: {
          total: 2450000,
          thisMonth: 385000,
          growth: 15.3
        },
        team: {
          online: 8,
          total: 12,
          efficiency: 94.2
        },
        ai: {
          insights: 127,
          automations: 34,
          predictions: 89
        }
      }

      setData(mockData)
      setLastUpdated(new Date())
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()

    // Set up real-time subscriptions for live updates
    const campaignSubscription = supabase
      .channel('campaigns')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'campaigns' },
        () => {
          fetchDashboardData()
        }
      )
      .subscribe()

    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchDashboardData()
    }, 30000)

    return () => {
      campaignSubscription.unsubscribe()
      clearInterval(interval)
    }
  }, [])

  if (loading && !data) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex items-center space-x-2">
          <RefreshCw className="h-6 w-6 animate-spin" />
          <span>Loading AI Command Center...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Command Center
          </h1>
          <p className="text-muted-foreground mt-1">
            Real-time intelligence for revenue optimization
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
            Live
          </Badge>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={fetchDashboardData}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      {data && <MetricCards data={data} />}

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Insights Panel */}
        <div className="lg:col-span-2">
          <AIInsightsPanel />
        </div>

        {/* Quick Actions */}
        <div>
          <QuickActions />
        </div>
      </div>

      {/* Secondary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Campaign Timeline */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Recent Activity
              </CardTitle>
              <CardDescription>
                Latest campaign updates and milestones
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CampaignTimeline />
            </CardContent>
          </Card>
        </div>

        {/* Team Presence */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Team Status
              </CardTitle>
              <CardDescription>
                Real-time team presence and activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TeamPresence />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Performance Tabs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="h-5 w-5 mr-2" />
            Performance Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="revenue" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="revenue">Revenue</TabsTrigger>
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="ai">AI Metrics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="revenue" className="mt-6">
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Revenue analytics chart would go here
              </div>
            </TabsContent>
            
            <TabsContent value="campaigns" className="mt-6">
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Campaign performance metrics would go here
              </div>
            </TabsContent>
            
            <TabsContent value="team" className="mt-6">
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Team productivity analytics would go here
              </div>
            </TabsContent>
            
            <TabsContent value="ai" className="mt-6">
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                AI performance and predictions would go here
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Footer Status */}
      <div className="text-xs text-muted-foreground text-center py-4">
        Last updated: {lastUpdated.toLocaleTimeString()} • 
        Auto-refresh every 30 seconds • 
        Next refresh in {Math.ceil((30000 - (Date.now() - lastUpdated.getTime())) / 1000)}s
      </div>
    </div>
  )
}
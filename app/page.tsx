import { Navigation } from "@/components/navigation";
import { AuthButton } from "@/components/auth-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { 
  Brain, 
  Target, 
  Users, 
  TrendingUp, 
  BarChart3, 
  Zap, 
  CheckCircle, 
  ArrowRight,
  Star,
  Activity,
  MessageSquare
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation context="global" />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center space-y-8 mb-16">
          <div className="space-y-4">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              <Brain className="h-3 w-3 mr-1" />
              AI-Powered Revenue Intelligence
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900">
              Genius Revenue Intelligence Platform
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your hiring process with AI-powered candidate evaluation, 
              intelligent campaign management, and real-time collaboration tools.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/protected">
                <Users className="h-5 w-5 mr-2" />
                Get Started
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="h-5 w-5 text-blue-600" />
                </div>
                <CardTitle>8-Phase Workflow</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Comprehensive candidate evaluation process with AI-guided phases, 
                progress tracking, and intelligent recommendations.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Star className="h-5 w-5 text-green-600" />
                </div>
                <CardTitle>Smart Rating System</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Advanced candidate rating and feedback system with AI-powered 
                insights, comparison tools, and detailed evaluation metrics.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Brain className="h-5 w-5 text-purple-600" />
                </div>
                <CardTitle>AI Intelligence</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Real-time AI analysis, campaign optimization, revenue forecasting, 
                and intelligent recommendations for better decision making.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Activity className="h-5 w-5 text-orange-600" />
                </div>
                <CardTitle>Real-time Collaboration</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Team presence indicators, instant messaging, activity feeds, 
                and collaborative campaign management tools.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-red-600" />
                </div>
                <CardTitle>Command Palette</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Universal AI assistant with ⌘K shortcut, smart search, 
                quick actions, and contextual recommendations.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-indigo-600" />
                </div>
                <CardTitle>Advanced Analytics</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Comprehensive dashboards, revenue tracking, conversion analytics, 
                and performance insights with interactive visualizations.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Platform Overview */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">AI-Powered Platform</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform provides intelligent tools for revenue optimization, 
              candidate evaluation, and campaign management.
            </p>
            
            <div className="mt-12">
              <Card className="border-2 border-blue-200 max-w-md mx-auto">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-2xl">Genius Platform</CardTitle>
                  <CardDescription className="text-base">
                    Comprehensive AI-powered revenue intelligence and candidate evaluation system
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">8-phase workflow system</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">AI-powered insights</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Real-time collaboration</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Command palette</span>
                    </div>
                  </div>
                  <Button className="w-full" asChild>
                    <Link href="/protected">
                      Access Platform
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Authentication Section */}
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Get Started</h2>
          <p className="text-gray-600">
            Sign in to access the platform or explore the demo interfaces
          </p>
          <div className="flex justify-center">
            {hasEnvVars ? <AuthButton /> : (
              <div className="text-center space-y-4">
                <p className="text-sm text-gray-500">
                  Environment variables not configured. Please set up Supabase to enable authentication.
                </p>
                <div className="flex gap-4 justify-center">
                  <Button variant="outline" asChild>
                    <Link href="/protected">View Platform Demo</Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">G</span>
            </div>
            <span className="font-semibold text-gray-900">Genius Revenue Intelligence Platform</span>
          </div>
          <p className="text-gray-500 text-sm">
            Powered by Next.js, Supabase, and AI technology
          </p>
        </div>
      </footer>
    </div>
  );
}

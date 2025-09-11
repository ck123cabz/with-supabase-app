"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { 
  Building, 
  MapPin, 
  Calendar, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  Brain,
  MessageSquare,
  Phone,
  Mail,
  Target,
  Briefcase,
  Activity,
  ChevronRight,
  Star,
  FileText,
  Download
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

import { getClientCampaign, getPhaseDescription, getHealthBadge, phaseLabels } from "@/lib/mockData";

export default function ClientPortalPage() {
  const params = useParams();
  const clientId = params.id as string;
  const campaign = getClientCampaign(clientId);

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Campaign Not Found</h1>
          <p className="text-gray-600">The campaign you're looking for could not be found.</p>
        </div>
      </div>
    );
  }

  const healthBadge = getHealthBadge(campaign.health);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Genius Revenue Intelligence</h1>
                <p className="text-sm text-gray-500">Your Recruitment Campaign Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <MessageSquare className="h-4 w-4 mr-2" />
                Contact Support
              </Button>
              <Button variant="outline" size="sm">
                <Phone className="h-4 w-4 mr-2" />
                Schedule Call
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Welcome back, {campaign.clientName}</h2>
              <p className="text-lg text-gray-600 mt-1">Here's the latest on your {campaign.position} search</p>
            </div>
            <Badge className={healthBadge.className} variant={healthBadge.variant}>
              {healthBadge.text}
            </Badge>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              {campaign.company}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {campaign.location}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Started {campaign.startDate}
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Est. completion {campaign.estimatedCompletion}
            </div>
          </div>
        </div>

        {/* AI Insights Alert */}
        {campaign.aiInsights.length > 0 && (
          <Alert className="mb-8 border-blue-200 bg-blue-50">
            <Brain className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              <strong>AI Insight:</strong> {campaign.aiInsights[0]}
              {campaign.aiInsights.length > 1 && (
                <Button variant="link" className="p-0 h-auto text-blue-700 font-medium ml-2">
                  View All Insights <ChevronRight className="h-3 w-3 ml-1" />
                </Button>
              )}
            </AlertDescription>
          </Alert>
        )}

        {/* Campaign Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Progress Overview */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Campaign Progress
                </CardTitle>
                <CardDescription>
                  Phase {campaign.phase} of 8 - {getPhaseDescription(campaign.phase)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Overall Progress</span>
                    <span className="text-sm text-gray-500">{campaign.progress}%</span>
                  </div>
                  <Progress value={campaign.progress} className="h-3" />
                </div>

                {/* Phase Timeline */}
                <div className="space-y-3">
                  {phaseLabels.map((phase, index) => {
                    const phaseNumber = index + 1;
                    const isCompleted = phaseNumber < campaign.phase;
                    const isCurrent = phaseNumber === campaign.phase;
                    const isUpcoming = phaseNumber > campaign.phase;

                    return (
                      <div key={phaseNumber} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          isCompleted ? 'bg-green-500 text-white' :
                          isCurrent ? 'bg-blue-500 text-white' :
                          'bg-gray-200 text-gray-500'
                        }`}>
                          {isCompleted ? <CheckCircle className="h-4 w-4" /> : phaseNumber}
                        </div>
                        <div className="flex-1">
                          <div className={`text-sm font-medium ${
                            isCompleted ? 'text-green-700' :
                            isCurrent ? 'text-blue-700' :
                            'text-gray-500'
                          }`}>
                            {phase}
                          </div>
                          {isCurrent && (
                            <div className="text-xs text-blue-600 font-medium">Current Phase</div>
                          )}
                        </div>
                        <div>
                          {isCompleted && <CheckCircle className="h-4 w-4 text-green-500" />}
                          {isCurrent && <Clock className="h-4 w-4 text-blue-500" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Next Steps */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  Next Steps
                </CardTitle>
                <CardDescription>Action required from you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <p className="text-sm font-medium text-orange-800 mb-2">
                    {campaign.nextStep}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-orange-600">
                    <Clock className="h-3 w-3" />
                    Response time: {campaign.responseTime}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button className="w-full">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Respond Now
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Discussion
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Campaign Value</CardTitle>
              <Briefcase className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{campaign.value}</div>
              <p className="text-xs text-muted-foreground">Estimated placement fee</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Candidates Submitted</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{campaign.candidatesSubmitted}</div>
              <p className="text-xs text-muted-foreground">Quality profiles delivered</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Interviews Scheduled</CardTitle>
              <Calendar className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{campaign.interviewsScheduled}</div>
              <p className="text-xs text-muted-foreground">Ready for your review</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Response Time</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{campaign.responseTime}</div>
              <p className="text-xs text-muted-foreground">Average response time</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Support */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-500" />
                Recent Activity
              </CardTitle>
              <CardDescription>Latest updates on your campaign</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {campaign.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'submission' ? 'bg-green-500' :
                    activity.type === 'interview' ? 'bg-blue-500' :
                    activity.type === 'message' ? 'bg-purple-500' :
                    'bg-orange-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <p className="text-xs text-gray-500 mb-1">{activity.description}</p>
                    <p className="text-xs text-gray-400">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
              
              <Separator />
              
              <Button variant="outline" className="w-full">
                <FileText className="h-4 w-4 mr-2" />
                View Full Activity Log
              </Button>
            </CardContent>
          </Card>

          {/* Support & Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-green-500" />
                Support & Resources
              </CardTitle>
              <CardDescription>Get help and stay informed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback>AM</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Alice Miller</p>
                    <p className="text-xs text-gray-500">Your dedicated recruiter</p>
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline">
                      <Mail className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Phone className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message Your Recruiter
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Check-in Call
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="h-4 w-4 mr-2" />
                  Download Campaign Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Star className="h-4 w-4 mr-2" />
                  Provide Feedback
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Genius Revenue Intelligence</p>
                <p className="text-xs text-gray-500">AI-powered recruitment platform</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              Need help? Contact support@geniusrevenue.ai
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
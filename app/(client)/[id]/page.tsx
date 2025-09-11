"use client"

import * as React from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { ArrowLeft, ExternalLink, HelpCircle, Settings } from "lucide-react"
import { PhaseManager } from "@/components/client-phases/phase-manager"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

interface ClientPortalPageProps {
  params: {
    id: string;
  };
}

export default function ClientPortalPage({ params }: ClientPortalPageProps) {
  const { id } = params
  const searchParams = useSearchParams()
  // const router = useRouter() // For future navigation features
  const phaseParam = searchParams.get('phase')
  
  // Removed unused function
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation */}
        <div className="mb-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink 
                  href="/(client)"
                  className="flex items-center gap-2 hover:text-blue-600"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Dashboard
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Campaign {id.toUpperCase()}</BreadcrumbPage>
              </BreadcrumbItem>
              {phaseParam && (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Phase {phaseParam}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              )}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Your Recruitment Journey
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">
                Track your campaign progress through our AI-powered 8-phase process
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">Campaign ID</p>
                <div className="flex items-center gap-2">
                  <p className="font-mono text-sm font-medium text-gray-900 dark:text-white">
                    {id.toUpperCase()}
                  </p>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                    Active
                  </Badge>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <HelpCircle className="w-4 h-4" />
                  Help
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Phase Manager Component */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <PhaseManager campaignId={id} />
        </Card>
      </div>
    </div>
  );
}
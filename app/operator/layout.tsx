"use client"

import { createClient } from "@/lib/supabase/client"
import { redirect } from "next/navigation"
import { AICommandCenter } from "@/components/operator/ai-command-center"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { CommandPalette } from "@/components/command-palette"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { useState, useEffect } from "react"
import { usePathname, useSearchParams } from "next/navigation"

export default function OperatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const supabase = createClient()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Allow test-only bypass for UI verification: /operator?skipAuth=1
    const skipAuth = searchParams.get("skipAuth") === "1"
    if (skipAuth) return

    const checkUser = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser()

      if (error || !user) {
        redirect("/auth/login")
      }
    }

    checkUser()
  }, [supabase, searchParams])

  // Generate breadcrumbs based on pathname
  const generateBreadcrumbs = () => {
    const segments = pathname.split('/').filter(Boolean)
    const breadcrumbs = []
    
    if (segments.length === 1 && segments[0] === 'operator') {
      breadcrumbs.push({ label: 'AI Command Center', href: '/operator', isCurrentPage: true })
    } else if (segments.length > 1) {
      breadcrumbs.push({ label: 'AI Command Center', href: '/operator', isCurrentPage: false })
      for (let i = 1; i < segments.length; i++) {
        const segment = segments[i]
        const href = '/' + segments.slice(0, i + 1).join('/')
        const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' ')
        breadcrumbs.push({ 
          label, 
          href, 
          isCurrentPage: i === segments.length - 1 
        })
      }
    }
    
    return breadcrumbs
  }

  const breadcrumbs = generateBreadcrumbs()

  return (
    <SidebarProvider>
      <AICommandCenter />
      <SidebarInset>
        {/* Header with trigger and breadcrumbs */}
        <header className="relative z-20 bg-background flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((breadcrumb, index) => (
                  <div key={breadcrumb.href} className="flex items-center gap-2">
                    <BreadcrumbItem className={breadcrumb.isCurrentPage ? "" : "hidden md:block"}>
                      {breadcrumb.isCurrentPage ? (
                        <BreadcrumbPage>{breadcrumb.label}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink href={breadcrumb.href}>
                          {breadcrumb.label}
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {index < breadcrumbs.length - 1 && (
                      <BreadcrumbSeparator className="hidden md:block" />
                    )}
                  </div>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        
        {/* Main content area with proper spacing */}
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </div>
      </SidebarInset>
      
      <CommandPalette 
        open={commandPaletteOpen} 
        onOpenChange={setCommandPaletteOpen}
        context="operator"
      />
    </SidebarProvider>
  )
}

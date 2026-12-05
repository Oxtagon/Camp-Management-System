'use client'

import type { CSSProperties, ReactNode } from 'react'
import { DashboardSidebar } from './components/capitalio/sidebar'
import { DashboardTopbar } from './components/capitalio/topbar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'
import './dashboard.css'

type DashboardLayoutProps = {
  children: ReactNode
  sidebar?: ReactNode | null
  topbar?: ReactNode
  className?: string
  surfaceClassName?: string
}

export default function DashboardLayout({
  children,
  sidebar,
  topbar,
  className,
  surfaceClassName = 'bg-background',
}: DashboardLayoutProps) {
  const hasSidebar = sidebar !== null

  return (
    <SidebarProvider
      defaultOpen
      className={cn('capitalio-dashboard h-svh overflow-hidden no-scrollbar', className)}
      style={
        {
          '--sidebar-width': '15.625rem',
        } as CSSProperties
      }
    >
      {hasSidebar ? (sidebar ?? <DashboardSidebar />) : null}

      <main className={cn('flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden p-0.5', hasSidebar && 'pl-0')}>
        <div className={cn('flex min-h-0 min-w-0 flex-1 flex-col shadow-custom', surfaceClassName)}>
          {topbar ?? <DashboardTopbar />}
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </div>
      </main>
    </SidebarProvider>
  )
}

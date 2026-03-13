import type { ReactNode } from 'react'
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '@/constants'

interface PageLayoutProps {
  children: ReactNode
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside
        className="fixed inset-y-0 left-0 bg-white border-r border-gray-200"
        style={{ width: SIDEBAR_WIDTH }}
      >
        <div className="flex items-center px-6 border-b border-gray-200" style={{ height: HEADER_HEIGHT }}>
          <span className="text-lg font-semibold text-gray-900">RideNow Admin</span>
        </div>
      </aside>

      <div className="flex-1 flex flex-col" style={{ marginLeft: SIDEBAR_WIDTH }}>
        <header
          className="fixed top-0 right-0 bg-white border-b border-gray-200 z-10"
          style={{ left: SIDEBAR_WIDTH, height: HEADER_HEIGHT }}
        />

        <main className="flex-1 p-6" style={{ marginTop: HEADER_HEIGHT }}>
          {children}
        </main>
      </div>
    </div>
  )
}

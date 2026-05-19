import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import { getSession } from '@/app/actions/auth'

export const metadata: Metadata = {
  title: 'Dashboard - SIAKAD UNIPAS',
  description: 'Sistem Informasi Akademik Universitas Pasifik Morotai',
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()
  
  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50/50 flex">
      <Sidebar session={session} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header session={session} />
        <main className="flex-1 p-6 md:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

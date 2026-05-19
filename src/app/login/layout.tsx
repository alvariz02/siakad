import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login - SIAKAD UNIPAS',
  description: 'Sistem Informasi Akademik Universitas Pasifik Morotai',
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {children}
    </div>
  )
}

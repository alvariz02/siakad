'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  FileText, 
  BookOpen, 
  GraduationCap, 
  CreditCard,
  Users,
  Settings,
  Calendar,
  Archive,
  BookMarked
} from 'lucide-react'

// Mock role for UI display
const MOCK_ROLE = 'mahasiswa' // Can be 'mahasiswa', 'dosen', 'staf_prodi', 'staf_keuangan', 'staf_akademik', 'admin'

const roleColors: Record<string, string> = {
  mahasiswa: 'bg-emerald-700',
  dosen: 'bg-blue-700',
  staf_prodi: 'bg-orange-700',
  staf_keuangan: 'bg-purple-700',
  staf_akademik: 'bg-teal-700',
  admin: 'bg-slate-900'
}

type NavItem = {
  title: string
  href: string
  icon: React.ElementType
}

const navItemsByRole: Record<string, NavItem[]> = {
  mahasiswa: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Slip Keuangan', href: '/slip-keuangan', icon: CreditCard },
    { title: 'KRS', href: '/krs', icon: BookOpen },
    { title: 'KHS', href: '/khs', icon: FileText },
    { title: 'Slip Akademik', href: '/slip-akademik', icon: BookMarked },
  ],
  dosen: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Kelas Ajar', href: '/kelas', icon: BookOpen },
    { title: 'Bimbingan PA', href: '/bimbingan', icon: Users },
  ],
  staf_prodi: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Mata Kuliah', href: '/prodi/mata-kuliah', icon: BookMarked },
    { title: 'Kelas Perkuliahan', href: '/prodi/kelas', icon: BookOpen },
    { title: 'Validasi KRS', href: '/prodi/krs', icon: FileText },
    { title: 'Generate KHS', href: '/prodi/khs', icon: GraduationCap },
    { title: 'Jadwal Kontrak', href: '/prodi/jadwal', icon: Calendar },
  ],
  staf_keuangan: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Terbit Slip', href: '/keuangan/slip', icon: CreditCard },
    { title: 'Jadwal Keuangan', href: '/keuangan/jadwal', icon: Calendar },
  ],
  staf_akademik: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Terbit Slip', href: '/akademik/slip-akademik', icon: BookMarked },
    { title: 'Arsip KRS', href: '/akademik/arsip-krs', icon: Archive },
    { title: 'Jadwal Akademik', href: '/akademik/jadwal', icon: Calendar },
  ],
  admin: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Pengguna', href: '/admin/pengguna', icon: Users },
    { title: 'Prodi & Fakultas', href: '/admin/prodi-fakultas', icon: BookOpen },
    { title: 'Jabatan', href: '/admin/jabatan', icon: Settings },
  ]
}

export function Sidebar({ session }: { session: any }) {
  const pathname = usePathname()
  const currentRole = session?.peran || 'mahasiswa'
  const items = navItemsByRole[currentRole] || []
  const sidebarColor = roleColors[currentRole] || 'bg-slate-900'

  return (
    <aside className={cn("hidden md:flex flex-col w-64 text-white shadow-xl transition-colors duration-300", sidebarColor)}>
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <GraduationCap className="h-8 w-8 text-white" />
        <div>
          <h2 className="font-bold text-lg tracking-tight">SIAKAD</h2>
          <p className="text-xs text-white/70 uppercase tracking-wider font-medium">UNIPAS Morotai</p>
        </div>
      </div>
      
      <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        <div className="mb-4 px-3 text-xs font-semibold text-white/50 uppercase tracking-wider">
          Menu Utama ({currentRole.replace('_', ' ')})
        </div>
        {items.map((item) => {
          const isActive = pathname.startsWith(item.href) && (item.href === '/dashboard' ? pathname === '/dashboard' : true)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-white/15 text-white shadow-sm" 
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-white/70")} />
              {item.title}
            </Link>
          )
        })}
      </div>
      
      <div className="p-4 border-t border-white/10 text-xs text-center text-white/50">
        &copy; {new Date().getFullYear()} UNIPAS
      </div>
    </aside>
  )
}

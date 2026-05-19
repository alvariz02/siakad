import { getSession } from '@/app/actions/auth'
import { redirect } from 'next/navigation'
import { MahasiswaDashboard } from '@/components/dashboard/mahasiswa-dashboard'
import { DosenDashboard } from '@/components/dashboard/dosen-dashboard'
import { StafProdiDashboard } from '@/components/dashboard/staf-prodi-dashboard'
import { StafKeuanganDashboard } from '@/components/dashboard/staf-keuangan-dashboard'
import { StafAkademikDashboard } from '@/components/dashboard/staf-akademik-dashboard'
import { AdminDashboard } from '@/components/dashboard/admin-dashboard'
import { GenericDashboard } from '@/components/dashboard/generic-dashboard'

export default async function DashboardRootPage() {
  const session = await getSession()
  
  if (!session) {
    redirect('/login')
  }

  const role = session.peran

  switch (role) {
    case 'mahasiswa':
      return <MahasiswaDashboard />
    case 'dosen':
      return <DosenDashboard />
    case 'staf_prodi':
      return <StafProdiDashboard />
    case 'staf_keuangan':
      return <StafKeuanganDashboard />
    case 'staf_akademik':
      return <StafAkademikDashboard />
    case 'admin':
      return <AdminDashboard />
    default:
      return <GenericDashboard role={role} />
  }
}


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'

export function GenericDashboard({ role }: { role: string }) {
  const roleName = role.replace('_', ' ').toUpperCase()
  
  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard {roleName}</h1>
        <p className="text-slate-500">Selamat datang di Sistem Informasi Akademik UNIPAS</p>
      </div>

      <Card className="shadow-sm border-dashed">
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <div className="bg-slate-100 p-4 rounded-full mb-4">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-900">Login Berhasil</h3>
          <p className="text-sm text-slate-500 mt-2 max-w-md">
            Anda berhasil masuk sebagai <strong>{roleName}</strong>. Modul dashboard khusus untuk peran Anda sedang dalam tahap pengembangan.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

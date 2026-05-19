import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Settings, Users2, Landmark, ShieldAlert, KeyRound, CalendarDays } from 'lucide-react'
import Link from 'next/link'

export function AdminDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Administrator</h1>
        <p className="text-slate-500">Pusat kontrol & konfigurasi utama SIAKAD UNIPAS</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-red-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Pengguna</CardTitle>
            <Users2 className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">1,204</div>
            <p className="text-xs text-slate-500 mt-1">Akun aktif terdaftar</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-indigo-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Fakultas / Prodi</CardTitle>
            <Landmark className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">5 / 12</div>
            <p className="text-xs text-slate-500 mt-1">Unit akademik aktif</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Tahun Akademik</CardTitle>
            <CalendarDays className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-slate-900">2023/2024 Genap</div>
            <p className="text-xs text-slate-500 mt-1">Semester aktif berjalan</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Keamanan Sistem</CardTitle>
            <ShieldAlert className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-slate-900 text-emerald-600">OPTIMAL</div>
            <p className="text-xs text-slate-500 mt-1">Semua layanan berjalan lancar</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Pusat Konfigurasi Admin</CardTitle>
            <CardDescription>Pintasan cepat manajemen SIAKAD</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/admin/pengguna">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <KeyRound className="h-7 w-7 text-red-600 mb-2.5" />
                  <span className="text-sm font-semibold text-slate-800">Manajemen Akun</span>
                  <p className="text-xs text-slate-500 mt-1">Tambah & reset password</p>
                </div>
              </Link>
              <Link href="/admin/tahun-akademik">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <CalendarDays className="h-7 w-7 text-emerald-600 mb-2.5" />
                  <span className="text-sm font-semibold text-slate-800">Tahun Akademik</span>
                  <p className="text-xs text-slate-500 mt-1">Ganti/buka semester aktif</p>
                </div>
              </Link>
              <Link href="/admin/prodi-fakultas">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <Landmark className="h-7 w-7 text-indigo-600 mb-2.5" />
                  <span className="text-sm font-semibold text-slate-800">Struktur Kampus</span>
                  <p className="text-xs text-slate-500 mt-1">Fakultas & program studi</p>
                </div>
              </Link>
              <Link href="/admin/jabatan">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <Settings className="h-7 w-7 text-purple-600 mb-2.5" />
                  <span className="text-sm font-semibold text-slate-800">Jabatan Struktural</span>
                  <p className="text-xs text-slate-500 mt-1">Dekan & Kepala Prodi</p>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Log Aktivitas Sistem</CardTitle>
            <CardDescription>Pemantauan aktivitas real-time administrator</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-600">Reset Password user `mahasiswa123`</span>
                <span className="text-slate-400 font-mono">Baru saja</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-600">Pengangkatan Dekan Fakultas Ilmu Komputer baru</span>
                <span className="text-slate-400 font-mono">1 jam yang lalu</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-600">Semester 2023/2024 Genap berhasil diaktifkan</span>
                <span className="text-slate-400 font-mono">1 hari yang lalu</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

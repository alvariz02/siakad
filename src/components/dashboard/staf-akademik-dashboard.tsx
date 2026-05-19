import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileBadge, Archive, CalendarDays, ClipboardCheck, Users, HelpCircle } from 'lucide-react'
import Link from 'next/link'

export function StafAkademikDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Staf Akademik (BAAK)</h1>
        <p className="text-slate-500">Ringkasan administrasi berkas KRS fisik & slip akademik mahasiswa</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Arsip KRS Baru</CardTitle>
            <Archive className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">8</div>
            <p className="text-xs text-slate-500 mt-1">Berkas fisik diterima hari ini</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Slip Akademik Terbit</CardTitle>
            <FileBadge className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">142</div>
            <p className="text-xs text-slate-500 mt-1">Slip aktif diterbitkan</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Penyerahan Berkas</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">45%</div>
            <p className="text-xs text-slate-500 mt-1">Dari total KRS disetujui Kaprodi</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Jadwal BAAK</CardTitle>
            <CalendarDays className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-slate-900 text-emerald-600">BUKA</div>
            <p className="text-xs text-slate-500 mt-1">Penerimaan KRS Fisik Aktif</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Aksi Cepat BAAK</CardTitle>
            <CardDescription>Pintasan jalan untuk operasional cepat staf akademik</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <Link href="/akademik/arsip-krs">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <Archive className="h-6 w-6 text-orange-600 mb-2" />
                  <span className="text-xs font-semibold text-slate-800">Arsip KRS</span>
                </div>
              </Link>
              <Link href="/akademik/slip-akademik">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <FileBadge className="h-6 w-6 text-emerald-600 mb-2" />
                  <span className="text-xs font-semibold text-slate-800">Slip Akademik</span>
                </div>
              </Link>
              <Link href="/akademik/jadwal">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <CalendarDays className="h-6 w-6 text-purple-600 mb-2" />
                  <span className="text-xs font-semibold text-slate-800">Jadwal BAAK</span>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Alur Kerja BAAK</CardTitle>
            <CardDescription>Prosedur penyerahan berkas & verifikasi akademik</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-slate-600">
            <p>
              1. Mahasiswa mengumpulkan cetakan KRS fisik yang sudah ditandatangani Dosen PA & Kaprodi ke loket BAAK.
            </p>
            <p>
              2. Staf BAAK memeriksa keaslian tanda tangan fisik tersebut.
            </p>
            <p>
              3. Melalui menu <strong>Arsip KRS</strong>, klik tombol <strong>Terima Berkas</strong> untuk mengarsipkan data secara sistem & menerbitkan <strong>Slip Akademik</strong> resmi.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

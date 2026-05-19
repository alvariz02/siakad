import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, BookOpen, GraduationCap, Clock } from 'lucide-react'

export function MahasiswaDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Mahasiswa</h1>
        <p className="text-slate-500">Ringkasan aktivitas akademik Anda</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">IPK Saat Ini</CardTitle>
            <GraduationCap className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">3.85</div>
            <p className="text-xs text-slate-500 mt-1">Sangat Memuaskan</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total SKS</CardTitle>
            <BookOpen className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">110</div>
            <p className="text-xs text-slate-500 mt-1">Dari total 144 SKS</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Status KRS</CardTitle>
            <FileText className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Disetujui PA</div>
            <p className="text-xs text-slate-500 mt-1">Menunggu validasi Kaprodi</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Semester Aktif</CardTitle>
            <Clock className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Semester 6</div>
            <p className="text-xs text-slate-500 mt-1">T.A 2023/2024 Genap</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Pengumuman Akademik</CardTitle>
            <CardDescription>Informasi terbaru dari bagian akademik</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-col gap-1 border-b pb-4 last:border-0 last:pb-0">
                <span className="text-xs font-semibold text-blue-600">12 Mei 2024</span>
                <h4 className="text-sm font-medium text-slate-900">Jadwal Pengisian KRS Semester Genap</h4>
                <p className="text-sm text-slate-500">Pengisian KRS dimulai tanggal 15 Mei hingga 25 Mei 2024. Pastikan Anda telah melunasi administrasi.</p>
              </div>
              <div className="flex flex-col gap-1 border-b pb-4 last:border-0 last:pb-0">
                <span className="text-xs font-semibold text-blue-600">08 Mei 2024</span>
                <h4 className="text-sm font-medium text-slate-900">Pembayaran SPP/UKT</h4>
                <p className="text-sm text-slate-500">Meskipun ditanggung Pemda, slip keuangan tetap harus diterbitkan melalui menu Slip Keuangan.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Mata Kuliah Semester Ini</CardTitle>
            <CardDescription>Daftar mata kuliah yang Anda kontrak</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { kode: 'TI301', nama: 'Pemrograman Web Lanjut', sks: 3, status: 'B' },
                { kode: 'TI302', nama: 'Basis Data Terdistribusi', sks: 3, status: 'B' },
                { kode: 'TI303', nama: 'Rekayasa Perangkat Lunak', sks: 3, status: 'B' },
                { kode: 'TI304', nama: 'Kecerdasan Buatan', sks: 3, status: 'B' },
              ].map((mk) => (
                <div key={mk.kode} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                  <div>
                    <h4 className="text-sm font-medium text-slate-900">{mk.nama}</h4>
                    <span className="text-xs text-slate-500">{mk.kode}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                      {mk.sks} SKS
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

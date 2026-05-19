import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, BookOpen, Clock, FileCheck } from 'lucide-react'

export function DosenDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Dosen</h1>
        <p className="text-slate-500">Ringkasan aktivitas akademik dan perkuliahan Anda</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Kelas Ajar</CardTitle>
            <BookOpen className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">4</div>
            <p className="text-xs text-slate-500 mt-1">Kelas aktif semester ini</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Mhs Bimbingan</CardTitle>
            <Users className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">24</div>
            <p className="text-xs text-slate-500 mt-1">Total mahasiswa PA</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">KRS Menunggu</CardTitle>
            <FileCheck className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">5</div>
            <p className="text-xs text-slate-500 mt-1">Perlu disetujui</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Jadwal Hari Ini</CardTitle>
            <Clock className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">2</div>
            <p className="text-xs text-slate-500 mt-1">Sesi perkuliahan</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Jadwal Mengajar Terdekat</CardTitle>
            <CardDescription>Jadwal perkuliahan Anda 7 hari ke depan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { mk: 'Pemrograman Web Lanjut', ruangan: 'Lab Komputer 1', hari: 'Senin', jam: '08:00 - 10:30' },
                { mk: 'Basis Data Terdistribusi', ruangan: 'Ruang 102', hari: 'Selasa', jam: '10:00 - 12:30' },
                { mk: 'Kecerdasan Buatan', ruangan: 'Ruang 201', hari: 'Rabu', jam: '13:00 - 15:30' },
              ].map((j, i) => (
                <div key={i} className="flex justify-between items-start border-b pb-3 last:border-0 last:pb-0">
                  <div>
                    <h4 className="text-sm font-medium text-slate-900">{j.mk}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{j.ruangan}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                      {j.hari}
                    </span>
                    <p className="text-xs text-slate-500 mt-1">{j.jam}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Mahasiswa Bimbingan PA</CardTitle>
            <CardDescription>Status pengajuan KRS mahasiswa PA Anda</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { npm: '2021001', nama: 'Ahmad Mahasiswa', status: 'Menunggu Persetujuan' },
                { npm: '2021002', nama: 'Sari Mahasiswi', status: 'Disetujui' },
                { npm: '2021003', nama: 'Budi Santoso', status: 'Belum Mengajukan' },
              ].map((mhs, i) => (
                <div key={i} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600">
                      {mhs.nama.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 leading-none">{mhs.nama}</h4>
                      <span className="text-xs text-slate-500">{mhs.npm}</span>
                    </div>
                  </div>
                  <div>
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium 
                      ${mhs.status === 'Disetujui' ? 'bg-emerald-100 text-emerald-700' : 
                        mhs.status === 'Menunggu Persetujuan' ? 'bg-orange-100 text-orange-700' : 
                        'bg-slate-100 text-slate-600'}`}>
                      {mhs.status}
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

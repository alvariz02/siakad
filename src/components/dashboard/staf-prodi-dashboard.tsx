import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, BookOpen, GraduationCap, CalendarCheck, FileText } from 'lucide-react'

export function StafProdiDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Staf Prodi</h1>
        <p className="text-slate-500">Ringkasan aktivitas administrasi program studi</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Mahasiswa</CardTitle>
            <Users className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">342</div>
            <p className="text-xs text-slate-500 mt-1">Mahasiswa aktif Prodi TI</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Mata Kuliah</CardTitle>
            <BookOpen className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">48</div>
            <p className="text-xs text-slate-500 mt-1">Di kurikulum aktif</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Validasi KHS</CardTitle>
            <GraduationCap className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">120</div>
            <p className="text-xs text-slate-500 mt-1">Belum dicetak semester ini</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Jadwal Kontrak KRS</CardTitle>
            <CalendarCheck className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-slate-900 text-emerald-600">DIBUKA</div>
            <p className="text-xs text-slate-500 mt-1">Hingga 20 Feb 2024</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
            <CardDescription>Pintasan untuk tugas-tugas administratif rutin</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center">
                <Users className="h-6 w-6 text-orange-600 mb-2" />
                <span className="text-sm font-medium text-slate-800">Plotting PA</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center">
                <BookOpen className="h-6 w-6 text-emerald-600 mb-2" />
                <span className="text-sm font-medium text-slate-800">Jadwal Kelas</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center">
                <FileText className="h-6 w-6 text-blue-600 mb-2" />
                <span className="text-sm font-medium text-slate-800">Validasi KRS</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center">
                <GraduationCap className="h-6 w-6 text-purple-600 mb-2" />
                <span className="text-sm font-medium text-slate-800">Cetak KHS</span>
              </div>
            </div>
          </CardContent>
        </Card>
        


        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Status Pengisian KRS Program Studi</CardTitle>
            <CardDescription>Progres mahasiswa aktif Prodi TI semester ini</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6 pt-2">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium text-slate-700">Sudah Mengajukan KRS</span>
                  <span className="text-sm font-bold text-slate-900">210 <span className="text-xs text-slate-500 font-normal">/ 342</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: '61%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium text-slate-700">KRS Telah Divalidasi Kaprodi</span>
                  <span className="text-sm font-bold text-slate-900">145 <span className="text-xs text-slate-500 font-normal">/ 210</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '69%' }}></div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-md border border-orange-200 bg-orange-50">
                <h4 className="text-sm font-semibold text-orange-800">Perhatian:</h4>
                <p className="text-xs text-orange-700 mt-1">Terdapat 65 mahasiswa yang KRS-nya belum disetujui Kaprodi. Batas waktu penutupan kontrak KRS adalah 2 hari lagi.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

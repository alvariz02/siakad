import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Landmark, Receipt, CalendarClock, ShieldCheck, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'

export function StafKeuanganDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Staf Keuangan</h1>
        <p className="text-slate-500">Ringkasan administrasi pembayaran & slip keuangan mahasiswa</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-amber-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Permintaan Slip Baru</CardTitle>
            <Receipt className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">12</div>
            <p className="text-xs text-slate-500 mt-1">Perlu diverifikasi & diterbitkan</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Slip Aktif</CardTitle>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">289</div>
            <p className="text-xs text-slate-500 mt-1">Telah diterbitkan semester ini</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Realisasi Pembayaran</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">84.5%</div>
            <p className="text-xs text-slate-500 mt-1">Mahasiswa terdaftar lunas</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Jadwal Keuangan</CardTitle>
            <CalendarClock className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-slate-900 text-emerald-600">AKTIF</div>
            <p className="text-xs text-slate-500 mt-1">Masa penerbitan slip terbuka</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Aksi Cepat Keuangan</CardTitle>
            <CardDescription>Pintasan jalan untuk operasional cepat staf keuangan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/keuangan/slip">
                <div className="flex flex-col items-center justify-center p-6 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <Receipt className="h-8 w-8 text-amber-600 mb-3" />
                  <span className="text-sm font-semibold text-slate-800">Verifikasi Slip</span>
                  <p className="text-xs text-slate-500 mt-1">Proses penerbitan kode unik</p>
                </div>
              </Link>
              <Link href="/keuangan/jadwal">
                <div className="flex flex-col items-center justify-center p-6 border rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-center h-full">
                  <CalendarClock className="h-8 w-8 text-purple-600 mb-3" />
                  <span className="text-sm font-semibold text-slate-800">Pengaturan Jadwal</span>
                  <p className="text-xs text-slate-500 mt-1">Buka / tutup loket slip</p>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Informasi Layanan</CardTitle>
            <CardDescription>Panduan verifikasi pembayaran mahasiswa</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-600">
            <div className="p-3.5 bg-amber-50 rounded-lg border border-amber-100 text-amber-900 text-xs">
              <span className="font-semibold block mb-1">💡 Tips Verifikasi Cepat:</span>
              Selalu cocokkan bukti transfer bank mahasiswa sebelum menekan tombol <strong>Terbitkan Slip</strong> untuk menghasilkan kode unik KRS.
            </div>
            <p>
              Mahasiswa yang status slipnya <strong>aktif</strong> dapat langsung melanjutkan pengisian KRS secara mandiri di akun SIAKAD masing-masing.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

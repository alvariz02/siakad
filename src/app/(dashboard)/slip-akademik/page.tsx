'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Download, BookMarked } from 'lucide-react'

// Mock Data
const MOCK_SLIP_AKADEMIK = [
  { id: 1, tahun_akademik: '2023/2024 Genap', tgl_diterbitkan: '2024-02-15', status: 'aktif', nomor_slip: 'AKD-2024-001' },
  { id: 2, tahun_akademik: '2023/2024 Ganjil', tgl_diterbitkan: '2023-08-20', status: 'digunakan', nomor_slip: 'AKD-2023-089' },
]

export default function SlipAkademikPage() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Slip Akademik</h1>
          <p className="text-slate-500">Arsip dokumen slip akademik yang telah diterbitkan</p>
        </div>
      </div>

      <div className="grid gap-6">
        <Card className="shadow-sm print:hidden">
          <CardHeader>
            <CardTitle>Riwayat Slip Akademik</CardTitle>
            <CardDescription>Slip ini otomatis diterbitkan oleh Staf Akademik setelah Anda menyerahkan fotokopi KRS</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>Nomor Slip</TableHead>
                    <TableHead>Tahun Akademik</TableHead>
                    <TableHead>Tanggal Diterbitkan</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_SLIP_AKADEMIK.map((slip) => (
                    <TableRow key={slip.id}>
                      <TableCell className="font-medium text-slate-900">{slip.nomor_slip}</TableCell>
                      <TableCell>{slip.tahun_akademik}</TableCell>
                      <TableCell>{new Date(slip.tgl_diterbitkan).toLocaleDateString('id-ID')}</TableCell>
                      <TableCell>
                        {slip.status === 'aktif' ? (
                          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                            Aktif
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/10">
                            Digunakan
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button onClick={handlePrint} variant="outline" size="sm">
                          <Download className="mr-2 h-4 w-4" /> Unduh
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Print template for Slip Akademik */}
        <div className="hidden print:block max-w-2xl mx-auto border-2 border-black p-8">
          <div className="text-center mb-6 border-b-2 border-black pb-4">
            <h1 className="text-xl font-bold uppercase">Universitas Pasifik Morotai</h1>
            <h2 className="text-lg font-semibold uppercase">Bagian Akademik</h2>
            <p className="text-sm">Jln. Kampus UNIPAS, Daruba, Kab. Pulau Morotai</p>
          </div>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold underline">SLIP AKADEMIK</h3>
            <p className="font-medium mt-1">No: AKD-2024-001</p>
          </div>
          <div className="space-y-4 mb-8">
            <p>Menerangkan dengan sesungguhnya bahwa mahasiswa di bawah ini:</p>
            <table className="w-full">
              <tbody>
                <tr>
                  <td className="w-40 font-semibold pb-2">Nama</td>
                  <td className="pb-2">: Ahmad Mahasiswa</td>
                </tr>
                <tr>
                  <td className="font-semibold pb-2">NPM</td>
                  <td className="pb-2">: 2021001</td>
                </tr>
                <tr>
                  <td className="font-semibold pb-2">Fakultas / Prodi</td>
                  <td className="pb-2">: Teknik / Teknik Informatika</td>
                </tr>
                <tr>
                  <td className="font-semibold pb-2">Semester</td>
                  <td className="pb-2">: Genap 2023/2024</td>
                </tr>
              </tbody>
            </table>
            <p className="text-justify mt-4">
              Telah menyerahkan salinan/fotokopi Kartu Rencana Studi (KRS) yang telah ditandatangani oleh Dosen Penasehat Akademik (PA) dan Ketua Program Studi, serta memenuhi seluruh persyaratan administrasi akademik. Dengan demikian, mahasiswa tersebut <strong>SAH</strong> terdaftar sebagai mahasiswa aktif pada semester yang bersangkutan.
            </p>
          </div>
          <div className="flex justify-end mt-12 text-sm">
            <div className="text-center">
              <p className="mb-24">Morotai, 15 Februari 2024<br/>Petugas Akademik</p>
              <p className="font-bold underline">Andi Akademik</p>
              <p>NIP. 198001012005011002</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

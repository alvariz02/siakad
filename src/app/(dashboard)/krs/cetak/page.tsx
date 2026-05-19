'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Printer, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const MOCK_KRS = [
  { kode: 'TI301', nama: 'Pemrograman Web Lanjut', sks: 3, semester: 6, kelas: 'A' },
  { kode: 'TI302', nama: 'Basis Data Terdistribusi', sks: 3, semester: 6, kelas: 'B' },
  { kode: 'TI303', nama: 'Rekayasa Perangkat Lunak', sks: 3, semester: 6, kelas: 'A' },
  { kode: 'TI304', nama: 'Kecerdasan Buatan', sks: 3, semester: 6, kelas: 'A' },
]

export default function CetakKrsPage() {
  const totalSks = MOCK_KRS.reduce((acc, curr) => acc + curr.sks, 0)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center print:hidden">
        <Link
          href="/krs"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium px-3 py-1.5 h-8 transition-all"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke KRS
        </Link>
        <Button onClick={() => window.print()} className="bg-blue-600 hover:bg-blue-700">
          <Printer className="mr-2 h-4 w-4" /> Cetak PDF
        </Button>
      </div>

      <Card className="shadow-none border-none print:shadow-none print:border-none">
        <CardContent className="p-0">
          {/* KOP SURAT */}
          <div className="text-center mb-8 border-b-2 border-black pb-4">
            <h1 className="text-2xl font-bold uppercase tracking-wider">Universitas Pasifik Morotai</h1>
            <h2 className="text-lg font-semibold uppercase">Kartu Rencana Studi (KRS)</h2>
            <p className="text-sm mt-1">Semester Genap - Tahun Akademik 2023/2024</p>
          </div>

          {/* INFO MAHASISWA */}
          <div className="grid grid-cols-2 gap-8 mb-6 text-sm">
            <div className="space-y-2">
              <div className="grid grid-cols-3">
                <span className="font-semibold">Nama Mahasiswa</span>
                <span className="col-span-2">: Ahmad Mahasiswa</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="font-semibold">NPM</span>
                <span className="col-span-2">: 2021001</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="font-semibold">Fakultas</span>
                <span className="col-span-2">: Teknik</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-3">
                <span className="font-semibold">Program Studi</span>
                <span className="col-span-2">: Teknik Informatika</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="font-semibold">Dosen PA</span>
                <span className="col-span-2">: Siti Aminah, S.Kom., M.T.</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="font-semibold">Batas SKS</span>
                <span className="col-span-2">: 24 SKS</span>
              </div>
            </div>
          </div>

          {/* TABEL MK */}
          <Table className="border-black border">
            <TableHeader>
              <TableRow className="border-black bg-slate-100/50 print:bg-slate-100">
                <TableHead className="border-black border font-bold text-black text-center w-[60px]">No</TableHead>
                <TableHead className="border-black border font-bold text-black w-[120px]">Kode MK</TableHead>
                <TableHead className="border-black border font-bold text-black">Mata Kuliah</TableHead>
                <TableHead className="border-black border font-bold text-black text-center w-[80px]">Semester</TableHead>
                <TableHead className="border-black border font-bold text-black text-center w-[80px]">Kelas</TableHead>
                <TableHead className="border-black border font-bold text-black text-center w-[80px]">SKS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_KRS.map((mk, idx) => (
                <TableRow key={mk.kode} className="border-black">
                  <TableCell className="border-black border text-center">{idx + 1}</TableCell>
                  <TableCell className="border-black border">{mk.kode}</TableCell>
                  <TableCell className="border-black border">{mk.nama}</TableCell>
                  <TableCell className="border-black border text-center">{mk.semester}</TableCell>
                  <TableCell className="border-black border text-center">{mk.kelas}</TableCell>
                  <TableCell className="border-black border text-center font-semibold">{mk.sks}</TableCell>
                </TableRow>
              ))}
              <TableRow className="border-black">
                <TableCell colSpan={5} className="border-black border text-right font-bold py-3 pr-4 uppercase">
                  Total SKS yang Diambil
                </TableCell>
                <TableCell className="border-black border text-center font-bold text-lg">
                  {totalSks}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>

          {/* TTD */}
          <div className="flex justify-between mt-12 text-sm">
            <div className="text-center">
              <p className="mb-20">Menyetujui,<br/>Pembimbing Akademik</p>
              <p className="font-bold underline">Siti Aminah, S.Kom., M.T.</p>
              <p>NIDN. 00112244</p>
              <p className="text-xs text-slate-500 italic mt-2 print:text-black">Disetujui pada: 10 Feb 2024</p>
            </div>
            <div className="text-center">
              <p className="mb-20">Morotai, {new Date().toLocaleDateString('id-ID')}<br/>Mahasiswa Yang Bersangkutan</p>
              <p className="font-bold underline">Ahmad Mahasiswa</p>
              <p>NPM. 2021001</p>
            </div>
            <div className="text-center">
              <p className="mb-20">Mengesahkan,<br/>Ketua Program Studi</p>
              <p className="font-bold underline">Siti Aminah, S.Kom., M.T.</p>
              <p>NIDN. 00112244</p>
              <p className="text-xs text-slate-500 italic mt-2 print:text-black">Disetujui pada: 11 Feb 2024</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

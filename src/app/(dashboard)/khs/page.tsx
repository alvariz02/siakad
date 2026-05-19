'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Download, FileText, Printer } from 'lucide-react'

// Mock Data
const MOCK_KHS = {
  '20231': { // Semester Ganjil
    semester: 'Semester Ganjil 2023/2024',
    ip_semester: 3.8,
    ip_kumulatif: 3.5,
    sks_diambil: 24,
    max_sks: 24,
    detail: [
      { kode: 'TI101', nama: 'Algoritma Dasar', sks: 3, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'TI102', nama: 'Struktur Data', sks: 3, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'TI103', nama: 'Matematika Diskrit', sks: 3, nilai_huruf: 'B+', nilai_angka: 3.5 },
      { kode: 'TI104', nama: 'Sistem Operasi', sks: 3, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'TI105', nama: 'Jaringan Komputer', sks: 3, nilai_huruf: 'B', nilai_angka: 3.0 },
      { kode: 'KU101', nama: 'Pendidikan Agama', sks: 2, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'KU102', nama: 'Bahasa Inggris', sks: 2, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'KU103', nama: 'Kewarganegaraan', sks: 2, nilai_huruf: 'B+', nilai_angka: 3.5 },
      { kode: 'TI106', nama: 'Praktikum Algoritma', sks: 1, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'TI107', nama: 'Praktikum Jaringan', sks: 2, nilai_huruf: 'A', nilai_angka: 4.0 },
    ]
  },
  '20232': { // Semester Genap
    semester: 'Semester Genap 2023/2024',
    ip_semester: 3.85,
    ip_kumulatif: 3.58,
    sks_diambil: 21,
    max_sks: 24,
    detail: [
      { kode: 'TI201', nama: 'Pemrograman Berorientasi Objek', sks: 3, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'TI202', nama: 'Basis Data', sks: 3, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'TI203', nama: 'Desain & Analisis Algoritma', sks: 3, nilai_huruf: 'B+', nilai_angka: 3.5 },
      { kode: 'TI204', nama: 'Arsitektur Komputer', sks: 3, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'TI205', nama: 'Pemrograman Web', sks: 3, nilai_huruf: 'A', nilai_angka: 4.0 },
      { kode: 'TI206', nama: 'Statistika', sks: 3, nilai_huruf: 'B', nilai_angka: 3.0 },
      { kode: 'TI207', nama: 'Kecakapan Antar Personal', sks: 3, nilai_huruf: 'A', nilai_angka: 4.0 },
    ]
  }
}

export default function KhsPage() {
  const [selectedSemester, setSelectedSemester] = useState<keyof typeof MOCK_KHS>('20232')
  const khs = MOCK_KHS[selectedSemester]

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Kartu Hasil Studi (KHS)</h1>
          <p className="text-slate-500">Lihat nilai akademik per semester</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto print:hidden">
          <Select value={selectedSemester} onValueChange={(val) => setSelectedSemester(val as keyof typeof MOCK_KHS)}>
            <SelectTrigger className="w-full sm:w-[250px]">
              <SelectValue placeholder="Pilih Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="20232">Semester Genap 2023/2024</SelectItem>
              <SelectItem value="20231">Semester Ganjil 2023/2024</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handlePrint} variant="outline" className="shrink-0 hidden sm:flex">
            <Printer className="mr-2 h-4 w-4" /> Cetak
          </Button>
          <Button onClick={handlePrint} className="shrink-0 bg-blue-600 hover:bg-blue-700 hidden sm:flex">
            <Download className="mr-2 h-4 w-4" /> Unduh PDF
          </Button>
        </div>
      </div>

      {/* Print View Header */}
      <div className="hidden print:block text-center mb-8">
        <h2 className="text-2xl font-bold uppercase">Universitas Pasifik Morotai</h2>
        <h3 className="text-xl font-semibold">Kartu Hasil Studi (KHS)</h3>
        <p className="text-sm mt-2">{khs.semester}</p>
        <div className="flex justify-between mt-6 text-left text-sm">
          <div>
            <p><strong>NPM:</strong> 2021001</p>
            <p><strong>Nama:</strong> Ahmad Mahasiswa</p>
          </div>
          <div>
            <p><strong>Fakultas:</strong> Teknik</p>
            <p><strong>Program Studi:</strong> Teknik Informatika</p>
          </div>
        </div>
        <hr className="my-4 border-black" />
      </div>

      <Card className="shadow-sm border-t-4 border-t-blue-500 print:shadow-none print:border-none">
        <CardHeader className="bg-slate-50/50 print:hidden">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
                <FileText className="h-5 w-5 text-blue-500" />
                {khs.semester}
              </CardTitle>
              <CardDescription>Rincian nilai mata kuliah</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-100/50">
                <TableRow>
                  <TableHead className="w-[80px]">No</TableHead>
                  <TableHead className="w-[120px]">Kode MK</TableHead>
                  <TableHead>Mata Kuliah</TableHead>
                  <TableHead className="text-center w-[80px]">SKS</TableHead>
                  <TableHead className="text-center w-[100px]">Nilai Huruf</TableHead>
                  <TableHead className="text-center w-[120px]">Nilai Angka (N)</TableHead>
                  <TableHead className="text-center w-[100px]">Total (K×N)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {khs.detail.map((item, index) => (
                  <TableRow key={item.kode} className="hover:bg-slate-50/50">
                    <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                    <TableCell className="font-medium text-slate-900">{item.kode}</TableCell>
                    <TableCell>{item.nama}</TableCell>
                    <TableCell className="text-center font-medium">{item.sks}</TableCell>
                    <TableCell className="text-center">
                      <span className={`inline-flex items-center justify-center rounded px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${
                        item.nilai_huruf.includes('A') ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' :
                        item.nilai_huruf.includes('B') ? 'bg-blue-50 text-blue-700 ring-blue-600/20' :
                        'bg-orange-50 text-orange-700 ring-orange-600/20'
                      }`}>
                        {item.nilai_huruf}
                      </span>
                    </TableCell>
                    <TableCell className="text-center text-slate-600">{item.nilai_angka.toFixed(2)}</TableCell>
                    <TableCell className="text-center font-medium text-slate-800">
                      {(item.sks * item.nilai_angka).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-sm border-blue-100 bg-blue-50/30 print:shadow-none print:border-black">
          <CardContent className="p-4 flex flex-col justify-center items-center text-center">
            <p className="text-xs font-medium text-blue-600/80 uppercase tracking-wider mb-1">Total SKS Diambil</p>
            <p className="text-3xl font-bold text-blue-900">{khs.sks_diambil}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-emerald-100 bg-emerald-50/30 print:shadow-none print:border-black">
          <CardContent className="p-4 flex flex-col justify-center items-center text-center">
            <p className="text-xs font-medium text-emerald-600/80 uppercase tracking-wider mb-1">Total Mutu</p>
            <p className="text-3xl font-bold text-emerald-900">
              {khs.detail.reduce((acc, curr) => acc + (curr.sks * curr.nilai_angka), 0).toFixed(2)}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-purple-100 bg-purple-50/30 print:shadow-none print:border-black">
          <CardContent className="p-4 flex flex-col justify-center items-center text-center">
            <p className="text-xs font-medium text-purple-600/80 uppercase tracking-wider mb-1">IP Semester (IPS)</p>
            <p className="text-3xl font-bold text-purple-900">{khs.ip_semester.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-orange-100 bg-orange-50/30 print:shadow-none print:border-black">
          <CardContent className="p-4 flex flex-col justify-center items-center text-center">
            <p className="text-xs font-medium text-orange-600/80 uppercase tracking-wider mb-1">IP Kumulatif (IPK)</p>
            <p className="text-3xl font-bold text-orange-900">{khs.ip_kumulatif.toFixed(2)}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-50 border-dashed shadow-none print:hidden">
        <CardContent className="p-4 flex justify-between items-center text-sm text-slate-600">
          <div>
            <strong>Catatan:</strong> IPK yang tertera adalah perhitungan hingga semester {selectedSemester === '20232' ? 'Genap 2023/2024' : 'Ganjil 2023/2024'}. SKS maksimal untuk KRS berikutnya adalah <strong>{khs.max_sks} SKS</strong>.
          </div>
        </CardContent>
      </Card>
      
      {/* Print View Footer */}
      <div className="hidden print:flex justify-between mt-16 text-sm">
        <div className="text-center">
          <p className="mb-16">Mengetahui,<br/>Ketua Program Studi</p>
          <p className="font-bold underline">Siti Aminah, S.Kom., M.T.</p>
          <p>NIDN. 00112244</p>
        </div>
        <div className="text-center">
          <p className="mb-16">Morotai, {new Date().toLocaleDateString('id-ID')}<br/>Dekan Fakultas Teknik</p>
          <p className="font-bold underline">Dr. Budi Santoso, S.T., M.Kom.</p>
          <p>NIDN. 00112233</p>
        </div>
      </div>
    </div>
  )
}

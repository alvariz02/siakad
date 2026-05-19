'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertCircle, BookOpen, Check, Lock, Info, Save, Printer } from 'lucide-react'
import Link from 'next/link'

// Mock Data
const MOCK_MK_TERSEDIA = [
  { kode: 'TI301', nama: 'Pemrograman Web Lanjut', sks: 3, semester_letak: 6, kapasitas: 40, terisi: 35, prasyarat_lulus: true, status: 'tersedia' },
  { kode: 'TI302', nama: 'Basis Data Terdistribusi', sks: 3, semester_letak: 6, kapasitas: 40, terisi: 38, prasyarat_lulus: true, status: 'tersedia' },
  { kode: 'TI303', nama: 'Rekayasa Perangkat Lunak', sks: 3, semester_letak: 6, kapasitas: 40, terisi: 20, prasyarat_lulus: true, status: 'tersedia' },
  { kode: 'TI304', nama: 'Kecerdasan Buatan', sks: 3, semester_letak: 6, kapasitas: 40, terisi: 40, prasyarat_lulus: true, status: 'penuh' },
  { kode: 'TI305', nama: 'Skripsi', sks: 6, semester_letak: 8, kapasitas: 100, terisi: 10, prasyarat_lulus: false, status: 'terkunci' },
]

export default function KrsPage() {
  const [selectedMK, setSelectedMK] = useState<string[]>(['TI301', 'TI302', 'TI303', 'TI304'])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const maxSks = 24
  
  const currentSks = MOCK_MK_TERSEDIA
    .filter(mk => selectedMK.includes(mk.kode))
    .reduce((total, mk) => total + mk.sks, 0)

  const toggleMK = (kode: string, sks: number, status: string) => {
    if (status !== 'tersedia') return
    
    if (selectedMK.includes(kode)) {
      setSelectedMK(selectedMK.filter(k => k !== kode))
    } else {
      if (currentSks + sks <= maxSks) {
        setSelectedMK([...selectedMK, kode])
      } else {
        alert('SKS Melebihi batas maksimal!')
      }
    }
  }

  const handleAjukanKRS = () => {
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      alert('KRS Berhasil Diajukan!')
    }, 1500)
  }

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Kartu Rencana Studi (KRS)</h1>
          <p className="text-slate-500">Pilih mata kuliah untuk semester 2023/2024 Genap</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/krs/cetak"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium px-3 py-1.5 h-8 transition-all"
          >
            <Printer className="mr-2 h-4 w-4" /> Cetak
          </Link>
          <Button onClick={handleAjukanKRS} disabled={isSubmitting || selectedMK.length === 0} className="bg-emerald-600 hover:bg-emerald-700">
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? 'Menyimpan...' : 'Ajukan KRS'}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <Tabs defaultValue="genap" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="genap">Semester Genap</TabsTrigger>
              <TabsTrigger value="ganjil">Semester Ganjil</TabsTrigger>
            </TabsList>
            <TabsContent value="genap" className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {MOCK_MK_TERSEDIA.map((mk) => {
                  const isSelected = selectedMK.includes(mk.kode)
                  return (
                    <Card 
                      key={mk.kode} 
                      className={`relative overflow-hidden cursor-pointer transition-all duration-200 border-2 ${
                        isSelected ? 'border-emerald-500 shadow-md bg-emerald-50/30' : 
                        mk.status !== 'tersedia' ? 'border-slate-100 bg-slate-50 opacity-70 cursor-not-allowed' : 
                        'border-transparent hover:border-emerald-200 hover:shadow-md'
                      }`}
                      onClick={() => toggleMK(mk.kode, mk.sks, mk.status)}
                    >
                      {isSelected && (
                        <div className="absolute top-3 right-3 h-5 w-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                          <Check className="h-3 w-3" />
                        </div>
                      )}
                      <CardHeader className="pb-2 pt-4">
                        <div className="flex justify-between items-start pr-8">
                          <div>
                            <span className="text-xs font-semibold text-slate-500">{mk.kode}</span>
                            <CardTitle className="text-base leading-tight mt-1">{mk.nama}</CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pb-3">
                        <div className="flex gap-2 text-xs">
                          <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                            {mk.sks} SKS
                          </span>
                          <span className="inline-flex items-center rounded-md bg-slate-50 px-2 py-1 font-medium text-slate-600 ring-1 ring-inset ring-slate-500/10">
                            Sem {mk.semester_letak}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                          <div className="w-full bg-slate-200 rounded-full h-1.5 max-w-[100px]">
                            <div 
                              className={`h-1.5 rounded-full ${mk.terisi >= mk.kapasitas ? 'bg-red-500' : 'bg-emerald-500'}`} 
                              style={{ width: `${(mk.terisi/mk.kapasitas)*100}%` }}
                            ></div>
                          </div>
                          <span>{mk.terisi}/{mk.kapasitas} Mahasiswa</span>
                        </div>
                      </CardContent>
                      <CardFooter className="pt-0 pb-3">
                        {mk.status === 'penuh' && (
                          <div className="w-full flex items-center gap-1 text-xs text-red-500 font-medium">
                            <AlertCircle className="h-3.5 w-3.5" /> Kelas Penuh
                          </div>
                        )}
                        {mk.status === 'terkunci' && (
                          <div className="w-full flex items-center gap-1 text-xs text-orange-500 font-medium">
                            <Lock className="h-3.5 w-3.5" /> Prasyarat Belum Lulus
                          </div>
                        )}
                      </CardFooter>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
            <TabsContent value="ganjil">
              <Card className="border-dashed shadow-none bg-slate-50">
                <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                  <div className="bg-slate-200/50 p-4 rounded-full mb-4">
                    <Info className="h-8 w-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900">Semester Genap Sedang Berjalan</h3>
                  <p className="text-sm text-slate-500 mt-1 max-w-md">
                    Anda hanya diperbolehkan mengambil mata kuliah di semester yang berlawanan jika sudah disetujui Kaprodi dan status mengulang.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6 lg:col-span-1">
          <Card className="shadow-md sticky top-6">
            <CardHeader className="bg-slate-900 text-white rounded-t-xl pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Ringkasan KRS
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 px-0">
              <div className="px-6 pb-4 border-b">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium text-slate-600">Total SKS Diambil</span>
                  <span className="text-2xl font-bold text-slate-900">{currentSks}<span className="text-sm text-slate-500 font-normal">/{maxSks}</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${currentSks > maxSks ? 'bg-red-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${Math.min((currentSks/maxSks)*100, 100)}%` }}
                  ></div>
                </div>
              </div>
              <div className="px-6 pt-4">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Mata Kuliah Terpilih</h4>
                {selectedMK.length === 0 ? (
                  <p className="text-sm text-slate-400 italic text-center py-4">Belum ada mata kuliah yang dipilih</p>
                ) : (
                  <ul className="space-y-3">
                    {MOCK_MK_TERSEDIA
                      .filter(mk => selectedMK.includes(mk.kode))
                      .map(mk => (
                        <li key={mk.kode} className="flex justify-between items-start text-sm">
                          <div>
                            <p className="font-medium text-slate-900 leading-tight">{mk.nama}</p>
                            <span className="text-xs text-slate-500">{mk.kode}</span>
                          </div>
                          <span className="font-medium text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">{mk.sks}</span>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

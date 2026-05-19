'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Calculator, CheckCircle, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { generateKhsProdi } from '@/app/actions/prodi';

interface KhsListProdiProps {
  mahasiswaList: any[];
  tahunAkademik: any;
}

export default function KhsListProdi({ mahasiswaList, tahunAkademik }: KhsListProdiProps) {
  const [search, setSearch] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredMhs = mahasiswaList.filter((m) => {
    const term = search.toLowerCase();
    return (
      m.nama.toLowerCase().includes(term) ||
      m.npm.toLowerCase().includes(term)
    );
  });

  const handleGenerateAll = async () => {
    if (!confirm(`Apakah Anda yakin ingin men-generate seluruh KHS mahasiswa yang telah divalidasi Kaprodi pada TA ${tahunAkademik.kode}?`)) return;
    
    setIsGenerating(true);
    try {
      const res = await generateKhsProdi(tahunAkademik.id);
      if (res?.success) {
        alert(res.message);
      } else {
        alert(res?.error || 'Gagal generate KHS');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setIsGenerating(false);
    }
  };

  const getKrsBadge = (krsStatus: string) => {
    switch (krsStatus) {
      case 'disetujui_kaprodi':
        return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">Siap Generate KHS</Badge>;
      case 'disetujui_pa':
      case 'diajukan':
      case 'draft':
      default:
        return <Badge className="bg-amber-100 text-amber-800 border-amber-300">KRS Belum Valid Kaprodi</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari NPM atau nama mahasiswa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
        <Button 
          onClick={handleGenerateAll} 
          disabled={isGenerating}
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
        >
          {isGenerating ? (
            <Clock className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Calculator className="mr-2 h-4 w-4" />
          )}
          {isGenerating ? 'Memproses...' : 'Generate Semua KHS'}
        </Button>
      </div>

      {/* Table List */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>NPM</TableHead>
                <TableHead>Nama Mahasiswa</TableHead>
                <TableHead className="text-center">KRS</TableHead>
                <TableHead className="text-center">KHS Final (IP)</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMhs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                    Tidak ada data mahasiswa ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filteredMhs.map((mhs) => {
                  const krs = mhs.krses?.[0]; 
                  const khs = mhs.khses?.[0];

                  return (
                    <TableRow key={mhs.user_id} className="hover:bg-slate-50/50">
                      <TableCell className="font-mono text-slate-600 font-medium">{mhs.npm}</TableCell>
                      <TableCell className="font-medium text-slate-900">{mhs.nama}</TableCell>
                      <TableCell className="text-center">
                        {krs ? getKrsBadge(krs.status) : <Badge className="bg-slate-100 text-slate-500">Belum Ada KRS</Badge>}
                      </TableCell>
                      <TableCell className="text-center">
                        {khs ? (
                          <span className="font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                            IP: {Number(khs.ip_semester).toFixed(2)}
                          </span>
                        ) : (
                          <span className="text-slate-400 font-medium">-</span>
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        {khs ? (
                          <Badge className="bg-slate-100 text-slate-800 border-slate-300">
                            <CheckCircle className="h-3 w-3 mr-1 text-emerald-600" /> KHS Final
                          </Badge>
                        ) : (
                          <span className="text-xs text-slate-500">Belum Digenerate</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, CheckCircle, FolderOpen, Printer } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { terimaKrsTerbitkanSlip } from '@/app/actions/akademik';

interface ArsipKrsListProps {
  krsList: any[];
}

export default function ArsipKrsList({ krsList }: ArsipKrsListProps) {
  const [search, setSearch] = useState('');
  const [processingId, setProcessingId] = useState<number | null>(null);

  const filteredKrs = krsList.filter((krs) => {
    const term = search.toLowerCase();
    return (
      krs.mahasiswa.nama.toLowerCase().includes(term) ||
      krs.mahasiswa.npm.toLowerCase().includes(term)
    );
  });

  const handleTerimaKrs = async (id: number) => {
    if (!confirm('Apakah Anda yakin telah menerima KRS fisik dari mahasiswa ini?')) return;
    
    setProcessingId(id);
    try {
      const res = await terimaKrsTerbitkanSlip(id);
      if (res?.success) {
        alert(res.message);
      } else {
        alert(res?.error || 'Gagal menerima KRS');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and control */}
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
        <div className="text-xs text-slate-500 font-medium">
          Total KRS divalidasi Kaprodi: {krsList.length}
        </div>
      </div>

      {/* Table List */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>NPM</TableHead>
                <TableHead>Nama Mahasiswa</TableHead>
                <TableHead>Program Studi</TableHead>
                <TableHead className="text-center">Status Berkas Fisik</TableHead>
                <TableHead className="text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredKrs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                    Tidak ada data KRS ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filteredKrs.map((krs) => (
                  <TableRow key={krs.id} className="hover:bg-slate-50/50">
                    <TableCell className="font-mono text-slate-600 font-medium">{krs.mahasiswa.npm}</TableCell>
                    <TableCell className="font-medium text-slate-900">{krs.mahasiswa.nama}</TableCell>
                    <TableCell className="text-sm text-slate-600">{krs.mahasiswa.prodi?.nama || '-'}</TableCell>
                    <TableCell className="text-center">
                      {krs.arsip_fakultas ? (
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">Diterima (Arsip)</Badge>
                      ) : (
                        <Badge className="bg-amber-100 text-amber-800 border-amber-300">Belum Diserahkan</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {!krs.arsip_fakultas ? (
                        <Button 
                          size="sm"
                          className="bg-orange-600 hover:bg-orange-700"
                          onClick={() => handleTerimaKrs(krs.id)}
                          disabled={processingId === krs.id}
                        >
                          {processingId === krs.id ? (
                            'Memproses...'
                          ) : (
                            <>
                              <FolderOpen className="mr-2 h-4 w-4" /> Terima Berkas
                            </>
                          )}
                        </Button>
                      ) : (
                        <Button disabled variant="outline" size="sm" className="border-emerald-200 text-emerald-700 bg-emerald-50">
                          <CheckCircle className="mr-2 h-4 w-4" /> Slip Diterbitkan
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

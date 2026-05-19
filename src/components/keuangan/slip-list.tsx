'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, CheckCircle, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { terbitkanSlip } from '@/app/actions/keuangan';

interface SlipKeuanganListProps {
  slips: any[];
}

export default function SlipKeuanganList({ slips }: SlipKeuanganListProps) {
  const [search, setSearch] = useState('');
  const [processingId, setProcessingId] = useState<number | null>(null);

  const filteredSlips = slips.filter((slip) => {
    const term = search.toLowerCase();
    return (
      slip.mahasiswa.nama.toLowerCase().includes(term) ||
      slip.mahasiswa.npm.toLowerCase().includes(term) ||
      (slip.kode_unik && slip.kode_unik.toLowerCase().includes(term))
    );
  });

  const handleTerbitkan = async (id: number) => {
    setProcessingId(id);
    try {
      const res = await terbitkanSlip(id);
      if (res?.success) {
        // Will be updated via Server Actions revalidatePath
      } else {
        alert(res?.error || 'Gagal menerbitkan slip');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setProcessingId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'aktif':
        return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">Aktif (Diterbitkan)</Badge>;
      case 'digunakan':
        return <Badge className="bg-slate-100 text-slate-800 border-slate-300">Digunakan</Badge>;
      case 'menunggu':
      default:
        return <Badge className="bg-amber-100 text-amber-800 border-amber-300">Menunggu Terbit</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and control */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari NPM, nama, atau kode slip..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Total Permintaan: {slips.length}
        </div>
      </div>

      {/* Table List */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Tgl Pengajuan</TableHead>
                <TableHead>NPM</TableHead>
                <TableHead>Nama Mahasiswa</TableHead>
                <TableHead>Kode Unik</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSlips.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                    Tidak ada data slip ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filteredSlips.map((slip) => (
                  <TableRow key={slip.id} className="hover:bg-slate-50/50">
                    <TableCell className="text-sm text-slate-600">
                      {new Date(slip.tgl_dibuat).toLocaleDateString('id-ID')}
                    </TableCell>
                    <TableCell className="font-mono text-slate-600 font-medium">{slip.mahasiswa.npm}</TableCell>
                    <TableCell className="font-medium text-slate-900">{slip.mahasiswa.nama}</TableCell>
                    <TableCell>
                      {slip.kode_unik ? (
                        <span className="font-mono font-semibold text-purple-700 bg-purple-50 px-2 py-1 rounded border border-purple-200">
                          {slip.kode_unik}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic text-sm">Belum ada</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {getStatusBadge(slip.status)}
                    </TableCell>
                    <TableCell className="text-center">
                      {slip.status === 'menunggu' || !slip.kode_unik ? (
                        <Button 
                          size="sm"
                          className="bg-emerald-600 hover:bg-emerald-700"
                          onClick={() => handleTerbitkan(slip.id)}
                          disabled={processingId === slip.id}
                        >
                          {processingId === slip.id ? (
                            <Clock className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              <CheckCircle className="mr-2 h-4 w-4" /> Terbitkan
                            </>
                          )}
                        </Button>
                      ) : (
                        <Button disabled variant="outline" size="sm" className="border-emerald-200 text-emerald-700 bg-emerald-50">
                          <CheckCircle className="mr-2 h-4 w-4" /> Diterbitkan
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

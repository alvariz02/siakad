'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Printer } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface SlipAkademikListProps {
  slips: any[];
}

export default function SlipAkademikList({ slips }: SlipAkademikListProps) {
  const [search, setSearch] = useState('');

  const filteredSlips = slips.filter((slip) => {
    const term = search.toLowerCase();
    return (
      slip.mahasiswa.nama.toLowerCase().includes(term) ||
      slip.mahasiswa.npm.toLowerCase().includes(term) ||
      (slip.nomor_slip && slip.nomor_slip.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-6">
      {/* Search and control */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari NPM, nama, atau nomor slip..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Total Diterbitkan: {slips.length}
        </div>
      </div>

      {/* Table List */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Tgl Terbit</TableHead>
                <TableHead>NPM</TableHead>
                <TableHead>Nama Mahasiswa</TableHead>
                <TableHead>Nomor Slip</TableHead>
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
                      {new Date(slip.tgl_diterbitkan).toLocaleDateString('id-ID')}
                    </TableCell>
                    <TableCell className="font-mono text-slate-600 font-medium">{slip.mahasiswa.npm}</TableCell>
                    <TableCell className="font-medium text-slate-900">{slip.mahasiswa.nama}</TableCell>
                    <TableCell>
                      <span className="font-mono font-semibold text-orange-700 bg-orange-50 px-2 py-1 rounded border border-orange-200">
                        {slip.nomor_slip}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">Aktif</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button variant="outline" size="sm" className="text-slate-600 hover:text-slate-900">
                        <Printer className="mr-2 h-4 w-4" /> Cetak
                      </Button>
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

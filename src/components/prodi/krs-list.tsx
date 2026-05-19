'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, FileText, CheckCircle, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { approveKrsKaprodi } from '@/app/actions/prodi';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

interface KrsListKaprodiProps {
  mahasiswaList: any[];
}

export default function KrsListKaprodi({ mahasiswaList }: KrsListKaprodiProps) {
  const [search, setSearch] = useState('');
  const [selectedKrs, setSelectedKrs] = useState<any | null>(null);
  const [selectedMhs, setSelectedMhs] = useState<any | null>(null);
  const [isApproving, setIsApproving] = useState(false);

  const filteredMhs = mahasiswaList.filter((m) => {
    const term = search.toLowerCase();
    return (
      m.nama.toLowerCase().includes(term) ||
      m.npm.toLowerCase().includes(term)
    );
  });

  const handleApprove = async () => {
    if (!selectedKrs) return;
    setIsApproving(true);
    try {
      const res = await approveKrsKaprodi(selectedKrs.id);
      if (res?.success) {
        // Optimistic update locally
        selectedKrs.status = 'disetujui_kaprodi';
        selectedKrs.ttd_kaprodi = new Date();
      } else {
        alert(res?.error || 'Gagal memvalidasi KRS');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setIsApproving(false);
      setSelectedKrs(null);
      setSelectedMhs(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'disetujui_kaprodi':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-300">Valid Kaprodi</Badge>;
      case 'disetujui_pa':
        return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">Disetujui PA</Badge>;
      case 'diajukan':
        return <Badge className="bg-amber-100 text-amber-800 border-amber-300">Menunggu PA</Badge>;
      case 'draft':
      default:
        return <Badge className="bg-slate-100 text-slate-800 border-slate-300">Draft</Badge>;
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
          Total Mahasiswa: {mahasiswaList.length}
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
                <TableHead className="text-center">SKS Diambil</TableHead>
                <TableHead className="text-center">Status KRS</TableHead>
                <TableHead className="text-center">Aksi</TableHead>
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
                  const krs = mhs.krses?.[0]; // KRS aktif (karena take: 1 di query)
                  const totalSks = krs?.krsDetails?.reduce((sum: number, d: any) => sum + d.mataKuliah.sks, 0) || 0;

                  return (
                    <TableRow key={mhs.user_id} className="hover:bg-slate-50/50">
                      <TableCell className="font-mono text-slate-600 font-medium">{mhs.npm}</TableCell>
                      <TableCell className="font-medium text-slate-900">{mhs.nama}</TableCell>
                      <TableCell className="text-center font-medium text-slate-700">{totalSks} SKS</TableCell>
                      <TableCell className="text-center">
                        {krs ? getStatusBadge(krs.status) : <Badge className="bg-slate-100 text-slate-500">Kosong</Badge>}
                      </TableCell>
                      <TableCell className="text-center">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-blue-700 border-blue-200 hover:bg-blue-50"
                          onClick={() => {
                            setSelectedMhs(mhs);
                            setSelectedKrs(krs);
                          }}
                          disabled={!krs}
                        >
                          <FileText className="mr-2 h-3.5 w-3.5" /> Detail
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedMhs} onOpenChange={(open) => !open && setSelectedMhs(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-xl">Validasi KRS Kaprodi</DialogTitle>
            <DialogDescription>
              Tinjau dan validasi Kartu Rencana Studi (KRS) mahasiswa.
            </DialogDescription>
          </DialogHeader>
          
          {selectedMhs && selectedKrs && (
            <div className="flex-1 overflow-y-auto pr-2 pb-4 space-y-6 mt-2">
              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
                <div>
                  <div className="text-xs text-slate-500">Nama Lengkap</div>
                  <div className="font-semibold text-slate-900">{selectedMhs.nama}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">NPM</div>
                  <div className="font-semibold text-slate-900">{selectedMhs.npm}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Status Pengajuan</div>
                  <div className="mt-1">{getStatusBadge(selectedKrs.status)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Total SKS</div>
                  <div className="font-semibold text-slate-900">
                    {selectedKrs.krsDetails?.reduce((sum: number, d: any) => sum + d.mataKuliah.sks, 0) || 0} SKS
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 mb-3 text-sm">Daftar Mata Kuliah</h3>
                <div className="border rounded-md overflow-hidden">
                  <Table>
                    <TableHeader className="bg-slate-50">
                      <TableRow>
                        <TableHead className="w-12 text-center">No</TableHead>
                        <TableHead>Mata Kuliah</TableHead>
                        <TableHead className="text-center">SKS</TableHead>
                        <TableHead>Dosen Pengampu</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedKrs.krsDetails?.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-slate-500 py-6">Belum ada mata kuliah yang dipilih.</TableCell>
                        </TableRow>
                      ) : (
                        selectedKrs.krsDetails?.map((detail: any, idx: number) => (
                          <TableRow key={detail.id}>
                            <TableCell className="text-center">{idx + 1}</TableCell>
                            <TableCell>
                              <div className="font-medium text-slate-800">{detail.mataKuliah.nama}</div>
                              <div className="text-xs text-slate-500 font-mono">{detail.kode_mk}</div>
                            </TableCell>
                            <TableCell className="text-center font-semibold">{detail.mataKuliah.sks}</TableCell>
                            <TableCell className="text-sm text-slate-600">
                              {detail.kelasPerkuliahan?.dosenPengampu?.nama || '-'}
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 sm:justify-end">
            <Button variant="ghost" onClick={() => setSelectedMhs(null)} disabled={isApproving}>
              Tutup
            </Button>
            
            {selectedKrs?.status === 'disetujui_pa' && (
              <Button 
                onClick={handleApprove} 
                disabled={isApproving}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isApproving ? 'Memproses...' : (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" /> Validasi Kaprodi
                  </>
                )}
              </Button>
            )}
            
            {selectedKrs?.status === 'disetujui_kaprodi' && (
              <Button disabled variant="outline" className="border-blue-200 text-blue-700 bg-blue-50">
                <Check className="mr-2 h-4 w-4" /> Telah Divalidasi
              </Button>
            )}
            
            {selectedKrs?.status !== 'disetujui_pa' && selectedKrs?.status !== 'disetujui_kaprodi' && (
              <div className="text-xs text-amber-600 font-medium">
                KRS harus disetujui Dosen PA terlebih dahulu.
              </div>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Building2, GraduationCap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { createFakultas, createProdi } from '@/app/actions/admin';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FakultasProdiListProps {
  fakultasList: any[];
}

export default function FakultasProdiList({ fakultasList }: FakultasProdiListProps) {
  const [isFakultasOpen, setIsFakultasOpen] = useState(false);
  const [isProdiOpen, setIsProdiOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [fakultasData, setFakultasData] = useState({ kode: '', nama: '' });
  const [prodiData, setProdiData] = useState({ kode: '', nama: '', fakultas_id: '' });

  const handleFakultasSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fakultasData.kode || !fakultasData.nama) return;

    setIsSubmitting(true);
    try {
      const res = await createFakultas(fakultasData);
      if (res?.success) {
        setIsFakultasOpen(false);
        setFakultasData({ kode: '', nama: '' });
      } else {
        alert(res?.error || 'Gagal menambahkan fakultas');
      }
    } catch (err) {
      alert('Network error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleProdiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodiData.kode || !prodiData.nama || !prodiData.fakultas_id) return;

    setIsSubmitting(true);
    try {
      const res = await createProdi({
        kode: prodiData.kode,
        nama: prodiData.nama,
        fakultas_id: parseInt(prodiData.fakultas_id)
      });
      if (res?.success) {
        setIsProdiOpen(false);
        setProdiData({ kode: '', nama: '', fakultas_id: '' });
      } else {
        alert(res?.error || 'Gagal menambahkan prodi');
      }
    } catch (err) {
      alert('Network error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4 justify-end">
        <Button onClick={() => setIsFakultasOpen(true)} variant="outline" className="border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100">
          <Building2 className="mr-2 h-4 w-4" /> Tambah Fakultas
        </Button>
        <Button onClick={() => setIsProdiOpen(true)} className="bg-indigo-600 hover:bg-indigo-700">
          <GraduationCap className="mr-2 h-4 w-4" /> Tambah Prodi
        </Button>
      </div>

      <div className="grid gap-6">
        {fakultasList.map((fakultas) => (
          <Card key={fakultas.id} className="shadow-sm border-l-4 border-l-indigo-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Building2 className="h-5 w-5 text-indigo-600" />
                Fakultas {fakultas.nama}
                <span className="text-sm font-mono text-slate-400 font-normal ml-2">({fakultas.kode})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="w-16 text-center">No</TableHead>
                      <TableHead>Kode Prodi</TableHead>
                      <TableHead>Nama Program Studi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {fakultas.prodis.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center py-6 text-slate-500">
                          Belum ada program studi di fakultas ini.
                        </TableCell>
                      </TableRow>
                    ) : (
                      fakultas.prodis.map((prodi: any, index: number) => (
                        <TableRow key={prodi.id} className="hover:bg-slate-50/50">
                          <TableCell className="text-center text-slate-500">{index + 1}</TableCell>
                          <TableCell className="font-mono font-medium">{prodi.kode}</TableCell>
                          <TableCell className="font-semibold text-slate-800">{prodi.nama}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ))}
        {fakultasList.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
            <Building2 className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <h3 className="text-lg font-medium text-slate-900">Belum ada Fakultas</h3>
            <p className="text-slate-500 mt-1">Tambahkan fakultas pertama Anda untuk memulai.</p>
          </div>
        )}
      </div>

      {/* Dialog Tambah Fakultas */}
      <Dialog open={isFakultasOpen} onOpenChange={setIsFakultasOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleFakultasSubmit}>
            <DialogHeader>
              <DialogTitle>Tambah Fakultas Baru</DialogTitle>
              <DialogDescription>
                Fakultas akan mewadahi program studi.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="fak_kode">Kode Fakultas (mis. FIK)</Label>
                <Input
                  id="fak_kode"
                  value={fakultasData.kode}
                  onChange={(e) => setFakultasData({ ...fakultasData, kode: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="fak_nama">Nama Fakultas</Label>
                <Input
                  id="fak_nama"
                  value={fakultasData.nama}
                  onChange={(e) => setFakultasData({ ...fakultasData, nama: e.target.value })}
                  placeholder="Ilmu Komputer"
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsFakultasOpen(false)}>Batal</Button>
              <Button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700">Simpan</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog Tambah Prodi */}
      <Dialog open={isProdiOpen} onOpenChange={setIsProdiOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleProdiSubmit}>
            <DialogHeader>
              <DialogTitle>Tambah Program Studi</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Fakultas Induk</Label>
                <Select
                  value={prodiData.fakultas_id}
                  onValueChange={(val) => setProdiData({ ...prodiData, fakultas_id: val || '' })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Fakultas" />
                  </SelectTrigger>
                  <SelectContent>
                    {fakultasList.map((f) => (
                      <SelectItem key={f.id} value={f.id.toString()}>{f.nama}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prodi_kode">Kode Prodi (mis. TI)</Label>
                <Input
                  id="prodi_kode"
                  value={prodiData.kode}
                  onChange={(e) => setProdiData({ ...prodiData, kode: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prodi_nama">Nama Program Studi</Label>
                <Input
                  id="prodi_nama"
                  value={prodiData.nama}
                  onChange={(e) => setProdiData({ ...prodiData, nama: e.target.value })}
                  placeholder="Teknik Informatika"
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsProdiOpen(false)}>Batal</Button>
              <Button type="submit" disabled={isSubmitting || !prodiData.fakultas_id} className="bg-indigo-600 hover:bg-indigo-700">Simpan</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

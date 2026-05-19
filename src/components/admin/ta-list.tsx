'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, PlayCircle, History } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { createTahunAkademik } from '@/app/actions/admin';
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

interface TaListProps {
  tahunAkademiks: any[];
}

export default function TaList({ tahunAkademiks }: TaListProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ kode: '', semester_ke: 1, semester: 'ganjil' });

  const activeId = tahunAkademiks.length > 0 ? tahunAkademiks[0].id : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.kode || !formData.semester || !formData.semester_ke) {
      alert('Mohon lengkapi semua field');
      return;
    }

    if (!confirm(`Tahun akademik baru akan menjadi semester AKTIF saat ini. Lanjutkan?`)) return;

    setIsSubmitting(true);
    try {
      const res = await createTahunAkademik(formData);
      if (res?.success) {
        setIsAddOpen(false);
        setFormData({ kode: '', semester_ke: 1, semester: 'ganjil' });
      } else {
        alert(res?.error || 'Gagal menambahkan tahun akademik');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setIsAddOpen(true)} className="bg-indigo-600 hover:bg-indigo-700">
          <Plus className="mr-2 h-4 w-4" /> Buka Semester Baru
        </Button>
      </div>

      <Card className="shadow-sm border-t-4 border-t-indigo-500">
        <CardHeader>
          <CardTitle className="text-xl">Riwayat Tahun Akademik</CardTitle>
          <CardDescription>
            Sistem SIAKAD menentukan semester aktif berdasarkan tahun akademik terbaru yang dibuat.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="w-16 text-center">No</TableHead>
                  <TableHead>Kode</TableHead>
                  <TableHead>Semester Ke</TableHead>
                  <TableHead>Tipe</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tahunAkademiks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                      Belum ada data tahun akademik.
                    </TableCell>
                  </TableRow>
                ) : (
                  tahunAkademiks.map((ta, index) => {
                    const isActive = ta.id === activeId;
                    return (
                      <TableRow key={ta.id} className={isActive ? 'bg-indigo-50/50' : ''}>
                        <TableCell className="text-center text-slate-500">{index + 1}</TableCell>
                        <TableCell className="font-mono font-medium">{ta.kode}</TableCell>
                        <TableCell className="font-semibold text-slate-800">Semester {ta.semester_ke}</TableCell>
                        <TableCell className="capitalize">{ta.semester}</TableCell>
                        <TableCell className="text-center">
                          {isActive ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 border border-indigo-200">
                              <PlayCircle className="w-3.5 h-3.5 text-indigo-600" /> Aktif
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                              <History className="w-3.5 h-3.5 text-slate-400" /> Berlalu
                            </span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Buka Semester Baru</DialogTitle>
              <DialogDescription>
                Tahun akademik yang baru ditambahkan akan otomatis menjadi semester yang aktif di SIAKAD.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="kode">Kode (mis. 20241)</Label>
                <Input
                  id="kode"
                  value={formData.kode}
                  onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
                  placeholder="20241"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="semester_ke">Semester Ke</Label>
                <Input
                  id="semester_ke"
                  type="number"
                  value={formData.semester_ke}
                  onChange={(e) => setFormData({ ...formData, semester_ke: Number(e.target.value) })}
                  placeholder="Mis. 1, 2, 3"
                  min="1"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label>Semester</Label>
                <Select
                  value={formData.semester}
                  onValueChange={(val) => setFormData({ ...formData, semester: val || 'ganjil' })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ganjil">Ganjil</SelectItem>
                    <SelectItem value="genap">Genap</SelectItem>
                    <SelectItem value="pendek">Pendek / SP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} disabled={isSubmitting}>
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700">
                {isSubmitting ? 'Menyimpan...' : 'Simpan & Aktifkan'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

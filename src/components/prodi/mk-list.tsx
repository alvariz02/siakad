'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Search, Plus, Edit, Trash2, BookOpen, AlertTriangle } from 'lucide-react';
import { saveMataKuliah, deleteMataKuliah } from '@/app/actions/prodi';

export default function MkList({ mataKuliahs }: { mataKuliahs: any[] }) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedMk, setSelectedMk] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    kode_mk: '',
    nama: '',
    sks: '3',
    wajib_pilihan: 'W',
    semester_letak: '1'
  });

  const filteredMk = mataKuliahs.filter(mk => 
    mk.nama.toLowerCase().includes(search.toLowerCase()) || 
    mk.kode_mk.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenForm = (mk?: any) => {
    if (mk) {
      setSelectedMk(mk);
      setFormData({
        kode_mk: mk.kode_mk,
        nama: mk.nama,
        sks: mk.sks.toString(),
        wajib_pilihan: mk.wajib_pilihan,
        semester_letak: mk.kurikulums?.[0]?.semester_letak?.toString() || ''
      });
    } else {
      setSelectedMk(null);
      setFormData({
        kode_mk: '',
        nama: '',
        sks: '3',
        wajib_pilihan: 'W',
        semester_letak: '1'
      });
    }
    setIsOpen(true);
  };

  const handleOpenDelete = (mk: any) => {
    setSelectedMk(mk);
    setIsDeleteOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const data = new FormData();
    data.set('kode_mk', formData.kode_mk);
    data.set('nama', formData.nama);
    data.set('sks', formData.sks);
    data.set('wajib_pilihan', formData.wajib_pilihan);
    if (formData.semester_letak) data.set('semester_letak', formData.semester_letak);
    if (selectedMk) data.set('isEdit', 'true');

    try {
      const res = await saveMataKuliah(data);
      if (res?.success) {
        setIsOpen(false);
      } else {
        alert(res?.error || 'Terjadi kesalahan');
      }
    } catch (error) {
      alert('Network error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedMk) return;
    setIsSubmitting(true);
    try {
      const res = await deleteMataKuliah(selectedMk.kode_mk);
      if (res?.success) {
        setIsDeleteOpen(false);
      } else {
        alert(res?.error || 'Gagal menghapus mata kuliah');
      }
    } catch (error) {
      alert('Network error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari kode atau nama mata kuliah..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
        <Button onClick={() => handleOpenForm()} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" /> Tambah MK
        </Button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-[100px]">Kode MK</TableHead>
                <TableHead>Nama Mata Kuliah</TableHead>
                <TableHead className="text-center w-[80px]">SKS</TableHead>
                <TableHead className="text-center w-[120px]">Wajib/Pilihan</TableHead>
                <TableHead className="text-center w-[100px]">Semester</TableHead>
                <TableHead className="text-center w-[120px]">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMk.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                    Tidak ada mata kuliah yang ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filteredMk.map((mk) => (
                  <TableRow key={mk.kode_mk} className="hover:bg-slate-50/50">
                    <TableCell className="font-mono text-slate-600 font-medium">
                      {mk.kode_mk}
                    </TableCell>
                    <TableCell className="font-medium text-slate-900">
                      {mk.nama}
                    </TableCell>
                    <TableCell className="text-center font-semibold">
                      {mk.sks}
                    </TableCell>
                    <TableCell className="text-center">
                      {mk.wajib_pilihan === 'W' ? (
                        <Badge className="bg-blue-100 text-blue-800 border-blue-200">Wajib</Badge>
                      ) : (
                        <Badge className="bg-orange-100 text-orange-800 border-orange-200">Pilihan</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-center font-medium">
                      {mk.kurikulums?.[0]?.semester_letak || '-'}
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 text-blue-600 border-blue-200 hover:bg-blue-50"
                          onClick={() => handleOpenForm(mk)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 text-red-600 border-red-200 hover:bg-red-50"
                          onClick={() => handleOpenDelete(mk)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Form Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{selectedMk ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah'}</DialogTitle>
            <DialogDescription>
              Isi form berikut untuk {selectedMk ? 'mengubah data' : 'menambahkan'} mata kuliah ke dalam kurikulum program studi.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Kode Mata Kuliah</label>
              <Input
                value={formData.kode_mk}
                onChange={(e) => setFormData({...formData, kode_mk: e.target.value.toUpperCase()})}
                disabled={!!selectedMk}
                placeholder="Misal: TI101"
                required
                maxLength={10}
              />
              {selectedMk && <p className="text-xs text-slate-500">Kode MK tidak dapat diubah setelah dibuat.</p>}
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Nama Mata Kuliah</label>
              <Input
                value={formData.nama}
                onChange={(e) => setFormData({...formData, nama: e.target.value})}
                placeholder="Misal: Pemrograman Dasar"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">SKS</label>
                <Input
                  type="number"
                  min="1"
                  max="6"
                  value={formData.sks}
                  onChange={(e) => setFormData({...formData, sks: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Semester Letak</label>
                <Input
                  type="number"
                  min="1"
                  max="8"
                  value={formData.semester_letak}
                  onChange={(e) => setFormData({...formData, semester_letak: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium block">Sifat Mata Kuliah</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="wajib_pilihan"
                    value="W"
                    checked={formData.wajib_pilihan === 'W'}
                    onChange={(e) => setFormData({...formData, wajib_pilihan: e.target.value})}
                    className="accent-blue-600"
                  />
                  <span className="text-sm">Wajib</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="wajib_pilihan"
                    value="P"
                    checked={formData.wajib_pilihan === 'P'}
                    onChange={(e) => setFormData({...formData, wajib_pilihan: e.target.value})}
                    className="accent-blue-600"
                  />
                  <span className="text-sm">Pilihan</span>
                </label>
              </div>
            </div>

            <DialogFooter className="pt-4 mt-2 border-t">
              <Button type="button" variant="ghost" onClick={() => setIsOpen(false)} disabled={isSubmitting}>Batal</Button>
              <Button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700">
                {isSubmitting ? 'Menyimpan...' : 'Simpan'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="flex items-center text-red-600">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Hapus Mata Kuliah
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-slate-600 mb-2">
              Apakah Anda yakin ingin menghapus mata kuliah ini?
            </p>
            <div className="p-3 bg-slate-50 border rounded-md">
              <div className="font-semibold">{selectedMk?.nama}</div>
              <div className="text-sm text-slate-500">{selectedMk?.kode_mk}</div>
            </div>
            <p className="text-xs text-red-500 mt-4">
              Peringatan: Tindakan ini tidak dapat dibatalkan. Mata kuliah yang sudah digunakan di dalam KRS atau Jadwal Kelas mungkin tidak bisa dihapus.
            </p>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsDeleteOpen(false)} disabled={isSubmitting}>Batal</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isSubmitting}>
              {isSubmitting ? 'Menghapus...' : 'Hapus'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

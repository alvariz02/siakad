'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Search, Plus, Edit, Trash2, AlertTriangle, Users, Clock, Building } from 'lucide-react';
import { saveKelasPerkuliahan, deleteKelasPerkuliahan } from '@/app/actions/prodi';

interface KelasProps {
  kelases: any[];
  mataKuliahs: any[];
  dosens: any[];
  tahunAkademiks: any[];
}

export default function KelasList({ kelases, mataKuliahs, dosens, tahunAkademiks }: KelasProps) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedKelas, setSelectedKelas] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    id: '',
    kode_mk: '',
    tahun_akademik_id: '',
    dosen_pengampu_id: '',
    kapasitas: '40',
    ruangan: '',
    hari: 'Senin',
    jam_mulai: '08:00',
    jam_selesai: '10:00',
  });

  const filteredKelas = kelases.filter(k => {
    const term = search.toLowerCase();
    return (
      k.mataKuliah?.nama?.toLowerCase().includes(term) ||
      k.mataKuliah?.kode_mk?.toLowerCase().includes(term) ||
      k.dosenPengampu?.nama?.toLowerCase().includes(term) ||
      k.tahunAkademik?.kode?.toLowerCase().includes(term)
    );
  });

  const formatTime = (dateObj: Date | string | null) => {
    if (!dateObj) return '';
    const d = new Date(dateObj);
    if (isNaN(d.getTime())) return dateObj as string;
    return d.toTimeString().slice(0, 5);
  };

  const handleOpenForm = (kelas?: any) => {
    if (kelas) {
      setSelectedKelas(kelas);
      setFormData({
        id: kelas.id.toString(),
        kode_mk: kelas.kode_mk,
        tahun_akademik_id: kelas.tahun_akademik_id.toString(),
        dosen_pengampu_id: kelas.dosen_pengampu_id.toString(),
        kapasitas: kelas.kapasitas?.toString() || '',
        ruangan: kelas.ruangan || '',
        hari: kelas.hari || 'Senin',
        jam_mulai: formatTime(kelas.jam_mulai),
        jam_selesai: formatTime(kelas.jam_selesai),
      });
    } else {
      setSelectedKelas(null);
      setFormData({
        id: '',
        kode_mk: mataKuliahs.length > 0 ? mataKuliahs[0].kode_mk : '',
        tahun_akademik_id: tahunAkademiks.length > 0 ? tahunAkademiks[0].id.toString() : '',
        dosen_pengampu_id: dosens.length > 0 ? dosens[0].user_id.toString() : '',
        kapasitas: '40',
        ruangan: '',
        hari: 'Senin',
        jam_mulai: '08:00',
        jam_selesai: '10:00',
      });
    }
    setIsOpen(true);
  };

  const handleOpenDelete = (kelas: any) => {
    setSelectedKelas(kelas);
    setIsDeleteOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const data = new FormData();
    if (selectedKelas) data.set('id', formData.id);
    data.set('kode_mk', formData.kode_mk);
    data.set('tahun_akademik_id', formData.tahun_akademik_id);
    data.set('dosen_pengampu_id', formData.dosen_pengampu_id);
    if (formData.kapasitas) data.set('kapasitas', formData.kapasitas);
    if (formData.ruangan) data.set('ruangan', formData.ruangan);
    if (formData.hari) data.set('hari', formData.hari);
    if (formData.jam_mulai) data.set('jam_mulai', formData.jam_mulai);
    if (formData.jam_selesai) data.set('jam_selesai', formData.jam_selesai);

    try {
      const res = await saveKelasPerkuliahan(data);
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
    if (!selectedKelas) return;
    setIsSubmitting(true);
    try {
      const res = await deleteKelasPerkuliahan(selectedKelas.id);
      if (res?.success) {
        setIsDeleteOpen(false);
      } else {
        alert(res?.error || 'Gagal menghapus kelas');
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
            placeholder="Cari mata kuliah, dosen, atau TA..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
        <Button onClick={() => handleOpenForm()} className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700">
          <Plus className="mr-2 h-4 w-4" /> Buka Kelas Baru
        </Button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Mata Kuliah</TableHead>
                <TableHead>Tahun Akademik</TableHead>
                <TableHead>Dosen Pengampu</TableHead>
                <TableHead>Jadwal & Ruangan</TableHead>
                <TableHead className="text-center">Kapasitas</TableHead>
                <TableHead className="text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredKelas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                    Tidak ada kelas yang ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filteredKelas.map((k) => (
                  <TableRow key={k.id} className="hover:bg-slate-50/50">
                    <TableCell>
                      <div className="font-semibold text-slate-900">{k.mataKuliah?.nama}</div>
                      <div className="text-xs font-mono text-slate-500">{k.kode_mk}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-slate-50">
                        {k.tahunAkademik?.kode}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-slate-700">{k.dosenPengampu?.nama || '-'}</div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-xs text-slate-600">
                          <Clock className="h-3 w-3" />
                          <span>{k.hari ? `${k.hari}, ` : ''}{k.jam_mulai ? `${formatTime(k.jam_mulai)}-${formatTime(k.jam_selesai)}` : 'TBD'}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-slate-600">
                          <Building className="h-3 w-3" />
                          <span>{k.ruangan || 'TBD'}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="inline-flex items-center gap-1 text-slate-700 font-medium bg-slate-100 px-2 py-1 rounded">
                        <Users className="h-3.5 w-3.5" />
                        <span>{k.kapasitas || '-'}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 text-blue-600 border-blue-200 hover:bg-blue-50"
                          onClick={() => handleOpenForm(k)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 text-red-600 border-red-200 hover:bg-red-50"
                          onClick={() => handleOpenDelete(k)}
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
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{selectedKelas ? 'Edit Kelas' : 'Buka Kelas Baru'}</DialogTitle>
            <DialogDescription>
              Tentukan mata kuliah, dosen pengampu, dan jadwal untuk kelas ini.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Mata Kuliah</label>
                <select
                  className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.kode_mk}
                  onChange={(e) => setFormData({...formData, kode_mk: e.target.value})}
                  required
                >
                  <option value="" disabled>Pilih Mata Kuliah...</option>
                  {mataKuliahs.map(mk => (
                    <option key={mk.kode_mk} value={mk.kode_mk}>{mk.kode_mk} - {mk.nama}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Tahun Akademik</label>
                <select
                  className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.tahun_akademik_id}
                  onChange={(e) => setFormData({...formData, tahun_akademik_id: e.target.value})}
                  required
                >
                  <option value="" disabled>Pilih TA...</option>
                  {tahunAkademiks.map(ta => (
                    <option key={ta.id} value={ta.id}>{ta.kode}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Dosen Pengampu</label>
              <select
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.dosen_pengampu_id}
                onChange={(e) => setFormData({...formData, dosen_pengampu_id: e.target.value})}
                required
              >
                <option value="" disabled>Pilih Dosen...</option>
                {dosens.map(d => (
                  <option key={d.user_id} value={d.user_id}>{d.nama}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Ruangan</label>
                <Input
                  value={formData.ruangan}
                  onChange={(e) => setFormData({...formData, ruangan: e.target.value})}
                  placeholder="e.g. RK-01"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Kapasitas</label>
                <Input
                  type="number"
                  min="1"
                  max="200"
                  value={formData.kapasitas}
                  onChange={(e) => setFormData({...formData, kapasitas: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Hari</label>
                <select
                  className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.hari}
                  onChange={(e) => setFormData({...formData, hari: e.target.value})}
                >
                  <option value="Senin">Senin</option>
                  <option value="Selasa">Selasa</option>
                  <option value="Rabu">Rabu</option>
                  <option value="Kamis">Kamis</option>
                  <option value="Jumat">Jumat</option>
                  <option value="Sabtu">Sabtu</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Jam Mulai</label>
                <Input
                  type="time"
                  value={formData.jam_mulai}
                  onChange={(e) => setFormData({...formData, jam_mulai: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Jam Selesai</label>
                <Input
                  type="time"
                  value={formData.jam_selesai}
                  onChange={(e) => setFormData({...formData, jam_selesai: e.target.value})}
                />
              </div>
            </div>

            <DialogFooter className="pt-4 mt-2 border-t">
              <Button type="button" variant="ghost" onClick={() => setIsOpen(false)} disabled={isSubmitting}>Batal</Button>
              <Button type="submit" disabled={isSubmitting} className="bg-emerald-600 hover:bg-emerald-700">
                {isSubmitting ? 'Menyimpan...' : 'Simpan Kelas'}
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
              Hapus Kelas
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-slate-600 mb-2">
              Apakah Anda yakin ingin menghapus kelas ini?
            </p>
            <div className="p-3 bg-slate-50 border rounded-md">
              <div className="font-semibold">{selectedKelas?.mataKuliah?.nama}</div>
              <div className="text-sm text-slate-500">Dosen: {selectedKelas?.dosenPengampu?.nama}</div>
            </div>
            <p className="text-xs text-red-500 mt-4">
              Peringatan: Tindakan ini tidak dapat dibatalkan. Data nilai dan KRS mahasiswa di kelas ini mungkin akan terhapus.
            </p>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsDeleteOpen(false)} disabled={isSubmitting}>Batal</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isSubmitting}>
              {isSubmitting ? 'Menghapus...' : 'Hapus Kelas'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

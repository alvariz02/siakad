'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, KeyRound } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { createPengguna, resetPassword } from '@/app/actions/admin';
import { Badge } from '@/components/ui/badge';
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

interface PenggunaListProps {
  penggunas: any[];
}

export default function PenggunaList({ penggunas }: PenggunaListProps) {
  const [search, setSearch] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetId, setResetId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ username: '', peran: 'mahasiswa', password: 'password123' });

  const filteredPenggunas = penggunas.filter((p) => {
    const term = search.toLowerCase();
    return (
      p.username.toLowerCase().includes(term) ||
      p.peran.toLowerCase().includes(term)
    );
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.username || !formData.peran) {
      alert('Username dan Peran wajib diisi');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await createPengguna(formData);
      if (res?.success) {
        setIsAddOpen(false);
        setFormData({ username: '', peran: 'mahasiswa', password: 'password123' });
        alert(res.message);
      } else {
        alert(res?.error || 'Gagal menambahkan pengguna');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (id: number, username: string) => {
    if (!confirm(`Anda yakin ingin mereset password untuk user '${username}' ke 'password123'?`)) return;
    
    setResetId(id);
    try {
      const res = await resetPassword(id);
      if (res?.success) {
        alert(res.message);
      } else {
        alert(res?.error || 'Gagal mereset password');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setResetId(null);
    }
  };

  const getRoleBadge = (peran: string) => {
    switch (peran) {
      case 'admin': return <Badge className="bg-red-100 text-red-800">Admin</Badge>;
      case 'dosen': return <Badge className="bg-blue-100 text-blue-800">Dosen</Badge>;
      case 'mahasiswa': return <Badge className="bg-emerald-100 text-emerald-800">Mahasiswa</Badge>;
      case 'staf_prodi': return <Badge className="bg-purple-100 text-purple-800">Staf Prodi</Badge>;
      case 'staf_keuangan': return <Badge className="bg-amber-100 text-amber-800">Staf Keu</Badge>;
      case 'staf_akademik': return <Badge className="bg-orange-100 text-orange-800">Staf Akad</Badge>;
      default: return <Badge className="bg-slate-100 text-slate-800">{peran}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and control */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari username atau peran..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
        <Button onClick={() => setIsAddOpen(true)} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700">
          <Plus className="mr-2 h-4 w-4" /> Tambah Pengguna
        </Button>
      </div>

      {/* Table List */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-16 text-center">ID</TableHead>
                <TableHead>Username</TableHead>
                <TableHead>Peran</TableHead>
                <TableHead>Terakhir Login</TableHead>
                <TableHead className="text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPenggunas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                    Tidak ada data pengguna ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                filteredPenggunas.map((p) => (
                  <TableRow key={p.id} className="hover:bg-slate-50/50">
                    <TableCell className="text-center text-slate-500">{p.id}</TableCell>
                    <TableCell className="font-mono font-medium">{p.username}</TableCell>
                    <TableCell>{getRoleBadge(p.peran)}</TableCell>
                    <TableCell className="text-sm text-slate-500">
                      {p.last_login ? new Date(p.last_login).toLocaleString('id-ID') : '-'}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="text-amber-600 border-amber-200 hover:bg-amber-50"
                        onClick={() => handleResetPassword(p.id, p.username)}
                        disabled={resetId === p.id}
                      >
                        <KeyRound className="mr-2 h-3.5 w-3.5" /> 
                        {resetId === p.id ? 'Mereset...' : 'Reset Pass'}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleAdd}>
            <DialogHeader>
              <DialogTitle>Tambah Pengguna Baru</DialogTitle>
              <DialogDescription>
                Buat akun pengguna baru. Password default adalah <strong>password123</strong>.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="username">Username (NPM / NIDN / NIP)</Label>
                <Input
                  id="username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  placeholder="Masukkan username"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label>Peran / Role</Label>
                <Select
                  value={formData.peran}
                  onValueChange={(val) => setFormData({ ...formData, peran: val || 'mahasiswa' })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Peran" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mahasiswa">Mahasiswa</SelectItem>
                    <SelectItem value="dosen">Dosen</SelectItem>
                    <SelectItem value="staf_prodi">Staf Prodi</SelectItem>
                    <SelectItem value="staf_akademik">Staf Akademik</SelectItem>
                    <SelectItem value="staf_keuangan">Staf Keuangan</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} disabled={isSubmitting}>
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700">
                {isSubmitting ? 'Menyimpan...' : 'Simpan Pengguna'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

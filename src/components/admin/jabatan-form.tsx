'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ShieldCheck, UserCheck, Trash } from 'lucide-react';
import { setJabatan } from '@/app/actions/admin';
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

interface JabatanFormProps {
  jabatans: any[];
  dosens: any[];
  fakultases: any[];
  prodis: any[];
}

export default function JabatanForm({ jabatans, dosens, fakultases, prodis }: JabatanFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    dosen_id: '',
    jabatan: 'kaprodi',
    fakultas_id: '',
    prodi_id: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.dosen_id || !formData.jabatan) {
      alert('Mohon pilih Dosen dan Jabatan');
      return;
    }

    if (formData.jabatan === 'dekan' && !formData.fakultas_id) {
      alert('Mohon pilih Fakultas untuk Dekan');
      return;
    }

    if (formData.jabatan === 'kaprodi' && !formData.prodi_id) {
      alert('Mohon pilih Prodi untuk Kaprodi');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await setJabatan({
        dosen_id: parseInt(formData.dosen_id),
        jabatan: formData.jabatan,
        fakultas_id: formData.jabatan === 'dekan' ? parseInt(formData.fakultas_id) : undefined,
        prodi_id: formData.jabatan === 'kaprodi' ? parseInt(formData.prodi_id) : undefined
      });

      if (res?.success) {
        setIsOpen(false);
        setFormData({ dosen_id: '', jabatan: 'kaprodi', fakultas_id: '', prodi_id: '' });
        alert(res.message);
      } else {
        alert(res?.error || 'Gagal menetapkan jabatan');
      }
    } catch (err) {
      alert('Terjadi kesalahan network');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setIsOpen(true)} className="bg-indigo-600 hover:bg-indigo-700">
          <UserCheck className="mr-2 h-4 w-4" /> Tetapkan Jabatan Baru
        </Button>
      </div>

      <Card className="shadow-sm border-t-4 border-t-indigo-500">
        <CardHeader>
          <CardTitle className="text-xl">Jabatan Struktural Aktif</CardTitle>
          <CardDescription>
            Daftar Dekan dan Kepala Program Studi (Kaprodi) yang saat ini aktif menjabat.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="w-16 text-center">No</TableHead>
                  <TableHead>Nama Dosen</TableHead>
                  <TableHead>Jabatan</TableHead>
                  <TableHead>Unit Kerja</TableHead>
                  <TableHead>Tanggal Mulai</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jabatans.filter(j => j.tgl_selesai === null).length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                      Tidak ada jabatan struktural aktif saat ini.
                    </TableCell>
                  </TableRow>
                ) : (
                  jabatans.filter(j => j.tgl_selesai === null).map((job, index) => (
                    <TableRow key={job.id} className="hover:bg-slate-50/50">
                      <TableCell className="text-center text-slate-500">{index + 1}</TableCell>
                      <TableCell className="font-semibold text-slate-800">{job.dosen.nama}</TableCell>
                      <TableCell className="capitalize font-medium">
                        {job.jabatan === 'dekan' ? (
                          <span className="text-indigo-700 font-bold">Dekan</span>
                        ) : (
                          <span className="text-purple-700 font-bold">Kaprodi</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {job.jabatan === 'dekan' ? (
                          <span>Fakultas {job.fakultas?.nama}</span>
                        ) : (
                          <span>Prodi {job.prodi?.nama}</span>
                        )}
                      </TableCell>
                      <TableCell>{job.tgl_mulai ? new Date(job.tgl_mulai).toLocaleDateString('id-ID') : '-'}</TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
                          Aktif
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[450px]">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Tetapkan Jabatan Struktural</DialogTitle>
              <DialogDescription>
                Pilih dosen dan tetapkan posisinya sebagai Dekan atau Kaprodi. Jabatan lama pada unit kerja yang sama akan otomatis dinonaktifkan.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Pilih Dosen</Label>
                <Select
                  value={formData.dosen_id}
                  onValueChange={(val) => setFormData({ ...formData, dosen_id: val || '' })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Dosen" />
                  </SelectTrigger>
                  <SelectContent>
                    {dosens.map((d) => (
                      <SelectItem key={d.user_id} value={d.user_id.toString()}>
                        {d.nama} {d.gelar ? `, ${d.gelar}` : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>Jenis Jabatan</Label>
                <Select
                  value={formData.jabatan}
                  onValueChange={(val) => setFormData({ ...formData, jabatan: val || 'kaprodi' })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Jabatan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dekan">Dekan (Fakultas)</SelectItem>
                    <SelectItem value="kaprodi">Kaprodi (Program Studi)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.jabatan === 'dekan' && (
                <div className="grid gap-2">
                  <Label>Fakultas</Label>
                  <Select
                    value={formData.fakultas_id}
                    onValueChange={(val) => setFormData({ ...formData, fakultas_id: val || '' })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Fakultas" />
                    </SelectTrigger>
                    <SelectContent>
                      {fakultases.map((f) => (
                        <SelectItem key={f.id} value={f.id.toString()}>{f.nama}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.jabatan === 'kaprodi' && (
                <div className="grid gap-2">
                  <Label>Program Studi</Label>
                  <Select
                    value={formData.prodi_id}
                    onValueChange={(val) => setFormData({ ...formData, prodi_id: val || '' })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Program Studi" />
                    </SelectTrigger>
                    <SelectContent>
                      {prodis.map((p) => (
                        <SelectItem key={p.id} value={p.id.toString()}>{p.nama}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Batal</Button>
              <Button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700">Simpan Jabatan</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

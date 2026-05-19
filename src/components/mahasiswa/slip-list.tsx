'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileWarning, Receipt, Printer } from 'lucide-react';
import { requestSlipKeuangan } from '@/app/actions/mahasiswa';

export default function MhsSlipKeuanganList({ slips, canRequest }: { slips: any[], canRequest: boolean }) {
  const [loading, setLoading] = useState(false);

  const handleMintaSlip = async () => {
    setLoading(true);
    try {
      const res = await requestSlipKeuangan();
      if (res?.success) {
        alert(res.message);
      } else {
        alert(res?.error || 'Gagal meminta slip');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Slip Keuangan</h1>
          <p className="text-slate-500">Kelola slip administrasi keuangan Anda</p>
        </div>
        <Button onClick={handleMintaSlip} disabled={loading || !canRequest} className="bg-purple-600 hover:bg-purple-700">
          <Receipt className="mr-2 h-4 w-4" />
          {loading ? 'Memproses...' : 'Minta Slip Baru'}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Riwayat Slip Keuangan</CardTitle>
              <CardDescription>Daftar slip keuangan yang pernah Anda minta</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead>Kode Unik</TableHead>
                      <TableHead>Tahun Akademik</TableHead>
                      <TableHead>Tanggal Dibuat</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {slips.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-6 text-slate-500">Belum ada riwayat slip keuangan.</TableCell>
                      </TableRow>
                    ) : slips.map((slip) => (
                      <TableRow key={slip.id}>
                        <TableCell className="font-medium text-slate-900">
                          {slip.kode_unik || <span className="text-slate-400 italic font-normal">Menunggu Terbit</span>}
                        </TableCell>
                        <TableCell>{slip.tahunAkademik.kode}</TableCell>
                        <TableCell>{new Date(slip.tgl_dibuat).toLocaleDateString('id-ID')}</TableCell>
                        <TableCell>
                          {slip.status === 'aktif' ? (
                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                              Aktif
                            </span>
                          ) : slip.status === 'menunggu' ? (
                            <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                              Menunggu
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/10">
                              Digunakan
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm" disabled={slip.status !== 'aktif'}>
                            <Printer className="mr-2 h-3.5 w-3.5" /> Cetak PDF
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="shadow-sm bg-purple-50 border-purple-100">
            <CardHeader>
              <CardTitle className="text-purple-900 flex items-center gap-2 text-lg">
                <FileWarning className="h-5 w-5 text-purple-600" />
                Informasi Penting
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-purple-800 space-y-3">
              <p>
                <strong>1. Bebas Administrasi:</strong> Mahasiswa UNIPAS yang biayanya ditanggung Pemda <strong>tetap diwajibkan</strong> memiliki Slip Keuangan setiap semesternya.
              </p>
              <p>
                <strong>2. Penggunaan:</strong> Slip yang berstatus <strong>Aktif</strong> (telah diterbitkan oleh Staf Keuangan) akan digunakan sebagai syarat mutlak untuk mengisi KRS.
              </p>
              <p>
                <strong>3. Jadwal:</strong> Permintaan slip hanya dapat dilakukan selama periode registrasi keuangan dibuka.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

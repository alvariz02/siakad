'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, Clock, Save, Info } from 'lucide-react';
import { saveJadwalKrs } from '@/app/actions/prodi';

interface JadwalProps {
  tahunAkademik: any;
  jadwal: any | null;
}

export default function JadwalForm({ tahunAkademik, jadwal }: JadwalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Format to standard datetime-local string (YYYY-MM-DDThh:mm)
  const formatForInput = (dateStr?: string | Date) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '';
    
    // Convert to local time string that input[type=datetime-local] expects
    const tzOffset = d.getTimezoneOffset() * 60000; 
    const localISOTime = (new Date(d.getTime() - tzOffset)).toISOString().slice(0, 16);
    return localISOTime;
  };

  const [tglBuka, setTglBuka] = useState(formatForInput(jadwal?.tgl_buka));
  const [tglTutup, setTglTutup] = useState(formatForInput(jadwal?.tgl_tutup));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tglBuka || !tglTutup) {
      alert('Mohon lengkapi tanggal buka dan tutup');
      return;
    }

    if (new Date(tglBuka) >= new Date(tglTutup)) {
      alert('Tanggal tutup harus lebih besar dari tanggal buka');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await saveJadwalKrs(tahunAkademik.id, tglBuka, tglTutup);
      if (res?.success) {
        alert(res.message);
      } else {
        alert(res?.error || 'Terjadi kesalahan sistem');
      }
    } catch (err) {
      alert('Network error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isActive = jadwal && new Date() >= new Date(jadwal.tgl_buka) && new Date() <= new Date(jadwal.tgl_tutup);

  return (
    <Card className="max-w-2xl mx-auto shadow-sm">
      <CardHeader className="bg-slate-50 border-b">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl text-slate-800">Pengaturan Jadwal KRS</CardTitle>
            <CardDescription className="mt-1">
              Atur periode mahasiswa dapat melakukan pengisian Kartu Rencana Studi
            </CardDescription>
          </div>
          {isActive ? (
             <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold flex items-center border border-emerald-200">
               <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span> Sedang Buka
             </div>
          ) : (
            <div className="px-3 py-1 bg-slate-200 text-slate-600 rounded-full text-xs font-semibold flex items-center">
               <span className="w-2 h-2 rounded-full bg-slate-400 mr-2"></span> Ditutup
             </div>
          )}
        </div>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6 pt-6">
          <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <span className="font-semibold">Tahun Akademik Aktif:</span> {tahunAkademik.kode} (Semester {tahunAkademik.semester})
              <br />
              Jadwal yang Anda atur ini akan berlaku secara global untuk seluruh mahasiswa. Pastikan rentang waktu telah disepakati bersama.
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-700 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-slate-400" /> Waktu Buka KRS
              </label>
              <Input
                type="datetime-local"
                value={tglBuka}
                onChange={(e) => setTglBuka(e.target.value)}
                required
                className="w-full"
              />
              <p className="text-xs text-slate-500">Mahasiswa baru bisa mulai mengisi KRS setelah waktu ini.</p>
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-700 flex items-center">
                <Clock className="w-4 h-4 mr-2 text-slate-400" /> Waktu Tutup KRS
              </label>
              <Input
                type="datetime-local"
                value={tglTutup}
                onChange={(e) => setTglTutup(e.target.value)}
                required
                className="w-full"
              />
              <p className="text-xs text-slate-500">Akses pengisian KRS akan otomatis terkunci pada waktu ini.</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-slate-50 border-t flex justify-end py-4">
          <Button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700">
            {isSubmitting ? 'Menyimpan...' : (
              <>
                <Save className="w-4 h-4 mr-2" /> Simpan Pengaturan Jadwal
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

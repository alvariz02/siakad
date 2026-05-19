'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, Clock, Save, Info } from 'lucide-react';
import { saveJadwalAkademik } from '@/app/actions/akademik';

interface JadwalProps {
  tahunAkademik: any;
  jadwal: any | null;
}

export default function JadwalAkademikForm({ tahunAkademik, jadwal }: JadwalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Format to standard datetime-local string (YYYY-MM-DDThh:mm)
  const formatForInput = (dateStr?: string | Date) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '';
    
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
      const res = await saveJadwalAkademik(tahunAkademik.id, tglBuka, tglTutup);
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
            <CardTitle className="text-xl text-slate-800">Pengaturan Jadwal Registrasi Akademik</CardTitle>
            <CardDescription className="mt-1">
              Atur periode mahasiswa dapat menyerahkan KRS fisik untuk mendapatkan Slip Akademik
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
          <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg flex items-start gap-3">
            <Info className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
            <div className="text-sm text-orange-800">
              <span className="font-semibold">Tahun Akademik Aktif:</span> {tahunAkademik.kode} (Semester {tahunAkademik.semester})
              <br />
              Atur waktu mulai dan selesai untuk penyerahan KRS fisik dan pencetakan Slip Akademik di BAAK.
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-700 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-slate-400" /> Waktu Buka
              </label>
              <Input
                type="datetime-local"
                value={tglBuka}
                onChange={(e) => setTglBuka(e.target.value)}
                required
                className="w-full"
              />
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-700 flex items-center">
                <Clock className="w-4 h-4 mr-2 text-slate-400" /> Waktu Tutup
              </label>
              <Input
                type="datetime-local"
                value={tglTutup}
                onChange={(e) => setTglTutup(e.target.value)}
                required
                className="w-full"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-slate-50 border-t flex justify-end py-4">
          <Button type="submit" disabled={isSubmitting} className="bg-orange-600 hover:bg-orange-700">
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

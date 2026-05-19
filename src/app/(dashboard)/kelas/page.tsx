import { getSession } from '@/app/actions/auth';
import prisma from '@/lib/prisma';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, BookOpen, Building, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';

/**
 * Page: /kelas
 * Shows a list of classes taught by the logged‑in dosen.
 * Uses server‑side data fetching with Prisma.
 */
export default async function KelasPage() {
  // Retrieve session (contains peran & user id)
  const session = await getSession();
  if (!session || session.peran !== 'dosen') {
    // If not a dosen, redirect to dashboard (client‑side guard also exists)
    return (
      <div className="flex items-center justify-center h-full p-8">
        <p className="text-lg text-muted-foreground">Anda tidak memiliki akses ke halaman ini.</p>
      </div>
    );
  }

  // Fetch kelas where dosen is the pengampu
  const kelasList = await prisma.kelasPerkuliahan.findMany({
    where: { dosen_pengampu_id: session.userId },
    include: {
      mataKuliah: true,
      tahunAkademik: true,
      bobotPenilaian: true,
      dosenPengampu: true,
    },
    orderBy: { id: 'asc' },
  });

  return (
    <section className="p-6 md:p-8 space-y-6">
      <header className="flex items-center gap-4">
        <LayoutDashboard className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold">Kelas Perkuliahan Saya</h1>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {kelasList.map((kelas) => (
          <Card key={kelas.id} className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-primary/10 p-4">
              <CardTitle className="flex items-center gap-2 text-primary">
                <BookOpen className="h-5 w-5" />
                {kelas.mataKuliah.kode_mk} – {kelas.mataKuliah.nama}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4" />
                <span>{kelas.dosenPengampu?.nama ?? '—'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4" />
                <span>{kelas.tahunAkademik?.kode ?? '-'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4" />
                <span>{kelas.hari ?? '-'} {kelas.jam_mulai ? `${kelas.jam_mulai.toTimeString().slice(0,5)}–${kelas.jam_selesai?.toTimeString().slice(0,5)}` : ''}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Building className="h-4 w-4" />
                <span>{kelas.ruangan ?? '-'} (kapasitas {kelas.kapasitas ?? '-'} mahasiswa)</span>
              </div>
            </CardContent>
            <CardFooter className="p-4 bg-muted/30 flex flex-wrap gap-2 items-center justify-between">
              <div className="flex gap-2 items-center">
                <Badge variant="secondary">SKS {kelas.mataKuliah.sks}</Badge>
                {kelas.bobotPenilaian && (
                  <Badge variant="outline" className="text-xs bg-slate-50 border-slate-200">
                    Bobot: {kelas.bobotPenilaian.persen_kehadiran ?? 10}/{kelas.bobotPenilaian.persen_tugas ?? 20}/{kelas.bobotPenilaian.persen_uts ?? 30}/{kelas.bobotPenilaian.persen_uas ?? 40}
                  </Badge>
                )}
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/kelas/${kelas.id}/bobot`}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-md hover:bg-slate-100/80 transition-all border border-slate-200"
                >
                  Bobot
                </Link>
                <Link
                  href={`/kelas/${kelas.id}/nilai`}
                  className="text-xs font-bold text-white bg-primary hover:bg-primary/90 px-3 py-1.5 rounded-md shadow-sm transition-all"
                >
                  Input Nilai
                </Link>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}

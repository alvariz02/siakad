/* src/app/(dashboard)/kelas/[id]/bobot/page.tsx */

import { getSession } from '@/app/actions/auth';
import prisma from '@/lib/prisma';
import BobotForm from '@/components/kelas/bobot-form';
import { ArrowLeft, BookOpen, Scale, Calendar } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Atur Bobot Penilaian - SIAKAD UNIPAS',
  description: 'Pengaturan persentase bobot nilai komponen mata kuliah oleh dosen pengampu',
};

interface PageProps {
  params: Promise<{ id: string }> | { id: string };
}

export default async function BobotPage({ params }: PageProps) {
  // Resolve params if promise
  const resolvedParams = await params;
  const kelasId = Number(resolvedParams.id);

  const session = await getSession();
  if (!session || session.peran !== 'dosen') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center space-y-3">
        <Scale className="h-16 w-16 text-rose-500 animate-pulse" />
        <h2 className="text-xl font-bold text-slate-800">Akses Ditolak</h2>
        <p className="text-sm text-slate-500 max-w-sm">
          Anda tidak memiliki izin untuk mengakses halaman pengaturan bobot penilaian ini. Modul ini hanya dapat diakses oleh Dosen Pengampu.
        </p>
        <Link href="/dashboard">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold shadow hover:bg-primary/95 transition-all">
            Kembali ke Dashboard
          </button>
        </Link>
      </div>
    );
  }

  // Load class details
  const kelas = await prisma.kelasPerkuliahan.findUnique({
    where: { id: kelasId },
    include: {
      mataKuliah: true,
      tahunAkademik: true,
    },
  });

  if (!kelas) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center space-y-3">
        <h2 className="text-xl font-bold text-slate-800">Kelas Tidak Ditemukan</h2>
        <p className="text-sm text-slate-500">
          Kelas perkuliahan dengan ID tersebut tidak ditemukan di database.
        </p>
        <Link href="/kelas">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold shadow hover:bg-primary/95 transition-all">
            Daftar Kelas Ajar
          </button>
        </Link>
      </div>
    );
  }

  // Load existing bobot if any
  const existing = await prisma.bobotPenilaian.findUnique({
    where: { kelas_id: kelasId },
  });

  const defaults = existing
    ? {
        kehadiran: existing.persen_kehadiran ?? 10,
        tugas: existing.persen_tugas ?? 20,
        uts: existing.persen_uts ?? 30,
        uas: existing.persen_uas ?? 40,
      }
    : {
        kehadiran: 10,
        tugas: 20,
        uts: 30,
        uas: 40,
      };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header section with back link */}
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between border-b pb-5">
        <div className="space-y-1">
          <Link href="/kelas" className="inline-flex items-center text-sm font-semibold text-primary hover:underline gap-1 mb-2 group">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Kembali ke Kelas Ajar
          </Link>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Scale className="h-8 w-8 text-primary" />
            Bobot Penilaian Kelas
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 font-medium pt-1">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-slate-400" />
              {kelas.mataKuliah.kode_mk} - {kelas.mataKuliah.nama} ({kelas.mataKuliah.sks} SKS)
            </span>
            <span className="hidden md:inline text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-slate-400" />
              Tahun Akademik: {kelas.tahunAkademik.kode} - Semester {kelas.tahunAkademik.semester}
            </span>
          </div>
        </div>
      </header>

      {/* Main Form Component */}
      <div className="py-4">
        <BobotForm kelasId={kelasId} defaults={defaults} />
      </div>
    </div>
  );
}

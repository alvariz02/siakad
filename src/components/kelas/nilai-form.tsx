'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { saveNilai } from '@/app/actions/dosen';
import { Search, Save, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface StudentRow {
  id: number;
  mahasiswa: {
    user_id: number;
    npm: string;
    nama: string;
  } | null;
}

interface GradeWeight {
  persen_kehadiran: number | null;
  persen_tugas: number | null;
  persen_uts: number | null;
  persen_uas: number | null;
}

interface ExistingGrade {
  mahasiswa_id: number;
  kehadiran: any;
  tugas: any;
  uts: any;
  uas: any;
  nilai_akhir: any;
  huruf_mutu: string | null;
}

interface NilaiFormProps {
  kelasId: number;
  mahasiswaList: StudentRow[];
  existingGrades: ExistingGrade[];
  bobot: GradeWeight | null;
}

export default function NilaiForm({
  kelasId,
  mahasiswaList,
  existingGrades,
  bobot,
}: NilaiFormProps) {
  // Convert weights to decimal multiplier
  const wKehadiran = bobot?.persen_kehadiran !== null && bobot?.persen_kehadiran !== undefined ? Number(bobot.persen_kehadiran) / 100 : 0.10;
  const wTugas = bobot?.persen_tugas !== null && bobot?.persen_tugas !== undefined ? Number(bobot.persen_tugas) / 100 : 0.20;
  const wUts = bobot?.persen_uts !== null && bobot?.persen_uts !== undefined ? Number(bobot.persen_uts) / 100 : 0.30;
  const wUas = bobot?.persen_uas !== null && bobot?.persen_uas !== undefined ? Number(bobot.persen_uas) / 100 : 0.40;

  // Search filter
  const [search, setSearch] = useState('');

  // Grades local state
  const initialGradesMap = new Map<number, { kehadiran: number; tugas: number; uts: number; uas: number }>();
  existingGrades.forEach((g) => {
    initialGradesMap.set(g.mahasiswa_id, {
      kehadiran: g.kehadiran ? Number(g.kehadiran) : 0,
      tugas: g.tugas ? Number(g.tugas) : 0,
      uts: g.uts ? Number(g.uts) : 0,
      uas: g.uas ? Number(g.uas) : 0,
    });
  });

  const [grades, setGrades] = useState<{ [mhsId: number]: { kehadiran: number; tugas: number; uts: number; uas: number } }>(
    mahasiswaList.reduce((acc, m) => {
      if (!m.mahasiswa) return acc;
      const mId = m.mahasiswa.user_id;
      const existing = initialGradesMap.get(mId);
      acc[mId] = existing ?? { kehadiran: 0, tugas: 0, uts: 0, uas: 0 };
      return acc;
    }, {} as any)
  );

  // Loading/success state per student
  const [rowStatus, setRowStatus] = useState<{ [mhsId: number]: { loading: boolean; success: boolean; error?: string } }>({});

  const handleInputChange = (mhsId: number, field: 'kehadiran' | 'tugas' | 'uts' | 'uas', val: string) => {
    let num = Number(val);
    if (num < 0) num = 0;
    if (num > 100) num = 100;
    setGrades((prev) => ({
      ...prev,
      [mhsId]: {
        ...prev[mhsId],
        [field]: num,
      },
    }));
    // Reset status on change
    setRowStatus((prev) => ({
      ...prev,
      [mhsId]: { loading: false, success: false },
    }));
  };

  const calculateFinalScore = (kehadiran: number, tugas: number, uts: number, uas: number) => {
    const total = kehadiran * wKehadiran + tugas * wTugas + uts * wUts + uas * wUas;
    return Number(total.toFixed(2));
  };

  const getLetterGrade = (score: number) => {
    if (score >= 85) return { letter: 'A', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
    if (score >= 70) return { letter: 'B', bg: 'bg-blue-100 text-blue-800 border-blue-300' };
    if (score >= 55) return { letter: 'C', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
    if (score >= 40) return { letter: 'D', bg: 'bg-orange-100 text-orange-800 border-orange-300' };
    return { letter: 'E', bg: 'bg-rose-100 text-rose-800 border-rose-300' };
  };

  const saveStudentGrade = async (mhsId: number) => {
    const studentGrades = grades[mhsId];
    if (!studentGrades) return;

    setRowStatus((prev) => ({
      ...prev,
      [mhsId]: { loading: true, success: false },
    }));

    const form = new FormData();
    form.set('kelasId', kelasId.toString());
    form.set('mahasiswaId', mhsId.toString());
    form.set('kehadiran', studentGrades.kehadiran.toString());
    form.set('tugas', studentGrades.tugas.toString());
    form.set('uts', studentGrades.uts.toString());
    form.set('uas', studentGrades.uas.toString());

    try {
      const res = await saveNilai(form);
      if (res?.success) {
        setRowStatus((prev) => ({
          ...prev,
          [mhsId]: { loading: false, success: true },
        }));
      } else {
        setRowStatus((prev) => ({
          ...prev,
          [mhsId]: { loading: false, success: false, error: res?.error ?? 'Gagal menyimpan' },
        }));
      }
    } catch (err: any) {
      setRowStatus((prev) => ({
        ...prev,
        [mhsId]: { loading: false, success: false, error: err.message || 'Error server' },
      }));
    }
  };

  // Filter list
  const filteredList = mahasiswaList.filter((m) => {
    if (!m.mahasiswa) return false;
    const name = m.mahasiswa.nama.toLowerCase();
    const npm = m.mahasiswa.npm.toLowerCase();
    const term = search.toLowerCase();
    return name.includes(term) || npm.includes(term);
  });

  return (
    <div className="space-y-6">
      {/* Bobot summary alert */}
      <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-semibold text-blue-900 block text-sm">Bobot Penilaian Aktif:</span>
          <span className="text-xs text-blue-700">
            Kehadiran: {wKehadiran * 100}% | Tugas: {wTugas * 100}% | UTS: {wUts * 100}% | UAS: {wUas * 100}%
          </span>
        </div>
        <Link
          href={`/kelas/${kelasId}/bobot`}
          className="inline-flex items-center justify-center rounded-lg border border-blue-300 text-xs font-semibold text-blue-800 hover:bg-blue-100/80 px-3 py-1.5 h-8 transition-all bg-white"
        >
          Edit Persentase Bobot
        </Link>
      </div>

      {/* Search and control */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari NPM atau nama mahasiswa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium w-full sm:w-auto text-right">
          Menampilkan {filteredList.length} dari {mahasiswaList.length} mahasiswa terdaftar
        </div>
      </div>

      {/* Grid / Table container */}
      <div className="overflow-hidden border border-slate-200 rounded-xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold text-xs uppercase tracking-wider">
                <th className="px-6 py-4 w-12 text-center">No</th>
                <th className="px-6 py-4">Mahasiswa</th>
                <th className="px-4 py-4 w-28 text-center">Kehadiran</th>
                <th className="px-4 py-4 w-28 text-center">Tugas</th>
                <th className="px-4 py-4 w-28 text-center">UTS</th>
                <th className="px-4 py-4 w-28 text-center">UAS</th>
                <th className="px-6 py-4 w-32 text-center">Nilai Akhir</th>
                <th className="px-6 py-4 w-36 text-center">Mutu</th>
                <th className="px-6 py-4 w-36 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-slate-400">
                    Tidak ada data mahasiswa ditemukan.
                  </td>
                </tr>
              ) : (
                filteredList.map((row, idx) => {
                  if (!row.mahasiswa) return null;
                  const mId = row.mahasiswa.user_id;
                  const mGrades = grades[mId] || { kehadiran: 0, tugas: 0, uts: 0, uas: 0 };
                  const finalScore = calculateFinalScore(
                    mGrades.kehadiran,
                    mGrades.tugas,
                    mGrades.uts,
                    mGrades.uas
                  );
                  const letterGrade = getLetterGrade(finalScore);
                  const status = rowStatus[mId] || { loading: false, success: false };

                  return (
                    <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-400 text-center">{idx + 1}</td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{row.mahasiswa.nama}</div>
                        <div className="text-xs text-slate-500 font-mono">{row.mahasiswa.npm}</div>
                      </td>
                      <td className="px-4 py-4">
                        <Input
                          type="number"
                          min={0}
                          max={100}
                          value={mGrades.kehadiran}
                          onChange={(e) => handleInputChange(mId, 'kehadiran', e.target.value)}
                          className="h-9 w-20 mx-auto text-center"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <Input
                          type="number"
                          min={0}
                          max={100}
                          value={mGrades.tugas}
                          onChange={(e) => handleInputChange(mId, 'tugas', e.target.value)}
                          className="h-9 w-20 mx-auto text-center"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <Input
                          type="number"
                          min={0}
                          max={100}
                          value={mGrades.uts}
                          onChange={(e) => handleInputChange(mId, 'uts', e.target.value)}
                          className="h-9 w-20 mx-auto text-center"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <Input
                          type="number"
                          min={0}
                          max={100}
                          value={mGrades.uas}
                          onChange={(e) => handleInputChange(mId, 'uas', e.target.value)}
                          className="h-9 w-20 mx-auto text-center"
                        />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-bold text-slate-800 text-base">{finalScore}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Badge className={`px-3 py-1 font-bold border rounded-md shadow-sm transition-all ${letterGrade.bg}`}>
                          {letterGrade.letter}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col items-center justify-center gap-1">
                          <Button
                            size="sm"
                            disabled={status.loading}
                            onClick={() => saveStudentGrade(mId)}
                            className="bg-primary hover:bg-primary/95 text-white w-full max-w-[100px] h-8 flex items-center justify-center gap-1.5 transition-all shadow-sm"
                          >
                            {status.loading ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Save className="h-3.5 w-3.5" />
                            )}
                            {status.loading ? '...' : 'Simpan'}
                          </Button>
                          {status.success && (
                            <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1 animate-pulse">
                              <CheckCircle className="h-3 w-3" /> Tersimpan
                            </span>
                          )}
                          {status.error && (
                            <span className="text-[10px] font-semibold text-rose-600 flex items-center gap-1" title={status.error}>
                              <AlertCircle className="h-3 w-3" /> Error
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

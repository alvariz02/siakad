/* src/app/actions/dosen.ts */

'use server';

import prisma from '@/lib/prisma';
import { z } from 'zod';

// Zod schema for validation of incoming form data
const NilaiSchema = z.object({
  kelasId: z.coerce.number().int().positive(),
  mahasiswaId: z.coerce.number().int().positive(),
  kehadiran: z.coerce.number().min(0).max(100),
  tugas: z.coerce.number().min(0).max(100),
  uts: z.coerce.number().min(0).max(100),
  uas: z.coerce.number().min(0).max(100),
});

/**
 * Server Action: Save or update a Nilai record.
 * Returns a plain object that can be consumed by the client side.
 */
export async function saveNilai(formData: FormData) {
  // Extract raw values from FormData
  const raw = {
    kelasId: formData.get('kelasId'),
    mahasiswaId: formData.get('mahasiswaId'),
    kehadiran: formData.get('kehadiran'),
    tugas: formData.get('tugas'),
    uts: formData.get('uts'),
    uas: formData.get('uas'),
  };

  const parseResult = NilaiSchema.safeParse(raw);
  if (!parseResult.success) {
    return { error: 'Invalid input data', details: parseResult.error.flatten() };
  }
  const { kelasId, mahasiswaId, kehadiran, tugas, uts, uas } = parseResult.data;

  // Load custom weighting for the class if defined
  const bobot = await prisma.bobotPenilaian.findUnique({
    where: { kelas_id: kelasId },
  });

  const wKehadiran = bobot?.persen_kehadiran !== null && bobot?.persen_kehadiran !== undefined ? Number(bobot.persen_kehadiran) / 100 : 0.10;
  const wTugas = bobot?.persen_tugas !== null && bobot?.persen_tugas !== undefined ? Number(bobot.persen_tugas) / 100 : 0.20;
  const wUts = bobot?.persen_uts !== null && bobot?.persen_uts !== undefined ? Number(bobot.persen_uts) / 100 : 0.30;
  const wUas = bobot?.persen_uas !== null && bobot?.persen_uas !== undefined ? Number(bobot.persen_uas) / 100 : 0.40;

  const nilaiAkhir =
    kehadiran * wKehadiran +
    tugas * wTugas +
    uts * wUts +
    uas * wUas;

  // Simple grade letter conversion
  let hurufMutu: string;
  if (nilaiAkhir >= 85) hurufMutu = 'A';
  else if (nilaiAkhir >= 70) hurufMutu = 'B';
  else if (nilaiAkhir >= 55) hurufMutu = 'C';
  else if (nilaiAkhir >= 40) hurufMutu = 'D';
  else hurufMutu = 'E';


  // Real implementation: check existence then update or create
  const existing = await prisma.nilai.findFirst({
    where: { kelas_id: kelasId, mahasiswa_id: mahasiswaId },
  });

  if (existing) {
    await prisma.nilai.update({
      where: { id: existing.id },
      data: {
        kehadiran,
        tugas,
        uts,
        uas,
        nilai_akhir: Number(nilaiAkhir.toFixed(2)),
        huruf_mutu: hurufMutu,
        bobot_mutu: null, // optional, can be computed later
      },
    });
  } else {
    await prisma.nilai.create({
      data: {
        kelas_id: kelasId,
        mahasiswa_id: mahasiswaId,
        kehadiran,
        tugas,
        uts,
        uas,
        nilai_akhir: Number(nilaiAkhir.toFixed(2)),
        huruf_mutu: hurufMutu,
        bobot_mutu: null,
      },
    });
  }

  return { success: true, message: 'Nilai berhasil disimpan', nilaiAkhir: nilaiAkhir, huruf: hurufMutu };
}

import { revalidatePath } from 'next/cache';

/**
 * Server Action: Approve a student's KRS by the academic advisor (Dosen PA)
 */
export async function approveKrs(krsId: number) {
  try {
    await prisma.krs.update({
      where: { id: krsId },
      data: {
        status: 'disetujui_pa',
        ttd_pa: new Date(),
      },
    });
    
    revalidatePath('/bimbingan');
    return { success: true, message: 'KRS berhasil disetujui' };
  } catch (error) {
    console.error('Failed to approve KRS:', error);
    return { success: false, error: 'Gagal menyetujui KRS' };
  }
}

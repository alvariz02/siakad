/* src/app/actions/bobot.ts */

'use server';

import prisma from '@/lib/prisma';
import { z } from 'zod';

// Validation schema for grading weight percentages (0‑100 each)
const BobotSchema = z.object({
  kelasId: z.coerce.number().int().positive(),
  kehadiran: z.coerce.number().min(0).max(100),
  tugas: z.coerce.number().min(0).max(100),
  uts: z.coerce.number().min(0).max(100),
  uas: z.coerce.number().min(0).max(100),
});

/**
 * Server Action: upsert BobotPenilaian for a KelasPerkuliahan.
 * Returns a plain object to be consumed by the client.
 */
export async function saveBobot(formData: FormData) {
  const raw = {
    kelasId: formData.get('kelasId'),
    kehadiran: formData.get('kehadiran'),
    tugas: formData.get('tugas'),
    uts: formData.get('uts'),
    uas: formData.get('uas'),
  };

  const parse = BobotSchema.safeParse(raw);
  if (!parse.success) {
    return { error: 'Invalid input', details: parse.error.flatten() };
  }
  const { kelasId, kehadiran, tugas, uts, uas } = parse.data;

  // Optional sanity check: total should be 100 (or close)
  const total = kehadiran + tugas + uts + uas;
  if (total !== 100) {
    return { error: `Total bobot harus 100, saat ini ${total}.` };
  }

  // Upsert bobot penilaian
  await prisma.bobotPenilaian.upsert({
    where: { kelas_id: kelasId },
    create: {
      kelas_id: kelasId,
      persen_kehadiran: kehadiran,
      persen_tugas: tugas,
      persen_uts: uts,
      persen_uas: uas,
    },
    update: {
      persen_kehadiran: kehadiran,
      persen_tugas: tugas,
      persen_uts: uts,
      persen_uas: uas,
    },
  });

  return { success: true, message: 'Bobot penilaian berhasil disimpan.' };
}

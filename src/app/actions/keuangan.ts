'use server';

import prisma from '@/lib/prisma';
import { getSession } from '@/app/actions/auth';
import { revalidatePath } from 'next/cache';

// --- Jadwal Registrasi Actions ---

export async function saveJadwalKeuangan(tahunAkademikId: number, tgl_buka: string, tgl_tutup: string) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_keuangan') {
    return { error: 'Unauthorized' };
  }

  try {
    const existing = await prisma.jadwalRegistrasi.findFirst({
      where: {
        tahun_akademik_id: tahunAkademikId,
        tipe: 'slip_keuangan'
      }
    });

    if (existing) {
      await prisma.jadwalRegistrasi.update({
        where: { id: existing.id },
        data: {
          tgl_buka: new Date(tgl_buka),
          tgl_tutup: new Date(tgl_tutup),
          diubah_oleh: session.id,
          updated_at: new Date(),
        }
      });
    } else {
      await prisma.jadwalRegistrasi.create({
        data: {
          tahun_akademik_id: tahunAkademikId,
          tipe: 'slip_keuangan',
          tgl_buka: new Date(tgl_buka),
          tgl_tutup: new Date(tgl_tutup),
          diubah_oleh: session.id,
        }
      });
    }
    
    revalidatePath('/keuangan/jadwal');
    return { success: true, message: 'Jadwal Slip Keuangan berhasil diperbarui' };
  } catch (error: any) {
    console.error('Failed to save Jadwal:', error);
    return { error: 'Gagal menyimpan jadwal' };
  }
}

// --- Terbitkan Slip Actions ---

export async function terbitkanSlip(slipId: number) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_keuangan') {
    return { error: 'Unauthorized' };
  }

  try {
    // Generate a unique code like SLP-2024G-089 (YearSemester-Random)
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const kode_unik = `SLP-${new Date().getFullYear()}-${randomNum}`;

    await prisma.slipKeuangan.update({
      where: { id: slipId },
      data: {
        status: 'aktif',
        kode_unik: kode_unik,
        staf_keuangan_id: session.id,
      }
    });
    
    revalidatePath('/keuangan/slip');
    return { success: true, message: 'Slip Keuangan berhasil diterbitkan' };
  } catch (error: any) {
    console.error('Failed to terbitkan slip:', error);
    return { error: 'Gagal menerbitkan slip' };
  }
}

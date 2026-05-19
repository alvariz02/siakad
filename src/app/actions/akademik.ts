'use server';

import prisma from '@/lib/prisma';
import { getSession } from '@/app/actions/auth';
import { revalidatePath } from 'next/cache';

// --- Jadwal Registrasi Actions ---

export async function saveJadwalAkademik(tahunAkademikId: number, tgl_buka: string, tgl_tutup: string) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_akademik') {
    return { error: 'Unauthorized' };
  }

  try {
    const existing = await prisma.jadwalRegistrasi.findFirst({
      where: {
        tahun_akademik_id: tahunAkademikId,
        tipe: 'registrasi_akademik'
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
          tipe: 'registrasi_akademik',
          tgl_buka: new Date(tgl_buka),
          tgl_tutup: new Date(tgl_tutup),
          diubah_oleh: session.id,
        }
      });
    }
    
    revalidatePath('/akademik/jadwal');
    return { success: true, message: 'Jadwal Registrasi Akademik berhasil diperbarui' };
  } catch (error: any) {
    console.error('Failed to save Jadwal:', error);
    return { error: 'Gagal menyimpan jadwal' };
  }
}

// --- Terbitkan Slip Akademik Actions ---

export async function terimaKrsTerbitkanSlip(krsId: number) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_akademik') {
    return { error: 'Unauthorized' };
  }

  try {
    const krs = await prisma.krs.findUnique({
      where: { id: krsId }
    });

    if (!krs) return { error: 'KRS tidak ditemukan' };

    // Update KRS
    await prisma.krs.update({
      where: { id: krsId },
      data: {
        arsip_fakultas: true,
        fotokopi_mhs: true,
      }
    });

    // Generate Slip Akademik if not exist
    const existingSlip = await prisma.slipAkademik.findUnique({
      where: { krs_id: krsId }
    });

    if (!existingSlip) {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const nomor_slip = `SAKA-${new Date().getFullYear()}-${randomNum}`;

      await prisma.slipAkademik.create({
        data: {
          mahasiswa_id: krs.mahasiswa_id,
          tahun_akademik_id: krs.tahun_akademik_id,
          krs_id: krsId,
          staf_akademik_id: session.id,
          nomor_slip: nomor_slip,
          tgl_diterbitkan: new Date(),
          status: 'aktif',
        }
      });
    }

    revalidatePath('/akademik/slip-akademik');
    revalidatePath('/akademik/arsip-krs');
    return { success: true, message: 'KRS diterima dan Slip Akademik berhasil diterbitkan' };
  } catch (error: any) {
    console.error('Failed to terima KRS:', error);
    return { error: 'Gagal menerima KRS' };
  }
}

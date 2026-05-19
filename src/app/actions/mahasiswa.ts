'use server';

import prisma from '@/lib/prisma';
import { getSession } from '@/app/actions/auth';
import { revalidatePath } from 'next/cache';

export async function requestSlipKeuangan() {
  const session = await getSession();
  if (!session || session.peran !== 'mahasiswa') {
    return { error: 'Unauthorized' };
  }

  try {
    const tahunAkademikAktif = await prisma.tahunAkademik.findFirst({
      orderBy: { id: 'desc' },
    });

    if (!tahunAkademikAktif) {
      return { error: 'Tahun akademik aktif tidak ditemukan' };
    }

    // Cek jadwal buka/tutup
    const jadwal = await prisma.jadwalRegistrasi.findFirst({
      where: {
        tahun_akademik_id: tahunAkademikAktif.id,
        tipe: 'slip_keuangan'
      }
    });

    if (jadwal) {
      const now = new Date();
      if (now < jadwal.tgl_buka || now > jadwal.tgl_tutup) {
        return { error: 'Jadwal permintaan slip keuangan sedang ditutup' };
      }
    }

    // Check if already requested for this semester
    const existing = await prisma.slipKeuangan.findFirst({
      where: {
        mahasiswa_id: session.id,
        tahun_akademik_id: tahunAkademikAktif.id,
      }
    });

    if (existing) {
      return { error: 'Anda sudah meminta slip keuangan untuk semester ini' };
    }

    await prisma.slipKeuangan.create({
      data: {
        mahasiswa_id: session.id,
        tahun_akademik_id: tahunAkademikAktif.id,
        tgl_dibuat: new Date(),
        status: 'menunggu',
      }
    });
    
    revalidatePath('/slip-keuangan');
    return { success: true, message: 'Berhasil meminta slip keuangan. Silakan tunggu verifikasi Staf Keuangan.' };
  } catch (error: any) {
    console.error('Failed to request slip:', error);
    return { error: 'Gagal meminta slip keuangan' };
  }
}

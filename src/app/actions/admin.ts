'use server';

import prisma from '@/lib/prisma';
import { getSession } from '@/app/actions/auth';
import { revalidatePath } from 'next/cache';

// --- Tahun Akademik Actions ---

export async function createTahunAkademik(data: { kode: string; semester: string; semester_ke: number }) {
  const session = await getSession();
  if (!session || session.peran !== 'admin') {
    return { error: 'Unauthorized' };
  }

  try {
    const existing = await prisma.tahunAkademik.findUnique({
      where: { kode: data.kode }
    });

    if (existing) {
      return { error: 'Kode Tahun Akademik sudah digunakan' };
    }

    await prisma.tahunAkademik.create({
      data: {
        kode: data.kode,
        semester: data.semester,
        semester_ke: Number(data.semester_ke),
      }
    });
    
    revalidatePath('/admin/tahun-akademik');
    return { success: true, message: 'Tahun Akademik baru berhasil dibuat dan diaktifkan' };
  } catch (error: any) {
    console.error('Failed to create Tahun Akademik:', error);
    return { error: 'Gagal membuat Tahun Akademik' };
  }
}

// --- Pengguna Actions ---

export async function createPengguna(data: { username: string; peran: string; password?: string }) {
  const session = await getSession();
  if (!session || session.peran !== 'admin') {
    return { error: 'Unauthorized' };
  }

  try {
    const existing = await prisma.pengguna.findUnique({
      where: { username: data.username }
    });

    if (existing) {
      return { error: 'Username sudah digunakan' };
    }

    await prisma.pengguna.create({
      data: {
        username: data.username,
        password_hash: data.password || 'password123',
        peran: data.peran,
      }
    });
    
    revalidatePath('/admin/pengguna');
    return { success: true, message: 'Pengguna baru berhasil ditambahkan' };
  } catch (error: any) {
    console.error('Failed to create Pengguna:', error);
    return { error: 'Gagal membuat Pengguna' };
  }
}

export async function resetPassword(userId: number) {
  const session = await getSession();
  if (!session || session.peran !== 'admin') {
    return { error: 'Unauthorized' };
  }

  try {
    await prisma.pengguna.update({
      where: { id: userId },
      data: { password_hash: 'password123' }
    });
    
    revalidatePath('/admin/pengguna');
    return { success: true, message: 'Password berhasil direset ke: password123' };
  } catch (error: any) {
    console.error('Failed to reset password:', error);
    return { error: 'Gagal mereset password' };
  }
}

// --- Fakultas & Prodi Actions ---

export async function createFakultas(data: { kode: string; nama: string }) {
  const session = await getSession();
  if (!session || session.peran !== 'admin') return { error: 'Unauthorized' };

  try {
    await prisma.fakultas.create({ data });
    revalidatePath('/admin/prodi-fakultas');
    return { success: true, message: 'Fakultas berhasil ditambahkan' };
  } catch (err) {
    return { error: 'Gagal menambah fakultas' };
  }
}

export async function createProdi(data: { kode: string; nama: string; fakultas_id: number }) {
  const session = await getSession();
  if (!session || session.peran !== 'admin') return { error: 'Unauthorized' };

  try {
    await prisma.prodi.create({ data });
    revalidatePath('/admin/prodi-fakultas');
    return { success: true, message: 'Prodi berhasil ditambahkan' };
  } catch (err) {
    return { error: 'Gagal menambah prodi' };
  }
}

export async function setJabatan(data: { dosen_id: number; jabatan: string; fakultas_id?: number; prodi_id?: number }) {
  const session = await getSession();
  if (!session || session.peran !== 'admin') return { error: 'Unauthorized' };

  try {
    // Nonaktifkan jabatan yang sama sebelumnya jika ada dengan mengisi tgl_selesai
    if (data.jabatan === 'dekan') {
      await prisma.jabatanStruktural.updateMany({
        where: { 
          jabatan: 'dekan', 
          fakultas_id: data.fakultas_id, 
          tgl_selesai: null 
        },
        data: { tgl_selesai: new Date() }
      });
    } else if (data.jabatan === 'kaprodi') {
      await prisma.jabatanStruktural.updateMany({
        where: { 
          jabatan: 'kaprodi', 
          prodi_id: data.prodi_id, 
          tgl_selesai: null 
        },
        data: { tgl_selesai: new Date() }
      });
    }

    await prisma.jabatanStruktural.create({
      data: {
        dosen_id: data.dosen_id,
        jabatan: data.jabatan,
        fakultas_id: data.fakultas_id,
        prodi_id: data.prodi_id,
        tgl_mulai: new Date(),
      }
    });

    revalidatePath('/admin/jabatan');
    return { success: true, message: 'Jabatan berhasil ditetapkan' };
  } catch (err) {
    return { error: 'Gagal menetapkan jabatan' };
  }
}



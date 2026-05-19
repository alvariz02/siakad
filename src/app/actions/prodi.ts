'use server';

import prisma from '@/lib/prisma';
import { getSession } from '@/app/actions/auth';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const MkSchema = z.object({
  kode_mk: z.string().min(3).max(10),
  nama: z.string().min(3).max(100),
  sks: z.coerce.number().int().min(1).max(6),
  wajib_pilihan: z.enum(['W', 'P']),
  semester_letak: z.coerce.number().int().min(1).max(8).optional(),
});

export async function saveMataKuliah(formData: FormData) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_prodi') {
    return { error: 'Unauthorized' };
  }

  const raw = {
    kode_mk: formData.get('kode_mk') as string,
    nama: formData.get('nama') as string,
    sks: formData.get('sks'),
    wajib_pilihan: formData.get('wajib_pilihan') as string,
    semester_letak: formData.get('semester_letak'),
  };

  const parseResult = MkSchema.safeParse(raw);
  if (!parseResult.success) {
    return { error: 'Invalid input data', details: parseResult.error.flatten() };
  }

  const { kode_mk, nama, sks, wajib_pilihan, semester_letak } = parseResult.data;
  const isEdit = formData.get('isEdit') === 'true';

  try {
    const staf = await prisma.stafProdi.findUnique({
      where: { user_id: session.id },
    });

    if (!staf) {
      return { error: 'Staf Prodi profile not found' };
    }

    if (isEdit) {
      // Update existing
      await prisma.mataKuliah.update({
        where: { kode_mk: kode_mk },
        data: {
          nama,
          sks,
          wajib_pilihan,
          updated_by: session.id,
          updated_at: new Date(),
        },
      });

      if (semester_letak) {
        const existingKurikulum = await prisma.kurikulum.findFirst({
          where: { kode_mk: kode_mk, prodi_id: staf.prodi_id },
        });

        if (existingKurikulum) {
          await prisma.kurikulum.update({
            where: { id: existingKurikulum.id },
            data: { semester_letak },
          });
        } else {
          await prisma.kurikulum.create({
            data: {
              kode_mk,
              prodi_id: staf.prodi_id,
              semester_letak,
            },
          });
        }
      }
    } else {
      // Create new
      const existingMk = await prisma.mataKuliah.findUnique({ where: { kode_mk } });
      if (existingMk) {
        return { error: 'Kode MK sudah digunakan' };
      }

      await prisma.mataKuliah.create({
        data: {
          kode_mk,
          nama,
          sks,
          wajib_pilihan,
          prodi_pemilik_id: staf.prodi_id,
          created_by: session.id,
          kurikulums: semester_letak ? {
            create: {
              prodi_id: staf.prodi_id,
              semester_letak,
            }
          } : undefined
        },
      });
    }

    revalidatePath('/prodi/mata-kuliah');
    return { success: true, message: 'Mata Kuliah berhasil disimpan' };
  } catch (error: any) {
    console.error('Failed to save Mata Kuliah:', error);
    return { error: error.message || 'Terjadi kesalahan sistem' };
  }
}

export async function deleteMataKuliah(kode_mk: string) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_prodi') {
    return { error: 'Unauthorized' };
  }

  try {
    // Kurikulum will be automatically deleted if onDelete: Cascade was set, but it isn't.
    // So we need to delete related Kurikulum first.
    await prisma.kurikulum.deleteMany({
      where: { kode_mk },
    });
    
    // Also delete any prasyarat rules involving this MK
    await prisma.prasyarat.deleteMany({
      where: {
        OR: [
          { kode_mk: kode_mk },
          { kode_mk_prasyarat: kode_mk }
        ]
      }
    });

    await prisma.mataKuliah.delete({
      where: { kode_mk },
    });

    revalidatePath('/prodi/mata-kuliah');
    return { success: true, message: 'Mata Kuliah berhasil dihapus' };
  } catch (error: any) {
    console.error('Failed to delete MK:', error);
    return { error: 'Mata kuliah tidak bisa dihapus (mungkin sudah digunakan di KRS/Kelas)' };
  }
}

// --- Kelas Perkuliahan Actions ---

const KelasSchema = z.object({
  id: z.coerce.number().optional(),
  kode_mk: z.string().min(1),
  tahun_akademik_id: z.coerce.number().int().positive(),
  dosen_pengampu_id: z.coerce.number().int().positive(),
  kapasitas: z.coerce.number().int().min(1).max(200).optional(),
  ruangan: z.string().optional(),
  hari: z.string().optional(),
  jam_mulai: z.string().optional(),
  jam_selesai: z.string().optional(),
});

export async function saveKelasPerkuliahan(formData: FormData) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_prodi') {
    return { error: 'Unauthorized' };
  }

  const raw = {
    id: formData.get('id') || undefined,
    kode_mk: formData.get('kode_mk') as string,
    tahun_akademik_id: formData.get('tahun_akademik_id'),
    dosen_pengampu_id: formData.get('dosen_pengampu_id'),
    kapasitas: formData.get('kapasitas'),
    ruangan: formData.get('ruangan') as string,
    hari: formData.get('hari') as string,
    jam_mulai: formData.get('jam_mulai') as string,
    jam_selesai: formData.get('jam_selesai') as string,
  };

  const parseResult = KelasSchema.safeParse(raw);
  if (!parseResult.success) {
    return { error: 'Invalid input data', details: parseResult.error.flatten() };
  }

  const { id, kode_mk, tahun_akademik_id, dosen_pengampu_id, kapasitas, ruangan, hari, jam_mulai, jam_selesai } = parseResult.data;

  // Function to create dummy Date object for DB time type
  const createTimeDate = (timeStr: string) => {
    if (!timeStr) return null;
    const [h, m] = timeStr.split(':');
    const d = new Date();
    d.setHours(Number(h), Number(m), 0, 0);
    return d;
  };

  try {
    if (id) {
      await prisma.kelasPerkuliahan.update({
        where: { id },
        data: {
          kode_mk,
          tahun_akademik_id,
          dosen_pengampu_id,
          kapasitas: kapasitas || null,
          ruangan: ruangan || null,
          hari: hari || null,
          jam_mulai: createTimeDate(jam_mulai || ''),
          jam_selesai: createTimeDate(jam_selesai || ''),
        }
      });
    } else {
      await prisma.kelasPerkuliahan.create({
        data: {
          kode_mk,
          tahun_akademik_id,
          dosen_pengampu_id,
          kapasitas: kapasitas || null,
          ruangan: ruangan || null,
          hari: hari || null,
          jam_mulai: createTimeDate(jam_mulai || ''),
          jam_selesai: createTimeDate(jam_selesai || ''),
        }
      });
    }
    revalidatePath('/prodi/kelas');
    return { success: true, message: 'Kelas berhasil disimpan' };
  } catch (error: any) {
    console.error('Failed to save Kelas:', error);
    return { error: 'Gagal menyimpan kelas (periksa data input)' };
  }
}

export async function deleteKelasPerkuliahan(id: number) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_prodi') {
    return { error: 'Unauthorized' };
  }

  try {
    await prisma.kelasPerkuliahan.delete({
      where: { id },
    });
    revalidatePath('/prodi/kelas');
    return { success: true, message: 'Kelas berhasil dihapus' };
  } catch (error: any) {
    console.error('Failed to delete Kelas:', error);
    return { error: 'Kelas tidak bisa dihapus (sudah ada data KrsDetail / Nilai terkait)' };
  }
}

// --- KRS Validasi Kaprodi Actions ---

export async function approveKrsKaprodi(krsId: number) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_prodi') {
    return { error: 'Unauthorized' };
  }

  try {
    await prisma.krs.update({
      where: { id: krsId },
      data: {
        status: 'disetujui_kaprodi',
        ttd_kaprodi: new Date(),
      }
    });
    
    revalidatePath('/prodi/krs');
    return { success: true, message: 'KRS berhasil divalidasi Kaprodi' };
  } catch (error: any) {
    console.error('Failed to approve KRS:', error);
    return { error: 'Gagal memvalidasi KRS' };
  }
}

// --- KHS Generation Kaprodi Actions ---

export async function generateKhsProdi(tahunAkademikId: number) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_prodi') {
    return { error: 'Unauthorized' };
  }

  try {
    const staf = await prisma.stafProdi.findUnique({
      where: { user_id: session.id },
    });

    if (!staf) return { error: 'Profil staf tidak ditemukan' };

    // Find all KRS for this prodi's students in this academic year
    const krsList = await prisma.krs.findMany({
      where: {
        tahun_akademik_id: tahunAkademikId,
        mahasiswa: { prodi_id: staf.prodi_id },
        status: 'disetujui_kaprodi' // only generate KHS for valid KRS
      },
      include: {
        mahasiswa: true,
        krsDetails: {
          include: {
            mataKuliah: true
          }
        }
      }
    });

    let generatedCount = 0;

    for (const krs of krsList) {
      // Find all Nilai for this student for the classes they took
      const krsDetailKelasIds = krs.krsDetails.map(d => d.kelas_id).filter(Boolean) as number[];
      
      const nilais = await prisma.nilai.findMany({
        where: {
          mahasiswa_id: krs.mahasiswa_id,
          kelas_id: { in: krsDetailKelasIds }
        }
      });

      let totalSks = 0;
      let totalSksMutu = 0;

      // Prepare KhsDetail entries
      const khsDetailsData = [];

      for (const krsDetail of krs.krsDetails) {
        const nilai = nilais.find(n => n.kelas_id === krsDetail.kelas_id);
        const sks = krsDetail.mataKuliah.sks;
        let mutu = 0;

        if (nilai?.huruf_mutu) {
          switch (nilai.huruf_mutu) {
            case 'A': mutu = 4; break;
            case 'B': mutu = 3; break;
            case 'C': mutu = 2; break;
            case 'D': mutu = 1; break;
            case 'E': mutu = 0; break;
            default: mutu = 0;
          }
        }

        totalSks += sks;
        totalSksMutu += (mutu * sks);

        khsDetailsData.push({
          kode_mk: krsDetail.kode_mk,
          nama_mk: krsDetail.mataKuliah.nama,
          sks: sks,
          status_ambil: krsDetail.status_pengambilan,
          huruf_mutu: nilai?.huruf_mutu || 'T',
          nilai_numerik: mutu,
          nilai_akhir: nilai?.nilai_akhir ? Math.round(Number(nilai.nilai_akhir)) : null,
        });
      }

      const ipSemester = totalSks > 0 ? Number((totalSksMutu / totalSks).toFixed(2)) : 0;

      // Upsert KHS (since it's not strictly unique, we use findFirst)
      const existingKhs = await prisma.khs.findFirst({
        where: {
          mahasiswa_id: krs.mahasiswa_id,
          tahun_akademik_id: tahunAkademikId
        }
      });

      if (existingKhs) {
        await prisma.khs.update({
          where: { id: existingKhs.id },
          data: {
            total_sks_diambil: totalSks,
            total_nilai_mutu: totalSksMutu,
            ip_semester: ipSemester,
            staf_prodi_id: session.id,
            khsDetails: {
              deleteMany: {},
              create: khsDetailsData
            }
          }
        });
      } else {
        await prisma.khs.create({
          data: {
            mahasiswa_id: krs.mahasiswa_id,
            tahun_akademik_id: tahunAkademikId,
            total_sks_diambil: totalSks,
            total_nilai_mutu: totalSksMutu,
            ip_semester: ipSemester,
            staf_prodi_id: session.id,
            khsDetails: {
              create: khsDetailsData
            }
          }
        });
      }
      generatedCount++;
    }

    revalidatePath('/prodi/khs');
    return { success: true, message: `Berhasil men-generate ${generatedCount} KHS` };
  } catch (error: any) {
    console.error('Failed to generate KHS:', error);
    return { error: 'Gagal meng-generate KHS' };
  }
}

// --- Jadwal Registrasi Actions ---

export async function saveJadwalKrs(tahunAkademikId: number, tgl_buka: string, tgl_tutup: string) {
  const session = await getSession();
  if (!session || session.peran !== 'staf_prodi') {
    return { error: 'Unauthorized' };
  }

  try {
    const existing = await prisma.jadwalRegistrasi.findFirst({
      where: {
        tahun_akademik_id: tahunAkademikId,
        tipe: 'kontrak_krs'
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
          tipe: 'kontrak_krs',
          tgl_buka: new Date(tgl_buka),
          tgl_tutup: new Date(tgl_tutup),
          diubah_oleh: session.id,
        }
      });
    }
    
    revalidatePath('/prodi/jadwal');
    return { success: true, message: 'Jadwal Kontrak KRS berhasil diperbarui' };
  } catch (error: any) {
    console.error('Failed to save Jadwal:', error);
    return { error: 'Gagal menyimpan jadwal' };
  }
}





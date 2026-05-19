import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import KrsListKaprodi from '@/components/prodi/krs-list';

export const metadata = {
  title: 'Validasi KRS | SIAKAD',
};

export default async function ProdiKrsPage() {
  const session = await getSession();
  if (!session || session.peran !== 'staf_prodi') {
    redirect('/login');
  }

  const staf = await prisma.stafProdi.findUnique({
    where: { user_id: session.id },
    include: { prodi: true }
  });

  if (!staf) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Validasi KRS</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Profil Staf Prodi tidak ditemukan.
        </div>
      </div>
    );
  }

  // Ambil tahun akademik aktif (asumsi record terakhir)
  const tahunAkademikAktif = await prisma.tahunAkademik.findFirst({
    orderBy: { id: 'desc' },
  });

  if (!tahunAkademikAktif) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Validasi KRS</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Tahun akademik aktif tidak ditemukan.
        </div>
      </div>
    );
  }

  // Ambil mahasiswa prodi ini beserta KRS mereka di tahun akademik aktif
  const mahasiswaList = await prisma.mahasiswa.findMany({
    where: { prodi_id: staf.prodi_id },
    include: {
      krses: {
        where: { tahun_akademik_id: tahunAkademikAktif.id },
        include: {
          krsDetails: {
            include: {
              mataKuliah: true,
              kelasPerkuliahan: {
                include: {
                  dosenPengampu: true
                }
              }
            }
          }
        },
        orderBy: { tgl_pengisian: 'desc' },
        take: 1
      }
    },
    orderBy: { npm: 'asc' }
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Validasi KRS Mahasiswa</h1>
        <p className="text-slate-500">
          Tinjau dan validasi KRS mahasiswa Program Studi {staf.prodi.nama} untuk {tahunAkademikAktif.kode} (Semester {tahunAkademikAktif.semester})
        </p>
      </div>

      <KrsListKaprodi mahasiswaList={mahasiswaList} />
    </div>
  );
}

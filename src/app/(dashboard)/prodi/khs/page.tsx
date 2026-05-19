import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import KhsListProdi from '@/components/prodi/khs-list';

export const metadata = {
  title: 'Generate KHS | SIAKAD',
};

export default async function ProdiKhsPage() {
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
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Generate KHS</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Profil Staf Prodi tidak ditemukan.
        </div>
      </div>
    );
  }

  const tahunAkademikAktif = await prisma.tahunAkademik.findFirst({
    orderBy: { id: 'desc' },
  });

  if (!tahunAkademikAktif) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Generate KHS</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Tahun akademik aktif tidak ditemukan.
        </div>
      </div>
    );
  }

  // Ambil mahasiswa prodi ini beserta KHS dan KRS di tahun akademik aktif
  const mahasiswaList = await prisma.mahasiswa.findMany({
    where: { prodi_id: staf.prodi_id },
    include: {
      krses: {
        where: { tahun_akademik_id: tahunAkademikAktif.id },
        take: 1
      },
      khses: {
        where: { tahun_akademik_id: tahunAkademikAktif.id },
        take: 1
      }
    },
    orderBy: { npm: 'asc' }
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Generate KHS Mahasiswa</h1>
        <p className="text-slate-500">
          Kalkulasi IP Semester dan buat Kartu Hasil Studi (KHS) untuk Mahasiswa Program Studi {staf.prodi.nama} pada TA {tahunAkademikAktif.kode}
        </p>
      </div>

      <KhsListProdi mahasiswaList={mahasiswaList} tahunAkademik={tahunAkademikAktif} />
    </div>
  );
}

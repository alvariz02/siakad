import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import BimbinganList from '@/components/bimbingan/bimbingan-list';

export const metadata = {
  title: 'Bimbingan Akademik | SIAKAD',
};

export default async function BimbinganPage() {
  const session = await getSession();
  if (!session || session.peran !== 'dosen') {
    redirect('/login');
  }

  // Ambil tahun akademik aktif (asumsi record terakhir adalah yang aktif)
  const tahunAkademikAktif = await prisma.tahunAkademik.findFirst({
    orderBy: { id: 'desc' },
  });

  if (!tahunAkademikAktif) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Bimbingan Akademik</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Tahun akademik aktif tidak ditemukan. Harap hubungi admin.
        </div>
      </div>
    );
  }

  // Ambil mahasiswa bimbingan beserta KRS mereka pada tahun akademik aktif
  const mahasiswaBimbingan = await prisma.mahasiswa.findMany({
    where: { dosen_pa_id: session.id },
    include: {
      prodi: true,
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
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bimbingan Akademik</h1>
        <p className="text-slate-500">
          Kelola persetujuan KRS mahasiswa bimbingan Anda untuk {tahunAkademikAktif.kode} (Semester {tahunAkademikAktif.semester})
        </p>
      </div>

      <BimbinganList mahasiswaList={mahasiswaBimbingan} />
    </div>
  );
}

import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import MkList from '@/components/prodi/mk-list';

export const metadata = {
  title: 'Kelola Mata Kuliah | SIAKAD',
};

export default async function ProdiMataKuliahPage() {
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
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Kelola Mata Kuliah</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Profil Staf Prodi tidak ditemukan.
        </div>
      </div>
    );
  }

  const mataKuliahs = await prisma.mataKuliah.findMany({
    where: { prodi_pemilik_id: staf.prodi_id },
    include: {
      kurikulums: {
        where: { prodi_id: staf.prodi_id }
      }
    },
    orderBy: [
      { kurikulums: { _count: 'desc' } }, // this is just a trick, better to sort by code
      { kode_mk: 'asc' }
    ]
  });

  // Re-sort in JS to handle sorting by semester properly
  const sortedMks = mataKuliahs.sort((a, b) => {
    const semA = a.kurikulums[0]?.semester_letak || 99;
    const semB = b.kurikulums[0]?.semester_letak || 99;
    if (semA !== semB) return semA - semB;
    return a.kode_mk.localeCompare(b.kode_mk);
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Mata Kuliah Prodi</h1>
        <p className="text-slate-500">
          Kelola data mata kuliah dan kurikulum untuk Program Studi {staf.prodi.nama}
        </p>
      </div>

      <MkList mataKuliahs={sortedMks} />
    </div>
  );
}

import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import KelasList from '@/components/prodi/kelas-list';

export const metadata = {
  title: 'Kelola Kelas Perkuliahan | SIAKAD',
};

export default async function ProdiKelasPage() {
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
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Kelola Kelas</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Profil Staf Prodi tidak ditemukan.
        </div>
      </div>
    );
  }

  // Ambil kelas yang dimiliki prodi ini
  const kelases = await prisma.kelasPerkuliahan.findMany({
    where: {
      mataKuliah: {
        prodi_pemilik_id: staf.prodi_id
      }
    },
    include: {
      mataKuliah: true,
      tahunAkademik: true,
      dosenPengampu: true
    },
    orderBy: [
      { tahunAkademik: { id: 'desc' } },
      { mataKuliah: { kode_mk: 'asc' } }
    ]
  });

  // Ambil data referensi untuk form (Mata Kuliah, Dosen, Tahun Akademik)
  const mataKuliahs = await prisma.mataKuliah.findMany({
    where: { prodi_pemilik_id: staf.prodi_id },
    orderBy: { nama: 'asc' }
  });

  const dosens = await prisma.dosen.findMany({
    orderBy: { nama: 'asc' }
  });

  const tahunAkademiks = await prisma.tahunAkademik.findMany({
    orderBy: { id: 'desc' }
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Kelas Perkuliahan Prodi</h1>
        <p className="text-slate-500">
          Kelola jadwal kelas dan dosen pengampu untuk Program Studi {staf.prodi.nama}
        </p>
      </div>

      <KelasList 
        kelases={kelases} 
        mataKuliahs={mataKuliahs} 
        dosens={dosens} 
        tahunAkademiks={tahunAkademiks} 
      />
    </div>
  );
}

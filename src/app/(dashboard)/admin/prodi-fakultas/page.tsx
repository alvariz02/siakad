import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import FakultasProdiList from '@/components/admin/fakultas-prodi-list';

export const metadata = {
  title: 'Kelola Fakultas & Prodi | SIAKAD',
};

export default async function AdminProdiFakultasPage() {
  const session = await getSession();
  if (!session || session.peran !== 'admin') {
    redirect('/login');
  }

  const fakultasList = await prisma.fakultas.findMany({
    include: {
      prodis: true
    },
    orderBy: { nama: 'asc' }
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Kelola Fakultas & Program Studi</h1>
        <p className="text-slate-500">
          Struktur organisasi akademik universitas
        </p>
      </div>

      <FakultasProdiList fakultasList={fakultasList} />
    </div>
  );
}

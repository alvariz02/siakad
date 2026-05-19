import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import TaList from '@/components/admin/ta-list';

export const metadata = {
  title: 'Tahun Akademik | SIAKAD',
};

export default async function AdminTahunAkademikPage() {
  const session = await getSession();
  if (!session || session.peran !== 'admin') {
    redirect('/login');
  }

  // Get all academic years, newest first (this implies id desc)
  const tahunAkademiks = await prisma.tahunAkademik.findMany({
    orderBy: { id: 'desc' },
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Kelola Tahun Akademik</h1>
        <p className="text-slate-500">
          Atur semester berjalan pada sistem SIAKAD. Semester terbaru yang ditambahkan akan otomatis menjadi semester aktif.
        </p>
      </div>

      <TaList tahunAkademiks={tahunAkademiks} />
    </div>
  );
}

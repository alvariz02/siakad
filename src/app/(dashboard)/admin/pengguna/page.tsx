import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import PenggunaList from '@/components/admin/pengguna-list';

export const metadata = {
  title: 'Kelola Pengguna | SIAKAD',
};

export default async function AdminPenggunaPage() {
  const session = await getSession();
  if (!session || session.peran !== 'admin') {
    redirect('/login');
  }

  const penggunas = await prisma.pengguna.findMany({
    orderBy: [
      { peran: 'asc' },
      { username: 'asc' }
    ]
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Kelola Pengguna</h1>
        <p className="text-slate-500">
          Tambah akun pengguna baru dan reset kata sandi pengguna
        </p>
      </div>

      <PenggunaList penggunas={penggunas} />
    </div>
  );
}

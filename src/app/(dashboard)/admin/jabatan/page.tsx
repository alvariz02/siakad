import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import JabatanForm from '@/components/admin/jabatan-form';

export const metadata = {
  title: 'Tetapkan Jabatan Struktural | SIAKAD',
};

export default async function AdminJabatanPage() {
  const session = await getSession();
  if (!session || session.peran !== 'admin') {
    redirect('/login');
  }

  // Get active structural jobs
  const jabatans = await prisma.jabatanStruktural.findMany({
    include: {
      dosen: true,
      fakultas: true,
      prodi: true
    },
    orderBy: { tgl_mulai: 'desc' }
  });

  const dosens = await prisma.dosen.findMany({
    orderBy: { nama: 'asc' }
  });

  const fakultases = await prisma.fakultas.findMany({
    orderBy: { nama: 'asc' }
  });

  const prodis = await prisma.prodi.findMany({
    orderBy: { nama: 'asc' }
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Jabatan Struktural</h1>
        <p className="text-slate-500">
          Kelola penetapan Dekan Fakultas dan Kepala Program Studi (Kaprodi)
        </p>
      </div>

      <JabatanForm 
        jabatans={jabatans}
        dosens={dosens}
        fakultases={fakultases}
        prodis={prodis}
      />
    </div>
  );
}

import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import SlipAkademikList from '@/components/akademik/slip-list';

export const metadata = {
  title: 'Data Slip Akademik | SIAKAD',
};

export default async function AkademikSlipPage() {
  const session = await getSession();
  if (!session || session.peran !== 'staf_akademik') {
    redirect('/login');
  }

  const tahunAkademikAktif = await prisma.tahunAkademik.findFirst({
    orderBy: { id: 'desc' },
  });

  if (!tahunAkademikAktif) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Data Slip Akademik</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Tahun akademik aktif tidak ditemukan.
        </div>
      </div>
    );
  }

  const slips = await prisma.slipAkademik.findMany({
    where: {
      tahun_akademik_id: tahunAkademikAktif.id,
    },
    include: {
      mahasiswa: true,
    },
    orderBy: { tgl_diterbitkan: 'desc' }
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Data Slip Akademik</h1>
        <p className="text-slate-500">
          Daftar Slip Akademik mahasiswa yang telah diterbitkan (TA {tahunAkademikAktif.kode})
        </p>
      </div>

      <SlipAkademikList slips={slips} />
    </div>
  );
}

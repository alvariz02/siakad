import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import SlipKeuanganList from '@/components/keuangan/slip-list';

export const metadata = {
  title: 'Terbitkan Slip Keuangan | SIAKAD',
};

export default async function KeuanganSlipPage() {
  const session = await getSession();
  if (!session || session.peran !== 'staf_keuangan') {
    redirect('/login');
  }

  const tahunAkademikAktif = await prisma.tahunAkademik.findFirst({
    orderBy: { id: 'desc' },
  });

  if (!tahunAkademikAktif) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Terbitkan Slip Keuangan</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Tahun akademik aktif tidak ditemukan.
        </div>
      </div>
    );
  }

  const slips = await prisma.slipKeuangan.findMany({
    where: {
      tahun_akademik_id: tahunAkademikAktif.id,
    },
    include: {
      mahasiswa: true,
    },
    orderBy: [
      { status: 'desc' }, // 'menunggu' comes before 'aktif' (alphabetically wait, m > a, so desc works to put menunggu first)
      { tgl_dibuat: 'asc' }
    ]
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Permintaan Slip Keuangan</h1>
        <p className="text-slate-500">
          Kelola dan terbitkan kode unik Slip Keuangan bagi mahasiswa untuk TA {tahunAkademikAktif.kode}
        </p>
      </div>

      <SlipKeuanganList slips={slips} />
    </div>
  );
}

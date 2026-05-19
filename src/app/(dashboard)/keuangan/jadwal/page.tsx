import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import JadwalKeuanganForm from '@/components/keuangan/jadwal-form';

export const metadata = {
  title: 'Atur Jadwal Slip Keuangan | SIAKAD',
};

export default async function KeuanganJadwalPage() {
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
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Atur Jadwal Slip Keuangan</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Tahun akademik aktif tidak ditemukan.
        </div>
      </div>
    );
  }

  const jadwal = await prisma.jadwalRegistrasi.findFirst({
    where: {
      tahun_akademik_id: tahunAkademikAktif.id,
      tipe: 'slip_keuangan'
    }
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Jadwal Slip Keuangan</h1>
        <p className="text-slate-500">
          Atur periode kapan mahasiswa dapat mengajukan Slip Keuangan
        </p>
      </div>

      <JadwalKeuanganForm tahunAkademik={tahunAkademikAktif} jadwal={jadwal} />
    </div>
  );
}

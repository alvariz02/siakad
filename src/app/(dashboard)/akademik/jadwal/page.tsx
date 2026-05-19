import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import JadwalAkademikForm from '@/components/akademik/jadwal-form';

export const metadata = {
  title: 'Atur Jadwal Registrasi Akademik | SIAKAD',
};

export default async function AkademikJadwalPage() {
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
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Atur Jadwal Registrasi Akademik</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Tahun akademik aktif tidak ditemukan.
        </div>
      </div>
    );
  }

  const jadwal = await prisma.jadwalRegistrasi.findFirst({
    where: {
      tahun_akademik_id: tahunAkademikAktif.id,
      tipe: 'registrasi_akademik'
    }
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Jadwal Registrasi Akademik</h1>
        <p className="text-slate-500">
          Atur periode penerimaan KRS fisik dan pencetakan Slip Akademik
        </p>
      </div>

      <JadwalAkademikForm tahunAkademik={tahunAkademikAktif} jadwal={jadwal} />
    </div>
  );
}

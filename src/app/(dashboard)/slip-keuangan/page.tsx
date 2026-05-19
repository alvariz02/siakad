import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import MhsSlipKeuanganList from '@/components/mahasiswa/slip-list';

export const metadata = {
  title: 'Slip Keuangan | SIAKAD',
};

export default async function SlipKeuanganPage() {
  const session = await getSession();
  if (!session || session.peran !== 'mahasiswa') {
    redirect('/login');
  }

  const slips = await prisma.slipKeuangan.findMany({
    where: { mahasiswa_id: session.id },
    include: { tahunAkademik: true },
    orderBy: { tgl_dibuat: 'desc' }
  });

  const tahunAkademikAktif = await prisma.tahunAkademik.findFirst({
    orderBy: { id: 'desc' }
  });

  let canRequest = false;
  if (tahunAkademikAktif) {
    const jadwal = await prisma.jadwalRegistrasi.findFirst({
      where: {
        tahun_akademik_id: tahunAkademikAktif.id,
        tipe: 'slip_keuangan'
      }
    });

    if (jadwal) {
      const now = new Date();
      canRequest = now >= jadwal.tgl_buka && now <= jadwal.tgl_tutup;
    }
  }

  return (
    <MhsSlipKeuanganList slips={slips} canRequest={canRequest} />
  );
}


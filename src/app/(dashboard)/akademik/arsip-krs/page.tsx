import { getSession } from '@/app/actions/auth';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import ArsipKrsList from '@/components/akademik/arsip-krs-list';

export const metadata = {
  title: 'Arsip KRS | SIAKAD',
};

export default async function AkademikArsipKrsPage() {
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
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Arsip KRS</h1>
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Tahun akademik aktif tidak ditemukan.
        </div>
      </div>
    );
  }

  // Hanya KRS yang sudah disetujui Kaprodi (selesai proses akademik prodi)
  const krsList = await prisma.krs.findMany({
    where: {
      tahun_akademik_id: tahunAkademikAktif.id,
      status: 'disetujui_kaprodi'
    },
    include: {
      mahasiswa: {
        include: { prodi: true }
      },
    },
    orderBy: [
      { arsip_fakultas: 'asc' }, // Belum diserahkan di atas
      { mahasiswa: { npm: 'asc' } }
    ]
  });

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Arsip Berkas KRS</h1>
        <p className="text-slate-500">
          Kelola penyerahan berkas fisik KRS dan otomatis terbitkan Slip Akademik (TA {tahunAkademikAktif.kode})
        </p>
      </div>

      <ArsipKrsList krsList={krsList} />
    </div>
  );
}

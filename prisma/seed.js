const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('Mulai proses seeding data dummy...')

  // 1. Tahun Akademik
  const ta1 = await prisma.tahunAkademik.create({
    data: {
      kode: '20231',
      semester: 'Ganjil',
      semester_ke: 1,
      tgl_mulai: new Date('2023-08-01'),
      tgl_selesai: new Date('2024-01-31')
    }
  })
  
  const ta2 = await prisma.tahunAkademik.create({
    data: {
      kode: '20232',
      semester: 'Genap',
      semester_ke: 2,
      tgl_mulai: new Date('2024-02-01'),
      tgl_selesai: new Date('2024-07-31')
    }
  })

  // 2. Fakultas
  const fk = await prisma.fakultas.create({
    data: {
      kode: 'FT',
      nama: 'Fakultas Teknik'
    }
  })

  // 3. Prodi
  const prodiTi = await prisma.prodi.create({
    data: {
      kode: 'TI',
      nama: 'Teknik Informatika',
      fakultas_id: fk.id
    }
  })

  // 4. Pengguna (Akun Dummy untuk semua Role)
  // Password default untuk dummy: "password123" (disimulasikan hash sederhana)
  const defaultHash = 'hashed_password_123'

  // Admin
  const adminUser = await prisma.pengguna.create({
    data: { username: 'admin', password_hash: defaultHash, email: 'admin@unipas.ac.id', peran: 'admin' }
  })

  // Dosen (Dekan, Kaprodi, Dosen Biasa)
  const dekanUser = await prisma.pengguna.create({
    data: { username: 'dekan_ti', password_hash: defaultHash, peran: 'dosen' }
  })
  const kaprodiUser = await prisma.pengguna.create({
    data: { username: 'kaprodi_ti', password_hash: defaultHash, peran: 'dosen' }
  })
  const dosenUser = await prisma.pengguna.create({
    data: { username: 'dosen_ti', password_hash: defaultHash, peran: 'dosen' }
  })

  // Staf
  const stafProdiUser = await prisma.pengguna.create({
    data: { username: 'staf_prodi', password_hash: defaultHash, peran: 'staf_prodi' }
  })
  const stafKeuUser = await prisma.pengguna.create({
    data: { username: 'staf_keuangan', password_hash: defaultHash, peran: 'keuangan' }
  })
  const stafAkadUser = await prisma.pengguna.create({
    data: { username: 'staf_akademik', password_hash: defaultHash, peran: 'akademik' }
  })

  // Mahasiswa
  const mhsUser1 = await prisma.pengguna.create({
    data: { username: '2021001', password_hash: defaultHash, peran: 'mahasiswa' }
  })
  const mhsUser2 = await prisma.pengguna.create({
    data: { username: '2021002', password_hash: defaultHash, peran: 'mahasiswa' }
  })

  // 5. Isi Tabel Detail Pengguna
  
  // Dosen
  const dosen1 = await prisma.dosen.create({
    data: { user_id: dekanUser.id, nidn: '00112233', nama: 'Dr. Budi Santoso', gelar: 'S.T., M.Kom.' }
  })
  const dosen2 = await prisma.dosen.create({
    data: { user_id: kaprodiUser.id, nidn: '00112244', nama: 'Siti Aminah', gelar: 'S.Kom., M.T.' }
  })
  const dosen3 = await prisma.dosen.create({
    data: { user_id: dosenUser.id, nidn: '00112255', nama: 'Ahmad Dahlan', gelar: 'S.T., M.Sc.' }
  })

  // Jabatan Struktural
  await prisma.jabatanStruktural.create({
    data: { dosen_id: dosen1.user_id, jabatan: 'Dekan', fakultas_id: fk.id, tgl_mulai: new Date('2023-01-01') }
  })
  await prisma.jabatanStruktural.create({
    data: { dosen_id: dosen2.user_id, jabatan: 'Kaprodi', prodi_id: prodiTi.id, tgl_mulai: new Date('2023-01-01') }
  })

  // Staf
  await prisma.stafProdi.create({ data: { user_id: stafProdiUser.id, nama: 'Rini Staf Prodi', prodi_id: prodiTi.id } })
  await prisma.stafKeuangan.create({ data: { user_id: stafKeuUser.id, nama: 'Tono Keuangan' } })
  await prisma.stafAkademik.create({ data: { user_id: stafAkadUser.id, nama: 'Andi Akademik' } })

  // Mahasiswa
  const mhs1 = await prisma.mahasiswa.create({
    data: { 
      user_id: mhsUser1.id, npm: '2021001', nama: 'Ahmad Mahasiswa', prodi_id: prodiTi.id, 
      angkatan: 2021, semester_aktif_id: ta2.id, dosen_pa_id: dosen2.user_id 
    }
  })
  const mhs2 = await prisma.mahasiswa.create({
    data: { 
      user_id: mhsUser2.id, npm: '2021002', nama: 'Sari Mahasiswi', prodi_id: prodiTi.id, 
      angkatan: 2021, semester_aktif_id: ta2.id, dosen_pa_id: dosen2.user_id 
    }
  })

  // 6. Mata Kuliah & Prasyarat
  const mk1 = await prisma.mataKuliah.create({
    data: { kode_mk: 'TI301', nama: 'Pemrograman Web Lanjut', sks: 3, wajib_pilihan: 'W', prodi_pemilik_id: prodiTi.id, created_by: adminUser.id }
  })
  const mk2 = await prisma.mataKuliah.create({
    data: { kode_mk: 'TI302', nama: 'Basis Data Terdistribusi', sks: 3, wajib_pilihan: 'W', prodi_pemilik_id: prodiTi.id, created_by: adminUser.id }
  })
  const mk3 = await prisma.mataKuliah.create({
    data: { kode_mk: 'TI303', nama: 'Kecerdasan Buatan', sks: 3, wajib_pilihan: 'P', prodi_pemilik_id: prodiTi.id, created_by: adminUser.id }
  })
  const mk4 = await prisma.mataKuliah.create({
    data: { kode_mk: 'TI101', nama: 'Algoritma Dasar', sks: 3, wajib_pilihan: 'W', prodi_pemilik_id: prodiTi.id, created_by: adminUser.id }
  })

  // Prasyarat
  await prisma.prasyarat.create({
    data: { kode_mk: mk1.kode_mk, kode_mk_prasyarat: mk4.kode_mk }
  })

  // Kurikulum
  await prisma.kurikulum.create({ data: { prodi_id: prodiTi.id, kode_mk: mk4.kode_mk, semester_letak: 1, tahun_berlaku: 2021 } })
  await prisma.kurikulum.create({ data: { prodi_id: prodiTi.id, kode_mk: mk1.kode_mk, semester_letak: 6, tahun_berlaku: 2021 } })
  await prisma.kurikulum.create({ data: { prodi_id: prodiTi.id, kode_mk: mk2.kode_mk, semester_letak: 6, tahun_berlaku: 2021 } })

  // 7. Jadwal Registrasi
  await prisma.jadwalRegistrasi.create({
    data: {
      tahun_akademik_id: ta2.id, tipe: 'slip_keuangan', tgl_buka: new Date('2024-02-01'), tgl_tutup: new Date('2024-02-15'), diubah_oleh: adminUser.id
    }
  })
  await prisma.jadwalRegistrasi.create({
    data: {
      tahun_akademik_id: ta2.id, tipe: 'kontrak_krs', tgl_buka: new Date('2024-02-05'), tgl_tutup: new Date('2024-02-20'), diubah_oleh: adminUser.id
    }
  })

  // 8. Kelas Perkuliahan & Bobot Penilaian
  const kelas1 = await prisma.kelasPerkuliahan.create({
    data: { kode_mk: mk1.kode_mk, tahun_akademik_id: ta2.id, dosen_pengampu_id: dosen3.user_id, kapasitas: 40, ruangan: 'R.101', hari: 'Senin', jam_mulai: new Date('1970-01-01T08:00:00Z'), jam_selesai: new Date('1970-01-01T10:30:00Z') }
  })
  const kelas2 = await prisma.kelasPerkuliahan.create({
    data: { kode_mk: mk2.kode_mk, tahun_akademik_id: ta2.id, dosen_pengampu_id: dosen2.user_id, kapasitas: 40, ruangan: 'R.102', hari: 'Selasa', jam_mulai: new Date('1970-01-01T10:00:00Z'), jam_selesai: new Date('1970-01-01T12:30:00Z') }
  })

  await prisma.bobotPenilaian.create({
    data: { kelas_id: kelas1.id, persen_kehadiran: 10, persen_tugas: 20, persen_uts: 30, persen_uas: 40 }
  })

  // 9. Slip Keuangan
  const slip = await prisma.slipKeuangan.create({
    data: { mahasiswa_id: mhs1.user_id, tahun_akademik_id: ta2.id, staf_keuangan_id: stafKeuUser.id, kode_unik: 'SLP-2024-001', tgl_dibuat: new Date('2024-02-06'), status: 'aktif' }
  })

  // 10. KRS & KrsDetail
  const krs = await prisma.krs.create({
    data: { mahasiswa_id: mhs1.user_id, tahun_akademik_id: ta2.id, slip_keuangan_id: slip.id, ipk_sebelumnya: 3.5, total_sks_diperoleh: 100, sks_direncanakan: 6, status: 'disetujui_pa', tgl_pengisian: new Date('2024-02-10') }
  })

  await prisma.krsDetail.create({ data: { krs_id: krs.id, kode_mk: mk1.kode_mk, semester_letak: 6, status_pengambilan: 'B', sks: 3, kelas_id: kelas1.id } })
  await prisma.krsDetail.create({ data: { krs_id: krs.id, kode_mk: mk2.kode_mk, semester_letak: 6, status_pengambilan: 'B', sks: 3, kelas_id: kelas2.id } })

  // 11. Nilai (Simulasi nilai dari dosen)
  await prisma.nilai.create({
    data: { kelas_id: kelas1.id, mahasiswa_id: mhs1.user_id, kehadiran: 100, tugas: 85, uts: 80, uas: 90, nilai_akhir: 87, huruf_mutu: 'A', bobot_mutu: 4.0 }
  })

  // 12. KHS (Semester Sebelumnya untuk mhs1)
  const khsLalu = await prisma.khs.create({
    data: { mahasiswa_id: mhs1.user_id, tahun_akademik_id: ta1.id, ip_semester: 3.8, ip_kumulatif: 3.5, total_sks_diambil: 24, total_nilai_mutu: 91, max_sks_berikutnya: 24, tgl_cetak: new Date('2024-02-01'), dekan_id: dekanUser.id, staf_prodi_id: stafProdiUser.id }
  })
  await prisma.khsDetail.create({
    data: { khs_id: khsLalu.id, no_urut: 1, kode_mk: mk4.kode_mk, nama_mk: mk4.nama, sks: 3, status_ambil: 'B', huruf_mutu: 'A', nilai_numerik: 4.0, nilai_akhir: 85 }
  })

  // 13. Slip Akademik
  await prisma.slipAkademik.create({
    data: { mahasiswa_id: mhs1.user_id, tahun_akademik_id: ta2.id, krs_id: krs.id, staf_akademik_id: stafAkadUser.id, nomor_slip: 'AKD-2024-001', tgl_diterbitkan: new Date('2024-02-15'), status: 'aktif' }
  })

  console.log('Seeding data berhasil diselesaikan!')
  console.log('--- AKUN DUMMY ---')
  console.log('Admin: admin')
  console.log('Dosen: dosen_ti (Kaprodi: kaprodi_ti, Dekan: dekan_ti)')
  console.log('Staf Prodi: staf_prodi')
  console.log('Staf Keuangan: staf_keuangan')
  console.log('Staf Akademik: staf_akademik')
  console.log('Mahasiswa: 2021001 & 2021002')
  console.log('Password semua akun: (abaikan, karena mockup auth di frontend tidak perlu validasi password untuk sementara)')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

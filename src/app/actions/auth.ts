'use server'

import { cookies } from 'next/headers'
import prisma from '@/lib/prisma'

export async function loginAction(formData: FormData) {
  const username = formData.get('username') as string
  const password = formData.get('password') as string

  if (!username || !password) {
    return { error: 'Username dan password wajib diisi' }
  }

  try {
    const user = await prisma.pengguna.findUnique({
      where: { username }
    })

    if (!user) {
      return { error: 'Username tidak ditemukan' }
    }

    // Untuk keperluan dummy ini, kita bypass validasi password hash (hanya mengecek apakah password ada)
    // Dalam produksi, gunakan bcrypt.compare()

    // Ambil nama berdasarkan role
    let nama = user.username
    if (user.peran === 'mahasiswa') {
      const mhs = await prisma.mahasiswa.findUnique({ where: { user_id: user.id } })
      if (mhs) nama = mhs.nama
    } else if (user.peran === 'dosen') {
      const dsn = await prisma.dosen.findUnique({ where: { user_id: user.id } })
      if (dsn) nama = dsn.nama
    } else if (user.peran === 'staf_prodi') {
      const staf = await prisma.stafProdi.findUnique({ where: { user_id: user.id } })
      if (staf) nama = staf.nama
    } else if (user.peran === 'keuangan') {
      const staf = await prisma.stafKeuangan.findUnique({ where: { user_id: user.id } })
      if (staf) nama = staf.nama
    } else if (user.peran === 'akademik') {
      const staf = await prisma.stafAkademik.findUnique({ where: { user_id: user.id } })
      if (staf) nama = staf.nama
    }

    // Set cookie session (mock jwt)
    const sessionData = JSON.stringify({
      id: user.id,
      username: user.username,
      peran: user.peran,
      nama: nama
    })

    const cookieStore = await cookies()
    cookieStore.set('siakad_session', sessionData, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/'
    })

    return { success: true, peran: user.peran }
  } catch (error) {
    console.error('Login error:', error)
    return { error: 'Terjadi kesalahan pada server' }
  }
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete('siakad_session')
  return { success: true }
}

export async function getSession() {
  const cookieStore = await cookies()
  const session = cookieStore.get('siakad_session')
  if (!session) return null
  try {
    return JSON.parse(session.value)
  } catch {
    return null
  }
}

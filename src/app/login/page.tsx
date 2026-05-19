'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { loginAction } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, GraduationCap } from 'lucide-react'

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (formData: FormData) => {
    setLoading(true)
    setError(null)

    const res = await loginAction(formData)
    
    if (res?.error) {
      setError(res.error)
      setLoading(false)
    } else if (res?.success) {
      router.push('/dashboard')
    }
  }

  return (
    <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col items-center mb-8 text-center">
        <div className="bg-primary/10 p-4 rounded-full mb-4">
          <GraduationCap className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">SIAKAD UNIPAS</h1>
        <p className="text-slate-500 mt-2">Sistem Informasi Akademik Universitas Pasifik Morotai</p>
      </div>

      <Card className="border-0 shadow-2xl shadow-primary/10">
        <CardHeader className="space-y-1 pb-4">
          <CardTitle className="text-2xl text-center">Selamat Datang</CardTitle>
          <CardDescription className="text-center">
            Silakan masuk dengan akun Anda
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username / NPM / NIDN</Label>
              <Input
                id="username"
                name="username"
                type="text"
                placeholder="Masukkan username"
                required
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="h-12"
              />
            </div>

            {error && (
              <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md border border-red-100">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-12 text-md font-medium mt-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Memproses...
                </>
              ) : (
                'Masuk ke Sistem'
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col border-t p-4 bg-slate-50/50 rounded-b-xl">
          <p className="text-sm text-center text-slate-500">
            Lupa password? Silakan hubungi admin prodi / akademik.
          </p>
        </CardFooter>
      </Card>
      
      <p className="text-center text-xs text-slate-400 mt-8">
        &copy; {new Date().getFullYear()} Universitas Pasifik Morotai. All rights reserved.
      </p>
    </div>
  )
}

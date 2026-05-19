'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { saveBobot } from '@/app/actions/bobot';
import { Scale, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';

interface BobotFormProps {
  kelasId: number;
  defaults: {
    kehadiran: number;
    tugas: number;
    uts: number;
    uas: number;
  };
}

export default function BobotForm({ kelasId, defaults }: BobotFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [formValues, setFormValues] = useState(defaults);
  const [status, setStatus] = useState<{ success?: string; error?: string }>({});

  const handleValChange = (field: keyof typeof defaults, val: string) => {
    let num = Number(val);
    if (isNaN(num)) num = 0;
    if (num < 0) num = 0;
    if (num > 100) num = 100;

    setFormValues((prev) => ({
      ...prev,
      [field]: num,
    }));
    setStatus({});
  };

  const totalPercentage = formValues.kehadiran + formValues.tugas + formValues.uts + formValues.uas;
  const isValid = totalPercentage === 100;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid) {
      setStatus({ error: `Total persentase bobot harus 100%. Saat ini: ${totalPercentage}%` });
      return;
    }

    setStatus({});
    startTransition(async () => {
      const formData = new FormData();
      formData.set('kelasId', kelasId.toString());
      formData.set('kehadiran', formValues.kehadiran.toString());
      formData.set('tugas', formValues.tugas.toString());
      formData.set('uts', formValues.uts.toString());
      formData.set('uas', formValues.uas.toString());

      try {
        const res = await saveBobot(formData);
        if (res.success) {
          setStatus({ success: res.message });
          router.refresh();
        } else {
          setStatus({ error: res.error });
        }
      } catch (err: any) {
        setStatus({ error: err.message || 'Terjadi kesalahan sistem.' });
      }
    });
  };

  return (
    <Card className="shadow-sm max-w-xl mx-auto border border-slate-200">
      <CardHeader className="bg-slate-50 border-b p-6">
        <CardTitle className="flex items-center gap-2 text-slate-800">
          <Scale className="h-5 w-5 text-primary" />
          Atur Persentase Bobot Penilaian
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <label className="font-semibold text-slate-700 text-sm w-36">Kehadiran (%)</label>
              <Input
                type="number"
                min={0}
                max={100}
                value={formValues.kehadiran}
                onChange={(e) => handleValChange('kehadiran', e.target.value)}
                required
                className="h-10 text-center font-semibold max-w-[120px]"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <label className="font-semibold text-slate-700 text-sm w-36">Tugas (%)</label>
              <Input
                type="number"
                min={0}
                max={100}
                value={formValues.tugas}
                onChange={(e) => handleValChange('tugas', e.target.value)}
                required
                className="h-10 text-center font-semibold max-w-[120px]"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <label className="font-semibold text-slate-700 text-sm w-36">UTS (%)</label>
              <Input
                type="number"
                min={0}
                max={100}
                value={formValues.uts}
                onChange={(e) => handleValChange('uts', e.target.value)}
                required
                className="h-10 text-center font-semibold max-w-[120px]"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <label className="font-semibold text-slate-700 text-sm w-36">UAS (%)</label>
              <Input
                type="number"
                min={0}
                max={100}
                value={formValues.uas}
                onChange={(e) => handleValChange('uas', e.target.value)}
                required
                className="h-10 text-center font-semibold max-w-[120px]"
              />
            </div>
          </div>

          {/* Sum details */}
          <div className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all duration-300 ${
            isValid ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-800'
          }`}>
            <span className="text-sm font-semibold flex items-center gap-1.5">
              {!isValid && <AlertTriangle className="h-4 w-4 text-amber-600 animate-bounce" />}
              {isValid && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
              Total Akumulasi Bobot
            </span>
            <span className="text-lg font-bold">{totalPercentage}%</span>
          </div>

          {/* Feedback messages */}
          {status.success && (
            <div className="p-3 rounded-lg border border-emerald-300 bg-emerald-100 text-emerald-800 text-sm font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> {status.success}
            </div>
          )}
          {status.error && (
            <div className="p-3 rounded-lg border border-rose-300 bg-rose-100 text-rose-800 text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" /> {status.error}
            </div>
          )}

          <Button
            type="submit"
            disabled={isPending || !isValid}
            className="w-full h-10 font-bold bg-primary hover:bg-primary/95 text-white flex items-center justify-center gap-2 transition-all shadow"
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            {isPending ? 'Menyimpan...' : 'Simpan Bobot'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

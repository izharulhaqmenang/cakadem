import { Suspense } from 'react';
import type { Metadata } from 'next';
import AlatKelengkapanClient from '@/components/AlatKelengkapanClient';

export const metadata: Metadata = {
  title: 'Alat Kelengkapan Dewan | DPM Universitas Nusantara',
  description:
    'Profil pimpinan, badan kelengkapan, dan komisi pengawasan (Komisi I, II, III) Dewan Perwakilan Mahasiswa Universitas Nusantara beserta fraksi dan tugas pokoknya.',
};

export default function AlatKelengkapanPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm text-slate-600">
          Memuat profil Alat Kelengkapan Dewan...
        </div>
      }
    >
      <AlatKelengkapanClient />
    </Suspense>
  );
}

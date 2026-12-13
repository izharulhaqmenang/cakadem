import { Suspense } from 'react';
import type { Metadata } from 'next';
import JdihPortalClient from '@/components/JdihPortalClient';

export const metadata: Metadata = {
  title: 'JDIH Kampus | DPM Universitas Nusantara',
  description:
    'Jaringan Dokumentasi dan Informasi Hukum Mahasiswa Universitas Nusantara: telusuri AD/ART, UU KM, Peraturan DPM, dan unduh salinan resmi PDF.',
};

export default function JdihPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm text-slate-600">
          Memuat arsip JDIH Kampus...
        </div>
      }
    >
      <JdihPortalClient />
    </Suspense>
  );
}

import { Suspense } from 'react';
import type { Metadata } from 'next';
import EAspirasiPortalClient from '@/components/EAspirasiPortalClient';

export const metadata: Metadata = {
  title: 'E-Aspirasi Mahasiswa | DPM Universitas Nusantara',
  description:
    'Sampaikan aspirasi mahasiswa secara resmi atau anonim dengan kode tiket unik, dan lacak progres tindak lanjut Komisi DPM Universitas Nusantara.',
};

export default function EAspirasiPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm text-slate-600">
          Memuat portal E-Aspirasi Mahasiswa...
        </div>
      }
    >
      <EAspirasiPortalClient />
    </Suspense>
  );
}

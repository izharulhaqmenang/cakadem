import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DPM Universitas Nusantara | Portal Resmi Parlemen Mahasiswa',
  description:
    'Portal resmi Dewan Perwakilan Mahasiswa Universitas Nusantara untuk keterbukaan informasi legislasi (JDIH Kampus), jadwal sidang paripurna, pengawasan anggaran, dan layanan E-Aspirasi mahasiswa.',
  openGraph: {
    title: 'DPM Universitas Nusantara | Portal Resmi Parlemen Mahasiswa',
    description:
      'Akses produk hukum kampus (JDIH), statistik legislasi, agenda sidang paripurna, dan salurkan aspirasi mahasiswa secara transparan.',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DPM Universitas Nusantara | Portal Resmi Parlemen Mahasiswa',
    description:
      'Portal informasi parlemen mahasiswa yang transparan, akuntabel, dan responsif.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#F8FAFC] text-[#0F172A] selection:bg-[#D97706]/20 selection:text-[#0F172A]"
      >
        {children}
      </body>
    </html>
  );
}

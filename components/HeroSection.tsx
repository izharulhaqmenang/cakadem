'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import {
  Search,
  ArrowRight,
  Scale,
  MessageSquareText,
  CalendarDays,
  CheckCircle2,
  X,
} from 'lucide-react';
import { ComputedStats } from '@/lib/portal-logic';
import { JdihDocument } from '@/lib/portal-data';

interface HeroSectionProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onSubmitSearch: () => void;
  matchedDocuments: JdihDocument[];
  totalDocuments: number;
  onSelectDocument: (doc: JdihDocument) => void;
  stats: ComputedStats;
}

const QUICK_TOPICS = ['Pemira', 'UKT', 'Tata Tertib', 'Ormawa'];

export default function HeroSection({
  searchQuery,
  onSearchQueryChange,
  onSubmitSearch,
  matchedDocuments,
  totalDocuments,
  onSelectDocument,
  stats,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmitSearch();
  };

  return (
    <section id="beranda" className="bg-[#0F172A] text-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Headline + Quick Document Search */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#F59E0B]">
                Dewan Perwakilan Mahasiswa · Periode Bakti 2027
              </p>

              <h1 className="font-serif text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-white text-balance max-w-2xl">
                Parlemen Mahasiswa yang Inklusif, Transparan, Adaptif, Akuntabel dan Responsif
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Portal resmi legislasi, pengawasan, serta layanan aspirasi.
              </p>
            </div>

            {/* Quick Document Search Box */}
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 sm:p-5 space-y-3.5">
              <form onSubmit={handleFormSubmit} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="hero-doc-search"
                    className="text-sm font-semibold text-slate-100"
                  >
                    Pencarian Cepat Dokumen JDIH
                  </label>
                  <span className="text-xs font-mono tabular-nums text-slate-400 whitespace-nowrap shrink-0">
                    {totalDocuments} Arsip Aktif
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-doc-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => onSearchQueryChange(e.target.value)}
                      placeholder="Cari Pemira, UKT, Tata Tertib..."
                      className="w-full h-11 pl-10 pr-9 rounded-lg bg-white text-[#0F172A] placeholder:text-slate-500 text-sm font-medium border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => onSearchQueryChange('')}
                        aria-label="Bersihkan pencarian dokumen"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-[#0F172A] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="h-11 px-5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Cari Dokumen</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>

              {/* Quick Topic Filter Buttons & Instant Search Match */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400">Topik populer:</span>
                  {QUICK_TOPICS.map((topic) => {
                    const isActive =
                      searchQuery.trim().toLowerCase() === topic.toLowerCase();
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() =>
                          onSearchQueryChange(isActive ? '' : topic)
                        }
                        className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#D97706] border-[#D97706] text-white'
                            : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-slate-500 hover:text-white'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>

                {searchQuery.trim() !== '' && (
                  <div className="text-xs text-slate-200 flex items-center gap-2">
                    <span className="font-mono tabular-nums text-[#F59E0B]">
                      {matchedDocuments.length} hasil
                    </span>
                    {matchedDocuments.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onSelectDocument(matchedDocuments[0])}
                        className="underline decoration-[#D97706] underline-offset-4 hover:text-white font-medium cursor-pointer"
                      >
                        Buka: {matchedDocuments[0].code}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Official Parliament Group Photograph */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-lg">
              <div className="relative w-full aspect-video bg-slate-800">
                {!imageError ? (
                  <Image
                    src="/assets/aistudio/DPM_8a200fb1.jpeg"
                    alt="Pengurus dan anggota Dewan Perwakilan Mahasiswa HIMA IPAI Universitas Pendidikan Indonesia"
                    fill
                    priority
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    onError={() => setImageError(true)}
                    className="object-cover object-center"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-[#0F172A] to-slate-900 flex flex-col items-center justify-center p-6 text-center">
                    <Scale className="w-10 h-10 text-[#D97706] mb-3" />
                    <p className="font-serif text-lg font-medium text-white">
                      Ruang Sidang Paripurna DPM
                    </p>
                  </div>
                )}
              </div>
              <div className="px-4 py-3.5 sm:px-5 bg-slate-900/95 border-t border-slate-700/80">
                <p className="text-xs font-medium text-[#F59E0B]">
                  Auditorium LPPM
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  Pelantikan dan Musyawarah Siswa 15-16 Februari 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legislation Statistics Strip (4-column KPI bar directly below hero split) */}
      <div className="bg-white text-[#0F172A] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-testid="legislation-stats-strip"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200"
          >
            <div className="py-6 sm:pr-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Produk Hukum Disahkan
                </p>
                <p
                  data-testid="stat-ruu-disahkan"
                  className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#0F172A]"
                >
                  {stats.ruuDisahkan}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  14 UU KM &amp; 4 Peraturan DPM · 2026/2027
                </p>
              </div>
              <Scale
                className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            </div>

            <div className="py-6 sm:px-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Aspirasi Ditindaklanjuti
                </p>
                <p
                  data-testid="stat-aspirasi-tindaklanjut"
                  className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#0F172A]"
                >
                  {stats.aspirasiDitindaklanjuti}
                </p>
                <p className="mt-1 text-xs text-slate-600 tabular-nums">
                  Dari {stats.totalAspirasiMasuk} laporan masuk (
                  {stats.persentaseTindakLanjut}% selesai)
                </p>
              </div>
              <MessageSquareText
                className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            </div>

            <div className="py-6 sm:px-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Rapat &amp; Sidang Digelar
                </p>
                <p
                  data-testid="stat-rapat-digelar"
                  className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#0F172A]"
                >
                  {stats.rapatDigelar}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Paripurna, RDPU &amp; Rapat Komisi · 2026
                </p>
              </div>
              <CalendarDays
                className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            </div>

            <div className="py-6 sm:pl-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Kehadiran Anggota Dewan
                </p>
                <p className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#0F172A]">
                  {stats.tingkatKehadiranPersen}%
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Audit Badan Kehormatan Triwulan III
                </p>
              </div>
              <CheckCircle2
                className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

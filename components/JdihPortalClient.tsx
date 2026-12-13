'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Search,
  X,
  Download,
  BookOpen,
  SearchX,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import {
  DocumentCategory,
  JDIH_DOCUMENTS,
  JdihDocument,
} from '@/lib/portal-data';
import {
  DocumentYearFilter,
  buildDocumentPdfBytes,
  filterDocuments,
  getAvailableDocumentYears,
} from '@/lib/portal-logic';
import Navbar from './Navbar';
import Footer from './Footer';
import DocumentModal from './DocumentModal';

const JDIH_CATEGORIES: DocumentCategory[] = [
  'Semua',
  'AD/ART',
  'UU KM',
  'Peraturan DPM',
  'Rancangan UU',
];

export default function JdihPortalClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] =
    useState<DocumentCategory>('Semua');
  const [selectedYear, setSelectedYear] =
    useState<DocumentYearFilter>('Semua');
  const [previewDoc, setPreviewDoc] = useState<JdihDocument | null>(null);
  const [lastDownloadedId, setLastDownloadedId] = useState<string | null>(null);

  const availableYears = useMemo(
    () => getAvailableDocumentYears(JDIH_DOCUMENTS),
    []
  );

  const filteredDocuments = useMemo(
    () =>
      filterDocuments(
        JDIH_DOCUMENTS,
        searchQuery,
        selectedCategory,
        selectedYear
      ),
    [searchQuery, selectedCategory, selectedYear]
  );

  const handleResetAll = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSelectedYear('Semua');
  };

  const handleDownloadPdf = (doc: JdihDocument) => {
    const pdfBytes = buildDocumentPdfBytes(doc);
    const arrayBuffer = new ArrayBuffer(pdfBytes.byteLength);
    new Uint8Array(arrayBuffer).set(pdfBytes);
    const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setLastDownloadedId(doc.id);
  };

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'Semua' ||
    selectedYear !== 'Semua';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onOpenAspirasi={() => router.push('/e-aspirasi')} />

      <main className="flex-1">
        {/* Institutional Header Banner */}
        <section className="bg-[#0F172A] text-white border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-slate-300"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Beranda
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span className="text-[#F59E0B] font-medium">JDIH Kampus</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2.5 max-w-3xl">
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                  Jaringan Dokumentasi dan Informasi Hukum Kampus
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Direktori resmi produk hukum mahasiswa Universitas Nusantara
                  meliputi AD/ART Keluarga Mahasiswa, Undang-Undang KM,
                  Peraturan DPM, hingga Rancangan UU.
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl px-5 py-4 shrink-0">
                <p className="text-xs text-slate-400">Total Koleksi Terarsip</p>
                <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-white">
                  {JDIH_DOCUMENTS.length} Produk Hukum
                </p>
                <p className="text-xs text-[#F59E0B] mt-0.5 tabular-nums">
                  Periode Tahun {availableYears[availableYears.length - 1]}–
                  {availableYears[0]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Real-Time Search & Filter Toolbar */}
        <section className="py-8 lg:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                {/* Real-time search by title / code */}
                <div className="lg:col-span-8 space-y-1.5">
                  <label
                    htmlFor="jdih-page-search"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Pencarian Real-Time Judul atau Nomor Produk Hukum
                  </label>
                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="jdih-page-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Ketik judul dokumen (misal: AD/ART, Pemira, UKT, Ormawa, Kode Etik)..."
                      className="w-full h-11 pl-10 pr-10 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:bg-white"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Hapus kata kunci pencarian"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#0F172A] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Year Filter */}
                <div className="lg:col-span-4 space-y-1.5">
                  <label
                    htmlFor="jdih-year-filter"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Filter Tahun Pengesahan
                  </label>
                  <select
                    id="jdih-year-filter"
                    value={selectedYear === 'Semua' ? 'Semua' : String(selectedYear)}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedYear(val === 'Semua' ? 'Semua' : Number(val));
                    }}
                    className="w-full h-11 px-3 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:bg-white"
                  >
                    <option value="Semua">Semua Tahun ({JDIH_DOCUMENTS.length})</option>
                    {availableYears.map((yr) => (
                      <option key={yr} value={String(yr)}>
                        Tahun {yr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Filter kategori produk hukum JDIH"
                  className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg"
                >
                  {JDIH_CATEGORIES.map((category) => {
                    const selected = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selected
                            ? 'bg-white text-[#0F172A] shadow-sm'
                            : 'text-slate-600 hover:text-[#0F172A]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <span>
                    Menampilkan{' '}
                    <strong className="font-mono tabular-nums text-[#0F172A]">
                      {filteredDocuments.length}
                    </strong>{' '}
                    dokumen
                  </span>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={handleResetAll}
                      className="font-semibold text-[#D97706] hover:text-[#B45309] underline underline-offset-4 cursor-pointer"
                    >
                      Reset Filter
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Document List or Empty State */}
            {filteredDocuments.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
                <SearchX
                  className="w-9 h-9 text-slate-400 mx-auto"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
                  Tidak Ada Produk Hukum yang Cocok
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Kombinasi kata kunci, kategori, dan tahun yang Anda pilih
                  belum memiliki arsip dokumen. Coba ubah filter atau reset
                  pencarian.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg cursor-pointer"
                  >
                    Tampilkan Semua Produk Hukum
                  </button>
                </div>
              </div>
            ) : (
              <div
                data-testid="jdih-archive-list"
                className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200"
              >
                {filteredDocuments.map((doc) => {
                  const downloadedThis = lastDownloadedId === doc.id;
                  return (
                    <article
                      key={doc.id}
                      className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-slate-50/70 transition-colors"
                    >
                      <div className="space-y-2.5 max-w-3xl">
                        {/* Unboxed metadata line */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                          <span className="font-mono font-semibold text-[#0F172A]">
                            {doc.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-slate-700">
                            {doc.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">Tahun {doc.year}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#B45309]">
                            {doc.status}
                          </span>
                        </div>

                        <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#0F172A] leading-snug">
                          {doc.title}
                        </h2>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {doc.summary}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 pt-0.5">
                          <span>{doc.commission}</span>
                          <span aria-hidden="true">·</span>
                          <span>{doc.ratifiedDate}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {doc.pageCount} halaman ({doc.fileSizeLabel} PDF)
                          </span>
                        </div>

                        {downloadedThis && (
                          <p
                            role="status"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 pt-1"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-700"
                              aria-hidden="true"
                            />
                            <span>File {doc.id}.pdf berhasil diunduh.</span>
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setPreviewDoc(doc)}
                          aria-label={`Baca naskah ${doc.title}`}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0F172A] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                          <span>Baca Naskah</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadPdf(doc)}
                          aria-label={`Unduh PDF ${doc.title}`}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                          <span>Unduh PDF</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <DocumentModal
        documentItem={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}

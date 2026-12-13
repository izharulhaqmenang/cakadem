'use client';

import Link from 'next/link';
import { FileText, Download, ArrowUpRight, SearchX, ArrowRight } from 'lucide-react';
import { DocumentCategory, JdihDocument } from '@/lib/portal-data';
import { buildDocumentPdfBytes } from '@/lib/portal-logic';

interface JdihSectionProps {
  documents: JdihDocument[];
  searchQuery: string;
  activeCategory: DocumentCategory;
  onCategoryChange: (category: DocumentCategory) => void;
  onResetFilters: () => void;
  onSelectDocument: (doc: JdihDocument) => void;
}

const CATEGORIES: DocumentCategory[] = [
  'Semua',
  'AD/ART',
  'UU KM',
  'Peraturan DPM',
  'Rancangan UU',
];

export default function JdihSection({
  documents,
  searchQuery,
  activeCategory,
  onCategoryChange,
  onResetFilters,
  onSelectDocument,
}: JdihSectionProps) {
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
  };

  const displayedDocuments =
    searchQuery.trim() === '' && activeCategory === 'Semua'
      ? documents.slice(0, 6)
      : documents;

  return (
    <section
      id="jdih"
      className="py-14 lg:py-16 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header + Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#D97706]">
              JDIH Kampus · Keterbukaan Produk Hukum
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight text-balance">
              Jaringan Dokumentasi dan Informasi Hukum Mahasiswa
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Telusuri naskah AD/ART.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <div
              role="tablist"
              aria-label="Filter kategori produk hukum JDIH"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg"
            >
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onCategoryChange(category)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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

            <Link
              href={
                searchQuery.trim()
                  ? `/jdih?q=${encodeURIComponent(searchQuery.trim())}`
                  : '/jdih'
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#D97706] transition-colors"
            >
              <span>Buka Direktori JDIH Lengkap &amp; Filter Tahun</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Active Search Indicator */}
        {(searchQuery.trim() !== '' || activeCategory !== 'Semua') && (
          <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 bg-white border border-slate-200 rounded-lg text-sm">
            <p className="text-slate-700">
              Menampilkan{' '}
              <span className="font-semibold font-mono tabular-nums text-[#0F172A]">
                {displayedDocuments.length}
              </span>{' '}
              dokumen
              {searchQuery.trim() ? (
                <>
                  {' '}
                  untuk kata kunci{' '}
                  <span className="font-semibold text-[#0F172A]">
                    &ldquo;{searchQuery.trim()}&rdquo;
                  </span>
                </>
              ) : null}
              {activeCategory !== 'Semua' ? (
                <>
                  {' '}
                  pada kategori{' '}
                  <span className="font-semibold text-[#0F172A]">
                    {activeCategory}
                  </span>
                </>
              ) : null}
              .
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-semibold text-[#D97706] hover:text-[#B45309] underline underline-offset-4 cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Document Grid or Empty State */}
        {displayedDocuments.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <SearchX
              className="w-8 h-8 text-slate-400 mx-auto"
              aria-hidden="true"
            />
            <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
              Dokumen Hukum Tidak Ditemukan
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Tidak ada produk hukum yang sesuai dengan kata kunci pencarian
              atau kategori yang dipilih. Coba kata kunci lain seperti AD/ART,
              Pemira, UKT, atau Ormawa.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onResetFilters}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors duration-150 cursor-pointer"
              >
                Tampilkan Semua Dokumen
              </button>
            </div>
          </div>
        ) : (
          <div
            data-testid="jdih-document-grid"
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {displayedDocuments.map((doc) => (
              <article
                key={doc.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors duration-150"
              >
                <div className="space-y-3">
                  {/* Unboxed quiet metadata with middot separators */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#0F172A]">
                      {doc.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{doc.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#B45309]">
                      {doc.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0F172A] leading-snug">
                    {doc.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {doc.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-500">
                    <span className="font-medium text-slate-700">
                      {doc.commission}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{doc.ratifiedDate}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDownloadPdf(doc)}
                      aria-label={`Unduh PDF ${doc.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Unduh PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectDocument(doc)}
                      aria-label={`Baca naskah ${doc.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Baca Naskah</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

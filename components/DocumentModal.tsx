'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, Download, BookOpen, CheckCircle2, ExternalLink } from 'lucide-react';
import { JdihDocument } from '@/lib/portal-data';
import { buildDocumentPdfBytes } from '@/lib/portal-logic';

interface DocumentModalProps {
  documentItem: JdihDocument | null;
  onClose: () => void;
}

export default function DocumentModal({
  documentItem,
  onClose,
}: DocumentModalProps) {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  useEffect(() => {
    if (!documentItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [documentItem, onClose]);

  if (!documentItem) return null;

  const isDownloaded = downloadedId === documentItem.id;

  const handleDownloadPdf = () => {
    const pdfBytes = buildDocumentPdfBytes(documentItem);
    const arrayBuffer = new ArrayBuffer(pdfBytes.byteLength);
    new Uint8Array(arrayBuffer).set(pdfBytes);
    const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${documentItem.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadedId(documentItem.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="jdih-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className={`bg-white border border-slate-200 rounded-xl ${
          documentItem.pdfPreviewUrl ? 'max-w-4xl' : 'max-w-2xl'
        } w-full max-h-[90vh] overflow-y-auto shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <BookOpen className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
            <span className="font-mono font-semibold text-[#0F172A]">
              {documentItem.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{documentItem.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Tahun {documentItem.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau dokumen"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#B45309]">
              Status: {documentItem.status} · {documentItem.ratifiedDate}
            </p>
            <h3
              id="jdih-modal-title"
              className="font-serif text-xl sm:text-2xl font-semibold text-[#0F172A] leading-snug"
            >
              {documentItem.title}
            </h3>
            <p className="text-xs text-slate-500">
              Alat Kelengkapan Pengusul: {documentItem.commission} ·{' '}
              <span className="tabular-nums">
                {documentItem.pageCount} halaman ({documentItem.fileSizeLabel} PDF)
              </span>
            </p>
          </div>

          {documentItem.pdfPreviewUrl ? (
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Pratinjau Dokumen PDF
                </h4>
                <a
                  href={documentItem.pdfPreviewUrl.replace(/\/preview$/, '/view')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D97706] hover:text-[#B45309] underline underline-offset-4"
                >
                  <span>Buka di Tab Baru</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="w-full h-[54vh] min-h-[360px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <iframe
                  src={documentItem.pdfPreviewUrl}
                  title={`Pratinjau PDF ${documentItem.title}`}
                  className="w-full h-full border-0"
                  allow="autoplay"
                />
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2 pt-4 border-t border-slate-100">
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Ringkasan Eksekutif
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {documentItem.summary}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Pokok Ketentuan / Pasal Kunci
                </h4>
                <ol className="space-y-2.5">
                  {documentItem.keyClauses.map((clause, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200/80 rounded-lg p-3.5"
                    >
                      {clause}
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>

        <div className="sticky bottom-0 border-t border-slate-200 px-6 py-4 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            {isDownloaded ? (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-800"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Dokumen PDF ({documentItem.id}.pdf) berhasil diunduh.</span>
              </span>
            ) : (
              <span>Arsip Resmi JDIH DPM Universitas Nusantara</span>
            )}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-[#0F172A] bg-white border border-slate-300 rounded-lg cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
              <span>Unduh PDF</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

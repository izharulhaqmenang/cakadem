'use client';

import { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Newspaper } from 'lucide-react';
import { NewsArticle } from '@/lib/portal-data';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export default function NewsModal({ article, onClose }: NewsModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Newspaper className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
            <span className="font-semibold text-[#B45309]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup berita"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <article className="p-6 sm:p-8 space-y-5">
          <div className="space-y-2.5">
            <h3
              id="news-modal-title"
              className="font-serif text-2xl font-semibold text-[#0F172A] leading-snug"
            >
              {article.title}
            </h3>
            <p className="text-xs text-slate-500">
              {article.author} · {article.readTime}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>

        <div className="border-t border-slate-200 px-6 py-4 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg cursor-pointer"
          >
            Tutup Artikel
          </button>
        </div>
      </motion.div>
    </div>
  );
}

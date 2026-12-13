'use client';

import { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { ArrowRight, Newspaper } from 'lucide-react';
import { NEWS_ARTICLES, NewsArticle } from '@/lib/portal-data';
import paripurnaImg from '@/src/assets/images/berita_sidang_paripurna_1797036935373.jpg';
import uktImg from '@/src/assets/images/berita_dialog_ukt_1797036935170.jpg';
import pemiraImg from '@/src/assets/images/berita_pemira_kampus_1797036935614.jpg';

interface BeritaSectionProps {
  onSelectArticle: (article: NewsArticle) => void;
}

const IMAGE_MAP: Record<Exclude<NewsArticle['imageKey'], 'none'>, StaticImageData> = {
  paripurna: paripurnaImg,
  ukt: uktImg,
  pemira: pemiraImg,
};

export default function BeritaSection({ onSelectArticle }: BeritaSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const leadStory = NEWS_ARTICLES[0];
  const secondaryStories = NEWS_ARTICLES.slice(1);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="berita" className="py-14 lg:py-16 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#D97706]">
              Warta Parlemen Mahasiswa
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight">
              Berita Terbaru &amp; Siaran Pers Resmi
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Publikasi oleh Biro Hubungan Masyarakat DPM Universitas Nusantara
          </p>
        </div>

        {/* Tier 1: Lead Story */}
        <article className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative min-h-[240px] lg:min-h-[360px] bg-slate-100">
            {leadStory.imageKey !== 'none' && !failedImages[leadStory.id] ? (
              <Image
                src={IMAGE_MAP[leadStory.imageKey]}
                alt={leadStory.imageAlt}
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 58vw"
                onError={() => handleImageError(leadStory.id)}
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-6">
                <Newspaper className="w-10 h-10 text-slate-400" />
              </div>
            )}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#B45309]">
                  {leadStory.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{leadStory.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{leadStory.readTime}</span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F172A] leading-snug text-balance">
                {leadStory.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {leadStory.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">{leadStory.author}</span>
              <button
                type="button"
                onClick={() => onSelectArticle(leadStory)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* Tier 2: Secondary Stories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryStories.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                {article.imageKey !== 'none' && !failedImages[article.id] ? (
                  <div className="relative aspect-[4/3] bg-slate-100 border-b border-slate-100">
                    <Image
                      src={IMAGE_MAP[article.imageKey]}
                      alt={article.imageAlt}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      onError={() => handleImageError(article.id)}
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] bg-[#0F172A] p-6 flex flex-col justify-between text-white border-b border-slate-200">
                    <span className="text-xs font-medium text-[#F59E0B]">
                      Rapor Akuntabilitas Parlemen
                    </span>
                    <div>
                      <p className="font-serif text-4xl font-semibold tabular-nums">
                        94%
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        Tingkat Kehadiran Anggota dalam 34 Sidang &amp; Rapat
                        Kerja
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#B45309]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-[#0F172A] leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500">{article.readTime}</span>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  aria-label={`Baca berita: ${article.title}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:text-[#D97706] transition-colors cursor-pointer"
                >
                  <span>Baca Berita</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

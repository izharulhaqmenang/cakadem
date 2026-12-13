'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import {
  Send,
  CheckCircle2,
  Clock,
  FileCheck2,
  AlertCircle,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import {
  ASPIRATION_CATEGORIES,
  AspirationCategory,
  AspirationItem,
  AspirationStatus,
  FACULTY_OPTIONS,
} from '@/lib/portal-data';
import {
  AspirationInput,
  validateAspirationInput,
} from '@/lib/portal-logic';

interface AspirasiSectionProps {
  aspirations: AspirationItem[];
  onCreateAspiration: (input: AspirationInput) => AspirationItem;
}

type StatusFilter = 'Semua' | AspirationStatus;

const STATUS_TABS: StatusFilter[] = [
  'Semua',
  'Diterima',
  'Dikaji Komisi',
  'Ditindaklanjuti',
  'Selesai',
];

export default function AspirasiSection({
  aspirations,
  onCreateAspiration,
}: AspirasiSectionProps) {
  const [submitterName, setSubmitterName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [faculty, setFaculty] = useState('');
  const [category, setCategory] = useState<AspirationCategory | ''>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [errors, setErrors] = useState<
    Partial<Record<keyof AspirationInput, string>>
  >({});
  const [lastSubmitted, setLastSubmitted] = useState<AspirationItem | null>(
    null
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Semua');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload: AspirationInput = {
      submitterName,
      isAnonymous,
      faculty,
      category,
      title,
      description,
    };
    const validation = validateAspirationInput(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      setLastSubmitted(null);
      return;
    }

    const created = onCreateAspiration(payload);
    setErrors({});
    setLastSubmitted(created);
    setSubmitterName('');
    setIsAnonymous(false);
    setFaculty('');
    setCategory('');
    setTitle('');
    setDescription('');
    setStatusFilter('Semua');
  };

  const filteredAspirations =
    statusFilter === 'Semua'
      ? aspirations
      : aspirations.filter((item) => item.status === statusFilter);

  const renderStatusLabel = (status: AspirationStatus) => {
    if (status === 'Selesai') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
          <span>Selesai</span>
        </span>
      );
    }
    if (status === 'Ditindaklanjuti') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
          <span>Ditindaklanjuti</span>
        </span>
      );
    }
    if (status === 'Dikaji Komisi') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
          <Clock className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
          <span>Dikaji Komisi</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
        <FileCheck2 className="w-3.5 h-3.5 text-[#0F172A]" aria-hidden="true" />
        <span>Diterima</span>
      </span>
    );
  };

  return (
    <section id="aspirasi" className="py-14 lg:py-16 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#D97706]">
              Kanal E-Aspirasi Mahasiswa
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight text-balance">
              Sampaikan Masukan, Keluhan UKT, dan Usulan Kebijakan Kampus
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Setiap laporan diverifikasi oleh Komisi III dan dapat dilacak
              perkembangan tindak lanjutnya menggunakan nomor tiket resmi.
            </p>
          </div>

          <Link
            href="/e-aspirasi"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#D97706] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Buka Portal E-Aspirasi &amp; Lacak Tiket</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 5 Columns: Validated E-Aspirasi Submission Form */}
          <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-5">
            <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
              Formulir Penyampaian Aspirasi
            </h3>

            {lastSubmitted && (
              <div
                role="status"
                data-testid="aspiration-success-banner"
                className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 space-y-1.5"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>Aspirasi Berhasil Tercatat</span>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Nomor tiket Anda:{' '}
                  <strong className="font-mono">{lastSubmitted.ticketCode}</strong>
                  . Laporan telah masuk ke antrean verifikasi Komisi III.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="asp-name"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Nama Pengusul
                  </label>
                  <label
                    htmlFor="asp-anonymous"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer"
                  >
                    <input
                      id="asp-anonymous"
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => {
                        setIsAnonymous(e.target.checked);
                        if (e.target.checked) {
                          setErrors((prev) => ({
                            ...prev,
                            submitterName: undefined,
                          }));
                        }
                      }}
                      className="rounded border-slate-300 text-[#0F172A] focus:ring-[#D97706]"
                    />
                    <span>Kirim sebagai Anonim</span>
                  </label>
                </div>
                <input
                  id="asp-name"
                  type="text"
                  disabled={isAnonymous}
                  value={isAnonymous ? 'Anonim (Identitas Dirahasiakan)' : submitterName}
                  onChange={(e) => setSubmitterName(e.target.value)}
                  placeholder="Contoh: Muhammad Farhan"
                  className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-400 disabled:bg-slate-100 disabled:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                />
                {errors.submitterName && (
                  <p className="text-xs text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.submitterName}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="asp-faculty"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Asal Fakultas
                  </label>
                  <select
                    id="asp-faculty"
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                  >
                    <option value="">Pilih fakultas...</option>
                    {FACULTY_OPTIONS.map((fac) => (
                      <option key={fac} value={fac}>
                        {fac}
                      </option>
                    ))}
                  </select>
                  {errors.faculty && (
                    <p className="text-xs text-red-700">{errors.faculty}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="asp-category"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Kategori Isu
                  </label>
                  <select
                    id="asp-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as AspirationCategory | '')
                    }
                    className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                  >
                    <option value="">Pilih kategori...</option>
                    {ASPIRATION_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="text-xs text-red-700">{errors.category}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="asp-title"
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Judul Aspirasi
                </label>
                <input
                  id="asp-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Penambahan lampu penerangan area parkir timur"
                  className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                />
                {errors.title && (
                  <p className="text-xs text-red-700">{errors.title}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="asp-description"
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Uraian Masalah &amp; Usulan Tindak Lanjut
                </label>
                <textarea
                  id="asp-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Jelaskan lokasi, kronologi singkat, atau dampak kebijakan yang dirasakan mahasiswa..."
                  className="w-full p-3 rounded-lg bg-white border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                />
                {errors.description && (
                  <p className="text-xs text-red-700">{errors.description}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full h-11 px-5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <Send className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Kirim Aspirasi Resmi</span>
              </button>
            </form>
          </div>

          {/* Right 7 Columns: Public Aspiration Tracker */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
                Pelacakan Tindak Lanjut Aspirasi
              </h3>

              <div
                role="tablist"
                aria-label="Filter status aspirasi"
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
              >
                {STATUS_TABS.map((tab) => {
                  const selected = statusFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setStatusFilter(tab)}
                      className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              data-testid="aspiration-tracker-list"
              className="border border-slate-200 rounded-xl divide-y divide-slate-200 bg-white"
            >
              {filteredAspirations.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Belum ada aspirasi dengan status {statusFilter}.
                </div>
              ) : (
                filteredAspirations.map((item) => (
                  <article key={item.id} className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-[#0F172A]">
                          {item.ticketCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.faculty}</span>
                      </div>

                      {renderStatusLabel(item.status)}
                    </div>

                    <h4 className="font-serif text-base sm:text-lg font-semibold text-[#0F172A] leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    {item.committeeNote && (
                      <div className="pt-2.5 mt-1 border-t border-slate-100 text-xs text-slate-600">
                        <strong className="font-semibold text-[#0F172A]">
                          Catatan Komisi:
                        </strong>{' '}
                        {item.committeeNote}
                      </div>
                    )}

                    <div className="text-xs text-slate-400">
                      Pengusul: {item.submitterName} · {item.submittedAt}
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

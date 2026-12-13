'use client';

import { FormEvent, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Copy,
  FileCheck2,
  Search,
  SearchX,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ASPIRATION_CATEGORIES,
  AspirationCategory,
  AspirationItem,
  AspirationStatus,
} from '@/lib/portal-data';
import {
  ASPIRATION_STAGES,
  AspirationInput,
  filterAspirations,
  getAspirationStageIndex,
  validateAspirationInput,
} from '@/lib/portal-logic';
import {
  getAspirationsSnapshot,
  getServerAspirationsSnapshot,
  saveNewAspiration,
  subscribeAspirations,
} from '@/lib/aspirations-store';
import Navbar from './Navbar';
import Footer from './Footer';

type EAspirasiTab = 'kirim' | 'lacak';
type StatusFilter = 'Semua' | AspirationStatus;

const STATUS_FILTERS: StatusFilter[] = [
  'Semua',
  'Diterima',
  'Dikaji Komisi',
  'Ditindaklanjuti',
  'Selesai',
];

const STAGE_DESCRIPTIONS: Record<AspirationStatus, string> = {
  Diterima: 'Masuk sistem & mendapat nomor tiket resmi',
  'Dikaji Komisi': 'Verifikasi fakta & telaah oleh Komisi terkait',
  Ditindaklanjuti: 'Audiensi atau surat rekomendasi ke Rektorat',
  Selesai: 'Keputusan final dipublikasikan kepada pelapor',
};

const ANGKATAN_OPTIONS: string[] = Array.from(
  { length: 20 },
  (_, index) => String(2026 - index)
);

export default function EAspirasiPortalClient() {
  const searchParams = useSearchParams();
  const initialTabParam = searchParams.get('tab');
  const initialTicketParam = searchParams.get('tiket') ?? '';

  const [activeTab, setActiveTab] = useState<EAspirasiTab>(
    initialTabParam === 'lacak' || initialTicketParam ? 'lacak' : 'kirim'
  );

  // Tab 1: Form states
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
  const [copiedTicket, setCopiedTicket] = useState(false);

  // Tab 2: Tracker states
  const [trackerQuery, setTrackerQuery] = useState(initialTicketParam);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Semua');

  const aspirations = useSyncExternalStore(
    subscribeAspirations,
    getAspirationsSnapshot,
    getServerAspirationsSnapshot
  );

  const filteredAspirations = useMemo(
    () => filterAspirations(aspirations, trackerQuery, statusFilter),
    [aspirations, trackerQuery, statusFilter]
  );

  const handleOpenAspirasiTab = () => {
    setActiveTab('kirim');
    const nameInput = document.getElementById('easp-name');
    if (nameInput instanceof HTMLInputElement && !nameInput.disabled) {
      nameInput.focus({ preventScroll: false });
    }
  };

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

    const created = saveNewAspiration(payload, aspirations);
    setErrors({});
    setLastSubmitted(created);
    setCopiedTicket(false);
    setSubmitterName('');
    setIsAnonymous(false);
    setFaculty('');
    setCategory('');
    setTitle('');
    setDescription('');
    requestAnimationFrame(() => {
      document
        .querySelector('[data-testid="easp-ticket-confirmation"]')
        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleCopyTicket = async (ticketCode: string) => {
    try {
      await navigator.clipboard.writeText(ticketCode);
      setCopiedTicket(true);
      setTimeout(() => setCopiedTicket(false), 2500);
    } catch {
      setCopiedTicket(false);
    }
  };

  const handleTrackSubmittedTicket = (ticketCode: string) => {
    setTrackerQuery(ticketCode);
    setStatusFilter('Semua');
    setActiveTab('lacak');
  };

  const renderStatusBadge = (status: AspirationStatus) => {
    if (status === 'Selesai') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          <span>Selesai</span>
        </span>
      );
    }
    if (status === 'Ditindaklanjuti') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          <span>Ditindaklanjuti</span>
        </span>
      );
    }
    if (status === 'Dikaji Komisi') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
          <Clock className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          <span>Dikaji Komisi</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
        <FileCheck2 className="w-4 h-4 text-[#0F172A]" aria-hidden="true" />
        <span>Diterima</span>
      </span>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onOpenAspirasi={handleOpenAspirasiTab} />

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
              <ChevronRight
                className="w-3.5 h-3.5 text-slate-500"
                aria-hidden="true"
              />
              <span className="text-[#F59E0B] font-medium">E-Aspirasi</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2.5 max-w-3xl">
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                  Kanal Resmi E-Aspirasi &amp; Pelacakan Tiket Mahasiswa
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Sampaikan keluhan 3 lembaga, Akademik, dan RUU HIMA IPAI.
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl px-5 py-4 shrink-0">
                <p className="text-xs text-slate-400">
                  Laporan Publik Terpantau
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-white">
                  {aspirations.length} Tiket Aktif
                </p>
                <p className="text-xs text-[#F59E0B] mt-0.5">
                  Verifikasi Komisi III · Maks. 5 Hari Kerja
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Tab Workspace */}
        <section className="py-8 lg:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Primary Tab Switcher */}
            <div className="border-b border-slate-200">
              <div
                role="tablist"
                aria-label="Menu layanan E-Aspirasi"
                className="flex flex-wrap gap-2 sm:gap-6 -mb-px"
              >
                <button
                  id="tab-kirim"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'kirim'}
                  aria-controls="panel-kirim"
                  onClick={() => setActiveTab('kirim')}
                  className={`inline-flex items-center gap-2 py-3 px-1 border-b-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'kirim'
                      ? 'border-[#D97706] text-[#0F172A]'
                      : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                  }`}
                >
                  <Send
                    className={`w-4 h-4 ${
                      activeTab === 'kirim'
                        ? 'text-[#D97706]'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>Formulir Pengiriman Aspirasi</span>
                </button>

                <button
                  id="tab-lacak"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'lacak'}
                  aria-controls="panel-lacak"
                  onClick={() => setActiveTab('lacak')}
                  className={`inline-flex items-center gap-2 py-3 px-1 border-b-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'lacak'
                      ? 'border-[#D97706] text-[#0F172A]'
                      : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                  }`}
                >
                  <ClipboardCheck
                    className={`w-4 h-4 ${
                      activeTab === 'lacak'
                        ? 'text-[#D97706]'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    Lacak Aspirasi (
                    <span className="tabular-nums">{aspirations.length}</span>)
                  </span>
                </button>
              </div>
            </div>

            {/* TAB 1 PANEL: FORMULIR PENGIRIMAN ASPIRASI */}
            {activeTab === 'kirim' && (
              <div
                id="panel-kirim"
                role="tabpanel"
                aria-labelledby="tab-kirim"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Submission Form */}
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                  <div className="space-y-1">
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F172A]">
                      Formulir Penyampaian Aspirasi Resmi
                    </h2>
                    <p className="text-sm text-slate-600">
                      Isi data di bawah ini untuk menerbitkan kode tiket unik
                      pelacakan aspirasi Anda.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Nama / Anonim */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="easp-name"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Nama Pengusul
                        </label>
                        <label
                          htmlFor="easp-anonymous"
                          className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer"
                        >
                          <input
                            id="easp-anonymous"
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
                          <span>Kirim sebagai Anonim (Rahasiakan Nama)</span>
                        </label>
                      </div>
                      <input
                        id="easp-name"
                        type="text"
                        disabled={isAnonymous}
                        value={
                          isAnonymous
                            ? 'Anonim (Identitas Pelapor Dilindungi)'
                            : submitterName
                        }
                        onChange={(e) => setSubmitterName(e.target.value)}
                        placeholder="Contoh: Muhammad Farhan"
                        className="w-full h-11 px-3.5 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-400 disabled:bg-slate-100 disabled:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:bg-white"
                      />
                      {errors.submitterName && (
                        <p className="text-xs text-red-700 flex items-center gap-1.5">
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.submitterName}</span>
                        </p>
                      )}
                    </div>

                    {/* Fakultas & Kategori Masalah */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="easp-faculty"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Angkatan
                        </label>
                        <select
                          id="easp-faculty"
                          value={faculty}
                          onChange={(e) => setFaculty(e.target.value)}
                          className="w-full h-11 px-3 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:bg-white"
                        >
                          <option value="">Pilih angkatan...</option>
                          {ANGKATAN_OPTIONS.map((year) => (
                            <option key={year} value={`Angkatan ${year}`}>
                              {year}
                            </option>
                          ))}
                        </select>
                        {errors.faculty && (
                          <p className="text-xs text-red-700 flex items-center gap-1.5">
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Pilih angkatan Anda.</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="easp-category"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Kategori Masalah
                        </label>
                        <select
                          id="easp-category"
                          value={category}
                          onChange={(e) =>
                            setCategory(
                              e.target.value as AspirationCategory | ''
                            )
                          }
                          className="w-full h-11 px-3 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:bg-white"
                        >
                          <option value="">Pilih kategori masalah...</option>
                          {ASPIRATION_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                        {errors.category && (
                          <p className="text-xs text-red-700 flex items-center gap-1.5">
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.category}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Judul Ringkas (Opsional) */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="easp-title"
                        className="block text-xs font-semibold text-[#0F172A]"
                      >
                        Judul Ringkas Aspirasi{' '}
                        <span className="font-normal text-slate-500">
                          (Opsional)
                        </span>
                      </label>
                      <input
                        id="easp-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Contoh: Penambahan lampu penerangan area parkir timur"
                        className="w-full h-11 px-3.5 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:bg-white"
                      />
                      {errors.title && (
                        <p className="text-xs text-red-700 flex items-center gap-1.5">
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.title}</span>
                        </p>
                      )}
                    </div>

                    {/* Deskripsi */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="easp-description"
                        className="block text-xs font-semibold text-[#0F172A]"
                      >
                        Deskripsi Masalah &amp; Usulan Tindak Lanjut
                      </label>
                      <textarea
                        id="easp-description"
                        rows={5}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Jelaskan lokasi, kronologi singkat, dampak bagi mahasiswa, serta usulan solusi yang diharapkan..."
                        className="w-full p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:bg-white"
                      />
                      {errors.description && (
                        <p className="text-xs text-red-700 flex items-center gap-1.5">
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.description}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full h-11 px-5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                    >
                      <Send
                        className="w-4 h-4 text-[#F59E0B]"
                        aria-hidden="true"
                      />
                      <span>Kirim Aspirasi &amp; Terbitkan Kode Tiket</span>
                    </button>
                  </form>
                </div>

                {/* Right Column: Immediate Ticket Receipt + 4-Stage Explanation */}
                <div className="lg:col-span-5 space-y-6">
                  {lastSubmitted && (
                    <div
                      role="status"
                      data-testid="easp-ticket-confirmation"
                      className="bg-[#0F172A] text-white border border-slate-800 rounded-xl p-6 space-y-5 shadow-sm"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#F59E0B]">
                            Aspirasi Resmi Tercatat
                          </p>
                          <h3 className="font-serif text-xl font-semibold text-white">
                            Simpan Kode Tiket Pelacakan Anda
                          </h3>
                        </div>
                      </div>

                      <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-slate-400">
                            Kode Tiket Unik
                          </p>
                          <p
                            data-testid="generated-ticket-code"
                            className="font-mono text-2xl font-bold tabular-nums text-[#F59E0B] tracking-tight mt-0.5"
                          >
                            {lastSubmitted.ticketCode}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleCopyTicket(lastSubmitted.ticketCode)
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {copiedTicket ? (
                            <>
                              <Check
                                className="w-3.5 h-3.5 text-emerald-400"
                                aria-hidden="true"
                              />
                              <span>Disalin</span>
                            </>
                          ) : (
                            <>
                              <Copy
                                className="w-3.5 h-3.5 text-slate-300"
                                aria-hidden="true"
                              />
                              <span>Salin Kode</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-300 border-t border-slate-800 pt-4">
                        <p>
                          <span className="text-slate-400">Judul:</span>{' '}
                          <span className="text-white font-medium">
                            {lastSubmitted.title}
                          </span>
                        </p>
                        <p>
                          <span className="text-slate-400">Kategori:</span>{' '}
                          {lastSubmitted.category} · {lastSubmitted.faculty}
                        </p>
                        <p>
                          <span className="text-slate-400">Status Awal:</span>{' '}
                          <span className="text-emerald-400 font-semibold">
                            {lastSubmitted.status}
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleTrackSubmittedTicket(lastSubmitted.ticketCode)
                        }
                        className="w-full h-10 px-4 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Lacak Status Tiket Ini</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Workflow Guide */}
                  <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#D97706]">
                        Standar Pelayanan Parlemen
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                        Alur Penanganan 4 Tahap
                      </h3>
                    </div>

                    <ol className="divide-y divide-slate-100">
                      {ASPIRATION_STAGES.map((stage, idx) => (
                        <li
                          key={stage}
                          className="py-3 first:pt-1 last:pb-0 flex items-start gap-3"
                        >
                          <span className="w-6 h-6 rounded-full bg-slate-100 text-[#0F172A] text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <div className="space-y-0.5">
                            <p className="text-sm font-semibold text-[#0F172A]">
                              {stage}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {STAGE_DESCRIPTIONS[stage]}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2 PANEL: LACAK ASPIRASI */}
            {activeTab === 'lacak' && (
              <div
                id="panel-lacak"
                role="tabpanel"
                aria-labelledby="tab-lacak"
                className="space-y-6"
              >
                {/* Search & Status Filter Toolbar */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                    <div className="lg:col-span-7 space-y-1.5">
                      <label
                        htmlFor="easp-track-search"
                        className="block text-xs font-semibold text-[#0F172A]"
                      >
                        Cari Berdasarkan Kode Tiket atau Kata Kunci Masalah
                      </label>
                      <div className="relative">
                        <Search
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="easp-track-search"
                          type="search"
                          value={trackerQuery}
                          onChange={(e) => setTrackerQuery(e.target.value)}
                          placeholder="Kode tiket (ASP-2026-088) atau kata kunci..."
                          className="w-full h-11 pl-10 pr-10 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:bg-white"
                        />
                        {trackerQuery && (
                          <button
                            type="button"
                            onClick={() => setTrackerQuery('')}
                            aria-label="Hapus pencarian tiket"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#0F172A] cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-wrap items-center justify-between lg:justify-end gap-3 text-xs text-slate-600 pb-1">
                      <span>
                        Menampilkan{' '}
                        <strong className="font-mono tabular-nums text-[#0F172A]">
                          {filteredAspirations.length}
                        </strong>{' '}
                        dari{' '}
                        <span className="tabular-nums">
                          {aspirations.length}
                        </span>{' '}
                        tiket aspirasi
                      </span>
                      {(trackerQuery.trim() !== '' ||
                        statusFilter !== 'Semua') && (
                        <button
                          type="button"
                          onClick={() => {
                            setTrackerQuery('');
                            setStatusFilter('Semua');
                          }}
                          className="font-semibold text-[#D97706] hover:text-[#B45309] underline underline-offset-4 cursor-pointer"
                        >
                          Reset Pencarian
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 4-stage Status Filter Tabs */}
                  <div className="pt-4 border-t border-slate-100">
                    <div
                      role="tablist"
                      aria-label="Filter tahapan status aspirasi"
                      className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit max-w-full"
                    >
                      {STATUS_FILTERS.map((tab) => {
                        const selected = statusFilter === tab;
                        return (
                          <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setStatusFilter(tab)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                </div>

                {/* Tracked Tickets List */}
                {filteredAspirations.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
                    <SearchX
                      className="w-9 h-9 text-slate-400 mx-auto"
                      aria-hidden="true"
                    />
                    <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
                      Tiket Aspirasi Tidak Ditemukan
                    </h2>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Periksa kembali penulisan Kode Tiket (contoh:{' '}
                      <span className="font-mono">ASP-2026-088</span>) atau
                      tampilkan semua status laporan.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setTrackerQuery('');
                          setStatusFilter('Semua');
                        }}
                        className="px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg cursor-pointer"
                      >
                        Tampilkan Semua Tiket
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    data-testid="easp-tracker-results"
                    className="space-y-4"
                  >
                    {filteredAspirations.map((item) => {
                      const activeStageIndex = getAspirationStageIndex(
                        item.status
                      );

                      return (
                        <article
                          key={item.id}
                          data-testid={`ticket-card-${item.ticketCode}`}
                          className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
                        >
                          {/* Top metadata row */}
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                              <span className="font-mono font-bold text-sm text-[#0F172A] tabular-nums">
                                {item.ticketCode}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-slate-700">
                                {item.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{item.faculty}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.submittedAt}</span>
                            </div>

                            {renderStatusBadge(item.status)}
                          </div>

                          {/* Title & Description */}
                          <div className="space-y-1.5">
                            <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0F172A] leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          {/* 4-Stage Progress Pipeline */}
                          <div
                            aria-label={`Progres status tiket ${item.ticketCode}`}
                            className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4 space-y-3"
                          >
                            <p className="text-xs font-semibold text-[#0F172A]">
                              Progres Penanganan Komisi
                            </p>
                            <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {ASPIRATION_STAGES.map((stageName, idx) => {
                                const isCompleted =
                                  idx < activeStageIndex ||
                                  (item.status === 'Selesai' && idx === 3);
                                const isCurrent =
                                  idx === activeStageIndex &&
                                  item.status !== 'Selesai';

                                return (
                                  <li
                                    key={stageName}
                                    aria-current={
                                      idx === activeStageIndex
                                        ? 'step'
                                        : undefined
                                    }
                                    className={`rounded-lg border p-3 space-y-1 ${
                                      isCompleted
                                        ? 'bg-emerald-50/70 border-emerald-200'
                                        : isCurrent
                                        ? 'bg-amber-50/80 border-amber-300'
                                        : 'bg-white border-slate-200'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[11px] font-mono tabular-nums text-slate-500">
                                        Tahap {idx + 1}
                                      </span>
                                      {isCompleted ? (
                                        <CheckCircle2
                                          className="w-4 h-4 text-emerald-700 shrink-0"
                                          aria-hidden="true"
                                        />
                                      ) : isCurrent ? (
                                        <Clock
                                          className="w-4 h-4 text-[#D97706] shrink-0"
                                          aria-hidden="true"
                                        />
                                      ) : (
                                        <span className="text-[11px] text-slate-400">
                                          Menunggu
                                        </span>
                                      )}
                                    </div>
                                    <p
                                      className={`text-xs font-semibold ${
                                        isCompleted
                                          ? 'text-emerald-900'
                                          : isCurrent
                                          ? 'text-[#0F172A]'
                                          : 'text-slate-500'
                                      }`}
                                    >
                                      {stageName}
                                    </p>
                                  </li>
                                );
                              })}
                            </ol>
                          </div>

                          {/* Committee Note & Submitter */}
                          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
                            <p>
                              <strong className="font-semibold text-[#0F172A]">
                                Catatan Komisi:
                              </strong>{' '}
                              {item.committeeNote ||
                                'Menunggu telaah awal dari Komisi III.'}
                            </p>
                            <span className="text-slate-500 shrink-0">
                              Pengusul: {item.submitterName}
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

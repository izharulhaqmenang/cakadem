'use client';

import { useMemo, useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  Scale,
  Users,
} from 'lucide-react';
import avatarKetuaDpm from '@/src/assets/images/avatar_ketua_dpm_1797039801450.jpg';
import avatarWakilKetua from '@/src/assets/images/avatar_wakil_ketua_1797039803067.jpg';
import avatarSekjen from '@/src/assets/images/avatar_sekjen_dpm_1797039803454.jpg';
import avatarBendahara from '@/src/assets/images/avatar_bendahara_dpm_1797039803053.jpg';
import avatarKomisiA from '@/src/assets/images/avatar_ketua_komisi_a_1797039804353.jpg';
import avatarKomisiB from '@/src/assets/images/avatar_ketua_komisi_b_1797039802803.jpg';
import {
  AKD_UNITS,
  AkdMember,
  AkdUnitId,
  AvatarKey,
  PengawasanCommissionDetail,
} from '@/lib/akd-data';
import {
  CommissionFilter,
  filterAkdMembers,
  getAkdUnitById,
  getAvailableFraksi,
  isValidAkdUnitId,
} from '@/lib/portal-logic';
import Navbar from './Navbar';
import Footer from './Footer';

const PORTRAIT_MAP: Partial<Record<Exclude<AvatarKey, 'monogram'>, StaticImageData>> =
  {
    'ketua-dpm': avatarKetuaDpm,
    'wakil-ketua': avatarWakilKetua,
    sekjen: avatarSekjen,
    bendahara: avatarBendahara,
    'komisi-a': avatarKomisiA,
    'komisi-b': avatarKomisiB,
  };

const COMMISSION_TABS: { id: CommissionFilter; label: string }[] = [
  { id: 'Semua', label: 'Semua Komisi (I–III)' },
  { id: 'Komisi I', label: 'Komisi I' },
  { id: 'Komisi II', label: 'Komisi II' },
  { id: 'Komisi III', label: 'Komisi III' },
];

export default function AlatKelengkapanClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab') ?? '';

  const [activeUnitId, setActiveUnitId] = useState<AkdUnitId>(
    isValidAkdUnitId(AKD_UNITS, tabParam) ? tabParam : 'ketua-umum'
  );
  const [commissionFilter, setCommissionFilter] =
    useState<CommissionFilter>('Semua');
  const [fraksiFilter, setFraksiFilter] = useState<string>('Semua');

  const activeUnit = useMemo(
    () => getAkdUnitById(AKD_UNITS, activeUnitId),
    [activeUnitId]
  );

  const availableFraksi = useMemo(
    () => getAvailableFraksi(activeUnit.members),
    [activeUnit]
  );

  const visibleMembers = useMemo(
    () =>
      filterAkdMembers(
        activeUnit.members,
        activeUnit.hasCommissionTabs ? commissionFilter : 'Semua',
        fraksiFilter
      ),
    [activeUnit, commissionFilter, fraksiFilter]
  );

  const handleSelectUnit = (unitId: AkdUnitId) => {
    setActiveUnitId(unitId);
    setCommissionFilter('Semua');
    setFraksiFilter('Semua');
  };

  const renderMemberAvatar = (member: AkdMember) => {
    const photo =
      member.avatarKey !== 'monogram' ? PORTRAIT_MAP[member.avatarKey] : undefined;

    if (photo) {
      return (
        <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
          <Image
            src={photo}
            alt={`Foto profil ${member.name}`}
            fill
            sizes="80px"
            referrerPolicy="no-referrer"
            className="object-cover object-top"
          />
        </div>
      );
    }

    return (
      <div
        aria-label={`Avatar inisial ${member.name}`}
        className="w-20 h-20 rounded-xl bg-[#0F172A] border border-slate-800 flex flex-col items-center justify-center shrink-0 text-white select-none"
      >
        <span className="font-serif text-xl font-semibold tracking-tight text-[#F59E0B]">
          {member.initials}
        </span>
        <span className="text-[10px] tracking-wide text-slate-300 mt-0.5">
          DPM 2026
        </span>
      </div>
    );
  };

  const renderMemberCard = (member: AkdMember) => (
    <article
      key={member.id}
      data-testid={`member-card-${member.id}`}
      className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-5 hover:border-slate-300 transition-colors"
    >
      <div className="flex items-start gap-4">
        {renderMemberAvatar(member)}

        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold text-[#B45309]">{member.role}</p>
          <h3 className="font-serif text-lg font-semibold text-[#0F172A] leading-snug">
            {member.name}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 pt-0.5">
            {member.fraksi && (
              <>
                <span className="font-medium text-slate-800">{member.fraksi}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{member.cohort}</span>
            {member.commission && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#0F172A]">
                  {member.commission}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 space-y-2.5 flex-1">
        <p className="text-xs font-semibold text-slate-500">
          Tugas Pokok {member.commission ? member.commission : 'Personalia / Badan'}
        </p>
        <ul className="space-y-2">
          {member.duties.map((duty, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{duty}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );

  const visibleCommissions: PengawasanCommissionDetail[] = useMemo(() => {
    if (!activeUnit.commissions) return [];
    if (commissionFilter === 'Semua') return activeUnit.commissions;
    return activeUnit.commissions.filter((c) => c.id === commissionFilter);
  }, [activeUnit.commissions, commissionFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onOpenAspirasi={() => router.push('/e-aspirasi')} />

      <main className="flex-1">
        {/* Institutional Header Banner */}
        <section className="bg-[#0F172A] text-white border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-9 space-y-4">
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
              <span className="text-[#F59E0B] font-medium">
                Alat Kelengkapan Dewan
              </span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="space-y-2 max-w-3xl">
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                  Struktur Pimpinan &amp; Alat Kelengkapan Dewan
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Ketua Umum DPM, Wakil Ketua Umum, Sekretaris Jendral,
                  Bendahara, Badan Legislasi, Badan Aspirasi, Badan Anggaran,
                  dan Badan Pengawasan (Komisi I, Komisi II, Komisi III) Dewan
                  Perwakilan Mahasiswa Himpunan Mahasiswa Ilmu Pendidikan Agama
                  Islam Periode Bakti 2027.
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl px-5 py-3.5 shrink-0">
                <p className="text-xs text-slate-400">
                  Komposisi Kelembagaan Resmi
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-white">
                  4 Badan &amp; 3 Komisi
                </p>
                <p className="text-xs text-[#F59E0B] mt-0.5">
                  Perwakilan 3 Fraksi Angkatan
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Navigation Tabs & Active AKD Content */}
        <section className="py-6 lg:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* 8-Tab Navigation Strip (fits single row on desktop) */}
            <div className="bg-white border border-slate-200 rounded-xl p-1.5">
              <div
                role="tablist"
                aria-label="Navigasi Alat Kelengkapan Dewan"
                className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-1"
              >
                {AKD_UNITS.map((unit) => {
                  const selected = unit.id === activeUnit.id;
                  return (
                    <button
                      key={unit.id}
                      id={`akd-tab-${unit.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`akd-panel-${unit.id}`}
                      onClick={() => handleSelectUnit(unit.id)}
                      className={`lg:flex-1 px-2.5 py-2 text-xs font-semibold rounded-lg text-center transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] ${
                        selected
                          ? 'bg-[#0F172A] text-white shadow-sm'
                          : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100'
                      }`}
                    >
                      {unit.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tab Panel */}
            <div
              id={`akd-panel-${activeUnit.id}`}
              role="tabpanel"
              aria-labelledby={`akd-tab-${activeUnit.id}`}
              data-testid="akd-active-panel"
              className="space-y-6"
            >
              {/* Unit Overview & Mandate (hairline divider, no nested card) */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#D97706]">
                      {activeUnit.group}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Periode Bakti 2026/2027</span>
                  </div>

                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A] tracking-tight text-balance">
                    {activeUnit.fullName}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeUnit.summary}
                  </p>
                </div>

                <div className="lg:col-span-6 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 lg:pl-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                    <Scale
                      className="w-4 h-4 text-[#D97706]"
                      aria-hidden="true"
                    />
                    <span>Mandat &amp; Wewenang Pokok</span>
                  </div>
                  <ol className="space-y-1.5">
                    {activeUnit.mandatePoints.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                      >
                        <span className="font-mono text-xs font-semibold text-[#D97706] pt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Sub-Navigation for Badan Pengawasan (Komisi I, II, III) + Fraksi Filter */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {activeUnit.hasCommissionTabs ? (
                  <div
                    role="tablist"
                    aria-label="Filter komisi di bawah Badan Pengawasan"
                    className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg self-start"
                  >
                    {COMMISSION_TABS.map((tab) => {
                      const selected = commissionFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setCommissionFilter(tab.id)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            selected
                              ? 'bg-white text-[#0F172A] shadow-sm'
                              : 'text-slate-600 hover:text-[#0F172A]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                    <Users
                      className="w-4 h-4 text-[#D97706]"
                      aria-hidden="true"
                    />
                    <span>
                      Daftar Personalia &amp; Anggota (
                      <span className="tabular-nums">
                        {visibleMembers.length}
                      </span>{' '}
                      Profil)
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full md:w-auto">
                  <label
                    htmlFor="akd-fraksi-filter"
                    className="text-xs font-semibold text-slate-600 whitespace-nowrap shrink-0"
                  >
                    Filter Fraksi:
                  </label>
                  <select
                    id="akd-fraksi-filter"
                    value={fraksiFilter}
                    onChange={(e) => setFraksiFilter(e.target.value)}
                    className="h-9 px-3 rounded-lg bg-white border border-slate-300 text-xs font-medium text-[#0F172A] w-full sm:w-auto max-w-full min-w-0 truncate focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                  >
                    <option value="Semua">
                      Semua Fraksi ({activeUnit.members.length})
                    </option>
                    {availableFraksi.map((fraksi) => (
                      <option key={fraksi} value={fraksi}>
                        {fraksi}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Member Cards Rendering */}
              {activeUnit.hasCommissionTabs ? (
                <div className="space-y-8">
                  {visibleCommissions.map((comm) => {
                    const commMembers = visibleMembers.filter(
                      (m) => m.commission === comm.id
                    );
                    if (commMembers.length === 0 && fraksiFilter !== 'Semua') {
                      return null;
                    }
                    return (
                      <section
                        key={comm.id}
                        data-testid={`pengawasan-section-${comm.id}`}
                        className="space-y-4"
                      >
                        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="space-y-1 max-w-3xl">
                            <div className="flex items-center gap-2 text-xs font-semibold text-[#D97706]">
                              <Building2
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              <span>{comm.subtitle}</span>
                            </div>
                            <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
                              {comm.title}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {comm.mandate}
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                            {commMembers.length} Anggota Ditampilkan
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {commMembers.map(renderMemberCard)}
                        </div>
                      </section>
                    );
                  })}

                  {visibleMembers.length === 0 && (
                    <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
                      <p className="font-serif text-lg font-semibold text-[#0F172A]">
                        Tidak Ada Anggota pada Kombinasi Filter Ini
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setCommissionFilter('Semua');
                          setFraksiFilter('Semua');
                        }}
                        className="text-xs font-semibold text-[#D97706] hover:text-[#B45309] underline underline-offset-4 cursor-pointer"
                      >
                        Reset Filter Komisi &amp; Fraksi
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  data-testid="akd-member-grid"
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {visibleMembers.map(renderMemberCard)}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

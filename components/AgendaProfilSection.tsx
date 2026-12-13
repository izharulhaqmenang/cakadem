'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  ChevronDown,
  ChevronUp,
  Users,
} from 'lucide-react';
import {
  AGENDA_SESSIONS,
  COMMISSIONS,
} from '@/lib/portal-data';

export default function AgendaProfilSection() {
  const [expandedAgendaId, setExpandedAgendaId] = useState<string | null>(
    AGENDA_SESSIONS[0].id
  );
  const [activeCommissionId, setActiveCommissionId] = useState<string>(
    COMMISSIONS[0].id
  );

  const visibleAgendas = AGENDA_SESSIONS;
  const activeCommission =
    COMMISSIONS.find((c) => c.id === activeCommissionId) ?? COMMISSIONS[0];

  const getStatusTextColor = (status: string) => {
    if (status === 'Berlangsung') return 'text-[#B45309]';
    if (status === 'Akan Datang') return 'text-[#0F172A]';
    return 'text-slate-500';
  };

  return (
    <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left 7 Columns: Agenda Sidang */}
          <div id="agenda" className="lg:col-span-7 space-y-6 scroll-mt-20">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-wide text-[#D97706]">
                Agenda Sidang &amp; Rapat Paripurna
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight">
                Jadwal Persidangan Terbuka
              </h2>
            </div>

            <div
              data-testid="agenda-list"
              className="border border-slate-200 rounded-xl divide-y divide-slate-200 bg-[#F8FAFC]/50"
            >
              {visibleAgendas.map((session) => {
                const isExpanded = expandedAgendaId === session.id;
                return (
                  <div key={session.id} className="p-5 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                          <span className="font-semibold text-[#0F172A]">
                            {session.type}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-semibold ${getStatusTextColor(
                              session.status
                            )}`}
                          >
                            Status: {session.status}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{session.leadBody}</span>
                        </div>

                        <h3 className="font-serif text-lg font-semibold text-[#0F172A] leading-snug">
                          {session.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 pt-0.5">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar
                              className="w-3.5 h-3.5 text-[#D97706]"
                              aria-hidden="true"
                            />
                            <span>{session.dateLabel}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Clock
                              className="w-3.5 h-3.5 text-[#D97706]"
                              aria-hidden="true"
                            />
                            <span>{session.timeLabel}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="w-3.5 h-3.5 text-[#D97706]"
                              aria-hidden="true"
                            />
                            <span>{session.location}</span>
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={`${
                          isExpanded ? 'Sembunyikan' : 'Lihat'
                        } pokok bahasan ${session.title}`}
                        onClick={() =>
                          setExpandedAgendaId(isExpanded ? null : session.id)
                        }
                        className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#0F172A] bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
                      >
                        <span>Detail</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-slate-200/80 text-sm text-slate-700 leading-relaxed space-y-2">
                        <p>{session.summary}</p>
                        <p className="text-xs font-medium text-slate-500">
                          Akses publik:{' '}
                          {session.openForPublic
                            ? 'Terbuka untuk seluruh mahasiswa Universitas Nusantara dengan kartu tanda mahasiswa.'
                            : 'Rapat internal alat kelengkapan.'}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Profil Alat Kelengkapan Dewan */}
          <div id="profil" className="lg:col-span-5 space-y-6 scroll-mt-20">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-wide text-[#D97706]">
                  Profil Kelembagaan
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight">
                  Alat Kelengkapan Dewan
                </h2>
              </div>

              <Link
                href="/alat-kelengkapan-dewan"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:text-[#D97706] transition-colors whitespace-nowrap"
              >
                <span>Lihat Struktur Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="border border-slate-200 rounded-xl bg-white overflow-hidden">
              {/* Commission Tab Switcher */}
              <div
                role="tablist"
                aria-label="Pilih alat kelengkapan DPM"
                className="flex flex-wrap sm:flex-nowrap border-b border-slate-200 bg-slate-50"
              >
                {COMMISSIONS.map((comm) => {
                  const selected = comm.id === activeCommission.id;
                  return (
                    <button
                      key={comm.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCommissionId(comm.id)}
                      className={`flex-1 px-3 py-3 text-xs font-semibold text-center border-b-2 transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-white text-[#0F172A] border-[#D97706]'
                          : 'text-slate-600 border-transparent hover:text-[#0F172A]'
                      }`}
                    >
                      {comm.shortName}
                    </button>
                  );
                })}
              </div>

              {/* Commission Detail Panel */}
              <div
                data-testid="commission-detail-panel"
                className="p-6 space-y-5"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-[#0F172A] leading-snug">
                    {activeCommission.fullName}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                    <span>
                      Ketua:{' '}
                      <strong className="font-semibold text-[#0F172A]">
                        {activeCommission.chairperson}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCommission.faculty}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Users className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                    <span className="tabular-nums">
                      {activeCommission.memberCount} Anggota Perwakilan Fraksi
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <h4 className="text-xs font-semibold text-slate-500">
                    Mandat &amp; Ruang Lingkup
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeCommission.mandate}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <h4 className="text-xs font-semibold text-slate-500">
                    Agenda Prioritas Masa Sidang 2026
                  </h4>
                  <ol className="space-y-2">
                    {activeCommission.priorities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <span className="font-mono text-xs font-semibold text-[#D97706] pt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  AgendaSession,
  AgendaStatusFilter,
  AspirationCategory,
  AspirationItem,
  DocumentCategory,
  JdihDocument,
  LegislationBaseStats,
} from './portal-data';
import {
  AkdMember,
  AkdUnit,
  AkdUnitId,
  PengawasanCommissionId,
} from './akd-data';

export interface AspirationInput {
  submitterName: string;
  isAnonymous: boolean;
  faculty: string;
  category: AspirationCategory | '';
  title: string;
  description: string;
}

export interface AspirationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof AspirationInput, string>>;
}

export type DocumentYearFilter = 'Semua' | number;

export function getAvailableDocumentYears(documents: JdihDocument[]): number[] {
  const uniqueYears = Array.from(new Set(documents.map((doc) => doc.year)));
  return uniqueYears.sort((a, b) => b - a);
}

export function filterDocuments(
  documents: JdihDocument[],
  query: string,
  category: DocumentCategory,
  year: DocumentYearFilter = 'Semua'
): JdihDocument[] {
  const normalizedQuery = query.trim().toLowerCase();

  return documents.filter((doc) => {
    const matchesCategory = category === 'Semua' || doc.category === category;
    if (!matchesCategory) {
      return false;
    }
    const matchesYear = year === 'Semua' || doc.year === year;
    if (!matchesYear) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchableText = [
      doc.code,
      doc.title,
      doc.category,
      doc.status,
      String(doc.year),
      doc.commission,
      doc.summary,
      ...doc.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function filterAgendas(
  sessions: AgendaSession[],
  statusFilter: AgendaStatusFilter
): AgendaSession[] {
  if (statusFilter === 'Semua') {
    return sessions;
  }
  return sessions.filter((session) => session.status === statusFilter);
}

export interface ComputedStats {
  ruuDisahkan: number;
  aspirasiDitindaklanjuti: number;
  totalAspirasiMasuk: number;
  persentaseTindakLanjut: number;
  rapatDigelar: number;
  tingkatKehadiranPersen: number;
}

export const ASPIRATION_STAGES = [
  'Diterima',
  'Dikaji Komisi',
  'Ditindaklanjuti',
  'Selesai',
] as const;

export function getAspirationStageIndex(status: string): number {
  const index = ASPIRATION_STAGES.indexOf(
    status as (typeof ASPIRATION_STAGES)[number]
  );
  return index >= 0 ? index : 0;
}

export function filterAspirations(
  items: AspirationItem[],
  ticketOrKeyword: string,
  statusFilter: string
): AspirationItem[] {
  const query = ticketOrKeyword.trim().toLowerCase();
  return items.filter((item) => {
    const matchesStatus =
      statusFilter === 'Semua' || item.status === statusFilter;
    if (!matchesStatus) return false;
    if (!query) return true;
    const haystack = [
      item.ticketCode,
      item.title,
      item.category,
      item.faculty,
      item.submitterName,
      item.description,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function computeLegislationStats(
  base: LegislationBaseStats,
  aspirations: AspirationItem[],
  initialSeedCount: number
): ComputedStats {
  const additionalSubmissions = Math.max(0, aspirations.length - initialSeedCount);
  const additionalResolved = aspirations
    .slice(0, additionalSubmissions)
    .filter(
      (item) => item.status === 'Ditindaklanjuti' || item.status === 'Selesai'
    ).length;

  const totalAspirasiMasuk = base.baseTotalAspirasiMasuk + additionalSubmissions;
  const aspirasiDitindaklanjuti =
    base.baseAspirasiDitindaklanjuti + additionalResolved;
  const persentaseTindakLanjut =
    totalAspirasiMasuk > 0
      ? Math.round((aspirasiDitindaklanjuti / totalAspirasiMasuk) * 100)
      : 0;

  return {
    ruuDisahkan: base.ruuDisahkan,
    aspirasiDitindaklanjuti,
    totalAspirasiMasuk,
    persentaseTindakLanjut,
    rapatDigelar: base.rapatDigelar,
    tingkatKehadiranPersen: base.tingkatKehadiranPersen,
  };
}

export function validateAspirationInput(
  input: AspirationInput
): AspirationValidationResult {
  const errors: Partial<Record<keyof AspirationInput, string>> = {};

  if (!input.isAnonymous && input.submitterName.trim().length < 2) {
    errors.submitterName =
      'Masukkan nama lengkap atau centang opsi kirim sebagai anonim.';
  }
  if (!input.faculty.trim()) {
    errors.faculty = 'Pilih asal fakultas Anda.';
  }
  if (!input.category) {
    errors.category = 'Pilih kategori masalah.';
  }
  if (input.title.trim().length > 0 && input.title.trim().length < 6) {
    errors.title = 'Judul ringkas minimal 6 karakter jika diisi.';
  }
  if (input.description.trim().length < 15) {
    errors.description =
      'Deskripsi masalah minimal terdiri dari 15 karakter agar dapat dikaji komisi.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function deriveTitleFromDescription(description: string): string {
  const clean = description.trim().replace(/\s+/g, ' ');
  const firstSentence = clean.split(/[.!?]/)[0]?.trim() ?? clean;
  if (firstSentence.length <= 68) {
    return firstSentence;
  }
  return `${firstSentence.slice(0, 65).trim()}...`;
}

export function createAspirationRecord(
  input: AspirationInput,
  existingItems: AspirationItem[],
  formattedDate: string
): AspirationItem {
  const existingMax = existingItems.reduce((max, item) => {
    const match = item.ticketCode.match(/ASP-2026-(\d+)/);
    const num = match ? Number(match[1]) : 0;
    return Math.max(max, num);
  }, 88);
  const nextNumber = existingMax + 1;
  const ticketCode = `ASP-2026-${String(nextNumber).padStart(3, '0')}`;

  const resolvedTitle =
    input.title.trim().length >= 6
      ? input.title.trim()
      : deriveTitleFromDescription(input.description);

  return {
    id: `asp-${Date.now()}-${nextNumber}`,
    ticketCode,
    title: resolvedTitle,
    category: input.category as AspirationCategory,
    faculty: input.faculty.trim(),
    submitterName: input.isAnonymous ? 'Anonim' : input.submitterName.trim(),
    isAnonymous: input.isAnonymous,
    submittedAt: formattedDate,
    status: 'Diterima',
    description: input.description.trim(),
    committeeNote:
      'Aspirasi baru tercatat dalam antrean verifikasi Komisi III (maksimal 5 hari kerja).',
  };
}

export type CommissionFilter = 'Semua' | PengawasanCommissionId;

export function getAkdUnitById(units: AkdUnit[], id: string): AkdUnit {
  return units.find((u) => u.id === id) ?? units[0];
}

export function getAvailableFraksi(members: AkdMember[]): string[] {
  return Array.from(
    new Set(members.map((m) => m.fraksi).filter((f) => f.trim().length > 0))
  ).sort();
}

export function filterAkdMembers(
  members: AkdMember[],
  commissionFilter: CommissionFilter = 'Semua',
  fraksiFilter: string = 'Semua'
): AkdMember[] {
  return members.filter((member) => {
    const matchesCommission =
      commissionFilter === 'Semua' || member.commission === commissionFilter;
    const matchesFraksi =
      fraksiFilter === 'Semua' || member.fraksi === fraksiFilter;
    return matchesCommission && matchesFraksi;
  });
}

export function isValidAkdUnitId(
  units: AkdUnit[],
  candidate: string
): candidate is AkdUnitId {
  return units.some((u) => u.id === candidate);
}

export function formatDocumentBriefText(doc: JdihDocument): string {
  const lines = [
    '============================================================',
    'DEWAN PERWAKILAN MAHASISWA UNIVERSITAS NUSANTARA',
    'JARINGAN DOKUMENTASI DAN INFORMASI HUKUM (JDIH KAMPUS)',
    '============================================================',
    '',
    `Nomor Dokumen    : ${doc.code}`,
    `Judul            : ${doc.title}`,
    `Kategori         : ${doc.category}`,
    `Tahun            : ${doc.year}`,
    `Status           : ${doc.status}`,
    `Keterangan       : ${doc.ratifiedDate}`,
    `Alat Kelengkapan : ${doc.commission}`,
    '',
    'RINGKASAN EKSEKUTIF:',
    doc.summary,
    '',
    'POKOK-POKOK KETENTUAN / PASAL:',
    ...doc.keyClauses.map((clause, index) => `${index + 1}. ${clause}`),
    '',
    '------------------------------------------------------------',
    'Dokumen ringkasan informasi publik resmi DPM Universitas Nusantara.',
  ];
  return lines.join('\n');
}

function escapePdfString(text: string): string {
  const asciiSafe = text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E]/g, ' ');
  return asciiSafe
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

/**
 * Builds a valid single-page A4 PDF (PDF 1.4) in pure TypeScript
 * containing official JDIH metadata, executive summary, and key clauses.
 */
export function buildDocumentPdfBytes(doc: JdihDocument): Uint8Array {
  const lines: { text: string; size: number; bold?: boolean; gapAfter?: number }[] = [
    { text: 'DEWAN PERWAKILAN MAHASISWA UNIVERSITAS NUSANTARA', size: 11, bold: true },
    { text: 'JARINGAN DOKUMENTASI DAN INFORMASI HUKUM (JDIH KAMPUS)', size: 9, bold: true, gapAfter: 12 },
    { text: `${doc.code}  |  ${doc.category}  |  Tahun ${doc.year}`, size: 10, bold: true, gapAfter: 6 },
  ];

  for (const titleLine of wrapLine(doc.title, 74)) {
    lines.push({ text: titleLine, size: 13, bold: true });
  }
  lines.push({ text: '', size: 10, gapAfter: 6 });

  lines.push({ text: `Status: ${doc.status} (${doc.ratifiedDate})`, size: 9.5 });
  lines.push({ text: `Alat Kelengkapan: ${doc.commission}`, size: 9.5, gapAfter: 10 });

  lines.push({ text: 'RINGKASAN EKSEKUTIF', size: 10.5, bold: true, gapAfter: 4 });
  for (const sumLine of wrapLine(doc.summary, 86)) {
    lines.push({ text: sumLine, size: 10 });
  }
  lines.push({ text: '', size: 10, gapAfter: 8 });

  lines.push({ text: 'POKOK KETENTUAN / PASAL KUNCI', size: 10.5, bold: true, gapAfter: 4 });
  doc.keyClauses.forEach((clause, idx) => {
    const wrapped = wrapLine(`${idx + 1}. ${clause}`, 84);
    wrapped.forEach((line, lineIdx) => {
      lines.push({
        text: line,
        size: 9.5,
        gapAfter: lineIdx === wrapped.length - 1 ? 5 : 0,
      });
    });
  });

  lines.push({ text: '', size: 9, gapAfter: 10 });
  lines.push({
    text: 'Dokumen resmi salinan informasi publik JDIH Kampus DPM Universitas Nusantara.',
    size: 8.5,
  });

  const streamCommands: string[] = ['BT'];
  let y = 785;

  for (const entry of lines) {
    if (y < 60) break;
    if (entry.text) {
      const fontKey = entry.bold ? '/F2' : '/F1';
      streamCommands.push(`${fontKey} ${entry.size} Tf`);
      streamCommands.push(`1 0 0 1 52 ${y} Tm`);
      streamCommands.push(`(${escapePdfString(entry.text)}) Tj`);
    }
    const lineAdvance = Math.round(entry.size * 1.4) + (entry.gapAfter ?? 0);
    y -= lineAdvance;
  }
  streamCommands.push('ET');

  const contentStream = streamCommands.join('\n');
  const encoder = new TextEncoder();

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${encoder.encode(contentStream).length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdfBody = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdfBody).length);
    pdfBody += obj;
  }

  const xrefOffset = encoder.encode(pdfBody).length;
  pdfBody += `xref\n0 ${objects.length + 1}\n`;
  pdfBody += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdfBody += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdfBody += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return encoder.encode(pdfBody);
}

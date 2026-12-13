import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AGENDA_SESSIONS,
  INITIAL_ASPIRATIONS,
  JDIH_DOCUMENTS,
  LEGISLATION_BASE_STATS,
} from './portal-data';
import { AKD_UNITS } from './akd-data';
import {
  buildDocumentPdfBytes,
  computeLegislationStats,
  createAspirationRecord,
  filterAgendas,
  filterAkdMembers,
  filterAspirations,
  filterDocuments,
  formatDocumentBriefText,
  getAkdUnitById,
  getAspirationStageIndex,
  getAvailableDocumentYears,
  getAvailableFraksi,
  validateAspirationInput,
} from './portal-logic';

test('filterDocuments filters by query, category, and year', () => {
  const pemiraMatches = filterDocuments(JDIH_DOCUMENTS, 'Pemira', 'Semua');
  assert.equal(pemiraMatches.length, 1);
  assert.equal(pemiraMatches[0].id, 'doc-pemira-2026');

  const adartMatches = filterDocuments(JDIH_DOCUMENTS, '', 'AD/ART', 'Semua');
  assert.equal(adartMatches.length, 3);
  assert.ok(adartMatches.every((doc) => doc.category === 'AD/ART'));
  const adart2025 = adartMatches.find((doc) => doc.id === 'doc-adart-km-2025');
  assert.ok(adart2025);
  assert.equal(
    adart2025.pdfPreviewUrl,
    'https://drive.google.com/file/d/1oGk8EobdYlbunAUT7dp9h5tlF9TeL2Vw/preview'
  );

  const uukm2025Matches = filterDocuments(JDIH_DOCUMENTS, '', 'UU KM', 2025);
  assert.equal(uukm2025Matches.length, 1);
  assert.equal(uukm2025Matches[0].id, 'doc-apbkm-2025');

  const emptyMatches = filterDocuments(JDIH_DOCUMENTS, 'tidak-ada-dokumen', 'Semua');
  assert.equal(emptyMatches.length, 0);
});

test('getAvailableDocumentYears returns unique descending years', () => {
  const years = getAvailableDocumentYears(JDIH_DOCUMENTS);
  assert.deepEqual(years, [2026, 2025, 2024]);
});

test('buildDocumentPdfBytes generates valid PDF 1.4 binary bytes containing document content', () => {
  const doc = JDIH_DOCUMENTS[0];
  const bytes = buildDocumentPdfBytes(doc);
  const text = new TextDecoder().decode(bytes);

  assert.ok(text.startsWith('%PDF-1.4\n'));
  assert.ok(text.trimEnd().endsWith('%%EOF'));
  assert.ok(text.includes(doc.code));
  assert.ok(text.includes('DEWAN PERWAKILAN MAHASISWA UNIVERSITAS NUSANTARA'));
});

test('filterAgendas filters correctly by status tab', () => {
  const all = filterAgendas(AGENDA_SESSIONS, 'Semua');
  assert.equal(all.length, AGENDA_SESSIONS.length);

  const upcoming = filterAgendas(AGENDA_SESSIONS, 'Akan Datang');
  assert.equal(upcoming.length, 2);
  assert.ok(upcoming.every((s) => s.status === 'Akan Datang'));
});

test('filterAspirations and getAspirationStageIndex handle 4-stage tracking pipeline', () => {
  assert.equal(getAspirationStageIndex('Diterima'), 0);
  assert.equal(getAspirationStageIndex('Dikaji Komisi'), 1);
  assert.equal(getAspirationStageIndex('Ditindaklanjuti'), 2);
  assert.equal(getAspirationStageIndex('Selesai'), 3);

  const byTicket = filterAspirations(INITIAL_ASPIRATIONS, 'ASP-2026-086', 'Semua');
  assert.equal(byTicket.length, 1);
  assert.equal(byTicket[0].status, 'Selesai');

  const byStatus = filterAspirations(INITIAL_ASPIRATIONS, '', 'Dikaji Komisi');
  assert.equal(byStatus.length, 1);
  assert.equal(byStatus[0].ticketCode, 'ASP-2026-087');
});

test('computeLegislationStats updates total aspirations when new submission is added', () => {
  const baseStats = computeLegislationStats(
    LEGISLATION_BASE_STATS,
    INITIAL_ASPIRATIONS,
    INITIAL_ASPIRATIONS.length
  );
  assert.equal(baseStats.ruuDisahkan, 18);
  assert.equal(baseStats.aspirasiDitindaklanjuti, 142);
  assert.equal(baseStats.totalAspirasiMasuk, 156);

  const newAspiration = createAspirationRecord(
    {
      submitterName: 'Budi Santoso',
      isAnonymous: false,
      faculty: 'Fakultas Teknik',
      category: 'Fasilitas Kampus',
      title: '',
      description: 'Area parkir timur sangat gelap saat mahasiswa pulang kuliah malam.',
    },
    INITIAL_ASPIRATIONS,
    '11 Desember 2026'
  );

  const updatedStats = computeLegislationStats(
    LEGISLATION_BASE_STATS,
    [newAspiration, ...INITIAL_ASPIRATIONS],
    INITIAL_ASPIRATIONS.length
  );
  assert.equal(updatedStats.totalAspirasiMasuk, 157);
  assert.equal(newAspiration.ticketCode, 'ASP-2026-089');
  assert.equal(newAspiration.status, 'Diterima');
  assert.ok(newAspiration.title.includes('Area parkir timur'));
});

test('validateAspirationInput catches invalid fields and accepts optional title with valid description', () => {
  const invalidResult = validateAspirationInput({
    submitterName: '',
    isAnonymous: false,
    faculty: '',
    category: '',
    title: 'Abc',
    description: 'Singkat',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.submitterName);
  assert.ok(invalidResult.errors.faculty);
  assert.ok(invalidResult.errors.category);
  assert.ok(invalidResult.errors.title);
  assert.ok(invalidResult.errors.description);

  const validAnonymousResult = validateAspirationInput({
    submitterName: '',
    isAnonymous: true,
    faculty: 'Fakultas Hukum',
    category: 'Akademik',
    title: '',
    description:
      'Mohon penambahan waktu pengisian KRS minimal dua hari agar server portal akademik tidak penuh bersamaan.',
  });
  assert.equal(validAnonymousResult.valid, true);
  assert.deepEqual(validAnonymousResult.errors, {});
});

test('formatDocumentBriefText includes document code, title, and clauses', () => {
  const adart2025 = JDIH_DOCUMENTS[0];
  const brief2025 = formatDocumentBriefText(adart2025);
  assert.ok(brief2025.includes(adart2025.code));
  assert.ok(brief2025.includes(adart2025.title));
  assert.ok(brief2025.includes('1. Bab II AD'));

  const adart2024 = JDIH_DOCUMENTS.find((d) => d.id === 'doc-adart-km-2024');
  assert.ok(adart2024);
  const brief2024 = formatDocumentBriefText(adart2024);
  assert.ok(brief2024.includes('1. Pasal 3 AD'));
});

test('AKD_UNITS covers all 8 leadership/body tabs and Badan Pengawasan Komisi I-III', () => {
  assert.equal(AKD_UNITS.length, 8);
  const expectedIds = [
    'ketua-umum',
    'wakil-ketua',
    'sekretaris-jenderal',
    'bendahara',
    'badan-legislasi',
    'badan-aspirasi',
    'badan-anggaran',
    'badan-pengawasan',
  ];
  assert.deepEqual(
    AKD_UNITS.map((u) => u.id),
    expectedIds
  );

  for (const unit of AKD_UNITS) {
    assert.ok(unit.members.length >= 2);
    for (const member of unit.members) {
      assert.ok(member.name.length > 0);
      assert.ok(member.fraksi === '' || member.fraksi.startsWith('Fraksi '));
      assert.ok(member.duties.length >= 2);
    }
  }

  const ketumUnit = getAkdUnitById(AKD_UNITS, 'ketua-umum');
  assert.equal(ketumUnit.members[0].name, 'Izharul Haq');
  assert.equal(ketumUnit.members[0].fraksi, '');
  assert.equal(ketumUnit.members[0].cohort, 'Angkatan 2024');
  assert.ok(!getAvailableFraksi(ketumUnit.members).includes(''));

  const pengawasan = getAkdUnitById(AKD_UNITS, 'badan-pengawasan');
  assert.equal(pengawasan.hasCommissionTabs, true);
  assert.deepEqual(
    pengawasan.commissions?.map((c) => c.id),
    ['Komisi I', 'Komisi II', 'Komisi III']
  );

  const komisi2Members = filterAkdMembers(pengawasan.members, 'Komisi II', 'Semua');
  assert.equal(komisi2Members.length, 2);
  assert.ok(komisi2Members.every((m) => m.commission === 'Komisi II'));

  const availableFraksi = getAvailableFraksi(pengawasan.members);
  assert.ok(availableFraksi.includes('Fraksi Fakultas Hukum'));
});

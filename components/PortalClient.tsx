'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import {
  DocumentCategory,
  INITIAL_ASPIRATIONS,
  JDIH_DOCUMENTS,
  JdihDocument,
  LEGISLATION_BASE_STATS,
  NewsArticle,
  AspirationItem,
} from '@/lib/portal-data';
import {
  AspirationInput,
  computeLegislationStats,
  filterDocuments,
} from '@/lib/portal-logic';
import {
  getAspirationsSnapshot,
  getServerAspirationsSnapshot,
  saveNewAspiration,
  subscribeAspirations,
} from '@/lib/aspirations-store';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import JdihSection from './JdihSection';
import AgendaProfilSection from './AgendaProfilSection';
import BeritaSection from './BeritaSection';
import AspirasiSection from './AspirasiSection';
import Footer from './Footer';
import DocumentModal from './DocumentModal';
import NewsModal from './NewsModal';

export default function PortalClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] =
    useState<DocumentCategory>('Semua');
  const [selectedDocument, setSelectedDocument] =
    useState<JdihDocument | null>(null);
  const [selectedArticle, setSelectedArticle] =
    useState<NewsArticle | null>(null);

  const aspirations = useSyncExternalStore(
    subscribeAspirations,
    getAspirationsSnapshot,
    getServerAspirationsSnapshot
  );

  const filteredDocuments = useMemo(
    () => filterDocuments(JDIH_DOCUMENTS, searchQuery, activeCategory),
    [searchQuery, activeCategory]
  );

  const legislationStats = useMemo(
    () =>
      computeLegislationStats(
        LEGISLATION_BASE_STATS,
        aspirations,
        INITIAL_ASPIRATIONS.length
      ),
    [aspirations]
  );

  const handleSubmitHeroSearch = () => {
    const jdihSection = document.getElementById('jdih');
    if (jdihSection) {
      jdihSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenAspirasi = () => {
    const aspirasiSection = document.getElementById('aspirasi');
    if (aspirasiSection) {
      aspirasiSection.scrollIntoView({ behavior: 'smooth' });
    }
    const nameInput = document.getElementById('asp-name');
    if (nameInput instanceof HTMLInputElement && !nameInput.disabled) {
      nameInput.focus({ preventScroll: true });
    }
  };

  const handleCreateAspiration = (input: AspirationInput): AspirationItem => {
    return saveNewAspiration(input, aspirations);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onOpenAspirasi={handleOpenAspirasi} />

      <main className="flex-1">
        <HeroSection
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSubmitSearch={handleSubmitHeroSearch}
          matchedDocuments={filteredDocuments}
          totalDocuments={JDIH_DOCUMENTS.length}
          onSelectDocument={setSelectedDocument}
          stats={legislationStats}
        />

        <JdihSection
          documents={filteredDocuments}
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onResetFilters={() => {
            setSearchQuery('');
            setActiveCategory('Semua');
          }}
          onSelectDocument={setSelectedDocument}
        />

        <AgendaProfilSection />

        <BeritaSection onSelectArticle={setSelectedArticle} />

        <AspirasiSection
          aspirations={aspirations}
          onCreateAspiration={handleCreateAspiration}
        />
      </main>

      <Footer />

      <DocumentModal
        documentItem={selectedDocument}
        onClose={() => setSelectedDocument(null)}
      />

      <NewsModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}

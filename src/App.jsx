import React, { useEffect, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import MuseumHeader from './components/layout/MuseumHeader';
import MuseumFooter from './components/layout/MuseumFooter';
import MuseumHero from './components/hero/MuseumHero';
import GalleriesSection from './components/galleries/GalleriesSection';
import InteractiveTimeline from './components/timeline/InteractiveTimeline';
import HistoricalMapSection from './components/map/HistoricalMapSection';
import ArtefactExplorer from './components/artefacts/ArtefactExplorer';
import DocumentaryTheatre from './components/documentary/DocumentaryTheatre';
import HistoricalQuiz from './components/quiz/HistoricalQuiz';
import BackToTop from './components/common/BackToTop';

const SECTION_IDS = [
  'entrance',
  'galleries',
  'timeline',
  'map',
  'artefacts',
  'documentary',
  'quiz',
  'sources',
];

function MuseumAppShell() {
  const [activeSection, setActiveSection] = useState('entrance');
  const [activeGalleryId, setActiveGalleryId] = useState('ancient');
  const [selectedArtefactId, setSelectedArtefactId] = useState('artefact-seal');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <MuseumHeader activeSection={activeSection} />

      <main id="main-content" tabIndex={-1}>
        <MuseumHero onSelectArtefact={(id) => setSelectedArtefactId(id)} />
        <GalleriesSection
          activeGalleryId={activeGalleryId}
          onSelectGallery={(id) => setActiveGalleryId(id)}
        />
        <InteractiveTimeline onOpenGallery={(id) => setActiveGalleryId(id)} />
        <HistoricalMapSection onOpenGallery={(id) => setActiveGalleryId(id)} />
        <ArtefactExplorer
          selectedArtefactId={selectedArtefactId}
          onSelectArtefact={(id) => setSelectedArtefactId(id)}
          onOpenGallery={(id) => setActiveGalleryId(id)}
        />
        <DocumentaryTheatre />
        <HistoricalQuiz />
      </main>

      <MuseumFooter />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MuseumAppShell />
    </LanguageProvider>
  );
}

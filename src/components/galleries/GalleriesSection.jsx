import React, { useRef, useState } from 'react';
import { BookOpen, Clock, ExternalLink, Image as ImageIcon, Users } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';
import { GALLERIES_DATA } from '../../data/galleriesData';
import { getMediaByGallery } from '../../data/mediaRegistry';
import MediaExhibit from '../common/MediaExhibit';
import ImageLightbox from '../common/ImageLightbox';
import PersonalityCard from './PersonalityCard';

const GALLERY_TABS = [
  { id: 'exhibits', icon: ImageIcon },
  { id: 'personalities', icon: Users },
  { id: 'timeline', icon: Clock },
  { id: 'facts', icon: BookOpen },
];

export default function GalleriesSection({ activeGalleryId, onSelectGallery }) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('exhibits');
  const [lightboxItem, setLightboxItem] = useState(null);
  const tabRefs = useRef([]);

  const activeGallery =
    GALLERIES_DATA.find((g) => g.id === activeGalleryId) || GALLERIES_DATA[0];
  const galleryMedia = getMediaByGallery(activeGallery.id);

  const handleGalleryChange = (id) => {
    onSelectGallery?.(id);
    setLightboxItem(null);
  };

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % GALLERY_TABS.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + GALLERY_TABS.length) % GALLERY_TABS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = GALLERY_TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTab(GALLERY_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="galleries" className="museum-section" aria-labelledby="galleries-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t(UI_TEXT.galleries.eyebrow)}</span>
          <h2 id="galleries-heading" className="section-title">
            {t(UI_TEXT.galleries.heading)}
          </h2>
          <p className="section-lead">{t(UI_TEXT.galleries.lead)}</p>
        </div>

        <div
          className="gallery-selector-grid"
          role="group"
          aria-label={t({ en: 'Select historical gallery wing', hi: 'ऐतिहासिक दीर्घा चुनें' })}
        >
          {GALLERIES_DATA.map((gallery) => {
            const isSelected = gallery.id === activeGallery.id;
            return (
              <button
                key={gallery.id}
                type="button"
                className={`gallery-wing-card ${isSelected ? 'is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => handleGalleryChange(gallery.id)}
              >
                <span className="gallery-wing-card__num">
                  {t(UI_TEXT.galleries.wingPrefix)} {gallery.number}
                </span>
                <strong className="gallery-wing-card__title">{t(gallery.title)}</strong>
                <span className="gallery-wing-card__era">{t(gallery.era)}</span>
              </button>
            );
          })}
        </div>

        <div className="glass-panel glass-panel--gold gallery-stage">
          <div className="gallery-stage__hero">
            <div className="gallery-stage__intro">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
                <span className="badge badge--gold">
                  {t(UI_TEXT.galleries.wingPrefix)} {activeGallery.number}
                </span>
                <span className="badge">{t(activeGallery.era)}</span>
              </div>
              <h3 className="gallery-stage__title">{t(activeGallery.title)}</h3>
              <p style={{ color: 'var(--accent-cyan)', fontWeight: 500, fontSize: '1.02rem' }}>
                {t(activeGallery.subtitle)}
              </p>
              <p className="gallery-stage__summary">{t(activeGallery.introduction)}</p>

              <div className="gallery-topics-list">
                {activeGallery.topics.map((topic, idx) => (
                  <span key={idx} className="badge badge--neutral">
                    {t(topic)}
                  </span>
                ))}
              </div>
            </div>

            <aside className="gallery-highlights-box" aria-label={t(UI_TEXT.galleries.highlightsTitle)}>
              <h4>{t(UI_TEXT.galleries.highlightsTitle)}</h4>
              <ul>
                {activeGallery.highlights.map((item, idx) => (
                  <li key={idx}>{t(item)}</li>
                ))}
              </ul>
            </aside>
          </div>

          <div
            className="museum-tablist"
            role="tablist"
            aria-label={t({ en: 'Gallery wing views', hi: 'दीर्घा अनुभाग टैब' })}
          >
            {GALLERY_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`gallery-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  className="museum-tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Icon size={15} aria-hidden="true" />
                    {t(UI_TEXT.galleries.tabs[tab.id])}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`gallery-tab-${activeTab}`}
            tabIndex={0}
          >
            {activeTab === 'exhibits' && (
              <div className="exhibits-grid">
                {galleryMedia.map((media) => (
                  <MediaExhibit
                    key={media.id}
                    media={media}
                    onInspect={(item) => setLightboxItem(item)}
                  />
                ))}
              </div>
            )}

            {activeTab === 'personalities' && (
              <div className="personalities-grid">
                {activeGallery.personalities.map((person) => (
                  <PersonalityCard key={person.id} person={person} />
                ))}
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="timeline-rail">
                {activeGallery.timeline.map((step, idx) => (
                  <div key={idx} className="timeline-node is-active" style={{ background: 'rgba(7, 20, 38, 0.72)' }}>
                    <span className="timeline-node__year">{t(step.year)}</span>
                    <strong className="timeline-node__title">{t(step.title)}</strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      {t(step.detail)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'facts' && (
              <div>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--accent-gold-bright)', marginBottom: '1rem' }}>
                  {t(UI_TEXT.galleries.factsHeading)}
                </h4>
                <div className="facts-grid">
                  {activeGallery.facts.map((fact) => (
                    <div key={fact.code} className="fact-tile">
                      <strong>{fact.code}</strong>
                      <p>{t(fact.text)}</p>
                    </div>
                  ))}
                </div>

                <div className="sources-box">
                  <h4>{t(UI_TEXT.galleries.sourcesHeading)}</h4>
                  <ul>
                    {activeGallery.sources.map((src, i) => (
                      <li key={i}>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="media-card__source-link"
                        >
                          {src.label} <ExternalLink size={12} style={{ display: 'inline' }} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={galleryMedia}
        activeItem={lightboxItem}
        onSelect={(item) => setLightboxItem(item)}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}

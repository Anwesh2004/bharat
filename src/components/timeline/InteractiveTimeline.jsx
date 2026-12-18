import React, { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';
import { GALLERIES_DATA } from '../../data/galleriesData';
import { TIMELINE_DATA } from '../../data/timelineData';
import { scrollToSection } from '../../utils/scrollToSection';

export default function InteractiveTimeline({ onOpenGallery }) {
  const { t } = useLanguage();
  const [eraFilter, setEraFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(TIMELINE_DATA[0].id);

  const filteredItems =
    eraFilter === 'all'
      ? TIMELINE_DATA
      : TIMELINE_DATA.filter((item) => item.eraId === eraFilter);

  const activeItem =
    filteredItems.find((item) => item.id === selectedId) || filteredItems[0] || TIMELINE_DATA[0];

  const handleFilterChange = (newEra) => {
    setEraFilter(newEra);
    const list =
      newEra === 'all' ? TIMELINE_DATA : TIMELINE_DATA.filter((item) => item.eraId === newEra);
    if (list.length > 0) {
      setSelectedId(list[0].id);
    }
  };

  const eraObj = GALLERIES_DATA.find((g) => g.id === activeItem.eraId);

  return (
    <section id="timeline" className="museum-section museum-section--alt" aria-labelledby="timeline-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t(UI_TEXT.timeline.eyebrow)}</span>
          <h2 id="timeline-heading" className="section-title">
            {t(UI_TEXT.timeline.heading)}
          </h2>
          <p className="section-lead">{t(UI_TEXT.timeline.lead)}</p>
        </div>

        <div
          className="timeline-filters"
          role="group"
          aria-label={t({ en: 'Filter timeline by historical era', hi: 'युग के अनुसार कालक्रम फ़िल्टर करें' })}
        >
          <button
            type="button"
            className="filter-chip"
            aria-pressed={eraFilter === 'all'}
            onClick={() => handleFilterChange('all')}
          >
            {t(UI_TEXT.timeline.allEras)}
          </button>
          {GALLERIES_DATA.map((g) => (
            <button
              key={g.id}
              type="button"
              className="filter-chip"
              aria-pressed={eraFilter === g.id}
              onClick={() => handleFilterChange(g.id)}
            >
              {t(g.title)}
            </button>
          ))}
        </div>

        <div className="timeline-layout">
          <div className="timeline-rail" role="list">
            {filteredItems.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="listitem"
                  className={`timeline-node ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span className="timeline-node__year">{t(item.year)}</span>
                  <span className="timeline-node__title">{t(item.title)}</span>
                </button>
              );
            })}
          </div>

          <article className="glass-panel glass-panel--gold timeline-detail-card" aria-live="polite">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              <span className="badge badge--gold">
                <Calendar size={12} aria-hidden="true" />
                {t(activeItem.year)}
              </span>
              {eraObj && <span className="badge">{t(eraObj.title)}</span>}
            </div>

            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)' }}>{t(activeItem.title)}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
              {t(activeItem.summary)}
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-cyan)' }}>
              {t(activeItem.sourceNote)}
            </p>

            <div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  onOpenGallery?.(activeItem.eraId);
                  scrollToSection('galleries');
                }}
              >
                <span>{t(UI_TEXT.timeline.jumpToGallery)}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

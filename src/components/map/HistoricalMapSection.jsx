import React, { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';
import { GALLERIES_DATA } from '../../data/galleriesData';
import { EXTENDED_MAP_VIEWBOX, HISTORICAL_SITES, INDIA_MAP_DATA } from '../../data/mapData';
import { scrollToSection } from '../../utils/scrollToSection';

export default function HistoricalMapSection({ onOpenGallery }) {
  const { t } = useLanguage();
  const [eraFilter, setEraFilter] = useState('all');
  const [selectedSiteId, setSelectedSiteId] = useState(HISTORICAL_SITES[0].id);

  const visibleSites =
    eraFilter === 'all'
      ? HISTORICAL_SITES
      : HISTORICAL_SITES.filter((site) => site.galleryId === eraFilter);

  const activeSite =
    visibleSites.find((site) => site.id === selectedSiteId) || visibleSites[0] || HISTORICAL_SITES[0];

  const handleFilterChange = (era) => {
    setEraFilter(era);
    const list =
      era === 'all' ? HISTORICAL_SITES : HISTORICAL_SITES.filter((s) => s.galleryId === era);
    if (list.length > 0) setSelectedSiteId(list[0].id);
  };

  return (
    <section id="map" className="museum-section" aria-labelledby="map-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t(UI_TEXT.map.eyebrow)}</span>
          <h2 id="map-heading" className="section-title">
            {t(UI_TEXT.map.heading)}
          </h2>
          <p className="section-lead">{t(UI_TEXT.map.lead)}</p>
        </div>

        <div
          className="timeline-filters"
          role="group"
          aria-label={t({ en: 'Filter map sites by era', hi: 'युग के अनुसार मानचित्र स्थल फ़िल्टर करें' })}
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

        <div className="map-layout">
          <div className="glass-panel map-canvas-card">
            <div className="map-svg-wrap">
              <svg
                viewBox={EXTENDED_MAP_VIEWBOX}
                className="india-map-svg"
                role="img"
                aria-label={t({
                  en: 'Interactive historical map of India with selectable heritage pins',
                  hi: 'चयन योग्य ऐतिहासिक स्थलों वाला भारत का मानचित्र',
                })}
              >
                {/* Indus Basin archaeological horizon indicator */}
                <ellipse
                  cx="55"
                  cy="210"
                  rx="82"
                  ry="88"
                  fill="rgba(66, 217, 232, 0.04)"
                  stroke="rgba(66, 217, 232, 0.25)"
                  strokeDasharray="4 4"
                />
                <text
                  x="-36"
                  y="132"
                  fill="#8EA4C2"
                  fontSize="10.5"
                  fontFamily="monospace"
                >
                  INDUS BASIN
                </text>

                {/* @svg-maps/india State Boundaries */}
                <g>
                  {INDIA_MAP_DATA.locations.map((loc) => (
                    <path key={loc.id} d={loc.path} className="india-state-path">
                      <title>{loc.name}</title>
                    </path>
                  ))}
                </g>

                {/* Dandi March coastal line indicator */}
                <line
                  x1="86"
                  y1="334"
                  x2="91"
                  y2="382"
                  stroke="#D6AD60"
                  strokeWidth="1.8"
                  strokeDasharray="3 3"
                  opacity="0.7"
                />

                {/* Historical Site Pins */}
                {visibleSites.map((site) => {
                  const isSelected = site.id === activeSite.id;
                  return (
                    <g
                      key={site.id}
                      transform={`translate(${site.x}, ${site.y})`}
                      className="map-pin-btn"
                      role="button"
                      tabIndex={0}
                      aria-label={t(site.name)}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedSiteId(site.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedSiteId(site.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle r="15" fill="#D6AD60" fillOpacity="0.22" stroke="#D6AD60" strokeWidth="1.3" />
                      )}
                      <circle
                        r={isSelected ? 6.5 : 4.8}
                        fill={isSelected ? '#D6AD60' : '#42D9E8'}
                        stroke="#071426"
                        strokeWidth="1.6"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
            <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {t(UI_TEXT.map.boundaryCredit)}
            </p>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem', alignContent: 'start' }}>
            <article className="glass-panel glass-panel--gold map-site-card" aria-live="polite">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                <span className="badge badge--gold">
                  <MapPin size={12} aria-hidden="true" />
                  {t(activeSite.eraLabel)}
                </span>
                <span className="badge">{activeSite.coords}</span>
              </div>

              <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)' }}>{t(activeSite.name)}</h3>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--accent-gold)', marginBottom: '0.25rem' }}>
                  {t(UI_TEXT.map.significance)}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {t(activeSite.summary)}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    onOpenGallery?.(activeSite.galleryId);
                    scrollToSection('galleries');
                  }}
                >
                  <span>{t(UI_TEXT.timeline.jumpToGallery)}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>

            <div className="glass-panel" style={{ padding: '1.15rem', display: 'grid', gap: '0.75rem' }}>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-cyan)' }}>
                {t(UI_TEXT.map.siteListHeading)} ({visibleSites.length})
              </h4>
              <div className="map-site-list">
                {visibleSites.map((site) => {
                  const isSelected = site.id === activeSite.id;
                  return (
                    <button
                      key={site.id}
                      type="button"
                      className={`map-site-btn ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => setSelectedSiteId(site.id)}
                    >
                      <span>{t(site.name)}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {site.coords.split(',')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

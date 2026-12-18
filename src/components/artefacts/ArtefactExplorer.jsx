import React, { Suspense, lazy, useState } from 'react';
import { Box, Pause, Play, RotateCcw, ScanLine, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';
import { ARTEFACTS_DATA } from '../../data/artefactsData';
import { scrollToSection } from '../../utils/scrollToSection';

const ArtefactViewer3D = lazy(() => import('./ArtefactViewer3D'));

export default function ArtefactExplorer({ selectedArtefactId, onSelectArtefact, onOpenGallery }) {
  const { t } = useLanguage();
  const [wireframeMode, setWireframeMode] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);

  const active = ARTEFACTS_DATA.find((a) => a.id === selectedArtefactId) || ARTEFACTS_DATA[0];

  const handleReset = () => {
    setZoomLevel(1);
    setResetSignal((s) => s + 1);
  };

  return (
    <section id="artefacts" className="museum-section museum-section--alt" aria-labelledby="artefacts-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t(UI_TEXT.artefacts.eyebrow)}</span>
          <h2 id="artefacts-heading" className="section-title">
            {t(UI_TEXT.artefacts.heading)}
          </h2>
          <p className="section-lead">{t(UI_TEXT.artefacts.lead)}</p>
        </div>

        <div className="artefact-layout">
          <div className="artefact-stage">
            <Suspense fallback={<div className="artefact-canvas" />}>
              <ArtefactViewer3D
                geometryType={active.geometryType}
                wireframeMode={wireframeMode}
                autoRotate={autoRotate}
                zoomLevel={zoomLevel}
                resetSignal={resetSignal}
              />
            </Suspense>

            <div className="artefact-hud-top">
              <span className="badge badge--gold">
                <Box size={12} aria-hidden="true" />
                {t(UI_TEXT.artefacts.reconstructionBanner)}
              </span>
            </div>

            <div className="artefact-hud-bottom">
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {t(UI_TEXT.artefacts.dragHint)}
              </span>

              <div className="artefact-controls">
                <button
                  type="button"
                  className="hud-icon-btn"
                  aria-pressed={wireframeMode}
                  onClick={() => setWireframeMode((w) => !w)}
                >
                  <ScanLine size={13} aria-hidden="true" />
                  {t(UI_TEXT.artefacts.hologramMode)}
                </button>
                <button
                  type="button"
                  className="hud-icon-btn"
                  aria-pressed={autoRotate}
                  onClick={() => setAutoRotate((r) => !r)}
                >
                  {autoRotate ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                  {t(UI_TEXT.artefacts.autoRotate)}
                </button>
                <button
                  type="button"
                  className="hud-icon-btn"
                  onClick={() => setZoomLevel((z) => Math.min(1.65, Number((z + 0.15).toFixed(2))))}
                  aria-label={t({ en: 'Zoom in 3D artefact', hi: 'मॉडल बड़ा करें' })}
                >
                  <ZoomIn size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="hud-icon-btn"
                  onClick={() => setZoomLevel((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                  aria-label={t({ en: 'Zoom out 3D artefact', hi: 'मॉडल छोटा करें' })}
                >
                  <ZoomOut size={13} aria-hidden="true" />
                </button>
                <button type="button" className="hud-icon-btn" onClick={handleReset}>
                  <RotateCcw size={13} aria-hidden="true" />
                  {t(UI_TEXT.artefacts.resetView)}
                </button>
              </div>
            </div>
          </div>

          <div className="glass-panel glass-panel--gold" style={{ padding: '1.4rem', display: 'grid', gap: '1.15rem', alignContent: 'start' }}>
            <div className="artefact-selector-list" role="group" aria-label={t({ en: 'Select 3D artefact', hi: '3D पुरावशेष चुनें' })}>
              {ARTEFACTS_DATA.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`artefact-item-btn ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => onSelectArtefact?.(item.id)}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                        {t(item.title)}
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                        {t(item.era)}
                      </div>
                    </div>
                    <span className={`badge ${isSelected ? 'badge--gold' : 'badge--neutral'}`}>3D</span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'grid', gap: '0.65rem', paddingTop: '0.6rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-gold-bright)' }}>{t(active.title)}</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{t(active.description)}</p>
              <dl className="media-card__meta-list" style={{ fontSize: '0.82rem' }}>
                <div className="media-card__meta-row">
                  <dt>{t(UI_TEXT.artefacts.material)}:</dt>
                  <dd>{t(active.material)}</dd>
                </div>
                <div className="media-card__meta-row">
                  <dt>{t(UI_TEXT.artefacts.provenance)}:</dt>
                  <dd>{t(active.provenance)}</dd>
                </div>
                <div className="media-card__meta-row">
                  <dt>{t(UI_TEXT.artefacts.repository)}:</dt>
                  <dd>{t(active.repository)}</dd>
                </div>
              </dl>
              <div>
                <button
                  type="button"
                  className="btn btn--cyan"
                  onClick={() => {
                    onOpenGallery?.(active.galleryId);
                    scrollToSection('galleries');
                  }}
                >
                  {t(UI_TEXT.timeline.jumpToGallery)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

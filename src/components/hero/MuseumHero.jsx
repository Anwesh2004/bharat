import React, { Suspense, lazy, useState } from 'react';
import { Compass, Film, Pause, Play, Sparkles } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';
import { scrollToSection } from '../../utils/scrollToSection';
import HolographicIndiaMap from './HolographicIndiaMap';

const HeroCanvas3D = lazy(() => import('./HeroCanvas3D'));

const FLOATING_ARTEFACTS = [
  {
    id: 'artefact-seal',
    className: 'floating-artefact--1',
    title: { en: 'Indus Steatite Seal', hi: 'सिंधु सेलखड़ी मुहर' },
    era: { en: 'c. 2500 BCE', hi: '~२५०० ईसा पूर्व' },
  },
  {
    id: 'artefact-chakra',
    className: 'floating-artefact--2',
    title: { en: 'Sarnath Dharmachakra', hi: 'सारनाथ धर्मचक्र' },
    era: { en: 'c. 250 BCE', hi: '~२५० ईसा पूर्व' },
  },
  {
    id: 'artefact-charkha',
    className: 'floating-artefact--3',
    title: { en: 'Swadeshi Charkha', hi: 'स्वदेशी चरखा' },
    era: { en: '1920–1947', hi: '१९२०–१९४७' },
  },
  {
    id: 'artefact-satellite',
    className: 'floating-artefact--4',
    title: { en: 'Aryabhata Spacecraft', hi: 'आर्यभट्ट उपग्रह' },
    era: { en: '1975 CE', hi: '१९७५ ईस्वी' },
  },
];

export default function MuseumHero({ onSelectArtefact }) {
  const { t } = useLanguage();
  const [motionPaused, setMotionPaused] = useState(false);

  const handleArtefactJump = (artefactId) => {
    onSelectArtefact?.(artefactId);
    scrollToSection('artefacts');
  };

  return (
    <section id="entrance" className="hero-entrance" aria-labelledby="hero-museum-title">
      <Suspense fallback={null}>
        <HeroCanvas3D isPaused={motionPaused} />
      </Suspense>
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-pill-row">
            <span className="badge badge--gold">
              <Sparkles size={13} aria-hidden="true" />
              {t(UI_TEXT.hero.badge)}
            </span>
            <span className="badge">3300 BCE — 2020s CE</span>
          </div>

          <h1 id="hero-museum-title" className="hero-title">
            {t(UI_TEXT.hero.title)}
          </h1>

          <p className="hero-tagline">{t(UI_TEXT.hero.tagline)}</p>

          <p className="hero-subtitle">{t(UI_TEXT.hero.subtitle)}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToSection('galleries')}
            >
              <Compass size={18} aria-hidden="true" />
              {t(UI_TEXT.hero.exploreBtn)}
            </button>
            <button
              type="button"
              className="btn btn--cyan"
              onClick={() => scrollToSection('documentary')}
            >
              <Film size={18} aria-hidden="true" />
              {t(UI_TEXT.hero.watchDocBtn)}
            </button>
          </div>

          <div className="hero-stats" role="list" aria-label={t({ en: 'Museum highlights', hi: 'संग्रहालय प्रमुख बिंदु' })}>
            <div className="hero-stat" role="listitem">
              <strong>{UI_TEXT.hero.stats.eras.value}</strong>
              <span>{t(UI_TEXT.hero.stats.eras.label)}</span>
            </div>
            <div className="hero-stat" role="listitem">
              <strong>{UI_TEXT.hero.stats.span.value}</strong>
              <span>{t(UI_TEXT.hero.stats.span.label)}</span>
            </div>
            <div className="hero-stat" role="listitem">
              <strong>{UI_TEXT.hero.stats.languages.value}</strong>
              <span>{t(UI_TEXT.hero.stats.languages.label)}</span>
            </div>
          </div>
        </div>

        <div className={`hero-stage ${motionPaused ? 'is-paused' : ''}`}>
          <div className="hero-stage__controls">
            <button
              type="button"
              className="hero-motion-btn"
              onClick={() => setMotionPaused((p) => !p)}
            >
              {motionPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
              <span>{motionPaused ? t(UI_TEXT.hero.resumeMotion) : t(UI_TEXT.hero.pauseMotion)}</span>
            </button>
          </div>

          <div className="holo-map-wrap">
            <HolographicIndiaMap />
            <div className="holo-scan-line" aria-hidden="true" />
          </div>

          {FLOATING_ARTEFACTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`floating-artefact ${item.className}`}
              onClick={() => handleArtefactJump(item.id)}
              title={t({ en: 'Inspect in 3D Artefact Explorer', hi: '3D पुरावशेष प्रयोगशाला में देखें' })}
            >
              <span className="floating-artefact__dot" aria-hidden="true" />
              <span className="floating-artefact__meta">
                <strong>{t(item.title)}</strong>
                <span>{t(item.era)}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

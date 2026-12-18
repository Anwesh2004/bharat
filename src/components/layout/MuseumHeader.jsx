import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';
import { scrollToSection } from '../../utils/scrollToSection';

const NAV_ITEMS = [
  { id: 'entrance', key: 'entrance' },
  { id: 'galleries', key: 'galleries' },
  { id: 'timeline', key: 'timeline' },
  { id: 'map', key: 'map' },
  { id: 'artefacts', key: 'artefacts' },
  { id: 'documentary', key: 'documentary' },
  { id: 'quiz', key: 'quiz' },
  { id: 'sources', key: 'sources' },
];

export default function MuseumHeader({ activeSection = 'entrance' }) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    const onClose = () => setDrawerOpen(false);
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = drawerRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setDrawerOpen(false);
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    closeDrawer();
    scrollToSection(id);
  };

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        {t(UI_TEXT.skipToContent)}
      </a>

      <header className={`museum-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <a
            href="#entrance"
            className="brand-mark"
            onClick={(e) => handleNavClick(e, 'entrance')}
          >
            <span className="brand-emblem" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9.5" stroke="#D6AD60" strokeWidth="1.4" />
                <circle cx="12" cy="12" r="4.5" stroke="#42D9E8" strokeWidth="1.1" strokeDasharray="2 2" />
                <circle cx="12" cy="12" r="1.8" fill="#D6AD60" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-title">{t(UI_TEXT.brandTitle)}</span>
              <span className="brand-sub">{t(UI_TEXT.brandSub)}</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label={t({ en: 'Primary', hi: 'मुख्य नेविगेशन' })}>
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {t(UI_TEXT.nav[item.key])}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <div
              className="lang-toggle"
              role="group"
              aria-label={t({ en: 'Language switcher', hi: 'भाषा चयन' })}
            >
              <button
                type="button"
                className="lang-btn"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className="lang-btn"
                lang="hi"
                aria-pressed={lang === 'hi'}
                onClick={() => setLang('hi')}
              >
                हिंदी
              </button>
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={openDrawer}
              aria-label={t({ en: 'Open navigation menu', hi: 'नेविगेशन मेनू खोलें' })}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="mobile-drawer"
        closedby="any"
        aria-label={t({ en: 'Museum navigation drawer', hi: 'संग्रहालय नेविगेशन' })}
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target)) {
            closeDrawer();
          }
        }}
      >
        <div ref={sheetRef} className="mobile-drawer__panel">
          <div className="mobile-drawer__head">
            <span className="brand-title">{t(UI_TEXT.brandTitle)}</span>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={closeDrawer}
              aria-label={t({ en: 'Close menu', hi: 'मेनू बंद करें' })}
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={t({ en: 'Mobile', hi: 'मोबाइल नेविगेशन' })}>
            <ul className="mobile-drawer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`mobile-drawer__link ${activeSection === item.id ? 'is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    <span>{t(UI_TEXT.nav[item.key])}</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {t(UI_TEXT.hero.tagline)}
          </p>
        </div>
      </dialog>
    </>
  );
}

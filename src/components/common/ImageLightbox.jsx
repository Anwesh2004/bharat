import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { resolveMediaUrl } from './MediaExhibit';
import SchematicPlate from './SchematicPlate';

export default function ImageLightbox({ items = [], activeItem, onSelect, onClose }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const [zoomed, setZoomed] = useState(false);

  const currentIndex = activeItem ? items.findIndex((item) => item.id === activeItem.id) : -1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setZoomed(false);

    if (activeItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose?.();
    };

    // Fallback light-dismiss for browsers without native closedby="any"
    let pressedOutside = false;
    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('close', handleClose);
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [onClose]);

  const goPrev = () => {
    if (items.length < 2 || currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + items.length) % items.length;
    onSelect?.(items[prevIdx]);
  };

  const goNext = () => {
    if (items.length < 2 || currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % items.length;
    onSelect?.(items[nextIdx]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const displaySrc = activeItem?.previewSrc || resolveMediaUrl(activeItem?.src);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-dialog"
      closedby="any"
      aria-labelledby="lightbox-title"
      onKeyDown={handleKeyDown}
    >
      {activeItem && (
        <div className="lightbox-shell">
          <div className="lightbox-header">
            <div>
              <div className="media-card__period">{t(activeItem.period)}</div>
              <h1 id="lightbox-title">{t(activeItem.title)}</h1>
            </div>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={() => dialogRef.current?.close()}
              aria-label={t({ en: 'Close lightbox', hi: 'लाइटबॉक्स बंद करें' })}
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox-body">
            <div className="lightbox-stage">
              {displaySrc ? (
                <img
                  src={displaySrc}
                  alt={t(activeItem.title)}
                  className={zoomed ? 'is-zoomed' : ''}
                  onClick={() => setZoomed((z) => !z)}
                />
              ) : (
                <SchematicPlate styleKey={activeItem.plateStyle} />
              )}
            </div>

            <div style={{ display: 'grid', gap: '0.9rem', alignContent: 'start' }}>
              <span className="badge badge--gold">
                {activeItem.categoryLabel
                  ? t(activeItem.categoryLabel)
                  : displaySrc
                    ? t({ en: 'Archival Image Inspection', hi: 'अभिलेखीय चित्र निरीक्षण' })
                    : t({ en: 'Schematic Museum Plate', hi: 'संग्रहालय रेखाचित्र प्लेट' })}
              </span>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {t(activeItem.caption)}
              </p>

              <dl className="media-card__meta-list" style={{ fontSize: '0.84rem' }}>
                <div className="media-card__meta-row">
                  <dt>{t({ en: 'Period:', hi: 'काल:' })}</dt>
                  <dd>{t(activeItem.period)}</dd>
                </div>
                <div className="media-card__meta-row">
                  <dt>{t({ en: 'Archive / Creator:', hi: 'संग्रह / निर्माता:' })}</dt>
                  <dd>{t(activeItem.creatorOrArchive)}</dd>
                </div>
                <div className="media-card__meta-row">
                  <dt>{t({ en: 'Licence:', hi: 'लाइसेंस:' })}</dt>
                  <dd>{t(activeItem.licence)}</dd>
                </div>
                <div className="media-card__meta-row">
                  <dt>{t({ en: 'Local Asset Slot:', hi: 'स्थानीय पथ:' })}</dt>
                  <dd>
                    <code>{activeItem.suggestedLocalPath}</code>
                  </dd>
                </div>
              </dl>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {displaySrc && (
                  <button type="button" className="btn btn--ghost" onClick={() => setZoomed((z) => !z)}>
                    {zoomed ? <ZoomOut size={16} aria-hidden="true" /> : <ZoomIn size={16} aria-hidden="true" />}
                    {zoomed
                      ? t({ en: 'Reset Zoom', hi: 'ज़ूम रीसेट' })
                      : t({ en: 'Zoom In', hi: 'ज़ूम करें' })}
                  </button>
                )}
                <a
                  href={activeItem.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--cyan"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  {activeItem.sourceLabel}
                </a>
              </div>
            </div>
          </div>

          <div className="lightbox-footer">
            <button type="button" className="btn btn--ghost" onClick={goPrev} disabled={items.length < 2}>
              <ChevronLeft size={16} aria-hidden="true" />
              {t({ en: 'Previous Exhibit', hi: 'पिछली प्रदर्शनी' })}
            </button>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              {currentIndex >= 0 ? `${currentIndex + 1} / ${items.length}` : ''}
            </span>
            <button type="button" className="btn btn--ghost" onClick={goNext} disabled={items.length < 2}>
              {t({ en: 'Next Exhibit', hi: 'अगली प्रदर्शनी' })}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

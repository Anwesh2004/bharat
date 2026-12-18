import React, { useState } from 'react';
import { ExternalLink, Film, Image as ImageIcon, Maximize2, RotateCcw, Sparkles, Upload } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import SchematicPlate from './SchematicPlate';

export function resolveMediaUrl(path) {
  if (!path) return null;
  if (
    path.startsWith('blob:') ||
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:')
  ) {
    return path;
  }
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export default function MediaExhibit({ media, onInspect }) {
  const { t } = useLanguage();
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);

  const effectiveSrc = previewUrl || (loadFailed ? null : resolveMediaUrl(media.src));
  const isVideo = media.type === 'video' || media.type === 'youtube';
  const hasRealMedia = Boolean(effectiveSrc || media.youtubeId);

  const handleLocalFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setLoadFailed(false);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const resetPreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setLoadFailed(false);
  };

  const badgeLabel = media.categoryLabel
    ? t(media.categoryLabel)
    : hasRealMedia
      ? t({ en: 'Verified Media', hi: 'सत्यापित मीडिया' })
      : isVideo
        ? t({ en: 'Archival Film Slot', hi: 'अभिलेख वीडियो स्लॉट' })
        : t({ en: 'Archival Photo Slot', hi: 'अभिलेख चित्र स्लॉट' });

  return (
    <article className="media-card">
      <div className="media-card__viewport">
        <span
          className={`badge media-card__kind-badge ${
            media.isReconstruction ? '' : hasRealMedia ? 'badge--gold' : ''
          }`}
        >
          {media.isReconstruction ? (
            <Sparkles size={12} aria-hidden="true" />
          ) : isVideo ? (
            <Film size={12} aria-hidden="true" />
          ) : (
            <ImageIcon size={12} aria-hidden="true" />
          )}
          {badgeLabel}
        </span>

        {media.type === 'youtube' && media.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${media.youtubeId}`}
            title={t(media.title)}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ inlineSize: '100%', blockSize: '100%', border: 0 }}
          />
        ) : media.type === 'video' && effectiveSrc ? (
          <video
            controls
            loading="lazy"
            preload="metadata"
            width="640"
            height="400"
            className="media-card__img"
            src={effectiveSrc}
            onError={() => setLoadFailed(true)}
          >
            {t({ en: 'Your browser does not support HTML5 video.', hi: 'आपका ब्राउज़र HTML5 वीडियो समर्थित नहीं करता।' })}
          </video>
        ) : effectiveSrc ? (
          <>
            <img
              src={effectiveSrc}
              alt={t(media.title)}
              loading="lazy"
              width="640"
              height="400"
              className="media-card__img"
              style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
              onError={() => setLoadFailed(true)}
            />
            <button
              type="button"
              className="media-card__zoom-btn"
              onClick={() => onInspect?.({ ...media, previewSrc: effectiveSrc })}
              aria-label={`${t({ en: 'Open lightbox for', hi: 'लाइटबॉक्स खोलें:' })} ${t(media.title)}`}
            >
              <span className="media-card__zoom-pill">
                <Maximize2 size={13} aria-hidden="true" />
                {t({ en: 'Inspect & Cite', hi: 'विस्तार व स्रोत' })}
              </span>
            </button>
          </>
        ) : (
          <div className="archival-placeholder">
            <SchematicPlate styleKey={media.plateStyle} />
            <div className="archival-placeholder__tag" title={media.suggestedLocalPath}>
              {media.suggestedLocalPath}
            </div>
            <button
              type="button"
              className="media-card__zoom-btn"
              onClick={() => onInspect?.({ ...media, previewSrc: null })}
              aria-label={`${t({ en: 'Inspect metadata and citation for', hi: 'विवरण व स्रोत देखें:' })} ${t(media.title)}`}
            >
              <span className="media-card__zoom-pill">
                <Maximize2 size={13} aria-hidden="true" />
                {t({ en: 'Inspect & Cite', hi: 'विस्तार व स्रोत' })}
              </span>
            </button>
          </div>
        )}
      </div>

      <div className="media-card__body">
        <div className="media-card__period">{t(media.period)}</div>
        <h3 className="media-card__title">{t(media.title)}</h3>
        <p className="media-card__caption">{t(media.caption)}</p>

        {!hasRealMedia && (
          <p style={{ fontSize: '0.73rem', color: 'var(--accent-gold)' }}>
            {t({
              en: 'Schematic museum plate shown until verified photo/video is added.',
              hi: 'सत्यापित चित्र/वीडियो जोड़ने तक संग्रहालय रेखाचित्र प्रदर्शित है।',
            })}
          </p>
        )}

        <dl className="media-card__meta-list">
          <div className="media-card__meta-row">
            <dt>{t({ en: 'Archive / Creator:', hi: 'अभिलेखागार / निर्माता:' })}</dt>
            <dd>{t(media.creatorOrArchive)}</dd>
          </div>
          <div className="media-card__meta-row">
            <dt>{t({ en: 'Licence:', hi: 'लाइसेंस:' })}</dt>
            <dd>{t(media.licence)}</dd>
          </div>
          <div className="media-card__meta-row">
            <dt>{t({ en: 'Source:', hi: 'स्रोत:' })}</dt>
            <dd>
              <a
                href={media.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="media-card__source-link"
              >
                {media.sourceLabel} <ExternalLink size={11} style={{ display: 'inline' }} aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
          <label className="hud-icon-btn" style={{ cursor: 'pointer' }}>
            <Upload size={12} aria-hidden="true" />
            <span>
              {isVideo
                ? t({ en: 'Test Local Video', hi: 'वीडियो जाँचें' })
                : t({ en: 'Replace / Test Image', hi: 'चित्र जाँचें' })}
            </span>
            <input
              type="file"
              accept={isVideo ? 'video/mp4,video/webm' : 'image/*'}
              onChange={handleLocalFileChange}
              className="visually-hidden"
            />
          </label>
          {previewUrl && (
            <button type="button" className="hud-icon-btn" onClick={resetPreview}>
              <RotateCcw size={12} aria-hidden="true" />
              {t({ en: 'Reset Slot', hi: 'रीसेट' })}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

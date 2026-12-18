import React, { useEffect, useRef, useState } from 'react';
import {
  Captions,
  Film,
  Maximize,
  Pause,
  Play,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';
import {
  DOCUMENTARY_CHAPTERS,
  DOCUMENTARY_CONFIG,
  DOCUMENTARY_CUES,
} from '../../data/documentaryData';

const BUNDLED_ASSETS = import.meta.glob('../../assets/documentary/*.{mp4,webm}', {
  eager: true,
  query: '?url',
  import: 'default',
});

function getInitialBundledMp4() {
  const discovered = Object.values(BUNDLED_ASSETS)[0];
  if (discovered) return { url: discovered, name: 'Bundled Documentary MP4' };
  if (DOCUMENTARY_CONFIG.useBundledMp4) {
    return {
      url: `${import.meta.env.BASE_URL}${DOCUMENTARY_CONFIG.defaultMp4Path}`,
      name: 'india-journey-through-time.mp4',
    };
  }
  return { url: null, name: '' };
}

function formatTime(secs) {
  const safe = Math.max(0, Math.floor(secs || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function drawStoryboardFrame(canvas, timeSec, chapter, docLang, reducedMotion, imageCache) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#050E1C');
  grad.addColorStop(0.55, '#0B1930');
  grad.addColorStop(1, '#040C18');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Render archival still with gentle Ken Burns motion when available
  const stills = chapter.stills || [];
  const chapterDuration = Math.max(1, chapter.endTime - chapter.startTime);
  const localProgress = Math.max(0, Math.min(1, (timeSec - chapter.startTime) / chapterDuration));
  const stillIdx = stills.length > 0 ? Math.min(stills.length - 1, Math.floor(localProgress * stills.length)) : -1;
  const stillPath = stillIdx >= 0 ? `${import.meta.env.BASE_URL}${stills[stillIdx]}` : null;
  const img = stillPath ? imageCache?.get(stillPath) : null;

  if (img && img.complete && img.naturalWidth > 0) {
    const scaleBase = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const kenBurns = reducedMotion ? 1.02 : 1.02 + localProgress * 0.08;
    const drawW = img.naturalWidth * scaleBase * kenBurns;
    const drawH = img.naturalHeight * scaleBase * kenBurns;
    const panX = reducedMotion ? 0 : Math.sin(localProgress * Math.PI) * -18;
    const dx = (w - drawW) / 2 + panX;
    const dy = (h - drawH) * 0.35;

    ctx.save();
    ctx.globalAlpha = 0.56;
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.restore();

    // Cinema dark vignette for crisp readability of captions & header
    const scrim = ctx.createLinearGradient(0, 0, 0, h);
    scrim.addColorStop(0, 'rgba(5, 14, 28, 0.85)');
    scrim.addColorStop(0.26, 'rgba(5, 14, 28, 0.28)');
    scrim.addColorStop(0.68, 'rgba(5, 14, 28, 0.36)');
    scrim.addColorStop(1, 'rgba(4, 12, 24, 0.94)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, w, h);
  } else {
    // Fallback geometric museum artwork while image loads
    ctx.strokeStyle = 'rgba(66, 217, 232, 0.08)';
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(w / 2, h * 0.44);
    ctx.strokeStyle = '#D6AD60';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 110, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Outer museum border & top HUD
  ctx.strokeStyle = 'rgba(214, 173, 96, 0.42)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(28, 24, w - 56, h - 48);

  ctx.fillStyle = '#42D9E8';
  ctx.font = '600 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${chapter.eraLabel}  •  ${chapter.title[docLang]}`, w / 2, 68);

  ctx.fillStyle = '#F4F4F4';
  ctx.font = '600 30px Georgia, serif';
  ctx.fillText(chapter.sceneTitle[docLang], w / 2, h - 132);
}

export default function DocumentaryTheatre() {
  const { lang, t } = useLanguage();
  const initialAsset = getInitialBundledMp4();
  const [docLang, setDocLang] = useState(lang);
  const [mp4Url, setMp4Url] = useState(initialAsset.url);
  const [mp4Name, setMp4Name] = useState(initialAsset.name);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(DOCUMENTARY_CONFIG.durationSeconds);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isMuted, setIsMuted] = useState(true);

  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const imageCacheRef = useRef(new Map());
  const [stillsLoadedTick, setStillsLoadedTick] = useState(0);

  // Preload documentary chapter archival stills for smooth canvas playback
  useEffect(() => {
    const cache = imageCacheRef.current;
    for (const ch of DOCUMENTARY_CHAPTERS) {
      for (const relPath of ch.stills || []) {
        const fullUrl = `${import.meta.env.BASE_URL}${relPath}`;
        if (!cache.has(fullUrl)) {
          const img = new Image();
          img.onload = () => setStillsLoadedTick((n) => n + 1);
          img.src = fullUrl;
          cache.set(fullUrl, img);
        }
      }
    }
  }, []);

  // Sync documentary language smoothly when main toggle changes
  useEffect(() => {
    setDocLang(lang);
  }, [lang]);

  // Draw Canvas storyboard when in storyboard mode
  useEffect(() => {
    if (mp4Url) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const chapter =
      DOCUMENTARY_CHAPTERS.find(
        (c) => currentTime >= c.startTime && currentTime < c.endTime
      ) || DOCUMENTARY_CHAPTERS[DOCUMENTARY_CHAPTERS.length - 1];
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    drawStoryboardFrame(canvas, currentTime, chapter, docLang, reduced, imageCacheRef.current);
  }, [currentTime, docLang, mp4Url, stillsLoadedTick]);

  // Timer loop for Storyboard Preview playback
  useEffect(() => {
    if (mp4Url || !isPlaying) return undefined;
    let lastTs = performance.now();
    let rafId;

    const tick = (now) => {
      const dt = ((now - lastTs) / 1000) * playbackRate;
      lastTs = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return next;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, mp4Url, playbackRate, duration]);

  // Keep HTML5 <video> playbackRate & mute synced
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !mp4Url) return;
    vid.playbackRate = playbackRate;
    vid.muted = isMuted;
  }, [playbackRate, isMuted, mp4Url]);

  // Keep <track> mode synced with showSubtitles + docLang
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !mp4Url) return;
    const tracks = vid.textTracks;
    for (let i = 0; i < tracks.length; i++) {
      const tr = tracks[i];
      if (!showSubtitles) {
        tr.mode = 'disabled';
      } else {
        tr.mode = tr.language === docLang ? 'showing' : 'hidden';
      }
    }
  }, [showSubtitles, docLang, mp4Url]);

  const activeChapter =
    DOCUMENTARY_CHAPTERS.find(
      (c) => currentTime >= c.startTime && currentTime < c.endTime
    ) || DOCUMENTARY_CHAPTERS[DOCUMENTARY_CHAPTERS.length - 1];

  const activeCue = DOCUMENTARY_CUES.find(
    (cue) => currentTime >= cue.start && currentTime <= cue.end
  );

  const togglePlay = async () => {
    setHasStarted(true);
    if (mp4Url && videoRef.current) {
      if (videoRef.current.paused) {
        try {
          await videoRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (currentTime >= duration) {
      setCurrentTime(0);
    }
    setIsPlaying((p) => !p);
  };

  const handleSeek = (newTime) => {
    const clamped = Math.max(0, Math.min(duration, Number(newTime)));
    setHasStarted(true);
    setCurrentTime(clamped);
    if (mp4Url && videoRef.current) {
      videoRef.current.currentTime = clamped;
    }
  };

  const handleUploadMp4 = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (mp4Url && mp4Url.startsWith('blob:')) URL.revokeObjectURL(mp4Url);
    const url = URL.createObjectURL(file);
    setMp4Url(url);
    setMp4Name(file.name);
    setCurrentTime(0);
    setIsPlaying(false);
    setHasStarted(true);
  };

  const handleResetStoryboard = () => {
    if (mp4Url && mp4Url.startsWith('blob:')) URL.revokeObjectURL(mp4Url);
    setMp4Url(null);
    setMp4Name('');
    setDuration(DOCUMENTARY_CONFIG.durationSeconds);
    setCurrentTime(0);
    setIsPlaying(false);
  };

  const handleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      el.requestFullscreen?.();
    }
  };

  return (
    <section id="documentary" className="museum-section" aria-labelledby="documentary-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t(UI_TEXT.documentary.eyebrow)}</span>
          <h2 id="documentary-heading" className="section-title">
            {DOCUMENTARY_CONFIG.title[docLang]}
          </h2>
          <p className="section-lead">{t(UI_TEXT.documentary.lead)}</p>
        </div>

        <div className="glass-panel glass-panel--gold theatre-shell">
          <div className="theatre-topbar">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
              <span className="badge badge--gold">
                <Film size={13} aria-hidden="true" />
                {mp4Url
                  ? `${t(UI_TEXT.documentary.mp4ModeBadge)}: ${mp4Name}`
                  : t(UI_TEXT.documentary.previewModeBadge)}
              </span>
              <span className="badge">{formatTime(duration)}</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
              <div
                className="lang-toggle"
                role="group"
                aria-label={t({ en: 'Documentary language', hi: 'वृत्तचित्र भाषा' })}
              >
                <button
                  type="button"
                  className="lang-btn"
                  aria-pressed={docLang === 'en'}
                  onClick={() => setDocLang('en')}
                >
                  EN
                </button>
                <button
                  type="button"
                  className="lang-btn"
                  lang="hi"
                  aria-pressed={docLang === 'hi'}
                  onClick={() => setDocLang('hi')}
                >
                  हिंदी
                </button>
              </div>

              <label className="btn btn--cyan" style={{ cursor: 'pointer', minBlockSize: '40px', padding: '0.45rem 0.95rem' }}>
                <Upload size={15} aria-hidden="true" />
                <span>{t(UI_TEXT.documentary.uploadMp4)}</span>
                <input
                  type="file"
                  accept="video/mp4,video/webm"
                  onChange={handleUploadMp4}
                  className="visually-hidden"
                />
              </label>

              {mp4Url && (
                <button
                  type="button"
                  className="btn btn--ghost"
                  style={{ minBlockSize: '40px', padding: '0.45rem 0.95rem' }}
                  onClick={handleResetStoryboard}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>{t(UI_TEXT.documentary.useStoryboard)}</span>
                </button>
              )}
            </div>
          </div>

          <div className="theatre-main-grid">
            <div style={{ display: 'grid', gap: '0.9rem' }}>
              <div ref={stageRef} className="cinema-frame">
                {mp4Url ? (
                  <video
                    ref={videoRef}
                    src={mp4Url}
                    width="1280"
                    height="720"
                    poster={`${import.meta.env.BASE_URL}${DOCUMENTARY_CONFIG.defaultPosterPath}`}
                    preload="metadata"
                    playsInline
                    className="cinema-video"
                    onLoadedMetadata={(e) => {
                      if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
                        setDuration(e.currentTarget.duration);
                      }
                    }}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onEnded={() => setIsPlaying(false)}
                    onClick={togglePlay}
                  >
                    <track
                      kind="captions"
                      src={`${import.meta.env.BASE_URL}${DOCUMENTARY_CONFIG.subtitlesEnPath}`}
                      srcLang="en"
                      label="English"
                      default={docLang === 'en'}
                    />
                    <track
                      kind="captions"
                      src={`${import.meta.env.BASE_URL}${DOCUMENTARY_CONFIG.subtitlesHiPath}`}
                      srcLang="hi"
                      label="हिंदी"
                      default={docLang === 'hi'}
                    />
                  </video>
                ) : (
                  <canvas
                    ref={canvasRef}
                    width={1280}
                    height={720}
                    className="cinema-canvas"
                    onClick={togglePlay}
                  />
                )}

                {!hasStarted && !isPlaying && (
                  <div
                    className="cinema-poster-overlay"
                    style={{
                      backgroundImage: !mp4Url
                        ? `url(${import.meta.env.BASE_URL}${DOCUMENTARY_CONFIG.defaultPosterPath})`
                        : undefined,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <button
                      type="button"
                      className="cinema-play-hero"
                      onClick={togglePlay}
                    >
                      <Play size={22} aria-hidden="true" />
                      <span>{t(UI_TEXT.documentary.startBtn)}</span>
                    </button>
                  </div>
                )}

                {showSubtitles && activeCue && hasStarted && !mp4Url && (
                  <div className="cinema-subtitles" aria-live="polite">
                    <p lang={docLang}>{activeCue[docLang]}</p>
                  </div>
                )}
              </div>

              <div className="cinema-controls">
                <div className="scrubber-wrap">
                  <label htmlFor="doc-scrubber" className="visually-hidden">
                    {t({ en: 'Documentary playback timeline', hi: 'वृत्तचित्र समय रेखा' })}
                  </label>
                  <input
                    id="doc-scrubber"
                    type="range"
                    className="scrubber-input"
                    min={0}
                    max={duration}
                    step={0.5}
                    value={Math.min(currentTime, duration)}
                    onChange={(e) => handleSeek(e.target.value)}
                  />
                  <div className="chapter-markers-row" aria-label={t({ en: 'Chapter markers', hi: 'अध्याय चिह्न' })}>
                    {DOCUMENTARY_CHAPTERS.map((ch) => {
                      const active = activeChapter.id === ch.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          className={`chapter-marker-btn ${active ? 'is-active' : ''}`}
                          onClick={() => handleSeek(ch.startTime)}
                        >
                          <span>{formatTime(ch.startTime)}</span>
                          <span>{ch.title[docLang]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="cinema-control-bar">
                  <div className="cinema-control-group">
                    <button
                      type="button"
                      className="btn btn--primary"
                      style={{ minBlockSize: '40px', padding: '0.45rem 1.05rem' }}
                      onClick={togglePlay}
                    >
                      {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                      <span>{isPlaying ? t(UI_TEXT.documentary.pause) : t(UI_TEXT.documentary.play)}</span>
                    </button>

                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="cinema-control-group">
                    <button
                      type="button"
                      className="hud-icon-btn"
                      aria-pressed={showSubtitles}
                      onClick={() => setShowSubtitles((s) => !s)}
                    >
                      <Captions size={14} aria-hidden="true" />
                      <span>
                        {showSubtitles
                          ? t(UI_TEXT.documentary.subtitlesOn)
                          : t(UI_TEXT.documentary.subtitlesOff)}
                      </span>
                    </button>

                    <button
                      type="button"
                      className="hud-icon-btn"
                      aria-pressed={!isMuted}
                      onClick={() => setIsMuted((m) => !m)}
                    >
                      {isMuted ? <VolumeX size={14} aria-hidden="true" /> : <Volume2 size={14} aria-hidden="true" />}
                      <span>{isMuted ? t(UI_TEXT.documentary.unmute) : t(UI_TEXT.documentary.mute)}</span>
                    </button>

                    <select
                      aria-label={t({ en: 'Playback speed', hi: 'प्लेबैक गति' })}
                      value={playbackRate}
                      onChange={(e) => setPlaybackRate(Number(e.target.value))}
                      className="hud-icon-btn"
                    >
                      <option value={0.75}>0.75x</option>
                      <option value={1}>1x</option>
                      <option value={1.25}>1.25x</option>
                      <option value={1.5}>1.5x</option>
                    </select>

                    <button
                      type="button"
                      className="hud-icon-btn"
                      onClick={handleFullscreen}
                      aria-label={t(UI_TEXT.documentary.fullscreen)}
                    >
                      <Maximize size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <details
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(4, 12, 24, 0.72)',
                  border: '1px solid rgba(66, 217, 232, 0.2)',
                }}
              >
                <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: '0.88rem', color: 'var(--accent-cyan)' }}>
                  {t(UI_TEXT.documentary.transcriptSummary)}
                </summary>
                <div style={{ display: 'grid', gap: '0.6rem', marginTop: '0.85rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {DOCUMENTARY_CUES.map((cue, idx) => (
                    <p key={idx} lang={docLang}>
                      <strong style={{ color: 'var(--accent-gold)', fontFamily: 'var(--font-mono)', marginRight: '0.5rem' }}>
                        [{formatTime(cue.start)}]
                      </strong>
                      {cue[docLang]}
                    </p>
                  ))}
                </div>
              </details>
            </div>

            <aside className="scene-sidebar" aria-label={t(UI_TEXT.documentary.chaptersTitle)}>
              <div className="scene-card-active">
                <span className="badge badge--gold">{t(UI_TEXT.documentary.currentScene)}</span>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)' }}>
                  {activeChapter.sceneTitle[docLang]}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {activeChapter.description[docLang]}
                </p>
              </div>

              <h4 style={{ fontSize: '0.9rem', color: 'var(--accent-cyan)', marginTop: '0.25rem' }}>
                {t(UI_TEXT.documentary.chaptersTitle)}
              </h4>
              <div className="scene-list">
                {DOCUMENTARY_CHAPTERS.map((ch) => {
                  const active = ch.id === activeChapter.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      className={`scene-list-btn ${active ? 'is-active' : ''}`}
                      onClick={() => handleSeek(ch.startTime)}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-gold)' }}>
                        {formatTime(ch.startTime)} – {formatTime(ch.endTime)} • {ch.eraLabel}
                      </span>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        {ch.title[docLang]}
                      </strong>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

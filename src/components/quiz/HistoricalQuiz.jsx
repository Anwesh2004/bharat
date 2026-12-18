import React, { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';
import { QUIZ_QUESTIONS } from '../../data/quizData';

export default function HistoricalQuiz() {
  const { t } = useLanguage();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const hasAnswered = selectedIdx !== null;
  const isCorrect = hasAnswered && selectedIdx === currentQ.correctIndex;

  const handleSelectOption = (optionIdx) => {
    if (hasAnswered) return;
    setSelectedIdx(optionIdx);
    if (optionIdx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= QUIZ_QUESTIONS.length) {
      setCompleted(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    }
  };

  const handleRetake = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setCompleted(false);
  };

  const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
  const rank =
    pct >= 90
      ? { en: 'Chief Museum Archivist', hi: 'मुख्य संग्रहालय अभिलेखाध्यक्ष' }
      : pct >= 70
        ? { en: 'Senior Heritage Scholar', hi: 'वरिष्ठ इतिहास शोधकर्ता' }
        : pct >= 50
          ? { en: 'Museum Explorer', hi: 'संग्रहालय अन्वेषक' }
          : { en: 'History Apprentice', hi: 'इतिहास जिज्ञासु' };

  return (
    <section id="quiz" className="museum-section museum-section--alt" aria-labelledby="quiz-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t(UI_TEXT.quiz.eyebrow)}</span>
          <h2 id="quiz-heading" className="section-title">
            {t(UI_TEXT.quiz.heading)}
          </h2>
          <p className="section-lead">{t(UI_TEXT.quiz.lead)}</p>
        </div>

        <div className="glass-panel glass-panel--gold quiz-card">
          {!completed ? (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                <span className="badge badge--gold">
                  {t(UI_TEXT.quiz.questionLabel)} {currentIdx + 1} {t(UI_TEXT.quiz.ofLabel)} {QUIZ_QUESTIONS.length}
                </span>
                <span className="badge">
                  {t(UI_TEXT.quiz.scoreLabel)}: {score} / {QUIZ_QUESTIONS.length}
                </span>
              </div>

              <div className="quiz-progress-bar" aria-hidden="true">
                <div
                  className="quiz-progress-fill"
                  style={{ width: `${((currentIdx + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <h3 style={{ fontSize: 'clamp(1.15rem, 2vw, 1.4rem)', color: 'var(--text-primary)' }}>
                {t(currentQ.question)}
              </h3>

              <div className="quiz-options">
                {currentQ.options.map((opt, idx) => {
                  let cls = 'quiz-option-btn';
                  if (hasAnswered) {
                    if (idx === currentQ.correctIndex) cls += ' is-correct';
                    else if (idx === selectedIdx) cls += ' is-wrong';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={cls}
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                    >
                      <span>{t(opt)}</span>
                      {hasAnswered && idx === currentQ.correctIndex && (
                        <CheckCircle2 size={20} color="#34D399" aria-label="Correct" />
                      )}
                      {hasAnswered && idx === selectedIdx && idx !== currentQ.correctIndex && (
                        <XCircle size={20} color="#F87171" aria-label="Incorrect" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="quiz-feedback" aria-live="polite">
                  <strong style={{ color: isCorrect ? 'var(--status-success)' : 'var(--accent-gold-bright)', fontSize: '0.92rem' }}>
                    {isCorrect ? t(UI_TEXT.quiz.correctLabel) : t(UI_TEXT.quiz.incorrectLabel)}
                  </strong>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {t(currentQ.explanation)}
                  </p>
                  <div style={{ marginTop: '0.45rem' }}>
                    <button type="button" className="btn btn--primary" onClick={handleNext}>
                      {currentIdx + 1 >= QUIZ_QUESTIONS.length
                        ? t(UI_TEXT.quiz.finishBtn)
                        : t(UI_TEXT.quiz.nextBtn)}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div style={{ display: 'grid', gap: '1.15rem', justifyItems: 'start' }} aria-live="polite">
              <span className="badge badge--gold">
                <Award size={14} aria-hidden="true" />
                {t(UI_TEXT.quiz.completedTitle)}
              </span>

              <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: 'var(--accent-gold-bright)' }}>
                {score} / {QUIZ_QUESTIONS.length} ({pct}%)
              </h3>

              <p style={{ fontSize: '1.05rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                {t(rank)}
              </p>

              <p style={{ color: 'var(--text-secondary)' }}>
                {t({
                  en: 'Every question draws directly from the five museum galleries—from Harappan maritime basins and Ashokan edicts to Indo-Persian architecture, the Freedom Struggle, and the 1950 Constitution.',
                  hi: 'सभी प्रश्न संग्रहालय की पाँचों दीर्घाओं पर आधारित हैं — हड़प्पा के समुद्री व्यापार व अशोक के शिलालेखों से लेकर मध्यकालीन कला, स्वतंत्रता संग्राम और १९५० के संविधान तक।',
                })}
              </p>

              <button type="button" className="btn btn--primary" onClick={handleRetake}>
                <RotateCcw size={16} aria-hidden="true" />
                {t(UI_TEXT.quiz.retakeBtn)}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

export default function PersonalityCard({ person }) {
  const { t } = useLanguage();

  return (
    <article className="personality-card">
      <div className="personality-card__header">
        <div>
          <h3 className="personality-card__name">{t(person.name)}</h3>
          <div className="personality-card__role">{t(person.role)}</div>
        </div>
        <span className="personality-card__monogram" aria-hidden="true">
          {person.monogram}
        </span>
      </div>
      <span className="badge badge--neutral">{t(person.era)}</span>
      <p className="personality-card__bio">{t(person.bio)}</p>
      <blockquote className="personality-card__quote">{t(person.quote)}</blockquote>
    </article>
  );
}

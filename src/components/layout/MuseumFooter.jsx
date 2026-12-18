import React from 'react';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/translations';

const OFFICIAL_ARCHIVES = [
  { name: 'Archaeological Survey of India (ASI)', url: 'https://asi.nic.in/' },
  { name: 'National Museum, New Delhi', url: 'https://www.nationalmuseumindia.gov.in/' },
  { name: 'Indian Culture Portal', url: 'https://indianculture.gov.in/' },
  { name: 'National Archives of India (Abhilekh Patal)', url: 'https://www.abhilekh-patal.in/' },
  { name: 'NFDC–National Film Archive of India', url: 'https://nfai.nfdcindia.com/' },
  { name: 'Constitution of India Digital Archive', url: 'https://www.constitutionofindia.net/' },
  { name: 'Indian Space Research Organisation (ISRO)', url: 'https://www.isro.gov.in/' },
];

export default function MuseumFooter() {
  const { t } = useLanguage();

  return (
    <footer id="sources" className="museum-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>{t(UI_TEXT.footer.aboutHeading)}</h3>
            <p>{t(UI_TEXT.footer.aboutText)}</p>
          </div>

          <div className="footer-col">
            <h3>{t(UI_TEXT.footer.archivesHeading)}</h3>
            <ul className="footer-links">
              {OFFICIAL_ARCHIVES.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    <span>{item.name}</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>{t(UI_TEXT.footer.creditsHeading)}</h3>
            <p>{t(UI_TEXT.footer.creditsText)}</p>
          </div>
        </div>

        <div className="footer-disclaimer">
          <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <ShieldAlert size={16} aria-hidden="true" />
            {t(UI_TEXT.footer.disclaimerTitle)}
          </strong>
          <p>{t(UI_TEXT.footer.disclaimerText)}</p>
        </div>

        <div className="footer-bottom">
          <span>BHARAT – THE DIGITAL HISTORY MUSEUM</span>
          <span>{t(UI_TEXT.footer.academicMeta)}</span>
        </div>
      </div>
    </footer>
  );
}

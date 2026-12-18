import React from 'react';

const STYLE_LABELS = {
  'great-bath': 'MOHENJO-DARO • BATH PLAN',
  'indus-seal': 'STEATITE SEAL • ARCHIVE',
  'lothal-dock': 'LOTHAL BASIN • PLAN',
  'lion-capital': 'SARNATH • CAPITAL PLATE',
  'rock-edict': 'BRAHMI EDICT • PLATE',
  'iron-pillar': 'MEHRAULI • PILLAR PLATE',
  'qutb-minar': 'SULTANATE • ELEVATION',
  'taj-mahal': 'AGRA • CHARBAGH PLATE',
  akbarnama: 'ATELIER • FOLIO PLATE',
  'dandi-march': '1930 • DANDI ARCHIVE',
  'bhagat-singh': '1929–31 • ARCHIVE SLOT',
  'archival-reel': '1942–45 • NEWSREEL SLOT',
  'independence-1947': '15 AUG 1947 • PHOTO SLOT',
  'constitution-1950': '26 JAN 1950 • FOLIO SLOT',
  'isro-space': '1975–2023 • MISSION SLOT',
};

export default function SchematicPlate({ styleKey = 'great-bath' }) {
  const label = STYLE_LABELS[styleKey] || 'MUSEUM SCHEMATIC PLATE';

  return (
    <svg
      viewBox="0 0 640 400"
      width="640"
      height="400"
      aria-hidden="true"
      style={{ inlineSize: '100%', blockSize: '100%' }}
    >
      <defs>
        <pattern id={`grid-${styleKey}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#42D9E8" strokeOpacity="0.1" strokeWidth="1" />
        </pattern>
        <radialGradient id={`glow-${styleKey}`} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#D6AD60" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#42D9E8" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#071426" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="400" fill="#071426" />
      <rect width="640" height="400" fill={`url(#grid-${styleKey})`} />
      <rect width="640" height="400" fill={`url(#glow-${styleKey})`} />
      <rect x="20" y="20" width="600" height="360" rx="8" fill="none" stroke="#D6AD60" strokeOpacity="0.28" strokeWidth="1.2" />

      {/* Architectural / Artefact Schematic Motif per Slot */}
      {styleKey === 'great-bath' && (
        <g transform="translate(320,192)" fill="none" strokeWidth="1.8">
          <rect x="-150" y="-78" width="300" height="156" stroke="#D6AD60" strokeOpacity="0.7" />
          <rect x="-118" y="-52" width="236" height="104" stroke="#42D9E8" strokeOpacity="0.85" />
          <rect x="-94" y="-34" width="188" height="68" fill="#42D9E8" fillOpacity="0.08" stroke="#D6AD60" />
          <line x1="-118" y1="-16" x2="-94" y2="-16" stroke="#D6AD60" />
          <line x1="-118" y1="0" x2="-94" y2="0" stroke="#D6AD60" />
          <line x1="-118" y1="16" x2="-94" y2="16" stroke="#D6AD60" />
          <line x1="94" y1="-16" x2="118" y2="-16" stroke="#D6AD60" />
          <line x1="94" y1="0" x2="118" y2="0" stroke="#D6AD60" />
          <line x1="94" y1="16" x2="118" y2="16" stroke="#D6AD60" />
        </g>
      )}

      {styleKey === 'indus-seal' && (
        <g transform="translate(320,190)" fill="none" strokeWidth="1.8">
          <rect x="-86" y="-86" width="172" height="172" rx="10" stroke="#D6AD60" fill="#D6AD60" fillOpacity="0.07" />
          <rect x="-70" y="-70" width="140" height="140" rx="4" stroke="#42D9E8" strokeDasharray="5 4" />
          <path d="M-46,-42 H46 M-38,-28 L-30,-42 L-22,-28 M-6,-42 V-24 M12,-42 L22,-28 L32,-42" stroke="#42D9E8" />
          <circle cx="0" cy="18" r="34" stroke="#D6AD60" />
          <path d="M-24,26 C-12,4 16,2 28,22" stroke="#D6AD60" />
        </g>
      )}

      {styleKey === 'lothal-dock' && (
        <g transform="translate(320,192)" fill="none" strokeWidth="1.8">
          <rect x="-155" y="-72" width="310" height="144" stroke="#D6AD60" strokeOpacity="0.7" />
          <rect x="-112" y="-44" width="224" height="88" stroke="#42D9E8" fill="#42D9E8" fillOpacity="0.08" />
          <path d="M-155,0 H-112 M112,0 H155" stroke="#42D9E8" strokeWidth="3" />
          <path d="M-50,0 L-20,-18 H30 L45,0 L30,14 H-25 Z" stroke="#D6AD60" />
        </g>
      )}

      {styleKey === 'lion-capital' && (
        <g transform="translate(320,192)" fill="none" strokeWidth="1.8">
          <circle cx="0" cy="-22" r="56" stroke="#D6AD60" />
          <circle cx="0" cy="-22" r="34" stroke="#42D9E8" strokeDasharray="4 4" />
          <circle cx="0" cy="-22" r="8" fill="#D6AD60" fillOpacity="0.6" stroke="#D6AD60" />
          <rect x="-68" y="38" width="136" height="24" rx="4" stroke="#42D9E8" />
          <path d="M-52,62 C-40,86 40,86 52,62" stroke="#D6AD60" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            return (
              <line
                key={i}
                x1={Math.cos(angle) * 12}
                y1={-22 + Math.sin(angle) * 12}
                x2={Math.cos(angle) * 54}
                y2={-22 + Math.sin(angle) * 54}
                stroke="#D6AD60"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
            );
          })}
        </g>
      )}

      {(styleKey === 'rock-edict' || styleKey === 'constitution-1950' || styleKey === 'akbarnama') && (
        <g transform="translate(320,192)" fill="none" strokeWidth="1.7">
          <rect x="-112" y="-82" width="224" height="164" rx="10" stroke="#D6AD60" fill="#D6AD60" fillOpacity="0.06" />
          <rect x="-92" y="-64" width="184" height="128" rx="4" stroke="#42D9E8" strokeOpacity="0.55" />
          <line x1="-66" y1="-34" x2="66" y2="-34" stroke="#D6AD60" />
          <line x1="-66" y1="-10" x2="54" y2="-10" stroke="#42D9E8" strokeOpacity="0.7" />
          <line x1="-66" y1="14" x2="62" y2="14" stroke="#42D9E8" strokeOpacity="0.7" />
          <line x1="-66" y1="38" x2="36" y2="38" stroke="#D6AD60" strokeOpacity="0.8" />
        </g>
      )}

      {(styleKey === 'iron-pillar' || styleKey === 'qutb-minar') && (
        <g transform="translate(320,192)" fill="none" strokeWidth="1.8">
          <line x1="-110" y1="84" x2="110" y2="84" stroke="#42D9E8" />
          <polygon points="-22,84 -10,-76 10,-76 22,84" stroke="#D6AD60" fill="#D6AD60" fillOpacity="0.08" />
          <line x1="-18" y1="42" x2="18" y2="42" stroke="#42D9E8" />
          <line x1="-15" y1="4" x2="15" y2="4" stroke="#42D9E8" />
          <line x1="-12" y1="-34" x2="12" y2="-34" stroke="#42D9E8" />
          <circle cx="0" cy="-86" r="10" stroke="#D6AD60" />
        </g>
      )}

      {styleKey === 'taj-mahal' && (
        <g transform="translate(320,200)" fill="none" strokeWidth="1.7">
          <line x1="-170" y1="74" x2="170" y2="74" stroke="#42D9E8" />
          <rect x="-150" y="-36" width="12" height="110" stroke="#42D9E8" strokeOpacity="0.6" />
          <rect x="138" y="-36" width="12" height="110" stroke="#42D9E8" strokeOpacity="0.6" />
          <rect x="-92" y="0" width="184" height="74" stroke="#D6AD60" fill="#D6AD60" fillOpacity="0.07" />
          <path d="M-46,0 C-46,-62 46,-62 46,0" stroke="#D6AD60" fill="#D6AD60" fillOpacity="0.1" />
          <line x1="0" y1="-62" x2="0" y2="-84" stroke="#D6AD60" />
          <path d="M-24,74 V32 C-24,14 24,14 24,32 V74" stroke="#42D9E8" />
        </g>
      )}

      {(styleKey === 'dandi-march' || styleKey === 'bhagat-singh' || styleKey === 'independence-1947') && (
        <g transform="translate(320,192)" fill="none" strokeWidth="1.8">
          <circle cx="0" cy="0" r="76" stroke="#D6AD60" strokeOpacity="0.7" />
          <circle cx="0" cy="0" r="56" stroke="#42D9E8" strokeDasharray="5 5" />
          <circle cx="0" cy="0" r="14" stroke="#D6AD60" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 14}
                y1={Math.sin(a) * 14}
                x2={Math.cos(a) * 56}
                y2={Math.sin(a) * 56}
                stroke="#42D9E8"
                strokeOpacity="0.75"
              />
            );
          })}
        </g>
      )}

      {(styleKey === 'archival-reel' || styleKey === 'isro-space') && (
        <g transform="translate(320,190)" fill="none" strokeWidth="1.8">
          <ellipse cx="0" cy="0" rx="132" ry="48" transform="rotate(-18)" stroke="#42D9E8" strokeOpacity="0.6" />
          <ellipse cx="0" cy="0" rx="132" ry="48" transform="rotate(18)" stroke="#D6AD60" strokeOpacity="0.55" />
          <circle cx="0" cy="0" r="38" stroke="#D6AD60" fill="#D6AD60" fillOpacity="0.09" />
          <polygon points="-10,-14 20,0 -10,14" fill="#42D9E8" fillOpacity="0.75" stroke="#42D9E8" />
        </g>
      )}

      <text
        x="604"
        y="42"
        textAnchor="end"
        fill="#42D9E8"
        fontFamily="monospace"
        fontSize="10.5"
        letterSpacing="1.5"
      >
        {label}
      </text>
    </svg>
  );
}

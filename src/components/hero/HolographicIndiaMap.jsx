import React from 'react';
import { EXTENDED_MAP_VIEWBOX, INDIA_MAP_DATA } from '../../data/mapData';

const HERO_BEACONS = [
  { id: 'harappa', x: 92, y: 165, label: 'Harappa' },
  { id: 'delhi', x: 186, y: 210, label: 'Delhi' },
  { id: 'pataliputra', x: 352, y: 277, label: 'Pataliputra' },
  { id: 'dandi', x: 91, y: 382, label: 'Dandi' },
  { id: 'sriharikota', x: 248, y: 542, label: 'Sriharikota' },
];

export default function HolographicIndiaMap() {
  return (
    <svg
      viewBox={EXTENDED_MAP_VIEWBOX}
      role="img"
      aria-label="Holographic projection map of India highlighting key historical sites"
      style={{ inlineSize: '100%', blockSize: '100%' }}
    >
      <defs>
        <radialGradient id="heroIndiaGlow" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#42D9E8" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#D6AD60" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#071426" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="heroStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#42D9E8" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#D6AD60" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#42D9E8" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Meridian Rings */}
      <circle cx="280" cy="340" r="295" fill="url(#heroIndiaGlow)" stroke="#42D9E8" strokeOpacity="0.14" strokeDasharray="6 6" />
      <circle cx="280" cy="340" r="220" fill="none" stroke="#D6AD60" strokeOpacity="0.18" strokeDasharray="3 5" />

      {/* India States */}
      <g>
        {INDIA_MAP_DATA.locations.map((loc) => (
          <path
            key={loc.id}
            d={loc.path}
            fill="rgba(16, 44, 78, 0.56)"
            stroke="url(#heroStroke)"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
        ))}
      </g>

      {/* Connecting Historical Trade & Cultural Arcs */}
      <path
        d="M 92,165 Q 140,185 186,210 T 352,277 M 186,210 Q 130,295 91,382 M 352,277 Q 310,410 248,542"
        fill="none"
        stroke="#D6AD60"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />

      {/* Glowing Site Beacons */}
      {HERO_BEACONS.map((beacon) => (
        <g key={beacon.id} transform={`translate(${beacon.x}, ${beacon.y})`}>
          <circle r="11" fill="#42D9E8" fillOpacity="0.16" />
          <circle r="4.5" fill="#D6AD60" stroke="#F4F4F4" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}

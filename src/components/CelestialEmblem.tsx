import React from 'react';

export const BlackMoonMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
    <path
      d="M19.5 6.8C14.7 8.1 11.4 12.4 11.4 17.5C11.4 21.8 13.8 25.5 17.4 27.3C11.2 26.7 6.5 21.5 6.5 15.2C6.5 9.1 11.2 4.1 17.2 3.5C18.1 4.4 18.9 5.5 19.5 6.8Z"
      fill="currentColor"
    />
    <circle cx="22.5" cy="11.5" r="1.3" fill="currentColor" />
  </svg>
);

export const CelestialAstrolabe: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 440 520"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Astrolabe Engraving of the Five Worlds and the Black Moon"
  >
    {/* Outer architectural plate border */}
    <rect
      x="16"
      y="16"
      width="408"
      height="488"
      stroke="currentColor"
      strokeOpacity="0.22"
      strokeWidth="1"
    />
    <rect
      x="26"
      y="26"
      width="388"
      height="468"
      stroke="currentColor"
      strokeOpacity="0.1"
      strokeWidth="0.75"
    />

    {/* Corner registration marks */}
    <path d="M16 40H32M40 16V32" stroke="#9A712D" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M424 40H408M400 16V32" stroke="#9A712D" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M16 480H32M40 504V488" stroke="#9A712D" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M424 480H408M400 504V488" stroke="#9A712D" strokeWidth="1" strokeOpacity="0.7" />

    {/* Celestial meridian lines */}
    <line x1="220" y1="42" x2="220" y2="438" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 4" />
    <line x1="48" y1="240" x2="392" y2="240" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 4" />
    <line x1="95" y1="115" x2="345" y2="365" stroke="currentColor" strokeOpacity="0.08" />
    <line x1="345" y1="115" x2="95" y2="365" stroke="currentColor" strokeOpacity="0.08" />

    {/* Outer Orbital Rings (Six Realms + Origin Void) */}
    <circle cx="220" cy="240" r="158" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
    <circle
      cx="220"
      cy="240"
      r="142"
      stroke="#9A712D"
      strokeOpacity="0.55"
      strokeWidth="0.9"
      strokeDasharray="4 6"
    />
    <circle cx="220" cy="240" r="112" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
    <circle cx="220" cy="240" r="78" stroke="#9A712D" strokeOpacity="0.65" strokeWidth="1.1" />

    {/* Tilted Cosmic Ellipses */}
    <ellipse
      cx="220"
      cy="240"
      rx="156"
      ry="58"
      transform="rotate(-24 220 240)"
      stroke="currentColor"
      strokeOpacity="0.24"
      strokeWidth="0.9"
    />
    <ellipse
      cx="220"
      cy="240"
      rx="156"
      ry="58"
      transform="rotate(24 220 240)"
      stroke="#9A712D"
      strokeOpacity="0.4"
      strokeWidth="0.9"
    />

    {/* Five Worlds Nodes along the Pentagram Geometry */}
    <polygon
      points="220,98 355,196 303,355 137,355 85,196"
      stroke="currentColor"
      strokeOpacity="0.18"
      strokeWidth="0.9"
      fill="none"
    />

    {/* Realm Node Dots */}
    <circle cx="220" cy="98" r="5" fill="#9A712D" />
    <circle cx="220" cy="98" r="10" stroke="#9A712D" strokeOpacity="0.4" strokeWidth="0.9" />

    <circle cx="355" cy="196" r="4" fill="currentColor" fillOpacity="0.75" />
    <circle cx="303" cy="355" r="4" fill="currentColor" fillOpacity="0.75" />
    <circle cx="137" cy="355" r="4" fill="currentColor" fillOpacity="0.75" />
    <circle cx="85" cy="196" r="4" fill="currentColor" fillOpacity="0.75" />

    {/* Eight Dragon Star Markers on Outer Ring */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const x = 220 + 158 * Math.cos(rad);
      const y = 240 + 158 * Math.sin(rad);
      return (
        <circle
          key={deg}
          cx={x}
          cy={y}
          r="2.2"
          fill="#9A712D"
          fillOpacity="0.85"
        />
      );
    })}

    {/* Central Black Moon Eclipse Seal */}
    <circle cx="220" cy="240" r="46" fill="currentColor" fillOpacity="0.92" />
    <circle cx="236" cy="232" r="35" fill="#9A712D" fillOpacity="0.16" />
    <path
      d="M235 202C216.8 206.5 204 222.8 204 242C204 259.6 214.8 274.7 230.2 281.2C207.8 279.2 190 260.4 190 237.5C190 214.9 207.4 196.2 229.6 194C231.9 196.3 233.7 199 235 202Z"
      fill="#D4AF63"
    />
    <circle cx="250" cy="218" r="2.8" fill="#D4AF63" />

    {/* Engraved Folio Bottom Legend */}
    <text
      x="220"
      y="456"
      textAnchor="middle"
      fill="currentColor"
      fillOpacity="0.65"
      fontSize="10"
      letterSpacing="3.5"
      fontFamily="'Plus Jakarta Sans', sans-serif"
    >
      FIVE WORLDS · ORIGIN DEVIL
    </text>
    <text
      x="220"
      y="476"
      textAnchor="middle"
      fill="#9A712D"
      fontSize="11"
      letterSpacing="2"
      fontFamily="'Cormorant Garamond', Georgia, serif"
      fontStyle="italic"
    >
      Folio I — MMXX Chapters
    </text>
  </svg>
);

export const ChapterOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="0" y1="10" x2="72" y2="10" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
    <path d="M90 3L96 10L90 17L84 10L90 3Z" stroke="#9A712D" strokeWidth="1.1" />
    <circle cx="90" cy="10" r="1.8" fill="#9A712D" />
    <line x1="108" y1="10" x2="180" y2="10" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
  </svg>
);

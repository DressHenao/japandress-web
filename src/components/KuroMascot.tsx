import React from 'react';

export const NekoBrandMark: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <path
      d="M7 13L10 4L17 10H27L34 4L37 13V35C37 37.7614 34.7614 40 32 40H12C9.23858 40 7 37.7614 7 35V13Z"
      fill="var(--surface)"
      stroke="var(--ink)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <text
      x="22"
      y="23"
      textAnchor="middle"
      fill="var(--ink)"
      fontSize="11"
      fontWeight="800"
      fontFamily="'Noto Sans JP', sans-serif"
    >
      日本
    </text>
    <text
      x="22"
      y="34"
      textAnchor="middle"
      fill="var(--primary)"
      fontSize="9"
      fontWeight="800"
      fontFamily="'Plus Jakarta Sans', sans-serif"
    >
      NEKO
    </text>
  </svg>
);

export const CoralSquiggle: React.FC = () => (
  <svg width="132" height="12" viewBox="0 0 132 12" fill="none" aria-hidden="true">
    <path
      d="M2 6C6.5 1 11.5 1 16 6C20.5 11 25.5 11 30 6C34.5 1 39.5 1 44 6C48.5 11 53.5 11 58 6C62.5 1 67.5 1 72 6C76.5 11 81.5 11 86 6C90.5 1 95.5 1 100 6C104.5 11 109.5 11 114 6C118.5 1 123.5 1 128 6"
      stroke="#E64833"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const HankoStamp: React.FC<{ text?: string }> = ({ text = '猫日' }) => (
  <div
    className="jp"
    aria-hidden="true"
    style={{
      width: 30,
      height: 30,
      borderRadius: 6,
      border: '2px solid #E64833',
      color: '#E64833',
      display: 'grid',
      placeItems: 'center',
      fontSize: 11,
      fontWeight: 800,
      lineHeight: 1.05,
      letterSpacing: 0,
      opacity: 0.9,
      transform: 'rotate(-4deg)',
      userSelect: 'none'
    }}
  >
    {text}
  </div>
);

export type KuroPose = 'sitting' | 'standing' | 'cheering' | 'walking' | 'sleeping';

const POSE_SRC: Record<KuroPose, string> = {
  sitting: './cats/kuro-sitting.png',
  standing: './cats/kuro-standing.png',
  cheering: './cats/kuro-standing.png',
  walking: './cats/kuro-walking.png',
  sleeping: './cats/kuro-sleeping.png'
};

/**
 * Renders the real transparent PNG Kuro cat mascot extracted from the design sheet.
 */
export const KuroMascot: React.FC<{ pose?: KuroPose; size?: number; className?: string }> = ({
  pose = 'sitting',
  size = 155,
  className = ''
}) => (
  <img
    src={POSE_SRC[pose]}
    alt={`Kuro the black cat (${pose})`}
    className={className}
    style={{
      height: size,
      width: 'auto',
      maxWidth: '100%',
      objectFit: 'contain',
      display: 'block',
      userSelect: 'none',
      pointerEvents: 'none',
      filter: 'drop-shadow(0 4px 6px rgba(28, 31, 36, 0.14))'
    }}
  />
);

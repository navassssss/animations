import React from 'react';

/**
 * Tactile Pearl-Ivory Cotton Cardstock Background
 */
export const PearlCottonPaperBg: React.FC = () => (
  <svg
    viewBox="0 0 360 640"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="cottonPaperGrad" cx="48%" cy="42%" r="72%">
        <stop offset="0%" stopColor="#F2EFEA" />
        <stop offset="68%" stopColor="#E9E5DE" />
        <stop offset="100%" stopColor="#DDD7CE" />
      </radialGradient>
      <filter id="cottonGrain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves="3"
          stitchTiles="stitch"
          result="noise"
        />
        <feColorMatrix
          type="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.04 0"
        />
      </filter>
    </defs>
    <rect width="360" height="640" fill="url(#cottonPaperGrad)" />
    <rect width="360" height="640" filter="url(#cottonGrain)" opacity="0.85" />
  </svg>
);

/**
 * Blind-Debossed Botanical Relief Motif (reusable rose + veined leaves)
 */
const EmbossedBotanicalCluster: React.FC<{
  transform?: string;
  scale?: number;
}> = ({ transform = '', scale = 1 }) => {
  const renderFlower = (cx: number, cy: number, r: number, rot: number) => (
    <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
      {/* 5 sculpted petals with top-left highlight & bottom-right deboss shadow */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          {/* Shadow */}
          <path
            d={`M 1.5,1.5 C ${-r * 0.45},${-r * 0.5} ${-r * 0.35},${-r * 1.1} 1.5,${-r * 1.05} C ${r * 0.45},${-r * 1.1} ${r * 0.52},${-r * 0.5} 1.5,1.5 Z`}
            fill="#27080D"
            opacity="0.72"
          />
          {/* Highlight */}
          <path
            d={`M -1,-1 C ${-r * 0.48},${-r * 0.55} ${-r * 0.38},${-r * 1.12} -1,${-r * 1.08} C ${r * 0.42},${-r * 1.12} ${r * 0.48},${-r * 0.55} -1,-1 Z`}
            fill="#7A3440"
            opacity="0.58"
          />
          {/* Base burgundy petal */}
          <path
            d={`M 0,0 C ${-r * 0.45},${-r * 0.52} ${-r * 0.35},${-r * 1.1} 0,${-r * 1.05} C ${r * 0.42},${-r * 1.1} ${r * 0.48},${-r * 0.52} 0,0 Z`}
            fill="#4F1821"
            stroke="#310B12"
            strokeWidth="0.65"
          />
          {/* Petal vein */}
          <line
            x1="0"
            y1={-r * 0.25}
            x2="0"
            y2={-r * 0.78}
            stroke="#6F2D38"
            strokeWidth="0.6"
            opacity="0.7"
          />
        </g>
      ))}
      {/* Center stamens */}
      <circle cx="0" cy="0" r={r * 0.22} fill="#2E0A10" />
      <circle cx="-0.6" cy="-0.6" r={r * 0.14} fill="#76313C" />
    </g>
  );

  const renderLeaf = (x: number, y: number, len: number, rot: number) => (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      <path
        d={`M 1.2,1.2 Q ${len * 0.45},${-len * 0.36} ${len + 1.2},1.2 Q ${len * 0.45},${len * 0.36} 1.2,1.2 Z`}
        fill="#26080D"
        opacity="0.7"
      />
      <path
        d={`M -0.8,-0.8 Q ${len * 0.45},${-len * 0.38} ${len - 0.8},-0.8 Q ${len * 0.45},${len * 0.34} -0.8,-0.8 Z`}
        fill="#78323D"
        opacity="0.52"
      />
      <path
        d={`M 0,0 Q ${len * 0.45},${-len * 0.36} ${len},0 Q ${len * 0.45},${len * 0.36} 0,0 Z`}
        fill="#4D1720"
        stroke="#2E0A10"
        strokeWidth="0.6"
      />
      <line
        x1="2"
        y1="0"
        x2={len * 0.85}
        y2="0"
        stroke="#6D2A35"
        strokeWidth="0.6"
        opacity="0.75"
      />
    </g>
  );

  return (
    <g transform={`${transform} scale(${scale})`}>
      {/* Sculpted curved branch stems */}
      <path
        d="M 0,180 C 14,132 10,78 24,22 M 12,118 C 36,96 54,84 74,72 M 14,66 C -14,52 -24,38 -36,16"
        fill="none"
        stroke="#28090E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M -1,179 C 13,131 9,77 23,21"
        fill="none"
        stroke="#78323E"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Embossed Leaves */}
      {renderLeaf(10, 146, 26, -32)}
      {renderLeaf(14, 134, 24, -140)}
      {renderLeaf(26, 98, 28, -22)}
      {renderLeaf(46, 86, 24, 18)}
      {renderLeaf(8, 72, 26, -155)}
      {renderLeaf(20, 44, 22, -48)}
      {renderLeaf(22, 24, 20, -85)}

      {/* Embossed Wild Roses */}
      {renderFlower(16, 108, 24, 12)}
      {renderFlower(58, 70, 16, 38)}
      {renderFlower(-4, 34, 19, -20)}
      {renderFlower(28, 12, 13, 24)}
    </g>
  );
};

/**
 * Four Triangular Embossed Burgundy Envelope Flaps
 */
export const EmbossedBurgundyFlap: React.FC<{
  side: 'top' | 'bottom' | 'left' | 'right';
}> = ({ side }) => {
  const uid = `burgundy-${side}`;

  if (side === 'left') {
    return (
      <svg
        viewBox="0 0 210 640"
        className="w-full h-full overflow-visible"
        style={{ filter: 'drop-shadow(3px 0 8px rgba(18, 4, 7, 0.48))' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={uid} x1="0%" y1="0%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#4A161F" />
            <stop offset="65%" stopColor="#591D27" />
            <stop offset="100%" stopColor="#3B0F16" />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            <path d="M 0,0 L 188,292 Q 204,320 188,348 L 0,640 Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${uid}-clip)`}>
          <rect width="210" height="640" fill={`url(#${uid})`} />
          <EmbossedBotanicalCluster transform="translate(22, 32)" scale={1.18} />
          <EmbossedBotanicalCluster transform="translate(30, 270)" scale={1.25} />
          <EmbossedBotanicalCluster transform="translate(24, 468)" scale={1.12} />
        </g>
        <path
          d="M 0,0 L 188,292 Q 204,320 188,348 L 0,640"
          fill="none"
          stroke="#722F3A"
          strokeWidth="1"
          opacity="0.55"
        />
      </svg>
    );
  }

  if (side === 'right') {
    return (
      <svg
        viewBox="0 0 220 640"
        className="w-full h-full overflow-visible"
        style={{ filter: 'drop-shadow(-4px 0 10px rgba(16, 3, 6, 0.56))' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={uid} x1="100%" y1="0%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#45141C" />
            <stop offset="60%" stopColor="#571C25" />
            <stop offset="100%" stopColor="#390E15" />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            <path d="M 220,0 L 34,292 Q 16,320 34,348 L 220,640 Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${uid}-clip)`}>
          <rect width="220" height="640" fill={`url(#${uid})`} />
          <EmbossedBotanicalCluster transform="translate(182, 30) scale(-1, 1)" scale={1.15} />
          <EmbossedBotanicalCluster transform="translate(172, 240) scale(-1, 1)" scale={1.22} />
          <EmbossedBotanicalCluster transform="translate(180, 445) scale(-1, 1)" scale={1.18} />
        </g>
        <path
          d="M 220,0 L 34,292 Q 16,320 34,348 L 220,640"
          fill="none"
          stroke="#75313C"
          strokeWidth="1"
          opacity="0.55"
        />
      </svg>
    );
  }

  if (side === 'top') {
    return (
      <svg
        viewBox="0 0 360 320"
        className="w-full h-full overflow-visible"
        style={{ filter: 'drop-shadow(0 5px 10px rgba(18, 4, 7, 0.5))' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={uid} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#46141C" />
            <stop offset="70%" stopColor="#581D26" />
            <stop offset="100%" stopColor="#3B0F16" />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            <path d="M 0,0 L 360,0 L 194,292 Q 180,312 166,292 Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${uid}-clip)`}>
          <rect width="360" height="320" fill={`url(#${uid})`} />
          <EmbossedBotanicalCluster transform="translate(172, -16) rotate(24)" scale={1.18} />
          <EmbossedBotanicalCluster transform="translate(260, -10) rotate(-32)" scale={1.08} />
        </g>
        <path
          d="M 0,0 L 166,292 Q 180,312 194,292 L 360,0"
          fill="none"
          stroke="#722F3A"
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>
    );
  }

  // bottom
  return (
    <svg
      viewBox="0 0 360 320"
      className="w-full h-full overflow-visible"
      style={{ filter: 'drop-shadow(0 -4px 10px rgba(18, 4, 7, 0.45))' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={uid} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#3B0F16" />
          <stop offset="65%" stopColor="#521A23" />
          <stop offset="100%" stopColor="#370D14" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <path d="M 0,320 L 360,320 L 194,28 Q 180,8 166,28 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-clip)`}>
        <rect width="360" height="320" fill={`url(#${uid})`} />
        <EmbossedBotanicalCluster transform="translate(140, 128) rotate(-18)" scale={1.18} />
        <EmbossedBotanicalCluster transform="translate(248, 148) rotate(36)" scale={1.12} />
      </g>
      <path
        d="M 0,320 L 166,28 Q 180,8 194,28 L 360,320"
        fill="none"
        stroke="#6B2A35"
        strokeWidth="1"
        opacity="0.45"
      />
    </svg>
  );
};

/**
 * Pastel Pink & Gold-Rimmed Monarch Butterfly with Independent Flap Groups
 */
export const PastelMonarchButterfly: React.FC = () => {
  const renderWingHalf = (isRight: boolean) => (
    <g transform={isRight ? 'translate(100, 0) scale(-1, 1) translate(-100, 0)' : ''}>
      {/* Upper Forewing */}
      <path
        d="M 96,74 C 78,44 38,14 14,22 C 2,26 4,48 16,66 C 28,84 62,92 94,84 Z"
        fill="url(#pinkWingGrad)"
        stroke="#422B24"
        strokeWidth="2.4"
      />
      {/* Dark scalloped outer border on forewing */}
      <path
        d="M 14,22 C 2,26 4,48 16,66 C 24,78 44,85 68,86 C 46,82 32,74 22,58 C 12,42 12,28 24,22 Z"
        fill="#3F2A24"
        opacity="0.92"
      />
      {/* Delicate gold pearl dots on forewing tip */}
      {[
        [14, 28],
        [12, 37],
        [14, 46],
        [19, 55],
        [26, 63],
        [24, 24],
        [33, 25],
      ].map(([cx, cy], idx) => (
        <circle key={`fw-${idx}`} cx={cx} cy={cy} r="2.1" fill="#F2D7A4" />
      ))}

      {/* Fine forewing veining */}
      <g fill="none" stroke="#4F362E" strokeWidth="1.05" opacity="0.72">
        <path d="M 94,77 C 68,62 42,44 20,28" />
        <path d="M 94,79 C 66,70 40,56 18,46" />
        <path d="M 94,81 C 68,78 44,72 26,64" />
        <path d="M 74,64 C 58,48 44,34 32,24" />
      </g>

      {/* Lower Hindwing */}
      <path
        d="M 95,84 C 66,88 32,96 28,116 C 25,134 44,148 64,144 C 82,140 94,118 96,94 Z"
        fill="url(#pinkHindGrad)"
        stroke="#422B24"
        strokeWidth="2.2"
      />
      {/* Dark scalloped border & gold pearls on hindwing */}
      <path
        d="M 28,116 C 25,134 44,148 64,144 C 76,141 84,132 88,122 C 78,136 58,142 42,135 C 32,130 30,120 34,108 Z"
        fill="#3F2A24"
        opacity="0.9"
      />
      {[
        [33, 122],
        [38, 132],
        [47, 139],
        [58, 141],
        [69, 137],
      ].map(([cx, cy], idx) => (
        <circle key={`hw-${idx}`} cx={cx} cy={cy} r="2.2" fill="#F0CF92" />
      ))}

      {/* Hindwing veining */}
      <g fill="none" stroke="#4F362E" strokeWidth="0.95" opacity="0.65">
        <path d="M 94,89 C 72,98 48,108 35,120" />
        <path d="M 94,92 C 78,108 62,124 50,136" />
        <path d="M 95,94 C 86,114 76,128 67,136" />
      </g>
    </g>
  );

  return (
    <div className="relative w-[170px] h-[142px] pointer-events-none">
      {/* Cast shadow on cotton paper */}
      <svg
        viewBox="0 0 200 164"
        className="bf-shadow absolute inset-0 w-full h-full overflow-visible"
        style={{
          transform: 'translate(8px, 16px)',
          filter: 'blur(7px)',
          opacity: 0.34,
        }}
        aria-hidden="true"
      >
        <path
          d="M 96,74 C 78,44 38,14 14,22 C 2,26 4,48 16,66 C 28,84 56,90 66,92 C 42,98 28,106 28,118 C 26,136 44,148 64,144 C 80,140 92,124 96,104 L 104,104 C 108,124 120,140 136,144 C 156,148 174,136 172,118 C 172,106 158,98 134,92 C 144,90 172,84 184,66 C 196,48 198,26 186,22 C 162,14 122,44 104,74 Z"
          fill="#2D1E1A"
        />
      </svg>

      {/* Main Butterfly Body & Articulated Wings */}
      <svg
        viewBox="0 0 200 164"
        className="relative z-10 w-full h-full overflow-visible"
        aria-label="Pastel pink and gold butterfly"
      >
        <defs>
          <radialGradient id="pinkWingGrad" cx="68%" cy="62%" r="68%">
            <stop offset="0%" stopColor="#FFFBF9" />
            <stop offset="55%" stopColor="#F5D7DC" />
            <stop offset="100%" stopColor="#E6B6C0" />
          </radialGradient>
          <radialGradient id="pinkHindGrad" cx="60%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFF9F7" />
            <stop offset="60%" stopColor="#F3CFD5" />
            <stop offset="100%" stopColor="#DFACB7" />
          </radialGradient>
        </defs>

        <g className="bf-wing-left" style={{ transformOrigin: '100px 84px' }}>
          {renderWingHalf(false)}
        </g>

        <g className="bf-wing-right" style={{ transformOrigin: '100px 84px' }}>
          {renderWingHalf(true)}
        </g>

        {/* Thorax, Abdomen & Antennae */}
        <g>
          <path
            d="M 97,62 Q 86,44 74,36 M 103,62 Q 114,44 126,36"
            fill="none"
            stroke="#3C2822"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="74" cy="36" r="1.6" fill="#3C2822" />
          <circle cx="126" cy="36" r="1.6" fill="#3C2822" />
          <ellipse cx="100" cy="76" rx="4.2" ry="12" fill="#3C2822" />
          <ellipse cx="100" cy="96" rx="3.2" ry="14" fill="#4A322A" />
          <circle cx="100" cy="64" r="3.6" fill="#2F1E19" />
        </g>
      </svg>
    </div>
  );
};

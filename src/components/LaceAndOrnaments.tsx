import React from 'react';

interface MonogramProps {
  first: string;
  second: string;
  size?: number;
  className?: string;
}

/**
 * Intertwined classic serif monogram (C & R style)
 */
export const IntertwinedMonogram: React.FC<MonogramProps> = ({
  first,
  second,
  size = 64,
  className = '',
}) => {
  const c1 = (first || 'C').trim().charAt(0).toUpperCase();
  const c2 = (second || 'R').trim().charAt(0).toUpperCase();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      aria-label={`${c1}${c2} monogram`}
    >
      <defs>
        <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A6940" />
          <stop offset="50%" stopColor="#6B4D2B" />
          <stop offset="100%" stopColor="#563C1F" />
        </linearGradient>
      </defs>
      {/* Left/outer letter */}
      <text
        data-monogram="first"
        x="48"
        y="78"
        textAnchor="middle"
        fill="url(#goldFoil)"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '74px',
          fontWeight: 500,
          fontStyle: 'italic',
          letterSpacing: '-0.06em',
        }}
      >
        {c1}
      </text>
      {/* Right/interlaced letter */}
      <text
        data-monogram="second"
        x="72"
        y="84"
        textAnchor="middle"
        fill="url(#goldFoil)"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '72px',
          fontWeight: 600,
          letterSpacing: '-0.05em',
        }}
      >
        {c2}
      </text>
    </svg>
  );
};

/**
 * Diamond botanical floral frame around the envelope top monogram
 */
export const DiamondBotanicalMonogram: React.FC<{
  first: string;
  second: string;
}> = ({ first, second }) => {
  const leafAngles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <div className="relative flex items-center justify-center w-[124px] h-[124px]">
      <svg
        viewBox="0 0 160 160"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Outer subtle diamond */}
        <polygon
          points="80,22 138,80 80,138 22,80"
          fill="none"
          stroke="#7A5B36"
          strokeWidth="1.2"
          opacity="0.88"
        />
        <polygon
          points="80,27 133,80 80,133 27,80"
          fill="none"
          stroke="#7A5B36"
          strokeWidth="0.65"
          opacity="0.65"
        />
        {/* Botanical sprigs radiating around the diamond edges */}
        {[
          { x: 52, y: 50, rot: -45 },
          { x: 108, y: 50, rot: 45 },
          { x: 108, y: 110, rot: 135 },
          { x: 52, y: 110, rot: -135 },
        ].map((edge, idx) => (
          <g
            key={idx}
            transform={`translate(${edge.x}, ${edge.y}) rotate(${edge.rot})`}
            fill="#7A5B36"
            opacity="0.82"
          >
            <path d="M-18,0 Q-9,-6 0,-2 Q9,-6 18,0" fill="none" stroke="#7A5B36" strokeWidth="0.9" />
            <ellipse cx="-14" cy="-5" rx="3.2" ry="1.6" transform="rotate(-28 -14 -5)" />
            <ellipse cx="-6" cy="-7" rx="3.5" ry="1.8" transform="rotate(-15 -6 -7)" />
            <ellipse cx="6" cy="-7" rx="3.5" ry="1.8" transform="rotate(15 6 -7)" />
            <ellipse cx="14" cy="-5" rx="3.2" ry="1.6" transform="rotate(28 14 -5)" />
            <circle cx="0" cy="-7" r="2.2" />
            <circle cx="-10" cy="3" r="1.4" />
            <circle cx="10" cy="3" r="1.4" />
          </g>
        ))}
        {/* Corner tiny blossoms */}
        {leafAngles
          .filter((_, i) => i % 2 === 0)
          .map((deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const cx = 80 + Math.cos(rad) * 61;
            const cy = 80 + Math.sin(rad) * 61;
            return (
              <g key={idx} transform={`translate(${cx}, ${cy})`} fill="#7A5B36" opacity="0.8">
                <circle cx="0" cy="0" r="2.4" />
                <circle cx="-3.5" cy="1" r="1.3" />
                <circle cx="3.5" cy="1" r="1.3" />
              </g>
            );
          })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <IntertwinedMonogram first={first} second={second} size={62} />
      </div>
    </div>
  );
};

/**
 * Cream Satin Silk Backdrop & Corner Baby's Breath Sprigs
 */
export const SilkAndBabysBreathBg: React.FC = () => {
  const renderCluster = (cx: number, cy: number, seed: number) => {
    const blossoms = Array.from({ length: 12 }, (_, i) => {
      const angle = (i * 137.5 + seed * 40) * (Math.PI / 180);
      const r = 6 + (i % 4) * 7.5;
      return {
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        size: 3.1 + (i % 3) * 0.9,
      };
    });

    return (
      <g>
        {blossoms.map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y})`}>
            <line
              x1={cx - b.x}
              y1={cy - b.y}
              x2={0}
              y2={0}
              stroke="#97997C"
              strokeWidth="0.65"
              opacity="0.55"
            />
            <circle cx="0" cy="0" r={b.size} fill="#FAF7F0" opacity="0.95" />
            <circle cx="-1.1" cy="-0.9" r={b.size * 0.65} fill="#FFFFFF" opacity="0.9" />
            <circle cx="0.6" cy="0.6" r={b.size * 0.28} fill="#D5C8A8" />
          </g>
        ))}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 360 640"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="silkBase" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EBE2D2" />
          <stop offset="28%" stopColor="#DFD2BE" />
          <stop offset="52%" stopColor="#F5EFE4" />
          <stop offset="76%" stopColor="#D8C9B2" />
          <stop offset="100%" stopColor="#E9DFCE" />
        </linearGradient>
        <radialGradient id="silkHighlight1" cx="25%" cy="22%" r="48%">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="silkFoldShadow" cx="75%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#B8A68C" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#B8A68C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="640" fill="url(#silkBase)" />
      {/* Soft satin drape highlights */}
      <path
        d="M-30,120 Q120,40 240,180 T400,260 L400,420 Q230,310 100,460 T-30,520 Z"
        fill="#F8F3EA"
        opacity="0.38"
      />
      <path
        d="M-40,340 Q140,260 290,410 T420,560 L420,660 L-40,660 Z"
        fill="#C9B79D"
        opacity="0.22"
      />
      <rect width="360" height="640" fill="url(#silkHighlight1)" />
      <rect width="360" height="640" fill="url(#silkFoldShadow)" />

      {/* Top-left Baby's Breath Sprig */}
      <g opacity="0.9">
        <path
          d="M-10,-10 Q30,28 72,38 M14,0 Q34,36 48,72"
          fill="none"
          stroke="#898D6F"
          strokeWidth="1.2"
          opacity="0.65"
        />
        {renderCluster(26, 18, 1)}
        {renderCluster(58, 32, 2)}
        {renderCluster(40, 56, 3)}
        {renderCluster(82, 20, 4)}
      </g>

      {/* Bottom-right Baby's Breath Sprig */}
      <g opacity="0.9">
        <path
          d="M370,650 Q332,608 292,598 M346,640 Q320,602 308,568"
          fill="none"
          stroke="#898D6F"
          strokeWidth="1.2"
          opacity="0.65"
        />
        {renderCluster(338, 616, 5)}
        {renderCluster(308, 602, 6)}
        {renderCluster(324, 578, 7)}
        {renderCluster(284, 622, 8)}
      </g>
    </svg>
  );
};

/**
 * Laser-cut Scalloped Paisley Lace Envelope Gate (Left or Right)
 */
export const LaserCutLaceFlap: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const isRight = side === 'right';
  const uid = `lace-${side}`;

  return (
    <svg
      viewBox="0 0 180 540"
      className="w-full h-full overflow-visible"
      style={{
        transform: isRight ? 'scaleX(-1)' : undefined,
        filter: 'drop-shadow(2px 4px 6px rgba(72, 52, 30, 0.22))',
      }}
      aria-hidden="true"
    >
      <defs>
        {/* Intricate laser-cut cutout mask so you see the envelope behind the lace */}
        <mask id={`${uid}-cutout`}>
          <rect width="180" height="540" fill="black" />
          {/* Curved scalloped outer wing silhouette */}
          <path
            d="M 0,0
               L 34,0
               C 44,44 68,85 96,120
               C 128,162 155,212 162,270
               C 155,328 128,378 96,420
               C 68,455 44,496 34,540
               L 0,540 Z"
            fill="white"
          />
          {/* Scallop edge beads */}
          {Array.from({ length: 24 }, (_, i) => {
            const t = i / 23;
            const y = 14 + t * 512;
            const curveX = 34 + Math.sin(t * Math.PI) * 124;
            return <circle key={i} cx={curveX} cy={y} r="9.5" fill="white" />;
          })}

          {/* Laser-cut perforated holes along the lace */}
          {Array.from({ length: 22 }, (_, i) => {
            const t = i / 21;
            const y = 20 + t * 500;
            const edgeX = 28 + Math.sin(t * Math.PI) * 116;
            return (
              <g key={`p-${i}`}>
                <circle cx={edgeX} cy={y} r="4.2" fill="black" />
                <circle cx={edgeX - 16} cy={y + 6} r="3.4" fill="black" />
                <circle cx={edgeX - 30} cy={y - 4} r="4.6" fill="black" />
              </g>
            );
          })}

          {/* Large radial paisley floral medallions cut out */}
          {[145, 270, 395].map((cy, idx) => {
            const cx = idx === 1 ? 82 : 52;
            return (
              <g key={`med-${idx}`} transform={`translate(${cx}, ${cy})`}>
                <circle cx="0" cy="0" r="8" fill="black" />
                {Array.from({ length: 10 }, (_, k) => {
                  const ang = (k * 36 * Math.PI) / 180;
                  return (
                    <ellipse
                      key={k}
                      cx={Math.cos(ang) * 20}
                      cy={Math.sin(ang) * 20}
                      rx="6.5"
                      ry="3.4"
                      transform={`rotate(${k * 36} ${Math.cos(ang) * 20} ${Math.sin(ang) * 20})`}
                      fill="black"
                    />
                  );
                })}
                {Array.from({ length: 12 }, (_, k) => {
                  const ang = (k * 30 * Math.PI) / 180;
                  return (
                    <circle
                      key={`d-${k}`}
                      cx={Math.cos(ang) * 34}
                      cy={Math.sin(ang) * 34}
                      r="3.2"
                      fill="black"
                    />
                  );
                })}
              </g>
            );
          })}

          {/* Vertical honeycomb lace cutouts along spine */}
          {Array.from({ length: 14 }, (_, i) => (
            <g key={`sp-${i}`} transform={`translate(14, ${24 + i * 36})`}>
              <circle cx="0" cy="0" r="4.5" fill="black" />
              <circle cx="14" cy="14" r="3.5" fill="black" />
            </g>
          ))}
        </mask>

        <linearGradient id={`${uid}-paper`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EFE5D5" />
          <stop offset="70%" stopColor="#F6EFE3" />
          <stop offset="100%" stopColor="#E6D9C3" />
        </linearGradient>
      </defs>

      <rect
        width="180"
        height="540"
        fill={`url(#${uid}-paper)`}
        mask={`url(#${uid}-cutout)`}
      />

      {/* Fine embossed lace thread highlights */}
      <g fill="none" stroke="#DFD0B7" strokeWidth="0.8" opacity="0.9">
        {[145, 270, 395].map((cy, idx) => {
          const cx = idx === 1 ? 82 : 52;
          return (
            <g key={`ring-${idx}`} transform={`translate(${cx}, ${cy})`}>
              <circle cx="0" cy="0" r="12" />
              <circle cx="0" cy="0" r="28" strokeDasharray="3 3" />
              <circle cx="0" cy="0" r="40" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/**
 * Ivory Satin Ribbon Band & Sculpted Bow
 */
export const SatinRibbonAndBow: React.FC = () => {
  return (
    <div className="relative w-full h-[130px] flex items-center justify-center pointer-events-none">
      {/* Horizontal satin strap */}
      <div
        className="ribbon-band absolute left-0 right-0 h-[34px] shadow-[0_3px_8px_rgba(70,50,25,0.22)]"
        style={{
          background:
            'linear-gradient(180deg, #FBF8F1 0%, #EFE6D6 35%, #FCF9F4 62%, #D7C8B0 100%)',
        }}
      />

      {/* Centered Bow Assembly */}
      <svg
        viewBox="0 0 260 150"
        className="ribbon-bow relative z-10 w-[230px] h-[132px] overflow-visible"
        style={{ filter: 'drop-shadow(0 5px 8px rgba(68, 48, 24, 0.28))' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bowLoopL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="50%" stopColor="#EFE5D4" />
            <stop offset="100%" stopColor="#CBBAA0" />
          </linearGradient>
          <linearGradient id="bowLoopR" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="50%" stopColor="#EFE5D4" />
            <stop offset="100%" stopColor="#CBBAA0" />
          </linearGradient>
          <linearGradient id="bowTail" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DED0BA" />
            <stop offset="35%" stopColor="#FAF5EC" />
            <stop offset="100%" stopColor="#E6D9C5" />
          </linearGradient>
        </defs>

        {/* Left & Right Drooping Tails */}
        <path
          d="M 122,74 L 54,132 L 72,138 L 128,84 Z"
          fill="url(#bowTail)"
        />
        <path
          d="M 138,74 L 206,132 L 188,138 L 132,84 Z"
          fill="url(#bowTail)"
        />

        {/* Left Loop (Outer + Inner fold shadow) */}
        <path
          d="M 124,70 C 86,28 24,28 26,64 C 28,96 86,92 124,76 Z"
          fill="url(#bowLoopL)"
        />
        <path
          d="M 116,71 C 88,48 46,48 46,66 C 46,82 88,80 116,74 Z"
          fill="#BDAB90"
          opacity="0.45"
        />

        {/* Right Loop (Outer + Inner fold shadow) */}
        <path
          d="M 136,70 C 174,28 236,28 234,64 C 232,96 174,92 136,76 Z"
          fill="url(#bowLoopR)"
        />
        <path
          d="M 144,71 C 172,48 214,48 214,66 C 214,82 172,80 144,74 Z"
          fill="#BDAB90"
          opacity="0.45"
        />

        {/* Center Pinched Satin Knot */}
        <rect
          x="116"
          y="55"
          width="28"
          height="32"
          rx="8"
          fill="url(#bowLoopL)"
          stroke="#D3C4AC"
          strokeWidth="0.8"
        />
        <path
          d="M 119,65 Q 130,68 141,65 M 119,75 Q 130,72 141,75"
          fill="none"
          stroke="#C2B196"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};

/**
 * Persistent Mughal Ogee Arch Laser-Cut Lace Border (Scenes 2–5)
 */
export const MughalArchLaceFrame: React.FC = () => {
  // Parametric points along the pointed ogee arch rim for delicate rosettes & lace scallops
  const archRimDots = [
    { x: 180, y: 54 },
    { x: 152, y: 74 },
    { x: 208, y: 74 },
    { x: 120, y: 92 },
    { x: 240, y: 92 },
    { x: 84, y: 112 },
    { x: 276, y: 112 },
    { x: 56, y: 142 },
    { x: 304, y: 142 },
    { x: 42, y: 186 },
    { x: 318, y: 186 },
    { x: 42, y: 248 },
    { x: 318, y: 248 },
    { x: 42, y: 318 },
    { x: 318, y: 318 },
    { x: 42, y: 388 },
    { x: 318, y: 388 },
    { x: 44, y: 458 },
    { x: 316, y: 458 },
    { x: 54, y: 518 },
    { x: 306, y: 518 },
    { x: 82, y: 564 },
    { x: 278, y: 564 },
    { x: 126, y: 588 },
    { x: 234, y: 588 },
  ];

  // Outer spandrel filigree rosettes
  const spandrelMedallions = [
    { x: 34, y: 82, r: 16 },
    { x: 326, y: 82, r: 16 },
    { x: 24, y: 152, r: 18 },
    { x: 336, y: 152, r: 18 },
    { x: 22, y: 240, r: 16 },
    { x: 338, y: 240, r: 16 },
    { x: 22, y: 332, r: 16 },
    { x: 338, y: 332, r: 16 },
    { x: 22, y: 426, r: 18 },
    { x: 338, y: 426, r: 18 },
    { x: 36, y: 530, r: 22 },
    { x: 324, y: 530, r: 22 },
    { x: 76, y: 588, r: 18 },
    { x: 284, y: 588, r: 18 },
  ];

  return (
    <svg
      viewBox="0 0 360 640"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        {/* Warm parchment paper grain */}
        <radialGradient id="parchmentGlow" cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor="#F5EFE3" />
          <stop offset="68%" stopColor="#EDE2D0" />
          <stop offset="100%" stopColor="#E1D3BE" />
        </radialGradient>

        {/* Mask separating outer lace margin from inner ogee arch opening */}
        <mask id="mughalLaceCutout">
          <rect width="360" height="640" fill="white" />
          {/* Inner open ogee arch window */}
          <path
            d="M 180,46
               C 162,72 130,86 98,98
               C 62,112 40,148 40,192
               L 40,464
               C 40,518 64,562 114,586
               C 142,600 164,606 180,608
               C 196,606 218,600 246,586
               C 296,562 320,518 320,464
               L 320,192
               C 320,148 298,112 262,98
               C 230,86 198,72 180,46 Z"
            fill="black"
          />
          {/* Perforate delicate lace holes across the outer margin */}
          {spandrelMedallions.map((m, i) => (
            <g key={`cut-${i}`} transform={`translate(${m.x}, ${m.y})`}>
              <circle cx="0" cy="0" r={m.r * 0.28} fill="black" />
              {Array.from({ length: 8 }, (_, k) => {
                const a = (k * 45 * Math.PI) / 180;
                return (
                  <circle
                    key={k}
                    cx={Math.cos(a) * m.r * 0.65}
                    cy={Math.sin(a) * m.r * 0.65}
                    r={m.r * 0.17}
                    fill="black"
                  />
                );
              })}
            </g>
          ))}
          {/* Top-left & Top-right corner geometric lattice perforations */}
          {[
            [18, 18],
            [36, 18],
            [54, 18],
            [72, 18],
            [18, 36],
            [36, 36],
            [54, 36],
            [18, 54],
            [36, 54],
            [18, 72],
            [342, 18],
            [324, 18],
            [306, 18],
            [288, 18],
            [342, 36],
            [324, 36],
            [306, 36],
            [342, 54],
            [324, 54],
            [342, 72],
          ].map(([cx, cy], idx) => (
            <polygon
              key={`tri-${idx}`}
              points={`${cx},${cy - 5} ${cx + 5},${cy} ${cx},${cy + 5} ${cx - 5},${cy}`}
              fill="black"
            />
          ))}
        </mask>
      </defs>

      {/* Base Parchment Surface */}
      <rect width="360" height="640" fill="url(#parchmentGlow)" />

      {/* Drop shadow of raised lace cut-paper layer */}
      <g style={{ filter: 'drop-shadow(0px 2px 4px rgba(82, 58, 32, 0.24))' }}>
        <rect
          width="360"
          height="640"
          fill="#EFE5D5"
          mask="url(#mughalLaceCutout)"
        />
      </g>

      {/* Ornate Inner Scalloped Rim & Fine Gold-Bronze Filigree */}
      <g>
        <path
          d="M 180,46
             C 162,72 130,86 98,98
             C 62,112 40,148 40,192
             L 40,464
             C 40,518 64,562 114,586
             C 142,600 164,606 180,608
             C 196,606 218,600 246,586
             C 296,562 320,518 320,464
             L 320,192
             C 320,148 298,112 262,98
             C 230,86 198,72 180,46 Z"
          fill="none"
          stroke="#C2AE8F"
          strokeWidth="1.1"
        />

        {/* Scalloped lace beading & dainty gold floral rosettes along the arch rim */}
        {archRimDots.map((pt, idx) => (
          <g key={`rim-${idx}`} transform={`translate(${pt.x}, ${pt.y})`}>
            <circle cx="0" cy="0" r="6.5" fill="#F4ECE0" stroke="#C5B090" strokeWidth="0.7" />
            <circle cx="0" cy="0" r="2.1" fill="#8B6B44" opacity="0.72" />
          </g>
        ))}

        {/* Spandrel Lace Ring Detailing */}
        {spandrelMedallions.map((m, i) => (
          <g
            key={`det-${i}`}
            transform={`translate(${m.x}, ${m.y})`}
            fill="none"
            stroke="#CBB89A"
            strokeWidth="0.7"
          >
            <circle cx="0" cy="0" r={m.r} />
            <circle cx="0" cy="0" r={m.r * 0.48} />
          </g>
        ))}

        {/* Top-left & Top-right Corner Geometric Lattice Borders */}
        <path
          d="M 8,8 L 106,8 L 8,106 Z M 352,8 L 254,8 L 352,106 Z"
          fill="none"
          stroke="#BCA686"
          strokeWidth="0.85"
          opacity="0.75"
        />

        {/* Bottom Center Gold Floral Finial */}
        <g transform="translate(180, 610)" fill="#7C5D39" opacity="0.85">
          <path
            d="M -26,8 Q -12,-2 0,-12 Q 12,-2 26,8"
            fill="none"
            stroke="#7C5D39"
            strokeWidth="1"
          />
          <circle cx="0" cy="-13" r="3" />
          <ellipse cx="-10" cy="-4" rx="4" ry="2" transform="rotate(-24 -10 -4)" />
          <ellipse cx="10" cy="-4" rx="4" ry="2" transform="rotate(24 10 -4)" />
          <ellipse cx="-19" cy="4" rx="3.5" ry="1.8" transform="rotate(-12 -19 4)" />
          <ellipse cx="19" cy="4" rx="3.5" ry="1.8" transform="rotate(12 19 4)" />
        </g>
      </g>
    </svg>
  );
};

/**
 * Circular Botanical Laurel Wreath with Heart at Bottom (Scene 2)
 */
export const LaurelWreathSvg: React.FC = () => {
  const leaves = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    const angle = (105 + t * 150) * (Math.PI / 180);
    const rx = 64;
    const ry = 60;
    const x = 90 + Math.cos(angle) * rx;
    const y = 84 + Math.sin(angle) * ry;
    return { x, y, deg: 105 + t * 150 };
  });

  return (
    <svg viewBox="0 0 180 164" className="w-[144px] h-[132px]" aria-hidden="true">
      {/* Left stem */}
      <path
        d="M 86,144 C 38,136 22,94 26,64 C 30,36 52,22 72,20"
        fill="none"
        stroke="#7A5A34"
        strokeWidth="1.2"
      />
      {/* Right stem */}
      <path
        d="M 94,144 C 142,136 158,94 154,64 C 150,36 128,22 108,20"
        fill="none"
        stroke="#7A5A34"
        strokeWidth="1.2"
      />
      {/* Left & Right mirrored leaves */}
      {leaves.map((l, idx) => {
        const mx = 180 - l.x;
        return (
          <g key={idx} fill="#7A5A34" opacity="0.92">
            {/* Left outer leaf */}
            <ellipse
              cx={l.x - 5}
              cy={l.y}
              rx="6.2"
              ry="2.5"
              transform={`rotate(${l.deg - 120} ${l.x - 5} ${l.y})`}
            />
            {/* Left inner leaf */}
            <ellipse
              cx={l.x + 5}
              cy={l.y - 2}
              rx="5.2"
              ry="2.2"
              transform={`rotate(${l.deg - 60} ${l.x + 5} ${l.y - 2})`}
            />
            {/* Right outer leaf */}
            <ellipse
              cx={mx + 5}
              cy={l.y}
              rx="6.2"
              ry="2.5"
              transform={`rotate(${-(l.deg - 120)} ${mx + 5} ${l.y})`}
            />
            {/* Right inner leaf */}
            <ellipse
              cx={mx - 5}
              cy={l.y - 2}
              rx="5.2"
              ry="2.2"
              transform={`rotate(${-(l.deg - 60)} ${mx - 5} ${l.y - 2})`}
            />
          </g>
        );
      })}
      {/* Bottom Center Heart */}
      <path
        d="M 90,151 C 87,147 83,144 83,140.5 C 83,138.2 84.8,136.8 86.8,136.8 C 88.2,136.8 89.4,137.7 90,138.8 C 90.6,137.7 91.8,136.8 93.2,136.8 C 95.2,136.8 97,138.2 97,140.5 C 97,144 93,147 90,151 Z"
        fill="#7A5A34"
      />
    </svg>
  );
};

/**
 * Horizontal Laurel Branch Divider (Scene 2)
 */
export const LaurelDividerSvg: React.FC = () => (
  <svg viewBox="0 0 180 28" className="w-[140px] h-[22px]" aria-hidden="true">
    <path
      d="M 14,14 Q 52,18 86,14 M 166,14 Q 128,18 94,14"
      fill="none"
      stroke="#7A5A34"
      strokeWidth="1.1"
    />
    {[24, 38, 52, 66, 78].map((x, idx) => (
      <g key={idx} fill="#7A5A34" opacity="0.9">
        <ellipse cx={x} cy={11} rx="4.5" ry="1.9" transform={`rotate(-28 ${x} 11)`} />
        <ellipse cx={x + 4} cy={18} rx="4.2" ry="1.8" transform={`rotate(24 ${x + 4} 18)`} />
        <ellipse cx={180 - x} cy={11} rx="4.5" ry="1.9" transform={`rotate(28 ${180 - x} 11)`} />
        <ellipse cx={180 - x - 4} cy={18} rx="4.2" ry="1.8" transform={`rotate(-24 ${180 - x - 4} 18)`} />
      </g>
    ))}
    <circle cx="90" cy="14" r="2.2" fill="#7A5A34" />
  </svg>
);

/**
 * Interlocked Wedding Rings with Diamond (Scene 3)
 */
export const InterlockedRingsSvg: React.FC = () => (
  <svg viewBox="0 0 100 64" className="w-[62px] h-[40px]" aria-hidden="true">
    <g fill="none" stroke="#7A5A34" strokeWidth="2.1">
      <circle cx="37" cy="36" r="16" />
      <circle cx="37" cy="36" r="13.2" strokeWidth="0.8" opacity="0.7" />
      <circle cx="63" cy="36" r="16" />
      <circle cx="63" cy="36" r="13.2" strokeWidth="0.8" opacity="0.7" />
    </g>
    {/* Diamond crown on right ring */}
    <polygon
      points="63,11 69,16 63,21 57,16"
      fill="#F5EFE3"
      stroke="#7A5A34"
      strokeWidth="1.4"
    />
    {/* Tiny sparkle rays */}
    <g stroke="#7A5A34" strokeWidth="1" strokeLinecap="round" opacity="0.85">
      <line x1="63" y1="4" x2="63" y2="8" />
      <line x1="54" y1="8" x2="57" y2="11" />
      <line x1="72" y1="8" x2="69" y2="11" />
    </g>
  </svg>
);

/**
 * Floral Wedding Arch & Seated Couple Illustration (Scene 4 Bottom)
 */
export const CoupleFloralArchSvg: React.FC = () => {
  const archFlowers = Array.from({ length: 24 }, (_, i) => {
    const t = i / 23;
    const angle = Math.PI + t * Math.PI;
    const cx = 140 + Math.cos(angle) * 44;
    const cy = 78 + Math.sin(angle) * 52;
    return { x: cx, y: cy, r: 4.5 + (i % 3) * 1.4 };
  });

  return (
    <svg viewBox="0 0 280 156" className="w-[238px] h-[134px]" aria-hidden="true">
      {/* Left & Right Greenery Pillars */}
      <g fill="#536B42" opacity="0.92">
        <rect x="92" y="76" width="9" height="72" rx="4" />
        <rect x="179" y="76" width="9" height="72" rx="4" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={`fol-${i}`}>
            <ellipse
              cx={94 + (i % 2 === 0 ? -4 : 5)}
              cy={80 + i * 6}
              rx="5"
              ry="2.6"
              transform={`rotate(${i % 2 === 0 ? -30 : 30} ${94} ${80 + i * 6})`}
            />
            <ellipse
              cx={184 + (i % 2 === 0 ? 4 : -5)}
              cy={80 + i * 6}
              rx="5"
              ry="2.6"
              transform={`rotate(${i % 2 === 0 ? 30 : -30} ${184} ${80 + i * 6})`}
            />
          </g>
        ))}
      </g>

      {/* Floral Arch Crown */}
      <g>
        <path
          d="M 96,82 A 44,52 0 0,1 184,82"
          fill="none"
          stroke="#4F663E"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {archFlowers.map((f, idx) => (
          <g key={idx}>
            <circle cx={f.x} cy={f.y} r={f.r} fill={idx % 2 === 0 ? '#FFFFFF' : '#F4EEDF'} />
            <circle cx={f.x} cy={f.y} r={f.r * 0.32} fill="#D2B67B" />
          </g>
        ))}
        {/* Pillar flowers */}
        {[88, 104, 120, 136].map((y, idx) => (
          <g key={`pf-${idx}`}>
            <circle cx={96} cy={y} r="4.2" fill="#FFFDF8" />
            <circle cx={184} cy={y} r="4.2" fill="#FFFDF8" />
          </g>
        ))}
      </g>

      {/* Ground subtle shadow */}
      <ellipse cx="140" cy="147" rx="108" ry="6" fill="#CBB89A" opacity="0.45" />

      {/* Bride (Left, Crimson & Gold Bridal Lehenga & Veil) */}
      <g transform="translate(52, 68)">
        {/* Flowing crimson & gold lehenga skirt */}
        <path
          d="M 28,44 C 14,56 -2,72 -10,79 L 62,79 C 52,68 42,56 36,44 Z"
          fill="#8C1D24"
        />
        <path
          d="M 22,50 C 12,61 4,70 -2,78 L 54,78 C 46,68 38,59 32,50 Z"
          fill="#A82931"
        />
        {/* Gold zari hem border */}
        <path
          d="M -8,76 Q 26,74 60,76"
          fill="none"
          stroke="#DFBE74"
          strokeWidth="2.4"
        />
        {/* Cream embroidered net dupatta / veil */}
        <path
          d="M 33,14 C 22,22 14,44 12,72 C 26,76 42,76 52,72 C 44,54 40,34 38,16 Z"
          fill="#F4EADE"
          opacity="0.92"
        />
        {/* Torso / Choli */}
        <path d="M 29,28 L 38,28 L 41,46 L 26,46 Z" fill="#8C1D24" />
        {/* Head & Hair */}
        <circle cx="34" cy="20" r="6.2" fill="#E3B998" />
        <path d="M 28,19 C 28,13 39,13 39,19 C 37,15 30,15 28,19 Z" fill="#2B1D17" />
        {/* Maang tikka & veil crown */}
        <path
          d="M 27,16 C 32,10 38,12 40,18"
          fill="none"
          stroke="#DFBE74"
          strokeWidth="1.5"
        />
      </g>

      {/* Groom (Right, Ivory Sherwani & Stole) */}
      <g transform="translate(184, 66)">
        {/* Seated legs */}
        <path
          d="M 10,66 L 44,66 L 46,80 L 4,80 Z"
          fill="#F1E8D8"
          stroke="#D7C7AE"
          strokeWidth="0.6"
        />
        {/* Sherwani torso */}
        <path
          d="M 18,30 L 35,30 L 39,68 L 12,68 Z"
          fill="#F8F2E7"
          stroke="#D8C8B0"
          strokeWidth="0.7"
        />
        {/* Gold dupatta / stole */}
        <path
          d="M 20,30 L 14,68 L 20,68 L 25,32 Z"
          fill="#D4B575"
          opacity="0.85"
        />
        {/* Arm resting */}
        <path
          d="M 19,34 L 11,54 L 17,58 L 24,42"
          fill="#EFE5D5"
        />
        {/* Head & Hair & Beard */}
        <circle cx="25" cy="21" r="6.4" fill="#DDAE8C" />
        <path d="M 19,20 C 19,13 31,13 31,20 C 29,16 21,16 19,20 Z" fill="#231712" />
        <path d="M 20,23 Q 24,28 29,24" fill="none" stroke="#231712" strokeWidth="1.8" />
      </g>
    </svg>
  );
};

/**
 * Ornate Rectangular Arabic Calligraphy Frame for Surah Ar-Rum 30:21 (Scene 5)
 */
export const SquareSurahRumCalligraphy: React.FC = () => (
  <div className="flex flex-col items-center justify-center px-4 py-2 border-y border-[#7A5B36]/35">
    <p
      dir="rtl"
      className="font-arabic text-[18px] leading-[1.6] text-[#5C4021] tracking-normal text-center"
      style={{ textShadow: '0 1px 0 rgba(255,255,255,0.4)' }}
    >
      وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
    </p>
  </div>
);

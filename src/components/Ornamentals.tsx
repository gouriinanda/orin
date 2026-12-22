import React from 'react';

/**
 * Reusable ornamental graphic elements inspired by Orin Studio Website Moodboard V1.
 * All graphics strictly use the approved 5-colour palette:
 * Vanilla Custard #EAE2B7 | Sunflower Gold #FCBF49 | Flag Red #D62828
 * Deep Space Blue #003049 | Burnt Orange #D95816
 */

export const SunDisc: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="orinSunGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FCBF49" />
        <stop offset="55%" stopColor="#D95816" />
        <stop offset="100%" stopColor="#D62828" />
      </linearGradient>
    </defs>
    <circle cx="120" cy="120" r="108" fill="url(#orinSunGrad)" />
    <circle cx="120" cy="120" r="96" stroke="#EAE2B7" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 6" />
  </svg>
);

export const CloudSwirl: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#EAE2B7',
}) => (
  <svg viewBox="0 0 180 68" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 50h140c10 0 18-7 18-16s-8-16-18-16c-3 0-6 .7-8.5 2C139 9 128 2 115 2c-15 0-27 10-30 24-4-2-9-3-14-3-14 0-26 9-29 21H18c-3.5 0-6 2.7-6 6Z"
      fill={color}
      stroke="#003049"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M110 24c4-6 12-7 17-3 4 3 4 9 0 12"
      stroke="#D95816"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const MountainWavesHero: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 220"
    preserveAspectRatio="xMidYMax slice"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Distant blue mountain silhouette */}
    <path
      d="M0 190 Q160 110 340 155 T700 120 T1020 140 T1200 95 V220 H0 Z"
      fill="#003049"
    />
    {/* Layered red/orange rolling waves */}
    <path
      d="M0 175 Q180 125 360 170 T760 145 T1200 165 V220 H0 Z"
      fill="#D62828"
    />
    <path
      d="M0 195 Q150 155 300 190 T650 168 T980 185 T1200 160 V220 H0 Z"
      fill="#D95816"
    />
    {/* Decorative concentric wave arcs */}
    <g stroke="#EAE2B7" strokeOpacity="0.45" strokeWidth="1.6" fill="none">
      <circle cx="940" cy="210" r="34" />
      <circle cx="940" cy="210" r="52" />
      <circle cx="940" cy="210" r="70" />
      <circle cx="940" cy="210" r="88" />
      <circle cx="240" cy="220" r="40" />
      <circle cx="240" cy="220" r="60" />
      <circle cx="240" cy="220" r="80" />
    </g>
    {/* Gold crest highlight */}
    <path
      d="M0 206 Q160 182 320 208 T700 194 T1200 204 V220 H0 Z"
      fill="#FCBF49"
    />
  </svg>
);

export const WaveDivider: React.FC<{
  topColor?: string;
  bottomColor?: string;
  className?: string;
}> = ({ topColor = 'transparent', bottomColor = '#003049', className = '' }) => (
  <div className={`w-full overflow-hidden leading-none ${className}`} style={{ backgroundColor: topColor }}>
    <svg
      viewBox="0 0 1200 72"
      preserveAspectRatio="none"
      className="block w-full h-10 md:h-14"
      aria-hidden="true"
    >
      <path
        d="M0 36 C150 72 300 0 450 36 C600 72 750 0 900 36 C1050 72 1150 18 1200 24 L1200 72 L0 72 Z"
        fill={bottomColor}
      />
      <path
        d="M0 36 C150 72 300 0 450 36 C600 72 750 0 900 36 C1050 72 1150 18 1200 24"
        stroke="#FCBF49"
        strokeWidth="2.5"
        fill="none"
        opacity="0.7"
      />
    </svg>
  </div>
);

/**
 * Bold modern organic flowing ribbons hero graphic matching the selected moodboard:
 * Burnt Orange (#D95816), Vanilla Custard (#F5E6C8 / #EAE2B7), Sunflower Gold (#FCBF49),
 * with subtle living wave drift.
 */
export const AnimatedHeroScene: React.FC = () => (
  <svg
    viewBox="0 0 1400 720"
    preserveAspectRatio="xMaxYMax slice"
    fill="none"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    {/* Large flowing Burnt Orange ribbon sweeping from top-right to bottom-center */}
    <path
      className="animate-wave-drift"
      d="M1400 0 V720 H760 C720 620 820 560 910 510 C1000 460 1050 390 1020 290 C990 190 1120 120 1250 110 C1330 104 1370 50 1400 0 Z"
      fill="#D95816"
    />

    {/* Smooth Vanilla Custard inner ribbon */}
    <path
      className="animate-wave-drift"
      style={{ animationDuration: '9.5s', animationDirection: 'reverse' }}
      d="M1400 185 V720 H895 C875 635 955 575 1045 535 C1135 495 1175 430 1145 350 C1115 270 1215 215 1315 205 C1365 200 1385 192 1400 185 Z"
      fill="#F5E6C8"
    />

    {/* Inner Burnt Orange curve */}
    <path
      className="animate-wave-drift"
      style={{ animationDuration: '11s' }}
      d="M1400 330 V720 H1025 C1015 650 1085 605 1165 575 C1245 545 1280 485 1255 425 C1235 375 1310 340 1400 330 Z"
      fill="#D95816"
    />

    {/* Warm Sunflower Gold corner dome */}
    <path
      d="M1400 505 V720 H1145 C1140 645 1195 575 1275 550 C1335 532 1375 520 1400 505 Z"
      fill="#FCBF49"
    />
  </svg>
);

export const CulturalBadge: React.FC<{ label: string; className?: string }> = ({
  label,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border-2 border-[#003049] bg-[#FCBF49] text-[#003049] text-xs font-semibold uppercase tracking-wider ${className}`}
  >
    <span className="w-2 h-2 rounded-full bg-[#D62828]" aria-hidden="true" />
    {label}
  </span>
);

/**
 * Animated SVG overlay bringing wind motion to the hero scene:
 * - Rippling wave lines along the bottom hills
 * - Horizontal drifting swirling clouds
 * - Gently swaying pine leaf tufts & drifting wind wisps
 */
export const HeroWindOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 620"
    preserveAspectRatio="xMaxYMax slice"
    fill="none"
    className="absolute inset-0 w-full h-full pointer-events-none select-none z-[2]"
    aria-hidden="true"
  >
    {/* Horizontal Drifting Swirling Clouds */}
    <g className="animate-cloud-slow" opacity="0.88">
      <path
        d="M520 198c24-2 38-18 52-18 10 0 18 7 20 16 14 0 24 8 24 18s-12 18-28 18H508c-12 0-20-6-20-15 0-8 10-18 32-19Z"
        fill="#F5F0D6"
        stroke="#D95816"
        strokeWidth="1.4"
        strokeOpacity="0.45"
      />
      <path
        d="M555 198c6-5 15-4 18 2 2 5-2 11-8 11"
        stroke="#D95816"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </g>

    <g className="animate-cloud-fast" opacity="0.82">
      <path
        d="M780 148c16-2 28-14 40-14 8 0 14 5 16 12 10 0 18 6 18 14s-10 14-22 14h-60c-9 0-16-5-16-12 0-7 8-13 24-14Z"
        fill="#EAE2B7"
        stroke="#D95816"
        strokeWidth="1.2"
        strokeOpacity="0.4"
      />
    </g>

    {/* Subtle Wind Wisps across sky */}
    <path
      className="animate-wind-streak-1"
      d="M360 260 C440 245 540 272 640 255"
      stroke="#EAE2B7"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      className="animate-wind-streak-2"
      d="M420 340 C510 326 600 352 700 336"
      stroke="#FCBF49"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    {/* Swaying Pine Leaf Accents matching the right bonsai canopy */}
    <g className="animate-pine-sway" opacity="0.65">
      <path
        d="M845 270 Q870 250 895 268 Q872 268 845 270 Z"
        fill="#003049"
      />
      <path
        d="M858 266 L872 256 M866 267 L882 258 M874 268 L890 263"
        stroke="#EAE2B7"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </g>
    <g className="animate-pine-sway-alt" opacity="0.6">
      <path
        d="M930 220 Q960 198 992 218 Q962 218 930 220 Z"
        fill="#003049"
      />
      <path
        d="M945 216 L960 206 M955 217 L972 208 M965 218 L984 212"
        stroke="#EAE2B7"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </g>

    {/* Drifting pine leaves carried by wind */}
    <ellipse className="animate-leaf-1" cx="920" cy="240" rx="5" ry="2" fill="#003049" />
    <ellipse className="animate-leaf-2" cx="990" cy="200" rx="4.5" ry="1.8" fill="#003049" />
    <ellipse className="animate-leaf-3" cx="860" cy="290" rx="4" ry="1.6" fill="#0A4668" />

    {/* Animated Moving Wave Lines along the bottom hills */}
    <g className="animate-wave-drift">
      <path
        className="animate-wave-flow"
        d="M280 595 Q420 535 560 585 T840 565 T1140 545 T1260 560"
        stroke="#EAE2B7"
        strokeWidth="2"
        strokeOpacity="0.65"
        strokeDasharray="18 14"
        fill="none"
      />
      <path
        className="animate-wave-flow"
        style={{ animationDuration: '9s', animationDirection: 'reverse' }}
        d="M240 610 Q380 558 520 600 T820 582 T1120 566 T1260 580"
        stroke="#FCBF49"
        strokeWidth="2"
        strokeOpacity="0.7"
        strokeDasharray="24 16"
        fill="none"
      />
      <path
        className="animate-wave-flow"
        style={{ animationDuration: '11s' }}
        d="M360 578 Q500 520 640 570 T940 548 T1240 528"
        stroke="#EAE2B7"
        strokeWidth="1.5"
        strokeOpacity="0.5"
        strokeDasharray="14 18"
        fill="none"
      />
    </g>
  </svg>
);

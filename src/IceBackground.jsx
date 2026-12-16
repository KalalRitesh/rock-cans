const backCubes = [
  [90, 520, 14, 1.3],
  [900, 480, -16, 1.2],
  [200, 790, -10, 1.5],
  [820, 770, 18, 1.5],
  [40, 760, 28, 1.0],
  [960, 650, -8, 1.0],
  [480, 870, 8, 1.2],
];

const frontCubes = [
  [340, 760, 10, 1.15],
  [670, 770, -14, 1.2],
  [510, 845, 5, 1.0],
];

const bgDrops = [
  [150, 430, 1.2], [240, 360, 1], [820, 380, 1.3], [760, 300, 1],
  [880, 560, 1.2], [130, 640, 1.1], [870, 710, 1.3], [300, 600, 1],
];

const canDrops = [
  [-60, -110, 1.2], [-20, -130, 0.9], [40, -120, 1.4], [68, -70, 1],
  [-72, -20, 1], [-70, 100, 1.5], [10, 115, 1.1], [55, 90, 1.3],
  [-30, 140, 1], [70, 140, 1.2],
];

const bokeh = [
  [800, 120, 36], [920, 260, 22], [650, 90, 16], [120, 260, 20], [560, 200, 26],
];

function IceBackground() {
  return (
    <svg
      className="ice-bg"
      viewBox="0 0 1000 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sceneBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#04181e" />
          <stop offset="0.5" stopColor="#0b4450" />
          <stop offset="1" stopColor="#072e37" />
        </linearGradient>

        <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#8fd3e8" stopOpacity="0.1" />
        </linearGradient>

        <linearGradient id="canBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0a4f59" />
          <stop offset="0.35" stopColor="#1ba3ad" />
          <stop offset="0.6" stopColor="#2cc0c8" />
          <stop offset="1" stopColor="#0a4f59" />
        </linearGradient>

        <radialGradient id="rim" cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#9fb4ba" />
        </radialGradient>

        <radialGradient id="lid" cx="0.45" cy="0.4" r="0.8">
          <stop offset="0" stopColor="#eef5f7" />
          <stop offset="1" stopColor="#b4c6cc" />
        </radialGradient>

        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="60" />
        </filter>

        <filter id="softSmall" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>

        <g id="cube">
          <rect x="-60" y="-60" width="120" height="120" rx="20"
            fill="url(#ice)" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" />
          <rect x="-46" y="-46" width="92" height="92" rx="14"
            fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="2" />
          <path d="M-46 -30 L-12 -50 L24 -42" fill="none"
            stroke="#ffffff" strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
          <circle cx="20" cy="22" r="4" fill="#ffffff" fillOpacity="0.5" />
          <circle cx="-14" cy="30" r="2.5" fill="#ffffff" fillOpacity="0.4" />
          <circle cx="30" cy="-8" r="2" fill="#ffffff" fillOpacity="0.45" />
        </g>

        <g id="drop">
          <circle r="6" fill="#ffffff" fillOpacity="0.12"
            stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="-2" cy="-2" r="1.8" fill="#ffffff" fillOpacity="0.95" />
        </g>
      </defs>

      {/* background */}
      <rect width="1000" height="900" fill="url(#sceneBg)" />

      {/* glow */}
      <ellipse cx="500" cy="560" rx="420" ry="300" fill="#1ba3ad" fillOpacity="0.38" filter="url(#soft)" />
      <ellipse cx="850" cy="120" rx="240" ry="180" fill="#bfeaf5" fillOpacity="0.16" filter="url(#soft)" />

      {/* light rays */}
      <polygon points="600,0 800,0 450,900 220,900" fill="url(#ray)" />
      <polygon points="850,0 950,0 700,900 580,900" fill="url(#ray)" opacity="0.6" />

      {/* bokeh */}
      {bokeh.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" fillOpacity="0.1" filter="url(#softSmall)" />
      ))}

      {/* back ice cubes */}
      {backCubes.map(([x, y, rot, s], i) => (
        <use key={i} href="#cube" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} />
      ))}

      {/* shadow under can */}
      <ellipse cx="500" cy="700" rx="150" ry="22" fill="#000000" fillOpacity="0.4" filter="url(#softSmall)" />

      {/* standing can with ROCK */}
      <g transform="translate(500 520) rotate(-8)">
        <g className="can-float">
          {/* body */}
          <rect x="-95" y="-170" width="190" height="340" rx="24" fill="url(#canBody)" />
          <rect x="-62" y="-150" width="14" height="300" rx="7" fill="#ffffff" fillOpacity="0.28" />

          {/* label band */}
          <rect x="-95" y="-62" width="190" height="124" fill="#ff5a1f" />
          <rect x="-95" y="-62" width="190" height="8" fill="#ffffff" fillOpacity="0.35" />
          <rect x="-95" y="54" width="190" height="8" fill="#000000" fillOpacity="0.15" />
          <text x="0" y="22" textAnchor="middle" fontSize="62" fontWeight="800"
            letterSpacing="4" fill="#ffffff" fontFamily="Bricolage Grotesque, sans-serif">
            ROCK
          </text>

          {/* top rim and lid */}
          <ellipse cx="0" cy="-170" rx="95" ry="26" fill="url(#rim)" stroke="#d6e6ea" strokeWidth="2" />
          <ellipse cx="0" cy="-170" rx="78" ry="18" fill="url(#lid)" stroke="#8aa0a7" strokeWidth="1.5" />
          <rect x="-26" y="-182" width="52" height="22" rx="11" fill="#e3edf0" stroke="#8aa0a7" strokeWidth="1.5" />
          <ellipse cx="-9" cy="-171" rx="9" ry="5" fill="#6f8a91" />

          {/* drops on can */}
          {canDrops.map(([x, y, s], i) => (
            <use key={i} href="#drop" transform={`translate(${x} ${y}) scale(${s})`} />
          ))}
        </g>
      </g>

      {/* drops in the scene */}
      {bgDrops.map(([x, y, s], i) => (
        <use key={i} href="#drop" transform={`translate(${x} ${y}) scale(${s})`} />
      ))}

      {/* front ice cubes */}
      {frontCubes.map(([x, y, rot, s], i) => (
        <use key={i} href="#cube" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} />
      ))}
    </svg>
  );
}

export default IceBackground;
// Shared SVG graphics — simple geometric illustrations
// All hand-built from primitives: circles, lines, arcs, rects

const MarkLogo = ({ size = 38 }) =>
<img
  src="assets/rooting-local-mark.png"
  alt="Rooting Local"
  width={size}
  height={size}
  style={{ width: size, height: size, objectFit: "contain", display: "block" }} />;


// Hero illustration: concentric contour lines forming a watershed/topo
const WatershedTopo = () =>
<svg viewBox="0 0 600 600" width="100%" height="100%" fill="none">
    <defs>
      <radialGradient id="soilGrad" cx="50%" cy="55%" r="55%">
        <stop offset="0%" stopColor="#d9b682" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#b5643c" stopOpacity="0.05" />
      </radialGradient>
    </defs>
    <circle cx="300" cy="320" r="260" fill="url(#soilGrad)" />

    {/* Concentric topo lines */}
    {[250, 220, 190, 160, 130, 100, 70, 45].map((r, i) =>
  <circle
    key={r}
    cx="300" cy="320" r={r}
    stroke="#2d3a2a"
    strokeWidth={i === 0 ? 1.2 : 0.6}
    strokeOpacity={0.55 - i * 0.04}
    fill="none"
    strokeDasharray={i % 2 === 0 ? "none" : "2 4"} />

  )}

    {/* Off-center rings to suggest ridge */}
    {[60, 90, 120].map((r, i) =>
  <circle
    key={"r" + r}
    cx="430" cy="220" r={r}
    stroke="#2d3a2a" strokeWidth="0.6"
    strokeOpacity={0.4 - i * 0.1} fill="none" />

  )}
    {[40, 70, 100].map((r, i) =>
  <circle
    key={"l" + r}
    cx="170" cy="420" r={r}
    stroke="#2d3a2a" strokeWidth="0.6"
    strokeOpacity={0.4 - i * 0.1} fill="none" />

  )}

    {/* River path */}
    <path
    d="M 80 120 Q 220 160 280 280 T 380 440 Q 420 500 540 540"
    stroke="#5a6a6e" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.75" />
  
    <path
    d="M 80 120 Q 220 160 280 280 T 380 440 Q 420 500 540 540"
    stroke="#5a6a6e" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.4"
    strokeDasharray="1 6" />
  
    {/* Tributaries */}
    <path d="M 180 200 Q 220 220 260 280" stroke="#5a6a6e" strokeWidth="1.2" fill="none" opacity="0.5" />
    <path d="M 360 180 Q 320 220 300 280" stroke="#5a6a6e" strokeWidth="1.2" fill="none" opacity="0.5" />
    <path d="M 320 360 Q 340 400 380 440" stroke="#5a6a6e" strokeWidth="1" fill="none" opacity="0.5" />

    {/* Compass ticks */}
    {[0, 90, 180, 270].map((deg) => {
    const r1 = 282,r2 = 296;
    const rad = (deg - 90) * Math.PI / 180;
    return (
      <line
        key={deg}
        x1={300 + Math.cos(rad) * r1}
        y1={320 + Math.sin(rad) * r1}
        x2={300 + Math.cos(rad) * r2}
        y2={320 + Math.sin(rad) * r2}
        stroke="#2d3a2a" strokeWidth="1.2" />);


  })}

    {/* Labels */}
    <text x="300" y="54" fontFamily="var(--f-mono)" fontSize="10" fill="#8a4a2a" letterSpacing="3" textAnchor="middle">N · HEADWATERS</text>
    <text x="554" y="325" fontFamily="var(--f-mono)" fontSize="10" fill="#8a4a2a" letterSpacing="3" textAnchor="start">RIDGE</text>
    <text x="300" y="600" fontFamily="var(--f-mono)" fontSize="10" fill="#8a4a2a" letterSpacing="3" textAnchor="middle">CONFLUENCE</text>
    <text x="46" y="325" fontFamily="var(--f-mono)" fontSize="10" fill="#8a4a2a" letterSpacing="3" textAnchor="end">SOIL</text>

    {/* Center marker */}
    <circle cx="300" cy="320" r="4" fill="#b5643c" />
    <circle cx="300" cy="320" r="10" stroke="#b5643c" strokeWidth="1" fill="none" />
  </svg>;


// Soil cross-section illustration
const SoilStrata = ({ height = 260 }) =>
<svg viewBox="0 0 600 260" width="100%" height={height} preserveAspectRatio="none">
    {/* Sky/grass */}
    <rect x="0" y="0" width="600" height="50" fill="#b3bfa5" opacity="0.4" />
    {/* Grass blades */}
    {Array.from({ length: 40 }).map((_, i) =>
  <line key={i}
  x1={i * 15 + 4} y1="50" x2={i * 15 + 4 + (i % 3 - 1) * 2} y2={42 - i % 4 * 2}
  stroke="#2d3a2a" strokeWidth="0.8" opacity="0.5" />

  )}
    {/* Topsoil */}
    <rect x="0" y="50" width="600" height="60" fill="#3e2f23" opacity="0.85" />
    {/* Subsoil */}
    <rect x="0" y="110" width="600" height="70" fill="#8a4a2a" opacity="0.6" />
    {/* Bedrock */}
    <rect x="0" y="180" width="600" height="80" fill="#5a6a6e" opacity="0.55" />

    {/* Roots penetrating */}
    {[80, 180, 300, 420, 520].map((x, i) =>
  <g key={x}>
        <path d={`M ${x} 50 Q ${x + 5} 100 ${x - 10} 160 T ${x + 8} 220`} stroke="#d9b682" strokeWidth="1.2" fill="none" opacity="0.8" />
        <path d={`M ${x} 70 Q ${x - 12} 90 ${x - 20} 120`} stroke="#d9b682" strokeWidth="0.7" fill="none" opacity="0.6" />
        <path d={`M ${x} 90 Q ${x + 15} 120 ${x + 22} 150`} stroke="#d9b682" strokeWidth="0.7" fill="none" opacity="0.6" />
      </g>
  )}

    {/* Water droplets being held */}
    {[[140, 130], [260, 150], [380, 140], [500, 160]].map(([x, y]) =>
  <circle key={`${x}${y}`} cx={x} cy={y} r="2.5" fill="#5a6a6e" opacity="0.7" />
  )}

    {/* Labels */}
    <text x="12" y="22" fontFamily="var(--f-mono)" fontSize="9" fill="#2d3a2a" letterSpacing="2">COVER</text>
    <text x="12" y="78" fontFamily="var(--f-mono)" fontSize="9" fill="#faf6ee" letterSpacing="2">TOPSOIL · CARBON</text>
    <text x="12" y="148" fontFamily="var(--f-mono)" fontSize="9" fill="#faf6ee" letterSpacing="2">SUBSOIL · ROOTS</text>
    <text x="12" y="220" fontFamily="var(--f-mono)" fontSize="9" fill="#faf6ee" letterSpacing="2">AQUIFER · BEDROCK</text>
  </svg>;


// Capital stack diagram
const CapitalDiagram = () =>
<svg viewBox="0 0 500 360" width="100%" height="100%">
    {/* Three stacked horizontal containers */}
    <g>
      <rect x="40" y="30" width="420" height="80" rx="4" fill="#d9b682" opacity="0.4" stroke="#2d3a2a" strokeWidth="1" />
      <text x="60" y="58" fontFamily="var(--f-mono)" fontSize="10" letterSpacing="2" fill="#8a4a2a">GRANT FUND</text>
      <text x="60" y="85" fontFamily="var(--f-display)" fontSize="22" fill="#2d3a2a" fontStyle="italic">Local % for Kids</text>
      <line x1="60" y1="100" x2="200" y2="100" stroke="#b5643c" strokeWidth="1" />
    </g>
    <g>
      <rect x="40" y="130" width="420" height="80" rx="4" fill="#8a9a7b" opacity="0.4" stroke="#2d3a2a" strokeWidth="1" />
      <text x="60" y="158" fontFamily="var(--f-mono)" fontSize="10" letterSpacing="2" fill="#8a4a2a">LENDING</text>
      <text x="60" y="185" fontFamily="var(--f-display)" fontSize="22" fill="#2d3a2a" fontStyle="italic">0% Revolving Loan</text>
      <line x1="60" y1="200" x2="200" y2="200" stroke="#b5643c" strokeWidth="1" />
    </g>
    <g>
      <rect x="40" y="230" width="420" height="80" rx="4" fill="#b5643c" opacity="0.3" stroke="#2d3a2a" strokeWidth="1" />
      <text x="60" y="258" fontFamily="var(--f-mono)" fontSize="10" letterSpacing="2" fill="#8a4a2a">RESTORATION</text>
      <text x="60" y="285" fontFamily="var(--f-display)" fontSize="22" fill="#2d3a2a" fontStyle="italic">Regeneration Grants</text>
      <line x1="60" y1="300" x2="200" y2="300" stroke="#b5643c" strokeWidth="1" />
    </g>
  </svg>;


// Process flow - relationships to BFF
const ProcessFlow = () =>
<svg viewBox="0 0 1000 240" width="100%" height="auto">
    {/* Horizontal line */}
    <line x1="60" y1="120" x2="940" y2="120" stroke="#2d3a2a" strokeWidth="1" />

    {[
  { x: 100, label: "RELATIONSHIPS", color: "#8a9a7b" },
  { x: 280, label: "HOLISTIC CONTEXT", color: "#d9b682" },
  { x: 460, label: "CAPITAL STRUCTURES", color: "#b5643c" },
  { x: 640, label: "COMMUNITY OUTCOMES", color: "#d9b682" },
  { x: 820, label: "BFF", color: "#8a9a7b" }].
  map((n, i) =>
  <g key={n.label}>
        <circle cx={n.x} cy="120" r="18" fill={n.color} stroke="#2d3a2a" strokeWidth="1.2" />
        <text x={n.x} y="124" fontFamily="var(--f-display)" fontSize="16" fill="#2d3a2a" textAnchor="middle" fontStyle="italic">{i + 1}</text>
        <text x={n.x} y="82" fontFamily="var(--f-mono)" fontSize="10" letterSpacing="2" fill="#8a4a2a" textAnchor="middle">{n.label}</text>
      </g>
  )}
    {/* Dashed base */}
    <line x1="60" y1="170" x2="940" y2="170" stroke="#2d3a2a" strokeDasharray="2 4" strokeWidth="0.5" opacity="0.6" />
    <text x="60" y="190" fontFamily="var(--f-mono)" fontSize="9" letterSpacing="2" fill="#8a4a2a">YEAR 0</text>
    <text x="940" y="190" fontFamily="var(--f-mono)" fontSize="9" letterSpacing="2" fill="#8a4a2a" textAnchor="end">YEAR 3+</text>
  </svg>;


// Colorado tour map - simplified
const ColoradoMap = () =>
<svg viewBox="0 0 560 400" width="100%" height="auto">
    {/* Colorado rectangular outline */}
    <rect x="40" y="40" width="480" height="320" fill="#f4ede0" stroke="#2d3a2a" strokeWidth="1.2" />

    {/* Continental divide - rough mountain line */}
    <path d="M 180 40 Q 200 120 220 180 T 260 280 Q 240 340 250 360"
  stroke="#8a4a2a" strokeWidth="1.5" fill="none" strokeDasharray="4 3" opacity="0.6" />

    {/* Major rivers */}
    {/* Colorado river - west */}
    <path d="M 40 180 Q 80 170 120 160 Q 160 155 180 200 Q 150 250 100 280" stroke="#5a6a6e" strokeWidth="1.4" fill="none" opacity="0.7" />
    {/* South Platte - NE */}
    <path d="M 220 120 Q 280 110 340 100 Q 420 90 520 80" stroke="#5a6a6e" strokeWidth="1.4" fill="none" opacity="0.7" />
    {/* Arkansas - mid */}
    <path d="M 240 220 Q 320 220 400 230 Q 480 240 520 260" stroke="#5a6a6e" strokeWidth="1.4" fill="none" opacity="0.7" />
    {/* Rio Grande - south */}
    <path d="M 220 300 Q 200 330 180 360" stroke="#5a6a6e" strokeWidth="1.4" fill="none" opacity="0.7" />

    {/* Tour stops */}
    {[
  { x: 130, y: 320, label: "Durango" },
  { x: 180, y: 280, label: "San Juans" },
  { x: 100, y: 200, label: "Western Slope" },
  { x: 340, y: 140, label: "Front Range" },
  { x: 380, y: 240, label: "Pueblo" },
  { x: 220, y: 320, label: "San Luis Valley" }].
  map((s) =>
  <g key={s.label}>
        <circle cx={s.x} cy={s.y} r="5" fill="#b5643c" stroke="#faf6ee" strokeWidth="1.5" />
        <circle cx={s.x} cy={s.y} r="10" fill="none" stroke="#b5643c" strokeWidth="0.8" opacity="0.4" />
        <text x={s.x + 12} y={s.y + 4} fontFamily="var(--f-body)" fontSize="11" fill="#2d3a2a">{s.label}</text>
      </g>
  )}

    {/* Watershed labels */}
    <text x="70" y="62" fontFamily="var(--f-mono)" fontSize="9" letterSpacing="2" fill="#8a4a2a">COLORADO R.</text>
    <text x="410" y="62" fontFamily="var(--f-mono)" fontSize="9" letterSpacing="2" fill="#8a4a2a">SOUTH PLATTE</text>
    <text x="380" y="275" fontFamily="var(--f-mono)" fontSize="9" letterSpacing="2" fill="#8a4a2a">ARKANSAS</text>
    <text x="70" y="352" fontFamily="var(--f-mono)" fontSize="9" letterSpacing="2" fill="#8a4a2a">RIO GRANDE</text>

    {/* Title */}
    <text x="40" y="30" fontFamily="var(--f-mono)" fontSize="10" letterSpacing="3" fill="#8a4a2a">COLORADO · ~920 MILES · 4 WATERSHEDS</text>

    {/* Compass */}
    <g transform="translate(500, 360)">
      <circle r="14" fill="none" stroke="#2d3a2a" strokeWidth="0.8" />
      <line x1="0" y1="-12" x2="0" y2="12" stroke="#2d3a2a" strokeWidth="0.8" />
      <line x1="-12" y1="0" x2="12" y2="0" stroke="#2d3a2a" strokeWidth="0.8" />
      <text y="-16" fontFamily="var(--f-mono)" fontSize="8" textAnchor="middle" fill="#2d3a2a">N</text>
    </g>
  </svg>;


// Ripple rings for "ripple effects"
const RippleGraphic = () =>
<svg viewBox="0 0 400 400" width="100%" height="100%">
    <defs>
      <radialGradient id="ripGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#d9b682" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#d9b682" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="200" cy="200" r="180" fill="url(#ripGrad)" />
    {[30, 60, 95, 130, 165].map((r, i) =>
  <circle key={r} cx="200" cy="200" r={r}
  fill="none" stroke="#b5643c"
  strokeWidth={i === 0 ? 1.5 : 0.8}
  opacity={0.9 - i * 0.15} />
  )}
    <circle cx="200" cy="200" r="6" fill="#b5643c" />
    <text x="200" y="204" fontFamily="var(--f-mono)" fontSize="8" fill="#faf6ee" textAnchor="middle">•</text>
  </svg>;


// Framework diagram - two pillars under a shared arch
const FrameworkDiagram = () =>
<svg viewBox="0 0 500 260" width="100%" height="auto">
    {/* Arch */}
    <path d="M 60 220 Q 60 60 250 60 Q 440 60 440 220" stroke="#2d3a2a" strokeWidth="1.2" fill="none" />
    {/* Keystone */}
    <rect x="210" y="48" width="80" height="30" fill="#b5643c" stroke="#2d3a2a" strokeWidth="1" />
    <text x="250" y="68" fontFamily="var(--f-mono)" fontSize="9" fill="#faf6ee" textAnchor="middle" letterSpacing="1" fontWeight="700" style={{ fill: "rgb(15, 15, 15)", fontWeight: 700 }}>HOLISTIC</text>

    {/* Left pillar - Bioregion */}
    <rect x="50" y="140" width="80" height="100" fill="#8a9a7b" opacity="0.5" stroke="#2d3a2a" strokeWidth="1" />
    <text x="90" y="180" fontFamily="var(--f-display)" fontSize="16" fill="#2d3a2a" textAnchor="middle" fontStyle="italic">Bio-</text>
    <text x="90" y="200" fontFamily="var(--f-display)" fontSize="16" fill="#2d3a2a" textAnchor="middle" fontStyle="italic">region</text>

    {/* Right pillar - Holistic Management */}
    <rect x="370" y="140" width="80" height="100" fill="#d9b682" opacity="0.5" stroke="#2d3a2a" strokeWidth="1" />
    <text x="410" y="180" fontFamily="var(--f-display)" fontSize="16" fill="#2d3a2a" textAnchor="middle" fontStyle="italic">Holistic</text>
    <text x="410" y="200" fontFamily="var(--f-display)" fontSize="16" fill="#2d3a2a" textAnchor="middle" fontStyle="italic">Mgmt.</text>

    {/* Ground */}
    <line x1="20" y1="240" x2="480" y2="240" stroke="#2d3a2a" strokeWidth="1.4" />
    <line x1="20" y1="246" x2="480" y2="246" stroke="#2d3a2a" strokeWidth="0.5" strokeDasharray="2 3" />
  </svg>;


// Avatar "fingerprint" — unique generated rings for each bio
const AvatarRings = ({ seed = 1 }) => {
  const rand = (n) => {
    const x = Math.sin(seed * 9301 + n * 49297) * 233280;
    return x - Math.floor(x);
  };
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%">
      {[10, 20, 30, 40, 50].map((r, i) => {
        const dash = rand(i) > 0.5 ? `${2 + rand(i + 3) * 3} ${2 + rand(i + 7) * 4}` : "none";
        return (
          <circle key={r} cx="60" cy="60" r={r}
          fill="none" stroke="#2d3a2a"
          strokeWidth={rand(i + 1) > 0.7 ? 1.2 : 0.6}
          opacity={0.3 + rand(i + 2) * 0.3}
          strokeDasharray={dash} />);


      })}
    </svg>);

};

// Tour illustration - road/path through land
const TourPath = () =>
<svg viewBox="0 0 600 400" width="100%" height="auto">
    {/* Sky */}
    <rect x="0" y="0" width="600" height="180" fill="#ede3d1" />
    {/* Sun */}
    <circle cx="470" cy="70" r="26" fill="#d9b682" opacity="0.7" />
    {/* Distant mountains */}
    <path d="M 0 180 L 80 100 L 160 160 L 240 80 L 320 140 L 420 90 L 500 150 L 600 110 L 600 180 Z" fill="#8a9a7b" opacity="0.55" />
    <path d="M 0 180 L 60 130 L 140 170 L 220 120 L 320 170 L 400 130 L 500 175 L 600 140 L 600 180 Z" fill="#5a6a6e" opacity="0.5" />

    {/* Ground */}
    <rect x="0" y="180" width="600" height="220" fill="#b5643c" opacity="0.2" />

    {/* Road/path snaking */}
    <path d="M 300 400 Q 320 340 280 290 Q 240 250 300 210 Q 360 180 340 150 Q 320 120 350 90"
  stroke="#3e2f23" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M 300 400 Q 320 340 280 290 Q 240 250 300 210 Q 360 180 340 150 Q 320 120 350 90"
  stroke="#d9b682" strokeWidth="1" fill="none" strokeDasharray="5 8" />

    {/* Tour stop markers */}
    {[[320, 340], [280, 290], [300, 210], [340, 150], [350, 90]].map(([x, y], i) =>
  <g key={i}>
        <circle cx={x} cy={y} r="6" fill="#b5643c" stroke="#faf6ee" strokeWidth="2" />
      </g>
  )}

    {/* Grass tufts */}
    {Array.from({ length: 30 }).map((_, i) =>
  <g key={i}>
        <line x1={20 + i * 20} y1="380" x2={20 + i * 20 + (i % 2 - 0.5) * 3} y2="370" stroke="#2d3a2a" strokeWidth="0.8" opacity="0.5" />
        <line x1={20 + i * 20 + 3} y1="380" x2={20 + i * 20 + 1} y2="372" stroke="#2d3a2a" strokeWidth="0.8" opacity="0.5" />
      </g>
  )}
  </svg>;


// Nested systems of food & land stewardship — concentric rings
const NestedSystems = () => {
  const cx = 240,cy = 232;
  return (
    <svg viewBox="0 0 480 500" width="100%" height="100%" role="img" aria-label="Nested systems of food and land stewardship" style={{ width: "100%", height: "auto", display: "block" }}>
      <defs>
        <radialGradient id="nsCore" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#9cc269" />
          <stop offset="100%" stopColor="#6f9f48" />
        </radialGradient>
        <path id="ns-arc-1" fill="none" d={`M ${cx - 186} ${cy} A 186 186 0 0 1 ${cx + 186} ${cy}`} />
        <path id="ns-arc-2" fill="none" d={`M ${cx - 141} ${cy} A 141 141 0 0 1 ${cx + 141} ${cy}`} />
        <path id="ns-arc-3" fill="none" d={`M ${cx - 98} ${cy} A 98 98 0 0 1 ${cx + 98} ${cy}`} />
        <path id="ns-arc-4" fill="none" d={`M ${cx - 58} ${cy} A 58 58 0 0 1 ${cx + 58} ${cy}`} />
      </defs>

      {/* Rings, outer to inner */}
      <circle cx={cx} cy={cy} r="212" fill="#2f5544" />
      <circle cx={cx} cy={cy} r="167" fill="#b5643c" />
      <circle cx={cx} cy={cy} r="122" fill="#5c6f8a" />
      <circle cx={cx} cy={cy} r="80" fill="#3a6b41" />
      <circle cx={cx} cy={cy} r="42" fill="url(#nsCore)" />

      {/* Subtle separating strokes */}
      <circle cx={cx} cy={cy} r="212" fill="none" stroke="#f4ede0" strokeWidth="1.5" opacity="0.25" />
      <circle cx={cx} cy={cy} r="167" fill="none" stroke="#f4ede0" strokeWidth="1.5" opacity="0.25" />
      <circle cx={cx} cy={cy} r="122" fill="none" stroke="#f4ede0" strokeWidth="1.5" opacity="0.25" />
      <circle cx={cx} cy={cy} r="80" fill="none" stroke="#f4ede0" strokeWidth="1.5" opacity="0.25" />

      {/* Labels — arced to follow each ring */}
      <text fill="#f4ede0" fontFamily="var(--f-body)" fontSize="16" fontWeight="500" letterSpacing="0.04em">
        <textPath href="#ns-arc-1" startOffset="50%" textAnchor="middle">Bioregion / Watershed</textPath>
      </text>
      <text fill="#fbf3e6" fontFamily="var(--f-body)" fontSize="15" fontWeight="500" letterSpacing="0.03em">
        <textPath href="#ns-arc-2" startOffset="50%" textAnchor="middle">Community Stewardship Hubs</textPath>
      </text>
      <text fill="#f4ede0" fontFamily="var(--f-body)" fontSize="14.5" fontWeight="500" letterSpacing="0.03em">
        <textPath href="#ns-arc-3" startOffset="50%" textAnchor="middle">Food Hubs</textPath>
      </text>
      <text fill="#f4ede0" fontFamily="var(--f-body)" fontSize="13.5" fontWeight="500" letterSpacing="0.02em">
        <textPath href="#ns-arc-4" startOffset="50%" textAnchor="middle">Land Stewards</textPath>
      </text>
      <text x={cx} y={cy - 4} textAnchor="middle" fill="#1f3a1c" fontFamily="var(--f-body)" fontSize="14" fontWeight="600" letterSpacing="0.02em">Soil</text>

      {/* Seed / sprout glyph in core */}
      <g transform={`translate(${cx}, ${cy + 14})`} stroke="#1f3a1c" strokeWidth="1.6" fill="none" strokeLinecap="round">
        <path d="M 0 6 V -3" />
        <path d="M 0 0 Q -7 -2 -9 -8 Q -2 -8 0 -2" fill="#1f3a1c" stroke="none" />
        <path d="M 0 0 Q 7 -2 9 -8 Q 2 -8 0 -2" fill="#1f3a1c" stroke="none" />
      </g>

      {/* Caption */}
      <text x={cx} y="486" textAnchor="middle" fill="#8a7a63" fontFamily="var(--f-mono)" fontSize="11" letterSpacing="0.12em">NESTED SYSTEMS OF FOOD &amp; LAND STEWARDSHIP</text>
    </svg>);

};

Object.assign(window, {
  MarkLogo, WatershedTopo, SoilStrata, CapitalDiagram,
  ProcessFlow, ColoradoMap, RippleGraphic, FrameworkDiagram,
  AvatarRings, TourPath, NestedSystems
});
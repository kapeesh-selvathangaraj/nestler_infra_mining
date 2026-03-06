/* Port / shipping scene */
const PortSVG = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 700 340" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="psky" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0f172a"/>
        <stop offset="100%" stopColor="#1e3a5f"/>
      </linearGradient>
      <linearGradient id="psea" x1="0" y1="200" x2="0" y2="340" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0369a1"/>
        <stop offset="100%" stopColor="#082f49"/>
      </linearGradient>
      <linearGradient id="pship" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1e40af"/>
        <stop offset="100%" stopColor="#1e3a5f"/>
      </linearGradient>
    </defs>
    {/* Night sky */}
    <rect width="700" height="200" fill="url(#psky)"/>
    {/* Stars */}
    {[[30,20],[80,12],[140,30],[220,8],[310,22],[420,15],[500,28],[580,10],[650,35]].map(([x,y],i)=>(
      <circle key={i} cx={x} cy={y} r={i%3===0?1.5:1} fill="white" opacity=".7"/>
    ))}
    {/* Moon */}
    <circle cx="620" cy="45" r="22" fill="#fef9c3" opacity=".9"/>
    <circle cx="630" cy="40" r="16" fill="#1e3a5f" opacity=".7"/>
    {/* Sea */}
    <rect y="200" width="700" height="140" fill="url(#psea)"/>
    {/* Horizon glow */}
    <ellipse cx="350" cy="200" rx="320" ry="18" fill="#0ea5e9" opacity=".15"/>
    {/* Port crane left */}
    <g opacity=".9">
      <rect x="30" y="40" width="8" height="220" fill="#475569"/>
      <rect x="10" y="40" width="110" height="8" fill="#475569"/>
      <line x1="10" y1="40" x2="38" y2="260" stroke="#64748b" strokeWidth="2"/>
      <line x1="120" y1="40" x2="38" y2="260" stroke="#64748b" strokeWidth="2"/>
      <rect x="50" y="48" width="6" height="60" fill="#94a3b8"/>
      {/* Lights */}
      <circle cx="34" cy="42" r="3" fill="#fbbf24" opacity=".8"/>
      <circle cx="118" cy="42" r="3" fill="#fbbf24" opacity=".8"/>
    </g>
    {/* Large cargo ship */}
    <g transform="translate(80,140)">
      {/* Hull */}
      <path d="M 0 72 L 430 72 L 405 105 L 25 105 Z" fill="#1e3a5f"/>
      <path d="M 0 72 L 430 72 L 420 82 L 10 82 Z" fill="#1d4ed8" opacity=".6"/>
      {/* Deck */}
      <rect x="12" y="36" width="406" height="38" fill="#1e40af"/>
      {/* Stacked containers row 1 */}
      {["#dc2626","#16a34a","#ca8a04","#1d4ed8","#7c3aed","#0f766e"].map((col,i)=>(
        <rect key={i} x={22+i*68} y={14} width={60} height={24} rx="1.5" fill={col} opacity=".92"/>
      ))}
      {/* Row 2 */}
      {["#b91c1c","#15803d","#a16207","#1e40af","#6d28d9","#0e7490"].map((col,i)=>(
        <rect key={i} x={22+i*68} y={38} width={60} height={20} rx="1.5" fill={col} opacity=".8"/>
      ))}
      {/* Superstructure */}
      <rect x="330" y="-10" width="70" height="48" rx="2" fill="#1e293b"/>
      <rect x="338" y="-4" width="22" height="14" rx="1" fill="#7dd3fc" opacity=".5"/>
      <rect x="338" y="14" width="22" height="14" rx="1" fill="#fbbf24" opacity=".3"/>
      {/* Funnel */}
      <rect x="360" y="-26" width="24" height="20" rx="3" fill="#374151"/>
      <ellipse cx="372" cy="-28" rx="14" ry="5" fill="#4b5563"/>
      {/* Nav lights */}
      <circle cx="14" cy="72" r="3" fill="#ef4444" opacity=".9"/>
      <circle cx="418" cy="72" r="3" fill="#22c55e" opacity=".9"/>
    </g>
    {/* Tugboat right */}
    <g transform="translate(560,200)">
      <path d="M 0 30 L 110 30 L 98 50 L 12 50 Z" fill="#92400e"/>
      <rect x="12" y="12" width="62" height="20" rx="2" fill="#b45309"/>
      <rect x="18" y="3" width="30" height="14" rx="2" fill="#78350f"/>
      <rect x="22" y="6" width="12" height="8" rx="1" fill="#7dd3fc" opacity=".55"/>
      <circle cx="22" cy="53" r="6" fill="#1c1917"/>
      <circle cx="88" cy="53" r="6" fill="#1c1917"/>
    </g>
    {/* Water reflections */}
    {[0,1,2,3].map(i=>(
      <ellipse key={i} cx={150+i*140} cy={225+i*4} rx={45+i*12} ry={4} stroke="#38bdf8" strokeWidth=".8" fill="none" opacity=".25"/>
    ))}
    {/* Ship reflection */}
    <rect x="80" y="245" width="430" height="30" fill="url(#pship)" opacity=".12"/>
    {/* Quay */}
    <rect x="0" y="300" width="700" height="40" fill="#1c1917"/>
    <rect x="0" y="298" width="700" height="5" fill="#292524"/>
    {[40,100,170,240,320,400,480,560,630].map(x=>(
      <rect key={x} x={x} y="286" width="9" height="15" rx="1.5" fill="#44403c"/>
    ))}
    {/* Port crane right */}
    <g transform="translate(580,30)" opacity=".8">
      <rect x="44" y="0" width="8" height="200" fill="#475569"/>
      <rect x="0" y="0" width="96" height="8" fill="#475569"/>
      <line x1="0" y1="0" x2="48" y2="200" stroke="#64748b" strokeWidth="2"/>
      <line x1="96" y1="0" x2="48" y2="200" stroke="#64748b" strokeWidth="2"/>
    </g>
  </svg>
);

export default PortSVG;

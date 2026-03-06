/* Open-pit quarry scene */
const QuarrySVG = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 700 380" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="qsky" x1="0" y1="0" x2="0" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7dd3fc"/>
        <stop offset="100%" stopColor="#fef3c7"/>
      </linearGradient>
      <linearGradient id="qdust" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d6d3d1" stopOpacity="0"/>
        <stop offset="100%" stopColor="#d6d3d1" stopOpacity=".3"/>
      </linearGradient>
    </defs>
    {/* Sky */}
    <rect width="700" height="380" fill="url(#qsky)"/>
    {/* Sun halo */}
    <circle cx="620" cy="65" r="50" fill="#fef9c3" opacity=".25"/>
    <circle cx="620" cy="65" r="36" fill="#fef08a" opacity=".7"/>
    {/* Clouds */}
    {[[60,38,55,18],[190,22,70,20],[420,50,50,15]].map(([cx,cy,rx,ry],i)=>(
      <g key={i} opacity=".8">
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="white"/>
        <ellipse cx={cx+rx*.4} cy={cy-ry*.5} rx={rx*.55} ry={ry*.85} fill="white"/>
        <ellipse cx={cx-rx*.35} cy={cy+ry*.2} rx={rx*.45} ry={ry*.7} fill="white"/>
      </g>
    ))}
    {/* Quarry terraces */}
    <polygon points="0,140 700,140 700,175 0,175" fill="#a16207"/>
    <polygon points="0,175 700,175 700,215 0,215" fill="#854d0e"/>
    <polygon points="0,215 700,215 700,260 0,260" fill="#713f12"/>
    <polygon points="0,260 700,260 700,310 0,310" fill="#5c3209"/>
    {/* Terrace edge highlights */}
    <line x1="0" y1="175" x2="700" y2="175" stroke="#fbbf24" strokeWidth="1.2" opacity=".25"/>
    <line x1="0" y1="215" x2="700" y2="215" stroke="#fbbf24" strokeWidth="1" opacity=".2"/>
    <line x1="0" y1="260" x2="700" y2="260" stroke="#fbbf24" strokeWidth=".8" opacity=".15"/>
    {/* Pit depression */}
    <ellipse cx="340" cy="248" rx="210" ry="42" fill="#3a1a06"/>
    <ellipse cx="340" cy="240" rx="145" ry="26" fill="#1c0a00"/>
    {/* Excavator L */}
    <g transform="translate(85,148)">
      <rect x="0" y="22" width="56" height="24" rx="3" fill="#1c1917"/>
      <rect x="8" y="12" width="32" height="20" rx="2" fill="#292524"/>
      <rect x="14" y="5" width="16" height="12" rx="1" fill="#3f3c38"/>
      <rect x="16" y="7" width="8" height="8" rx="1" fill="#7dd3fc" opacity=".5"/>
      <line x1="46" y1="16" x2="90" y2="-8" stroke="#1c1917" strokeWidth="5" strokeLinecap="round"/>
      <line x1="90" y1="-8" x2="110" y2="20" stroke="#1c1917" strokeWidth="4" strokeLinecap="round"/>
      <polygon points="108,20 125,13 120,30 104,28" fill="#1c1917"/>
      <rect x="-4" y="42" width="64" height="11" rx="5.5" fill="#111"/>
      <circle cx="5" cy="49" r="5" fill="#292524"/>
      <circle cx="51" cy="49" r="5" fill="#292524"/>
    </g>
    {/* Truck */}
    <g transform="translate(430,222)">
      <rect x="0" y="0" width="80" height="30" rx="3" fill="#b45309"/>
      <rect x="0" y="-18" width="44" height="22" rx="2" fill="#92400e"/>
      <rect x="6" y="-14" width="20" height="13" rx="1" fill="#7dd3fc" opacity=".6"/>
      <circle cx="16" cy="33" r="9" fill="#1c1917"/>
      <circle cx="66" cy="33" r="9" fill="#1c1917"/>
      <circle cx="16" cy="33" r="4.5" fill="#44403c"/>
      <circle cx="66" cy="33" r="4.5" fill="#44403c"/>
    </g>
    {/* Rock piles */}
    {[[28,282,28,12],[170,290,35,14],[510,278,30,12],[630,285,24,10]].map(([x,y,rx,ry],i)=>(
      <g key={i}>
        <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#57534e"/>
        <ellipse cx={x-10} cy={y-6} rx={rx*.6} ry={ry*.8} fill="#78716c"/>
        <ellipse cx={x+8} cy={y-5} rx={rx*.45} ry={ry*.7} fill="#6b7280"/>
      </g>
    ))}
    {/* Dust haze */}
    <rect x="0" y="130" width="700" height="60" fill="url(#qdust)"/>
    {/* Ground */}
    <rect x="0" y="310" width="700" height="70" fill="#3a3330"/>
    <rect x="0" y="310" width="700" height="5" fill="#57534e"/>
    {/* Measurement markers on terrace */}
    {[0,1,2,3,4].map(i=>(
      <rect key={i} x={120+i*108} y={172} width="2" height="8" fill="#fbbf24" opacity=".4"/>
    ))}
  </svg>
);

export default QuarrySVG;

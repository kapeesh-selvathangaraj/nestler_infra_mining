/* Mineral ore specimen */
const OreSVG = ({ className = "", variant = 0 }) => {
  const configs = [
    { bg:["#78350f","#451a03"], vein:"#fbbf24", crystal:"#fde047", glow:"#f59e0b" },
    { bg:["#1e3a5f","#0c1d35"], vein:"#38bdf8", crystal:"#7dd3fc", glow:"#0ea5e9" },
    { bg:["#14532d","#052e16"], vein:"#34d399", crystal:"#6ee7b7", glow:"#10b981" },
  ];
  const c = configs[variant % 3];
  return (
    <svg className={className} viewBox="0 0 360 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`og${variant}`} x1="0" y1="0" x2="360" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c.bg[0]}/>
          <stop offset="100%" stopColor={c.bg[1]}/>
        </linearGradient>
        <filter id={`oglow${variant}`}>
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="360" height="240" fill={`url(#og${variant})`}/>
      {/* Rock texture facets */}
      {Array.from({length:24}).map((_,i)=>{
        const col=i%6, row=Math.floor(i/6);
        const x=col*62+row*8+4, y=row*56+12;
        const d = `M${x},${y} L${x+52},${y+6} L${x+46},${y+48} L${x-2},${y+52}Z`;
        return <path key={i} d={d} fill={i%2===0?c.bg[0]:c.bg[1]} stroke={c.bg[1]} strokeWidth=".5" opacity=".7"/>;
      })}
      {/* Mineral veins */}
      <path d="M 0 60 Q 120 30 240 80 T 360 55" stroke={c.vein} strokeWidth="2.5" opacity=".5" fill="none"/>
      <path d="M 0 140 Q 100 105 210 150 T 360 125" stroke={c.vein} strokeWidth="1.8" opacity=".4" fill="none"/>
      <path d="M 40 200 Q 160 172 280 210" stroke={c.glow} strokeWidth="1.5" opacity=".3" fill="none"/>
      {/* Embedded crystals */}
      {[[55,58],[145,38],[245,68],[95,148],[195,132],[300,155],[75,205],[255,218]].map(([x,y],i)=>(
        <g key={i} filter={`url(#oglow${variant})`}>
          <polygon points={`${x},${y-16} ${x+12},${y} ${x},${y+20} ${x-12},${y}`} fill={i%2===0?c.crystal:c.vein} opacity=".9"/>
          <polygon points={`${x},${y-16} ${x+12},${y} ${x},${y}`} fill="rgba(255,255,255,.45)"/>
        </g>
      ))}
      {/* Glints */}
      {[[190,78],[78,32],[312,42],[240,190]].map(([x,y],i)=>(
        <g key={i} opacity=".85">
          <line x1={x} y1={y-9} x2={x} y2={y+9} stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1={x-9} y1={y} x2={x+9} y2={y} stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx={x} cy={y} r="1.5" fill="white"/>
        </g>
      ))}
    </svg>
  );
};

export default OreSVG;

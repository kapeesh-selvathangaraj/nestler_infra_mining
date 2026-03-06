/* Lab / analysis illustration */
const LabSVG = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 440 280" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="lbg" x1="0" y1="0" x2="440" y2="280" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f1f5f9"/>
        <stop offset="100%" stopColor="#e2e8f0"/>
      </linearGradient>
    </defs>
    <rect width="440" height="280" fill="url(#lbg)"/>
    {/* Bench */}
    <rect x="0" y="196" width="440" height="84" fill="#e2e8f0"/>
    <rect x="0" y="193" width="440" height="7" fill="#cbd5e1"/>
    {/* Wall tiles */}
    {Array.from({length:32}).map((_,i)=>{
      const col=i%8, row=Math.floor(i/8);
      return <rect key={i} x={col*55} y={row*46} width="54" height="45" stroke="#e2e8f0" strokeWidth=".5" fill="transparent"/>;
    })}

    {/* Erlenmeyer flask */}
    <g transform="translate(30,68)">
      <path d="M 36 0 L 36 55 L 6 108 L 66 108 Z" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5"/>
      <path d="M 36 0 L 36 55 L 6 108 L 66 108 Z" fill="transparent"/>
      {/* Liquid */}
      <path d="M 20 82 L 52 82 L 66 108 L 6 108 Z" fill="#3b82f6" opacity=".35"/>
      {/* Neck */}
      <rect x="29" y="-14" width="14" height="18" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1"/>
      {/* Bubbles */}
      <circle cx="26" cy="90" r="2.5" fill="white" opacity=".7"/>
      <circle cx="40" cy="86" r="1.8" fill="white" opacity=".6"/>
      <circle cx="50" cy="92" r="2" fill="white" opacity=".5"/>
      {/* Highlight */}
      <line x1="18" y1="55" x2="14" y2="100" stroke="white" strokeWidth="2" strokeLinecap="round" opacity=".5"/>
    </g>

    {/* Tall graduated cylinder */}
    <g transform="translate(130,48)">
      <rect x="0" y="0" width="52" height="148" rx="5" fill="#d1fae5" stroke="#059669" strokeWidth="1.5"/>
      {/* Liquid level */}
      <rect x="3" y="72" width="46" height="72" rx="3" fill="#10b981" opacity=".3"/>
      {/* Graduation marks */}
      {[30,60,90,120].map(y=>(
        <g key={y}>
          <line x1="0" y1={y} x2="10" y2={y} stroke="#059669" strokeWidth="1"/>
          <line x1="42" y1={y} x2="52" y2={y} stroke="#059669" strokeWidth="1"/>
        </g>
      ))}
      {/* Bubbles */}
      <circle cx="18" cy="110" r="3" fill="white" opacity=".5"/>
      <circle cx="34" cy="100" r="2" fill="white" opacity=".4"/>
      {/* Top cap */}
      <rect x="-2" y="0" width="56" height="9" rx="5" fill="#6ee7b7"/>
    </g>

    {/* Round-bottom flask */}
    <g transform="translate(230,52)">
      <circle cx="50" cy="100" r="48" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5"/>
      {/* Liquid */}
      <path d="M 12 118 Q 50 148 88 118 A 48 48 0 0 1 12 118 Z" fill="#f59e0b" opacity=".4"/>
      {/* Neck */}
      <rect x="38" y="-14" width="24" height="62" rx="4" fill="#fef9c3" stroke="#d97706" strokeWidth="1.5"/>
      {/* Neck liquid */}
      <rect x="42" y="20" width="16" height="30" rx="2" fill="#fbbf24" opacity=".3"/>
      {/* Bubbles */}
      <circle cx="34" cy="80" r="4" fill="white" opacity=".5"/>
      <circle cx="62" cy="96" r="2.5" fill="white" opacity=".45"/>
      <circle cx="44" cy="120" r="3" fill="white" opacity=".4"/>
      {/* Highlight */}
      <path d="M 20 70 Q 25 55 35 68" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".6"/>
    </g>

    {/* Test tube rack */}
    <g transform="translate(360,82)">
      <rect x="0" y="72" width="70" height="10" rx="3" fill="#94a3b8"/>
      <rect x="0" y="80" width="70" height="6" rx="2" fill="#64748b"/>
      {[0,1,2,3].map(i=>(
        <g key={i} transform={`translate(${7+i*18},0)`}>
          <rect x="0" y="10" width="13" height="70" rx="6.5" fill={["#fca5a5","#86efac","#93c5fd","#c4b5fd"][i]} stroke="#94a3b8" strokeWidth="1"/>
          <rect x="2" y="42" width="9" height="36" rx="4.5" fill={["#ef4444","#22c55e","#3b82f6","#8b5cf6"][i]} opacity=".45"/>
          <ellipse cx="6.5" cy="42" rx="4.5" ry="2" fill={["#ef4444","#22c55e","#3b82f6","#8b5cf6"][i]} opacity=".3"/>
        </g>
      ))}
    </g>

    {/* Digital readout panel */}
    <rect x="8" y="206" width="210" height="62" rx="3" fill="#0f172a"/>
    <rect x="14" y="214" width="198" height="48" rx="2" fill="#0f172a"/>
    {[["SiO₂","99.2%","#34d399"],["Fe₂O₃","0.02%","#fb923c"],["Al₂O₃","0.15%","#60a5fa"]].map(([k,v,col],i)=>(
      <g key={k}>
        <rect x="20" y={220+i*13} width={55+i*8} height="4" rx="2" fill={col} opacity=".6"/>
        <text x="84" y={224+i*13} fill="#94a3b8" fontFamily="monospace" fontSize="8.5">{k}: {v}</text>
      </g>
    ))}
    <text x="18" y="212" fill="#475569" fontFamily="monospace" fontSize="7" letterSpacing="1">ANALYSIS REPORT</text>

    {/* Microscope */}
    <g transform="translate(250,170)" opacity=".9">
      <rect x="8" y="70" width="36" height="7" rx="2" fill="#475569"/>
      <rect x="20" y="24" width="10" height="48" rx="2" fill="#475569"/>
      <ellipse cx="25" cy="24" rx="16" ry="9" fill="#334155"/>
      <rect x="18" y="0" width="14" height="28" rx="5" fill="#475569"/>
      <ellipse cx="25" cy="0" rx="9" ry="5" fill="#64748b"/>
      <rect x="22" y="72" width="6" height="18" rx="2" fill="#64748b"/>
    </g>
  </svg>
);

export default LabSVG;

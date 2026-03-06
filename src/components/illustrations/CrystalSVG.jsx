/* Rich crystal cluster — hero */
const CrystalSVG = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 480 420" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g-main" x1="200" y1="20" x2="260" y2="320" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fef9c3"/>
        <stop offset="35%" stopColor="#fde047"/>
        <stop offset="75%" stopColor="#f59e0b"/>
        <stop offset="100%" stopColor="#78350f"/>
      </linearGradient>
      <linearGradient id="g-left" x1="110" y1="70" x2="165" y2="290" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e0f2fe"/>
        <stop offset="50%" stopColor="#38bdf8"/>
        <stop offset="100%" stopColor="#0c4a6e"/>
      </linearGradient>
      <linearGradient id="g-right" x1="285" y1="50" x2="345" y2="285" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fef9c3"/>
        <stop offset="50%" stopColor="#fbbf24"/>
        <stop offset="100%" stopColor="#92400e"/>
      </linearGradient>
      <linearGradient id="g-far-l" x1="45" y1="120" x2="90" y2="270" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#d1fae5"/>
        <stop offset="60%" stopColor="#34d399"/>
        <stop offset="100%" stopColor="#064e3b"/>
      </linearGradient>
      <linearGradient id="g-far-r" x1="370" y1="100" x2="410" y2="260" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ede9fe"/>
        <stop offset="60%" stopColor="#a78bfa"/>
        <stop offset="100%" stopColor="#3b0764"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feComposite in="SourceGraphic" in2="blur" operator="over"/>
      </filter>
      <radialGradient id="ground-g" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#d6d3d1"/>
        <stop offset="100%" stopColor="#a8a29e" stopOpacity="0"/>
      </radialGradient>
    </defs>

    {/* Ambient glow behind */}
    <ellipse cx="240" cy="330" rx="200" ry="40" fill="rgba(180,83,9,0.07)"/>

    {/* Ground plane */}
    <ellipse cx="240" cy="345" rx="195" ry="22" fill="url(#ground-g)"/>

    {/* Far-left small crystal */}
    <g className="cf3" style={{transformOrigin:"68px 200px"}}>
      <polygon points="68,118 90,192 84,278 52,278 46,192" fill="url(#g-far-l)" stroke="#059669" strokeWidth="1"/>
      <polygon points="68,118 90,192 68,155" fill="rgba(255,255,255,.3)"/>
    </g>

    {/* Left main crystal */}
    <g className="cf2" style={{transformOrigin:"135px 185px"}}>
      <polygon points="135,68 170,162 160,295 108,295 100,162" fill="url(#g-left)" stroke="#0284c7" strokeWidth="1.2"/>
      <polygon points="135,68 170,162 135,118" fill="rgba(255,255,255,.38)"/>
      <polygon points="135,68 100,162 135,118" fill="rgba(255,255,255,.12)"/>
      <polygon points="100,162 108,295 135,220 160,295 170,162" fill="rgba(0,0,0,.06)"/>
    </g>

    {/* Centre dominant crystal */}
    <g className="cf" style={{transformOrigin:"228px 185px"}}>
      <polygon points="228,18 278,132 266,318 188,318 177,132" fill="url(#g-main)" stroke="#d97706" strokeWidth="1.5"/>
      <polygon points="228,18 278,132 228,88" fill="rgba(255,255,255,.42)"/>
      <polygon points="228,18 177,132 228,88" fill="rgba(255,255,255,.18)"/>
      <polygon points="177,132 188,318 228,240 266,318 278,132" fill="rgba(0,0,0,.07)"/>
    </g>

    {/* Right crystal */}
    <g className="cf3" style={{animationDelay:"2s",transformOrigin:"315px 175px"}}>
      <polygon points="315,52 348,155 340,290 284,290 277,155" fill="url(#g-right)" stroke="#d97706" strokeWidth="1.2"/>
      <polygon points="315,52 348,155 315,105" fill="rgba(255,255,255,.35)"/>
      <polygon points="284,155 290,290 315,215 340,290 348,155" fill="rgba(0,0,0,.06)"/>
    </g>

    {/* Far-right small */}
    <g className="cf2" style={{animationDelay:"1.8s",transformOrigin:"390px 185px"}}>
      <polygon points="390,98 412,178 407,265 373,265 368,178" fill="url(#g-far-r)" stroke="#7c3aed" strokeWidth="1"/>
      <polygon points="390,98 412,178 390,138" fill="rgba(255,255,255,.28)"/>
    </g>

    {/* Base rock masses */}
    <ellipse cx="120" cy="298" rx="55" ry="14" fill="#d6d3d1"/>
    <ellipse cx="228" cy="322" rx="82" ry="18" fill="#b5b0ab"/>
    <ellipse cx="314" cy="293" rx="52" ry="13" fill="#d6d3d1"/>
    <ellipse cx="68" cy="280" rx="30" ry="9" fill="#e7e5e4"/>
    <ellipse cx="390" cy="268" rx="26" ry="8" fill="#e7e5e4"/>

    {/* Sparkle glints */}
    {[[82,52],[360,38],[192,14],[300,118],[168,208],[428,148],[22,155]].map(([x,y],i)=>(
      <g key={i} className="glint" style={{animationDelay:`${i*0.45}s`}}>
        <line x1={x} y1={y-7} x2={x} y2={y+7} stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1={x-7} y1={y} x2={x+7} y2={y} stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
      </g>
    ))}
  </svg>
);

export default CrystalSVG;

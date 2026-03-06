import { QuarrySVG, OreSVG, PortSVG } from "../illustrations";

function VisualStrip() {
  const panels = [
    { svg:<QuarrySVG className="w-full h-full"/>, label:"Open-Cast Mining",   caption:"Semi-mechanised quarry operations across approved lease regions in Andhra Pradesh", icon:"⛏" },
    { svg:<OreSVG   className="w-full h-full" variant={0}/>, label:"Mineral Specimens", caption:"Laboratory-verified quality across all sourced mineral streams before dispatch", icon:"💎" },
    { svg:<PortSVG  className="w-full h-full"/>, label:"Export & Logistics",  caption:"IEC-backed dispatch from mine regions to Indian ports for China & Taiwan buyers", icon:"🚢" },
  ];
  return (
    <div className="border-t border-stone-900/20">
      <div className="grid md:grid-cols-3 gap-px bg-stone-900">
        {panels.map(({ svg, label, caption, icon }, i) => (
          <div key={label} className={`relative h-60 md:h-72 overflow-hidden bg-stone-950 group reveal d${i+1} cursor-pointer`}>
            <div className="absolute inset-0 transition-all duration-700 group-hover:scale-[1.05] group-hover:brightness-110">{svg}</div>
            <div className="absolute inset-0 transition-opacity duration-500" style={{background:"linear-gradient(to top, rgba(10,8,5,.92) 0%, rgba(10,8,5,.2) 50%, transparent 100%)"}}/>
            {/* Animated accent line */}
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 w-0 group-hover:w-full transition-all duration-500 ease-out"/>
            <div className="absolute bottom-0 left-0 right-0 p-5 transform transition-transform duration-300 group-hover:-translate-y-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="fm text-[9px] tracking-[.22em] text-amber-400 uppercase">{label}</div>
                <div className="w-8 h-px bg-amber-500/40 transition-all duration-300 group-hover:w-12 group-hover:bg-amber-400/60"/>
              </div>
              <p className="text-[12.5px] text-stone-300 font-light leading-relaxed transition-colors duration-300 group-hover:text-stone-200">{caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VisualStrip;

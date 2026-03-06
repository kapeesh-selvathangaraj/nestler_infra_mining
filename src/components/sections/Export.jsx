import { Wrap, Pill, H2, AccentLight } from "../ui";
import { PortSVG } from "../illustrations";
import { EXPORTS } from "../../data";

function Export() {
  return (
    <section id="export" className="border-t border-stone-200">
      {/* Port banner */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-stone-950 group">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"><PortSVG className="w-full h-full object-cover"/></div>
        <div className="absolute inset-0" style={{background:"linear-gradient(to right, rgba(10,8,5,.92) 0%, rgba(10,8,5,.55) 55%, rgba(10,8,5,.2) 100%)"}}/>
        <div className="absolute inset-0 flex items-center">
          <Wrap>
            <div className="max-w-lg">
              <div className="reveal"><Pill light>Trade Capability</Pill></div>
              <h2 className="fd text-[2.1rem] md:text-[2.6rem] leading-[1.06] font-bold text-white mb-3 reveal d1">
                Export <AccentLight>Capability</AccentLight>
              </h2>
              <p className="text-[13.5px] text-stone-300 font-light leading-relaxed max-w-sm reveal d2">
                IEC-registered export operations from mining regions to industrial buyers across China and Taiwan.
              </p>
            </div>
          </Wrap>
        </div>
      </div>
      {/* Cards */}
      <div className="bg-white">
        <Wrap className="py-14 md:py-20">
          <div className="grid sm:grid-cols-2 gap-px bg-stone-200 mb-5">
            {EXPORTS.map(({ n, t, b }, i) => (
              <div key={n} className={`bg-white p-7 md:p-8 flex gap-5 items-start hover:bg-amber-50/50 transition-all duration-300 group reveal d${i+1}`}>
                <span className="fd text-[2.8rem] font-black text-stone-100 group-hover:text-amber-200 leading-none shrink-0 select-none transition-colors duration-300">{n}</span>
                <div>
                  <div className="text-[14.5px] font-semibold text-stone-900 mb-2 leading-snug group-hover:text-amber-900 transition-colors">{t}</div>
                  <div className="text-[13px] text-stone-500 leading-relaxed font-light">{b}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-stone-50 border border-stone-200 px-5 py-3.5 flex items-start gap-2 reveal d5 hover:bg-amber-50/50 transition-colors duration-300">
            <span className="fm text-[9px] tracking-[.16em] text-stone-400 uppercase mt-0.5 shrink-0">Note:</span>
            <span className="text-[13px] text-stone-500 font-light leading-relaxed">Specific capacity figures and volume commitments are available in direct discussions and formal commercial proposals. Contact the team to initiate.</span>
          </div>
        </Wrap>
      </div>
    </section>
  );
}

export default Export;

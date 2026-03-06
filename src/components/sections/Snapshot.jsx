import { Wrap, Pill, H2, Accent } from "../ui";
import { QuarrySVG } from "../illustrations";
import { FACTS } from "../../data";

function Snapshot() {
  return (
    <section id="about" className="bg-white border-t border-stone-200">
      <Wrap className="py-20 md:py-28">
        <div className="reveal"><Pill>Company Overview</Pill></div>
        <H2 className="reveal d1">Mining Operations <Accent>Snapshot</Accent></H2>
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-start reveal d2">
          {/* Text + quarry illustration */}
          <div className="space-y-5">
            <p className="text-[15px] leading-[1.82] text-stone-600 font-light">
              Nestler Infra Private Limited is a trusted name in mining-linked sourcing and supply of industrial minerals across select regions in Andhra Pradesh, Karnataka and Bihar.
            </p>
            <p className="text-[15px] leading-[1.82] text-stone-600 font-light">
              In Andhra Pradesh, the company operates an approved quartz and feldspar quarry lease at Appasamudram, Udayagiri Mandal, SPSR Nellore District — officially granted and transferred under orders of the Department of Mines &amp; Geology, Government of Andhra Pradesh.
            </p>
            <p className="text-[15px] leading-[1.82] text-stone-600 font-light">
              Additional sourcing of silica sand, quartz variants, washed china clay, hematite iron ore, feldspar and pyrite is undertaken from established mining belts in Karnataka and Bihar through verified supply arrangements.
            </p>
            {/* Quarry visual */}
            <div className="border border-stone-200 overflow-hidden mt-4 group hover:shadow-lg transition-shadow duration-300">
              <QuarrySVG className="w-full transition-transform duration-500 group-hover:scale-[1.02]" style={{height:"auto"}}/>
              <div className="px-4 py-2.5 bg-stone-50 border-t border-stone-200 flex items-center gap-2 group-hover:bg-amber-50/50 transition-colors duration-300">
                <span className="block w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"/>
                <span className="fm text-[9px] tracking-[.16em] text-stone-400 uppercase">Open-cast quarry operations — Andhra Pradesh</span>
              </div>
            </div>
          </div>

          {/* Facts card */}
          <div className="bg-stone-50 border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="px-6 py-4 bg-white border-b border-stone-200 flex items-center gap-2">
              <span className="block w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse"/>
              <span className="fm text-[10px] tracking-[.2em] text-amber-700 uppercase">Quick Reference Facts</span>
            </div>
            <div className="px-6 py-1">
              {FACTS.map(({ l, v }, i) => (
                <div key={l} className="grid grid-cols-[148px_1fr] gap-3 items-start py-3 border-b border-stone-100 last:border-0 hover:bg-amber-50/30 transition-colors duration-200 -mx-6 px-6">
                  <span className="fm text-[9px] tracking-[.13em] text-stone-400 uppercase leading-relaxed mt-0.5">{l}</span>
                  <span className="text-[13.5px] font-medium text-stone-700 leading-relaxed">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default Snapshot;

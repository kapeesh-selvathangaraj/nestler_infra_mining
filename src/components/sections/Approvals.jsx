import { Wrap, Pill, H2, Accent } from "../ui";
import { OreSVG } from "../illustrations";
import { LEASE } from "../../data";

function Approvals() {
  return (
    <section id="approvals" className="bg-stone-50 border-t border-stone-200">
      <Wrap className="py-20 md:py-28">
        <div className="reveal"><Pill>Regulatory Standing</Pill></div>
        <H2 className="reveal d1">Government Approvals <Accent>&amp; Lease Details</Accent></H2>
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-start reveal d2">
          <div className="space-y-5 text-[15px] leading-[1.82] text-stone-600 font-light">
            <p>For quartz and feldspar, Nestler Infra Private Limited holds an official quarry lease spanning 17.786 hectares in Survey Nos. 666/P, 1082/P and 1083/P of Appasamudram Village, Udayagiri Mandal, SPSR Nellore District, Andhra Pradesh.</p>
            <p>The lease has been formally granted and transferred by the Department of Mines &amp; Geology, Government of Andhra Pradesh — valid until 25-02-2039, subject to compliance with the Andhra Pradesh Minor Mineral Concession Rules, 1966 and applicable environmental conditions.</p>
            <p>Approved mining plans, environmental clearances and work orders are maintained on record and available for review during formal due diligence processes.</p>
            {/* Ore visual */}
            <div className="border border-stone-200 overflow-hidden mt-2 group hover:shadow-lg transition-shadow duration-300">
              <OreSVG className="w-full transition-transform duration-500 group-hover:scale-[1.02]" variant={1}/>
              <div className="px-4 py-2.5 bg-stone-50 border-t border-stone-200 flex items-center gap-2 group-hover:bg-blue-50/50 transition-colors duration-300">
                <span className="block w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"/>
                <span className="fm text-[9px] tracking-[.16em] text-stone-400 uppercase">Mineral specimen — Karnataka sourcing region</span>
              </div>
            </div>
          </div>
          {/* Lease table */}
          <div className="bg-white border border-stone-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="px-6 py-4 bg-stone-50 border-b border-stone-200 flex items-center gap-2">
              <span className="block w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse"/>
              <span className="fm text-[10px] tracking-[.2em] text-amber-700 uppercase">Lease Summary — Andhra Pradesh</span>
            </div>
            <div className="px-6 py-1.5">
              {LEASE.map(({ l, v }, i) => (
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

export default Approvals;

import { Wrap, Pill, H2, Accent } from "../ui";
import { LabSVG } from "../illustrations";
import { QUALITY } from "../../data";

function Quality() {
  return (
    <section className="bg-white border-t border-stone-200">
      <Wrap className="py-20 md:py-28">
        <div className="reveal"><Pill>Testing &amp; Verification</Pill></div>
        <H2 className="reveal d1">Quality &amp; <Accent>Laboratory Testing</Accent></H2>
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-start reveal d2">
          {/* Prose + lab illustration */}
          <div>
            <div className="space-y-5 mb-8">
              <p className="text-[15px] leading-[1.82] text-stone-600 font-light">Every mineral stream is backed by rigorous laboratory testing to confirm chemical composition, impurity profiles and suitability for specific industrial applications.</p>
              <p className="text-[15px] leading-[1.82] text-stone-600 font-light">Comprehensive test reports for key parameters — silica content, iron content, oxide profiles — are shared with verified buyers during technical and commercial evaluation stages.</p>
              <p className="text-[15px] leading-[1.82] text-stone-600 font-light">Sampling and testing protocols align with the approved mining plan for the Andhra Pradesh lease, with ongoing quality control at partner facilities across Karnataka and Bihar.</p>
              <p className="text-[13.5px] italic text-stone-400 border-t border-stone-100 pt-5">Sample Certificates of Analysis and detailed test data available during buyer due diligence.</p>
            </div>
            <div className="border border-stone-200 overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <LabSVG className="w-full transition-transform duration-500 group-hover:scale-[1.02]"/>
              <div className="px-4 py-2.5 bg-stone-50 border-t border-stone-200 flex items-center gap-2 group-hover:bg-emerald-50/50 transition-colors duration-300">
                <span className="block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/>
                <span className="fm text-[9px] tracking-[.16em] text-stone-400 uppercase">Analytical testing — chemical composition verification</span>
              </div>
            </div>
          </div>
          {/* Process cards */}
          <div className="flex flex-col gap-px">
            {QUALITY.map(({ n, t, d }, i) => (
              <div key={n} className={`flex gap-4 items-start bg-stone-50 border border-stone-100 p-5 hover:border-amber-200 hover:bg-amber-50/40 transition-all group reveal d${i+3}`}>
                <div className="fm text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 h-9 w-9 flex items-center justify-center shrink-0 group-hover:bg-amber-700 group-hover:text-white group-hover:border-amber-700 transition-all group-hover:scale-110">
                  {n}
                </div>
                <div>
                  <div className="text-[14px] font-semibold text-stone-800 mb-1 leading-snug group-hover:text-amber-900 transition-colors">{t}</div>
                  <div className="text-[13px] text-stone-500 leading-relaxed font-light">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default Quality;

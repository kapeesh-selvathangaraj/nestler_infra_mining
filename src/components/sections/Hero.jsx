import { Wrap, Pill, Accent } from "../ui";
import { CrystalSVG } from "../illustrations";

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end bg-[#fafaf9] overflow-hidden pt-[62px]">
      {/* Animated subtle grid */}
      <div className="absolute inset-0 pointer-events-none select-none opacity-60"
        style={{backgroundImage:"linear-gradient(rgba(180,83,9,.038) 1px,transparent 1px),linear-gradient(90deg,rgba(180,83,9,.038) 1px,transparent 1px)",backgroundSize:"56px 56px"}}/>
      {/* Amber gradient right with shimmer */}
      <div className="absolute inset-y-0 right-0 w-1/2 pointer-events-none hero-slide-right"
        style={{background:"linear-gradient(to left, rgba(254,243,199,.55) 0%, transparent 100%)"}}/>

      {/* Crystal hero illustration with float animation */}
      <div className="absolute right-0 md:right-4 lg:right-8 top-[62px] bottom-0 flex items-center justify-center pointer-events-none select-none float"
        style={{width:"clamp(280px, 48vw, 580px)"}}>
        <CrystalSVG className="w-full drop-shadow-2xl opacity-90" />
      </div>

      {/* Hero content with staggered animations */}
      <Wrap className="relative z-10 pb-14 pt-20 md:pt-28">
        <div className="max-w-[580px]">
          <div className="hero-animate d1"><Pill>Nestler Infra Private Limited — Mining Division</Pill></div>
          <h1 className="fd font-black leading-[.91] tracking-tight text-stone-900 mb-6 hero-animate d2"
            style={{fontSize:"clamp(2.8rem, 6.5vw, 6.2rem)"}}>
            Industrial<br/>Mineral<br/><Accent>Supply &</Accent><br/><Accent>Export</Accent>
          </h1>
          <p className="text-[15px] md:text-base leading-relaxed text-stone-600 font-light max-w-md mb-2 hero-animate d3">
            Premium quartz, barite, feldspar, silica sand, china clay and iron ore — sourced from India's richest mineral belts.
          </p>
          <p className="fm text-[11px] tracking-wide text-stone-400 max-w-sm mb-10 leading-relaxed hero-animate d4">
            Trusted by industrial buyers in China and Taiwan. Laboratory-verified quality with complete export documentation.
          </p>
          <div className="flex flex-wrap gap-3 hero-animate d5">
            <a href="#inquiry"
              className="inline-block bg-amber-700 hover:bg-amber-800 active:bg-amber-900 text-white fm text-[11px] tracking-[.17em] uppercase px-7 py-[14px] transition-all duration-300 shadow-lg shadow-amber-900/20 hover:shadow-xl hover:shadow-amber-900/30 hover:-translate-y-0.5">
              Submit Export Inquiry
            </a>
            <a href="#products"
              className="inline-block border-[1.5px] border-stone-300 hover:border-amber-700 text-stone-600 hover:text-amber-800 fm text-[11px] tracking-[.17em] uppercase px-7 py-[14px] transition-all duration-300 hover:-translate-y-0.5">
              View Products ↓
            </a>
          </div>
        </div>

        {/* Stats row with staggered animation */}
        <div className="mt-14 pt-7 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-4 hero-animate d6">
          {[
            ["17.786 ha","AP Quarry Lease"],
            ["2039","Lease Valid Until"],
            ["3","Source States"],
            ["11+","Mineral Products"]
          ].map(([n,l], i)=>(
            <div key={l} className="pr-6 pb-2 group cursor-default">
              <div className="fd text-[1.95rem] font-bold text-stone-900 leading-none mb-1 transition-colors group-hover:text-amber-700">{n}</div>
              <div className="fm text-[9px] tracking-[.18em] text-stone-400 uppercase transition-colors group-hover:text-stone-600">{l}</div>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export default Hero;

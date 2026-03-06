import { Wrap, Pill, H2, Accent } from "../ui";
import { OreSVG } from "../illustrations";
import { PRODUCTS, MINERAL_CHIPS } from "../../data";

function Products() {
  return (
    <section id="products" className="bg-stone-50 border-t border-stone-200">
      <Wrap className="py-20 md:py-28">
        <div className="reveal"><Pill>Mineral Portfolio</Pill></div>
        <H2 className="reveal d1">Products by <Accent>Sourcing Location</Accent></H2>
        <p className="text-[14px] text-stone-500 font-light max-w-lg -mt-2 mb-10 leading-relaxed reveal d2">
          Premium mineral products sourced from India's most productive mining regions, tailored for demanding industrial applications worldwide.
        </p>

        {/* Mineral chip gallery */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-14 reveal d3">
          {MINERAL_CHIPS.map(({ name, formula, bg, border, dot, txt }, i) => (
            <div key={name} className={`mcard ${bg} border ${border} p-4 relative overflow-hidden cursor-default`} style={{animationDelay: `${i * 0.05}s`}}>
              {/* crystal deco */}
              <svg className="absolute right-1 top-1 opacity-[.14] transition-opacity duration-300 group-hover:opacity-[.25]" width="48" height="64" viewBox="0 0 48 64">
                <polygon points="24,2 44,16 40,58 8,58 4,16" fill="currentColor" className={txt}/>
                <polygon points="24,2 44,16 24,28" fill="white" opacity=".5"/>
              </svg>
              <div className={`w-2 h-2 rounded-full ${dot} mb-3 transition-transform duration-300 group-hover:scale-125`}/>
              <div className={`fm text-[8px] tracking-[.16em] uppercase ${txt} mb-0.5`}>{formula}</div>
              <div className="fd text-[13px] font-bold text-stone-900 leading-snug">{name}</div>
            </div>
          ))}
        </div>

        {/* Products by region */}
        {PRODUCTS.map(({ region, oreVariant, items }, ri) => (
          <div key={region} className={`mb-12 reveal d${ri+4}`}>
            {/* Region header */}
            <div className="relative h-[72px] overflow-hidden mb-px group">
              <div className="absolute inset-0 opacity-[.28] transition-transform duration-700 group-hover:scale-105">
                <OreSVG className="w-full h-full" variant={oreVariant}/>
              </div>
              <div className="absolute inset-0" style={{background:"linear-gradient(to right, rgba(10,8,5,.88) 0%, rgba(10,8,5,.4) 60%, transparent 100%)"}}/>
              <div className="relative z-10 h-full flex items-center px-5 gap-3">
                <span className="fm text-[9px] tracking-[.2em] uppercase text-amber-400 bg-amber-900/40 border border-amber-700/50 px-2.5 py-[5px] transition-all duration-300 group-hover:bg-amber-900/60 group-hover:border-amber-600/70">From</span>
                <span className="fd text-[1.3rem] font-bold text-white transition-colors duration-300 group-hover:text-amber-100">{region}</span>
              </div>
            </div>
            {/* Product cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-stone-200">
              {items.map(({ name, desc }, idx) => (
                <div key={name} className="pcard bg-white p-5 relative overflow-hidden group" style={{animationDelay: `${idx * 0.05}s`}}>
                  <div className="pcard-bar absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-amber-600 to-amber-500"/>
                  <div className="fd text-[14.5px] font-semibold text-stone-900 mb-1.5 leading-snug transition-colors duration-300 group-hover:text-amber-900">{name}</div>
                  <div className="text-[12.5px] text-stone-500 leading-relaxed font-light transition-colors duration-300 group-hover:text-stone-600">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Markets callout */}
        <div className="border-l-[3px] border-amber-600 pl-5 py-1 bg-amber-50/60 pr-4 reveal d7 hover:bg-amber-50 transition-colors duration-300">
          <span className="text-[13.5px] font-semibold text-stone-800">Markets Served: </span>
          <span className="text-[13.5px] text-stone-500 font-light">Current mineral exports are focused on industrial buyers in China and Taiwan, with proven capability to support long-term supply programs.</span>
        </div>
      </Wrap>
    </section>
  );
}

export default Products;

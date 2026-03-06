import { Wrap, Pill, H2, Accent } from "../ui";
import { TEAM } from "../../data";

function Team() {
  return (
    <section id="team" className="bg-stone-50 border-t border-stone-200">
      <Wrap className="py-20 md:py-28">
        <div className="reveal"><Pill>Operations Team</Pill></div>
        <H2 className="reveal d1">Team &amp; <Accent>Leadership</Accent></H2>
        <div className="grid md:grid-cols-3 gap-px bg-stone-200">
          {TEAM.map(({ role, name, desc, contact }, i) => (
            <div key={name} className={`bg-white p-7 flex flex-col gap-2.5 hover:bg-amber-50/40 transition-all duration-300 group reveal d${i+2}`}>
              <span className="fm text-[9px] tracking-[.22em] text-amber-700 uppercase">{role}</span>
              <span className="fd text-[1.25rem] font-bold text-stone-900 group-hover:text-amber-800 transition-colors leading-snug">{name}</span>
              <p className="text-[13px] text-stone-500 leading-relaxed font-light flex-1">{desc}</p>
              {contact && (
                <div className="pt-3 space-y-1.5 border-t border-stone-100 mt-1">
                  <a href="mailto:mining@nestlerinfra.com" className="flex items-center gap-2 text-[13px] text-amber-700 hover:text-amber-800 transition-colors hover:translate-x-1 transform duration-200">
                    <span className="block w-1 h-1 rounded-full bg-amber-500 shrink-0 transition-transform duration-200 group-hover:scale-150"/>
                    mining@nestlerinfra.com
                  </a>
                  <a href="tel:+919944118888" className="flex items-center gap-2 text-[13px] text-amber-700 hover:text-amber-800 transition-colors hover:translate-x-1 transform duration-200">
                    <span className="block w-1 h-1 rounded-full bg-amber-500 shrink-0 transition-transform duration-200 group-hover:scale-150"/>
                    +91-9944118888
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export default Team;

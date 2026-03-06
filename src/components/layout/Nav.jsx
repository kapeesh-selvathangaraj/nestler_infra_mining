import { useState, useEffect } from "react";
import { Wrap } from "../ui";

function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [["#about","Overview"],["#products","Products"],["#approvals","Approvals"],["#export","Export"],["#team","Team"]];

  return (
    <>
      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/98 shadow-sm border-b border-stone-200/80 backdrop-blur-sm" : "bg-white/90 backdrop-blur-md"}`}>
        <Wrap className="flex items-center justify-between h-[62px]">
          {/* Brand */}
          <a href="#" onClick={() => setMenuOpen(false)} className="flex flex-col leading-none gap-[3px] select-none">
            <span className="fd text-[17px] font-bold text-stone-900 tracking-tight">Nestler Infra</span>
            <span className="fm text-[8.5px] tracking-[.22em] uppercase text-amber-700">Mining Division</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {links.map(([href, lbl]) => (
              <a key={href} href={href}
                className={`nav-a fm text-[10.5px] tracking-[.13em] uppercase transition-colors ${active === href.slice(1) ? "text-stone-900 active" : "text-stone-500 hover:text-stone-800"}`}>
                {lbl}
              </a>
            ))}
            <a href="#inquiry"
              className="ml-1 bg-amber-700 hover:bg-amber-800 active:bg-amber-900 text-white fm text-[10.5px] tracking-[.14em] uppercase px-5 py-2.5 transition-colors shadow-sm shadow-amber-900/20">
              Submit Inquiry
            </a>
          </div>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(v => !v)} className="md:hidden w-9 h-9 flex flex-col justify-center items-center gap-1.5 rounded">
            <span className={`block w-5 h-0.5 bg-stone-700 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}/>
            <span className={`block w-5 h-0.5 bg-stone-700 transition-all ${menuOpen ? "opacity-0" : ""}`}/>
            <span className={`block w-5 h-0.5 bg-stone-700 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}/>
          </button>
        </Wrap>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden mobile-menu bg-white border-t border-stone-100 shadow-lg">
            <Wrap className="py-4 flex flex-col gap-1">
              {links.map(([href, lbl]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}
                  className="fm text-[11px] tracking-[.14em] uppercase text-stone-600 hover:text-amber-700 py-3 border-b border-stone-100 last:border-0 transition-colors">
                  {lbl}
                </a>
              ))}
              <a href="#inquiry" onClick={() => setMenuOpen(false)}
                className="mt-2 bg-amber-700 text-white fm text-[11px] tracking-[.14em] uppercase py-3 text-center transition-colors">
                Submit Inquiry
              </a>
            </Wrap>
          </div>
        )}
      </nav>
    </>
  );
}

export default Nav;

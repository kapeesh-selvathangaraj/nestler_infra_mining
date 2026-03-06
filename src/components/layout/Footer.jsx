import { Wrap } from "../ui";
import { CrystalSVG } from "../illustrations";

function Footer() {
  return (
    <footer className="bg-stone-900 border-t border-stone-800">
      <Wrap className="py-14">
        {/* Top grid */}
        <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-stone-800 mb-8">
          <div>
            <div className="fd text-[1.15rem] font-bold text-white mb-0.5">Nestler Infra</div>
            <div className="fm text-[8.5px] tracking-[.22em] text-amber-500 uppercase mb-4">Private Limited — Mining Division</div>
            <p className="text-[12.5px] text-stone-500 font-light leading-relaxed">
              Mining and mineral export activities carried out by Nestler Infra Private Limited, incorporated in Tiruppur, Tamil Nadu. Prefabrication and PEB projects are executed through Nestler Infra LLP.
            </p>
            {/* Tiny crystal decoration */}
            <div className="mt-5 opacity-30">
              <CrystalSVG className="w-24 h-auto"/>
            </div>
          </div>

          <div>
            <div className="fm text-[9.5px] tracking-[.22em] text-stone-500 uppercase mb-4">Quick Links</div>
            <ul className="space-y-2">
              {[["https://nestlerinfra.com","Main Site (nestlerinfra.com)"],["#about","Operations Overview"],["#products","Products"],["#approvals","Lease & Approvals"],["#export","Export Capability"],["#team","Team"],["#inquiry","Submit Inquiry"]].map(([href,lbl])=>(
                <li key={lbl}>
                  <a href={href} className="text-[12.5px] text-stone-500 hover:text-amber-400 transition-colors">{lbl}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="fm text-[9.5px] tracking-[.22em] text-stone-500 uppercase mb-4">Contact</div>
            <ul className="space-y-3 text-[12.5px]">
              <li>
                <div className="fm text-[8.5px] tracking-[.14em] text-stone-600 uppercase mb-0.5">Mining Enquiries</div>
                <a href="mailto:mining@nestlerinfra.com" className="text-amber-400 hover:text-amber-300 transition-colors">mining@nestlerinfra.com</a>
              </li>
              <li>
                <div className="fm text-[8.5px] tracking-[.14em] text-stone-600 uppercase mb-0.5">General</div>
                <a href="mailto:info@nestlerinfra.com" className="text-stone-500 hover:text-amber-400 transition-colors">info@nestlerinfra.com</a>
              </li>
              <li>
                <div className="fm text-[8.5px] tracking-[.14em] text-stone-600 uppercase mb-0.5">Phone</div>
                <a href="tel:+919944118888" className="text-stone-500 hover:text-amber-400 transition-colors">+91-9944118888</a>
              </li>
              <li>
                <div className="fm text-[8.5px] tracking-[.14em] text-stone-600 uppercase mb-0.5">Registered Office</div>
                <p className="text-stone-500 font-light leading-relaxed">D.No.1/1, Bungalow Street Main Road, Odakkadu, Tiruppur, Tamil Nadu 641602, India</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div className="fm text-[9.5px] tracking-wide text-stone-600 leading-[2.1]">
            © Nestler Infra Private Limited &nbsp;·&nbsp; CIN: U24311TZ2025PTC033544 &nbsp;·&nbsp; GSTIN: 33AAKCN1585C1ZM &nbsp;·&nbsp; IEC: AAKCN1585C<br/>
            D.No.1/1, Bungalow Street Main Road, Odakkadu, Tiruppur, Tamil Nadu 641602, India
          </div>
          <div className="text-right">
            <div className="fm text-[9.5px] text-stone-700">mining.nestlerinfra.com</div>
            <div className="fm text-[8.5px] text-stone-800 mt-0.5">Industrial Mineral Supply & Export</div>
          </div>
        </div>
      </Wrap>
    </footer>
  );
}

export default Footer;

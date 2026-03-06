import { useState } from "react";
import { Wrap, Pill, H2, Accent, FieldWrap, Toast } from "../ui";
import { CrystalSVG } from "../illustrations";
import { MINERALS_LIST } from "../../data";

function Inquiry() {
  const init = { company:"",country:"",contact:"",email:"",phone:"",mineral:"",qty:"",app:"",msg:"" };
  const [form, setForm] = useState(init);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(false);
  const set = k => e => { setForm(f => ({...f,[k]:e.target.value})); setErrors(er => ({...er,[k]:""})); };

  function validate() {
    const e = {};
    if (!form.company.trim())  e.company = "Required";
    if (!form.country.trim())  e.country = "Required";
    if (!form.email.trim())    e.email   = "Required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    return e;
  }

  function submit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setToast(true);
    setForm(init);
  }

  return (
    <section id="inquiry" className="bg-white border-t border-stone-200">
      <Wrap className="py-20 md:py-28">
        <div className="grid md:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* Left info */}
          <div className="md:col-span-2 reveal">
            <Pill>Export Inquiry</Pill>
            <H2 className="mb-5 reveal d1">Submit Your <Accent>Requirement</Accent></H2>
            <p className="text-[14px] text-stone-500 font-light leading-relaxed mb-8 reveal d2">
              Share your mineral requirements and application details for a tailored technical and commercial response from our expert mining team.
            </p>
            <div className="divide-y divide-stone-100 border-t border-stone-100 mb-8 reveal d3">
              {[
                { l:"Mining Enquiries",  v:"mining@nestlerinfra.com",  href:"mailto:mining@nestlerinfra.com" },
                { l:"General Email",     v:"info@nestlerinfra.com",    href:"mailto:info@nestlerinfra.com" },
                { l:"Phone",             v:"+91-9944118888",            href:"tel:+919944118888" },
                { l:"Registered Office", v:"D.No.1/1, Bungalow Street Main Road, Odakkadu, Tiruppur, Tamil Nadu 641602, India", href:null },
              ].map(({ l, v, href }) => (
                <div key={l} className="py-4 hover:bg-amber-50/30 -mx-2 px-2 transition-colors duration-200 rounded">
                  <div className="fm text-[9px] tracking-[.16em] text-stone-400 uppercase mb-1">{l}</div>
                  {href
                    ? <a href={href} className="text-[13.5px] font-medium text-amber-700 hover:text-amber-800 transition-colors">{v}</a>
                    : <p className="text-[13.5px] text-stone-600 font-light leading-relaxed">{v}</p>}
                </div>
              ))}
            </div>
            {/* Crystal illustration */}
            <div className="border border-stone-200 overflow-hidden bg-gradient-to-br from-amber-50/60 to-stone-50 p-4 group hover:shadow-lg transition-shadow duration-300 reveal d4">
              <CrystalSVG className="w-full max-h-52 transition-transform duration-500 group-hover:scale-105"/>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3 reveal d2">
            <div className="bg-stone-50 border border-stone-200">
              <div className="px-7 py-5 border-b border-stone-200 bg-white flex items-center gap-2">
                <span className="block w-1.5 h-1.5 rounded-full bg-amber-600"/>
                <span className="fm text-[10px] tracking-[.2em] text-amber-700 uppercase">Inquiry Form</span>
              </div>
              <div className="px-7 py-7">
                <div className="grid sm:grid-cols-2 gap-x-4 gap-y-5">

                  <div>
                    <FieldWrap label="Company Name" req>
                      <input className="fld" placeholder="Your company name" value={form.company} onChange={set("company")}/>
                    </FieldWrap>
                    {errors.company && <p className="fm text-[10px] text-red-500 mt-1">{errors.company}</p>}
                  </div>

                  <div>
                    <FieldWrap label="Country" req>
                      <input className="fld" placeholder="China / Taiwan / Other" value={form.country} onChange={set("country")}/>
                    </FieldWrap>
                    {errors.country && <p className="fm text-[10px] text-red-500 mt-1">{errors.country}</p>}
                  </div>

                  <FieldWrap label="Contact Person">
                    <input className="fld" placeholder="Full name" value={form.contact} onChange={set("contact")}/>
                  </FieldWrap>

                  <div>
                    <FieldWrap label="Email" req>
                      <input className="fld" type="email" placeholder="your@email.com" value={form.email} onChange={set("email")}/>
                    </FieldWrap>
                    {errors.email && <p className="fm text-[10px] text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  <FieldWrap label="Phone / WeChat ID">
                    <input className="fld" placeholder="+86 / WeChat ID" value={form.phone} onChange={set("phone")}/>
                  </FieldWrap>

                  <FieldWrap label="Mineral Required">
                    <select className="fld select" value={form.mineral} onChange={set("mineral")}>
                      <option value="">— Select —</option>
                      {MINERALS_LIST.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </FieldWrap>

                  <FieldWrap label="Approximate Quantity">
                    <input className="fld" placeholder="e.g. 500 MT / month" value={form.qty} onChange={set("qty")}/>
                  </FieldWrap>

                  <FieldWrap label="Application / End Use">
                    <input className="fld" placeholder="e.g. Glass manufacturing" value={form.app} onChange={set("app")}/>
                  </FieldWrap>

                  <div className="sm:col-span-2">
                    <FieldWrap label="Additional Details">
                      <textarea className="fld resize-none" rows={4}
                        placeholder="Specifications, port of destination, delivery schedule or any other details…"
                        value={form.msg} onChange={set("msg")}/>
                    </FieldWrap>
                  </div>
                </div>

                <button onClick={submit}
                  className="mt-6 w-full bg-amber-700 hover:bg-amber-800 active:bg-amber-900 text-white fm text-[11.5px] tracking-[.18em] uppercase py-4 transition-all duration-300 shadow-md shadow-amber-900/15 hover:shadow-lg hover:shadow-amber-900/25 hover:-translate-y-0.5">
                  Submit Export Inquiry →
                </button>
                <p className="fm text-[9.5px] text-stone-400 text-center mt-3 tracking-[.1em]">Fields marked * are required</p>
              </div>
            </div>
          </div>
        </div>
      </Wrap>
      {toast && (
        <Toast
          msg="Our team will review your requirement and respond with next steps within 1–2 business days."
          onDone={() => setToast(false)}
        />
      )}
    </section>
  );
}

export default Inquiry;

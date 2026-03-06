export const PRODUCTS = [
  { region:"Andhra Pradesh", oreVariant:0, items:[
    { name:"Barite Ore", desc:"Lump and powder form for drilling fluids, paints, chemicals and filler applications." },
  ]},
  { region:"Karnataka", oreVariant:1, items:[
    { name:"Silica Sand",               desc:"High-purity silica sand for glass, foundry and construction uses." },
    { name:"Snow White Quartz",          desc:"Premium white quartz with high brightness and low impurities for decorative and specialised industrial applications." },
    { name:"High Grade Quartz",          desc:"Elevated-purity quartz for demanding industrial processes requiring consistent silica content." },
    { name:"Glass Grade Quartz",         desc:"Processed for glass manufacturing with controlled impurity levels to support high-clarity products." },
    { name:"Transparent Quartz",         desc:"Semi-transparent quartz for optical, decorative and specialty industrial uses." },
    { name:"Metallurgical Grade Quartz", desc:"Tailored for metallurgical use including silicon metal and ferroalloy processes." },
    { name:"Washed China Clay",          desc:"Processed kaolin graded for ceramics, paper, coatings and related industries." },
    { name:"Iron Ore — Hematite",        desc:"Hematite iron ore in lump and fine form for steelmaking and metallurgical applications." },
  ]},
  { region:"Bihar", oreVariant:2, items:[
    { name:"Feldspar — Lumps", desc:"Feldspar lumps for ceramics, glass and enamels, supplied by chemical composition and firing behaviour." },
    { name:"Pyrite",           desc:"Iron sulphide mineral for sulphuric acid production and specialty industrial applications." },
  ]},
];

export const QUALITY = [
  { n:"01", t:"Chemical Composition Analysis",  d:"Silica content, iron content and oxide profiles verified for each mineral stream before dispatch." },
  { n:"02", t:"Impurity Profiling",              d:"Detailed impurity mapping to confirm suitability for specific industrial end-uses." },
  { n:"03", t:"Sampling Protocols",              d:"Protocols aligned with the approved AP mining plan and quality control at partner facilities." },
  { n:"04", t:"Buyer-Stage Disclosure",          d:"Full Certificates of Analysis and test data provided during formal buyer due diligence." },
];

export const LEASE = [
  { l:"Survey Numbers",     v:"666/P, 1082/P and 1083/P" },
  { l:"Village / Mandal",   v:"Appasamudram, Udayagiri Mandal" },
  { l:"District / State",   v:"SPSR Nellore District, Andhra Pradesh" },
  { l:"Minerals Covered",   v:"Quartz & Feldspar" },
  { l:"Area",               v:"17.786 Hectares" },
  { l:"Lease Valid Until",  v:"25-02-2039" },
  { l:"Granting Authority", v:"Dept. of Mines & Geology, Govt. of Andhra Pradesh" },
  { l:"Governing Rules",    v:"AP Minor Mineral Concession Rules, 1966" },
  { l:"Mining Method",      v:"Open-cast, manual & semi-mechanised with controlled blasting" },
];

export const EXPORTS = [
  { n:"01", t:"IEC-Registered Exporter",  b:"Nestler Infra Private Limited holds Importer–Exporter Code AAKCN1585C, issued by the Directorate General of Foreign Trade, enabling direct export operations." },
  { n:"02", t:"Documentation Support",     b:"Commercial invoices, packing lists, certificates of origin and laboratory reports prepared as required by buyers and destination regulations." },
  { n:"03", t:"Logistics Coordination",    b:"Structured movement of material from mining and sourcing regions to Indian ports with focus on shipment traceability and quality consistency." },
  { n:"04", t:"Buyer Profile",             b:"Industrial end-users and trading houses in China and Taiwan seeking repeatable quality and stable long-term mineral supply." },
];

export const MINERALS_LIST = [
  "Quartz (Snow White)",
  "Quartz (High Grade)",
  "Quartz (Glass Grade)",
  "Quartz (Transparent)",
  "Quartz (Metallurgical Grade)",
  "Silica Sand",
  "Barite Ore",
  "Feldspar",
  "Iron Ore — Hematite",
  "Washed China Clay",
  "Pyrite",
  "Other"
];

export const MINERAL_CHIPS = [
  { name:"Quartz",     formula:"SiO₂",         bg:"bg-amber-50",  border:"border-amber-200", dot:"bg-amber-400",  txt:"text-amber-700" },
  { name:"Silica Sand",formula:"SiO₂",         bg:"bg-stone-100", border:"border-stone-300", dot:"bg-stone-500",  txt:"text-stone-700" },
  { name:"Feldspar",   formula:"KAlSi₃O₈",     bg:"bg-blue-50",   border:"border-blue-200",  dot:"bg-blue-400",   txt:"text-blue-700"  },
  { name:"Iron Ore",   formula:"Fe₂O₃",        bg:"bg-red-50",    border:"border-red-200",   dot:"bg-red-400",    txt:"text-red-700"   },
  { name:"China Clay", formula:"Al₂Si₂O₅",     bg:"bg-violet-50", border:"border-violet-200",dot:"bg-violet-400", txt:"text-violet-700"},
  { name:"Pyrite",     formula:"FeS₂",         bg:"bg-emerald-50",border:"border-emerald-200",dot:"bg-emerald-500",txt:"text-emerald-700"},
];

export const FACTS = [
  { l:"Mining Entity",       v:"Nestler Infra Private Limited" },
  { l:"Key Source Regions",  v:"Andhra Pradesh · Karnataka · Bihar" },
  { l:"AP Lease — Location", v:"Appasamudram, Udayagiri Mandal, SPSR Nellore" },
  { l:"Minerals Covered",    v:"Quartz & Feldspar — 17.786 Hectares" },
  { l:"Lease Valid Until",   v:"25-02-2039" },
  { l:"Mining Method (AP)",  v:"Open-cast, manual & semi-mechanised with controlled blasting" },
  { l:"Export Markets",      v:"China · Taiwan" },
];

export const TEAM = [
  { role:"Managing Director", name:"Rajappan Shivakumar", desc:"Leads Nestler Infra Private Limited with experience in mining-linked operations, mineral trade and industrial project execution. Oversees strategy, key customer relationships and governance across the mining division.", contact:false },
  { role:"Mining Operations Lead", name:"Baskar Reddy", desc:"Mining operations and field activities led by Baskar Reddy and team, focusing on sourcing, quality coordination and on-ground execution across Andhra Pradesh, Karnataka and Bihar.", contact:false },
  { role:"Mining Enquiries", name:"Mining Team", desc:"For export enquiries and technical evaluation, contact the mining team directly via email or phone.", contact:true },
];

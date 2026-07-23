export type Product = {
  code: string;
  name: string;
  price: string;
  category: string;
  description: string;
  image: string;
};

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=800&q=80`;

// Real catalogue photos supplied by Abundance Solutions (stored in /public/images/products)
const local = (f: string) => `/images/products/${f}`;

const IPHONE_PRO = local("iphone-pro-backs-purple-black.jpg");
const IPHONE_PRO_MAX = local("iphone-pro-single-purple.jpg");
const IPHONE_STANDARD = local("phone-hand-homescreens.jpg");
const IPHONE_COLORS = local("iphone13-colors-256gb.jpg");
const IPHONE_BOX = local("iphone13-boxes-128gb.jpg");
const SAMSUNG_ULTRA = img("photo-1610945265064-0e34e5519bbf");
const SAMSUNG_NOTE = local("note20-ultra-pink-black.jpg");
const Z_FOLD = img("photo-1662219708489-975e70dcae64");
const CHARGER = img("photo-1583863788434-e58a36330cf0");
const EARBUDS = img("photo-1590658268037-6bf12165a8df");
const ANGLE_GRINDER = local("ingco-angle-grinder-1280w.jpg");
const ANGLE_GRINDER_CORDED = local("ingco-grinders-discs-collage.jpg");
const CUTTING_DISC = local("ingco-grinders-discs-collage.jpg");
const WELDER = img("photo-1504328345606-18adbe6cb1cf");
const PLASMA_CUTTER = local("ingco-plasma-cutter-40a.jpg");
const WELDER_GEN = local("ingco-diesel-welder-gen-photo.jpg");
const GENERATOR = local("ingco-gasoline-generator-2800w-a.jpg");
const THREE_PHASE_GEN = img("photo-1581092160607-ee22731c9c6f");
const PLATE_COMPACTOR = img("photo-1504307651254-35680f356dfd");
const GRASS_TRIMMER = img("photo-1599598425947-5b3055ab8d40");
const ROTARY_HAMMER = local("ingco-rotary-hammer-42v.jpg");
const WATER_PUMP = local("ingco-water-pump-2in.jpg");
const COMPACT_DRILL = local("ingco-drill-16v-m16.jpg");
const IMPACT_DRILL = local("ingco-impact-drill-42v.jpg");
const JCB_3CX = local("jcb-3cx-backhoe-loader.jpg");
const CONCRETE_MIXER_350L = local("abundance-concrete-mixer-350l.jpg");
const EXCAVATOR = img("photo-1495036019936-220b29b930ea");
const BULLDOZER = img("photo-1727863526509-7670e063f308");
const BIG_GENERATOR = img("photo-1581092160607-ee22731c9c6f");
const TAMPING_RAMMER = img("photo-1504307651254-35680f356dfd");

export const products: Product[] = [
  // ===== Mobile Phones =====
  { code: "IP-17PM-512", name: "iPhone 17 Pro Max 512GB", price: "$1,700", category: "Mobile Phones", description: "Brand new iPhone 17 Pro Max 512GB, sealed. Titanium finish, latest A-series chip.", image: IPHONE_PRO_MAX },
  { code: "IP-17-512", name: "iPhone 17 512GB", price: "$1,200", category: "Mobile Phones", description: "Brand new iPhone 17 512GB, sealed and ready.", image: IPHONE_BOX },
  { code: "IP-17AIR-256", name: "iPhone 17 Air 256GB", price: "$1,200", category: "Mobile Phones", description: "iPhone 17 Air 256GB — the slimmest iPhone yet, brand new sealed.", image: IPHONE_STANDARD },
  { code: "IP-15PM-1300", name: "iPhone 15 Pro Max", price: "$1,300", category: "Mobile Phones", description: "iPhone 15 Pro Max, top-spec configuration. Excellent condition.", image: IPHONE_PRO_MAX },
  { code: "IP-15PM", name: "iPhone 15 Pro Max", price: "$1,150", category: "Mobile Phones", description: "iPhone 15 Pro Max, titanium finish. Clean unit.", image: IPHONE_PRO },
  { code: "IP-15P", name: "iPhone 15 Pro", price: "$950", category: "Mobile Phones", description: "iPhone 15 Pro. Powerful A17 Pro chip, ProMotion display.", image: IPHONE_PRO },
  { code: "IP-15", name: "iPhone 15", price: "$900", category: "Mobile Phones", description: "iPhone 15, brand new sealed unit.", image: IPHONE_BOX },
  { code: "IP-14PM-256", name: "iPhone 14 Pro Max 256GB", price: "$900", category: "Mobile Phones", description: "iPhone 14 Pro Max, 256GB storage. Clean, tested unit.", image: IPHONE_PRO_MAX },
  { code: "IP-14P", name: "iPhone 14 Pro", price: "$800", category: "Mobile Phones", description: "iPhone 14 Pro, Dynamic Island, 48MP camera.", image: IPHONE_PRO },
  { code: "IP-13PM", name: "iPhone 13 Pro Max", price: "$650", category: "Mobile Phones", description: "iPhone 13 Pro Max. Reliable flagship, great battery.", image: IPHONE_PRO_MAX },
  { code: "IP-13-256", name: "iPhone 13 (256GB)", price: "$600", category: "Mobile Phones", description: "iPhone 13, 256GB storage, 91% battery health. Excellent condition.", image: IPHONE_COLORS },
  { code: "IP-13", name: "iPhone 13", price: "$550", category: "Mobile Phones", description: "iPhone 13 — clean, tested unit. Multiple colours available.", image: IPHONE_COLORS },
  { code: "IP-12PM", name: "iPhone 12 Pro Max", price: "$550", category: "Mobile Phones", description: "iPhone 12 Pro Max. Great value flagship.", image: IPHONE_PRO_MAX },
  { code: "IP-11", name: "iPhone 11", price: "$420", category: "Mobile Phones", description: "iPhone 11 — dependable everyday phone, clean unit.", image: IPHONE_STANDARD },

  { code: "SM-ZF7-1TB", name: "Samsung Z Fold 7 1TB", price: "$1,900", category: "Mobile Phones", description: "Samsung Galaxy Z Fold 7 with 1TB storage. Foldable flagship, brand new.", image: Z_FOLD },
  { code: "SM-S24U", name: "Samsung Galaxy S24 Ultra", price: "$1,100", category: "Mobile Phones", description: "Samsung Galaxy S24 Ultra with S-Pen. Premium flagship.", image: SAMSUNG_ULTRA },
  { code: "SM-S23U", name: "Samsung Galaxy S23 Ultra", price: "$900", category: "Mobile Phones", description: "Samsung Galaxy S23 Ultra with S-Pen. Excellent condition.", image: SAMSUNG_ULTRA },
  { code: "SM-S21U", name: "Samsung Galaxy S21 Ultra", price: "$400", category: "Mobile Phones", description: "Samsung Galaxy S21 Ultra. Great value flagship.", image: SAMSUNG_ULTRA },
  { code: "SM-N20U", name: "Samsung Galaxy Note 20 Ultra", price: "$400", category: "Mobile Phones", description: "Samsung Galaxy Note 20 Ultra with S-Pen. Clean unit.", image: SAMSUNG_NOTE },

  // ===== Accessories =====
  { code: "ACC-CHG-35", name: "35W iPhone Charger", price: "$30", category: "Accessories", description: "Genuine 35W USB-C fast charging adapter for iPhone.", image: CHARGER },
  { code: "ACC-OP-ORAIMO", name: "Openpods Oraimo", price: "$50", category: "Accessories", description: "Oraimo OpenPods — open-ear wireless earbuds. Was $55.", image: EARBUDS },
  { code: "ACC-EP-ORAIMO", name: "EarPods Wireless Oraimo", price: "$20", category: "Accessories", description: "Oraimo wireless EarPods with powerful bass. Was $25.", image: EARBUDS },

  // ===== Professional Tools (INGCO) =====
  { code: "ING-AG-1280", name: "INGCO Li-Ion Angle Grinder 1280W 115mm", price: "$181", category: "Professional Tools", description: "INGCO cordless Li-Ion angle grinder, 1280W, 115mm disc. Includes 2 x 2.0Ah batteries and charger.", image: ANGLE_GRINDER },
  { code: "ING-AG-2400", name: "INGCO Angle Grinder 2400W 230mm", price: "$91.69", category: "Professional Tools", description: "Heavy-duty 2400W angle grinder with 230mm disc for large cutting and grinding jobs. VAT incl.", image: ANGLE_GRINDER_CORDED },
  { code: "ING-AG-900", name: "INGCO Angle Grinder 900W 125mm", price: "$41.55", category: "Professional Tools", description: "Compact 900W angle grinder, 125mm disc. Ideal everyday workshop grinder. VAT incl.", image: ANGLE_GRINDER_CORDED },
  { code: "ING-RH-42V", name: "INGCO Li-Ion Rotary Hammer 42V 26mm", price: "$180.64", category: "Professional Tools", description: "INGCO cordless Li-Ion rotary hammer, 42V, 26mm. Battery & charger included. VAT incl.", image: ROTARY_HAMMER },
  { code: "ING-WP-2IN", name: "INGCO Gasoline Water Pump 2\"", price: "$218.35", category: "Professional Tools", description: "INGCO GWP202 gasoline water pump, 50mm/2\", 7.0HP engine, 550L/min, 32m max head lift. VAT incl.", image: WATER_PUMP },
  { code: "ING-PC-GAS", name: "INGCO Gasoline Plate Compactor", price: "$72", category: "Professional Tools", description: "INGCO gasoline-powered plate compactor for compacting soil, gravel and paving.", image: PLATE_COMPACTOR },
  { code: "ING-GT-CORD", name: "INGCO Cordless Grass Trimmer", price: "$10.74", category: "Professional Tools", description: "INGCO cordless grass trimmer — lightweight, easy to handle.", image: GRASS_TRIMMER },
  { code: "ING-WLD-SET", name: "INGCO Welding Machine Set", price: "$100", category: "Professional Tools", description: "INGCO welding machine bundle with auto-darkening goggles and accessories.", image: WELDER },
  { code: "ING-PLC-40A", name: "INGCO Inverter Plasma Cutter 40A", price: "$282.27", category: "Professional Tools", description: "INGCO Super IGBT inverter plasma cutter, 40A, 220-240V, cuts up to 12mm. General cutting. VAT incl.", image: PLASMA_CUTTER },
  { code: "ING-CD-16V", name: "INGCO Compact Brushless Cordless Drill 16V", price: "$84.73", category: "Professional Tools", description: "INGCO M16 compact brushless cordless drill, 16V, 60N.m, spindle lock, 2 x 2.0Ah batteries & charger included. VAT incl.", image: COMPACT_DRILL },
  { code: "ING-ID-42V", name: "INGCO Cordless Brushless Impact Drill 42V", price: "$114.95", category: "Professional Tools", description: "INGCO 42V compact brushless impact drill, 69N.m impact function, spindle lock, drill bit set, battery & charger included. VAT incl.", image: IMPACT_DRILL },
  { code: "ING-CD-115", name: "Abrasive Metal Cutting Disc 115mm (25pcs)", price: "$11.91", category: "Professional Tools", description: "INGCO 115mm abrasive metal cutting discs — 25 pieces per set. VAT incl.", image: CUTTING_DISC },
  { code: "ING-CD-230", name: "Abrasive Metal Cutting Disc 230mm", price: "$1.42", category: "Professional Tools", description: "INGCO 230mm abrasive metal cutting disc. VAT incl.", image: CUTTING_DISC },

  // ===== Industrial Equipment =====
  { code: "IND-WG-DIESEL", name: "Diesel Welder Generator", price: "$1,650", category: "Industrial Equipment", description: "Single-phase 220-240V diesel welder generator, 4200W. Welds and powers your site.", image: WELDER_GEN },
  { code: "IND-GEN-INGCO", name: "INGCO Petrol Generator", price: "$600", category: "Industrial Equipment", description: "INGCO petrol generator for site, home and small business backup power.", image: GENERATOR },
  { code: "IND-3PH-10K", name: "3 Phase Generator 10Kva", price: "$2,500", category: "Industrial Equipment", description: "10Kva three-phase diesel generator for commercial and industrial use.", image: THREE_PHASE_GEN },

  // ===== Heavy Equipment & Earthmoving =====
  { code: "HEQ-JCB-3CX", name: "JCB 3CX Backhoe Loader", price: "$65,000", category: "Industrial Equipment", description: "Original brand new JCB 3CX Backhoe Loader — 3-in-1 loader, excavator and backhoe. Ex stock, ready for export. 50% deposit to confirm order, balance on delivery, lead time within 8 weeks.", image: JCB_3CX },
  { code: "HEQ-EXC", name: "Excavator", price: "POA", category: "Industrial Equipment", description: "Hydraulic excavator for digging, trenching, demolition and earthmoving projects. Available for purchase or hire — price on application.", image: EXCAVATOR },
  { code: "HEQ-DOZER", name: "Bulldozer", price: "POA", category: "Industrial Equipment", description: "Heavy-duty bulldozer for grading, land clearing and earthmoving. Available for purchase or hire — price on application.", image: BULLDOZER },
  { code: "IND-GEN-30KVA", name: "30Kva Diesel Generator", price: "POA", category: "Industrial Equipment", description: "30Kva diesel generator for medium commercial and industrial backup power. Price on application — contact us for a quote.", image: BIG_GENERATOR },
  { code: "IND-GEN-50KVA", name: "50Kva Diesel Generator", price: "POA", category: "Industrial Equipment", description: "50Kva diesel generator for larger commercial sites and factories. Price on application — contact us for a quote.", image: BIG_GENERATOR },
  { code: "IND-GEN-100KVA", name: "100Kva Diesel Generator", price: "POA", category: "Industrial Equipment", description: "100Kva heavy-duty diesel generator for industrial plants and large commercial premises. Price on application — contact us for a quote.", image: BIG_GENERATOR },
  { code: "IND-CM-350L", name: "350 Litre Electric Concrete Mixer", price: "$2,300", category: "Industrial Equipment", description: "350 litre electric concrete mixer, powerful motor, strong steel drum, ideal for medium to large construction projects. VAT inclusive.", image: CONCRETE_MIXER_350L },
  { code: "IND-TR-GAS", name: "Gasoline Tamping Rammer (Jumping Jack)", price: "POA", category: "Industrial Equipment", description: "Petrol-powered tamping rammer / jumping jack compactor for trenches, footings and confined-space soil compaction. Price on application — contact us for a quote.", image: TAMPING_RAMMER },
];

export const solarPackages = [
  { name: "3Kva Lite", price: "From $1,850", panels: "4 x 450W", battery: "2.4kWh Lithium", inverter: "3Kva Hybrid", powers: "Lights, TV, Fridge, WiFi, Small Appliances" },
  { name: "3Kva Premium", price: "From $2,650", panels: "6 x 450W", battery: "5.12kWh Lithium", inverter: "3Kva Hybrid", powers: "Full home lighting, fridge, freezer, entertainment, borehole" },
  { name: "6.2Kva", price: "From $4,900", panels: "10 x 450W", battery: "10kWh Lithium", inverter: "6.2Kva Hybrid", powers: "Large home, AC, geyser, workshop tools" },
  { name: "10Kva Lite", price: "From $7,200", panels: "14 x 450W", battery: "10kWh Lithium", inverter: "10Kva Hybrid", powers: "Large home / small business, multiple ACs, pumps" },
  { name: "10Kva Premium", price: "From $9,800", panels: "18 x 450W", battery: "15kWh Lithium", inverter: "10Kva Hybrid", powers: "Business premises, guesthouses, commercial equipment" },
];

// Daily hire rates — as listed on the Abundance Solutions hire poster
export const hireEquipment = [
  { name: "3Kva Generator", rate: "$30", unit: "/day" },
  { name: "6.5Kva Generator", rate: "$40", unit: "/day" },
  { name: "8.5Kva Generator", rate: "$60", unit: "/day" },
  { name: "10Kva Generator", rate: "$80", unit: "/day" },
  { name: "16Kva Generator", rate: "$120", unit: "/day" },
  { name: "30Kva Generator", rate: "$150", unit: "/day" },
  { name: "50Kva Generator", rate: "$170", unit: "/day" },
  { name: "80Kva Generator", rate: "$250", unit: "/day" },
  { name: "100Kva Generator", rate: "$450", unit: "/day" },
  { name: "Plate Compactor (Big)", rate: "$60", unit: "/day" },
  { name: "Plate Compactor (Small)", rate: "$40", unit: "/day" },
  { name: "Water Pump", rate: "$40", unit: "/day" },
  { name: "Jumping Jack", rate: "$50", unit: "/day" },
  { name: "Concrete Mixer", rate: "$85", unit: "/day" },
];

export const earthMovingHire = [
  { name: "Dozer", note: "Earth moving — POA" },
  { name: "TLB", note: "Earth moving — POA" },
  { name: "Excavator", note: "Earth moving — POA" },
  { name: "Bomag Roller", note: "Compaction — POA" },
];

// Product catalogue data — sourced from Siyak Steel International's
// real product line (carried over from the company's existing site).
// Image fields are left as placeholders for client-supplied photography.

export const productCategories = [
  {
    slug: "butt-welded-fittings",
    name: "Butt Welded Fittings",
    short: "Elbows, tees, reducers & caps engineered for high-pressure piping circuits.",
    grades: ["ASTM A234", "A403 WP304/316", "Duplex 2205", "Alloy 20"],
    sizes: "1/2\" NB to 48\" NB, SCH 5S to SCH XXS",
    standards: ["ANSI/ASME B16.9", "MSS-SP-43", "ANSI B16.28"],
    items: ["90° & 45° Elbows", "Long & Short Radius Bends", "Equal & Reducing Tees", "Concentric & Eccentric Reducers", "Caps", "Stub Ends"],
  },
  {
    slug: "flanges",
    name: "Flanges",
    short: "Precision-forged flanges in every face and pressure class for leak-tight joints.",
    grades: ["ASTM A182 F304/316/L", "F51 Duplex", "F44 Super Duplex", "Monel 400", "Inconel 625"],
    sizes: "1/2\" NB to 60\" NB, Class 150 to 2500",
    standards: ["ANSI B16.5", "ANSI B16.47 Series A & B", "BS 4504", "DIN 2576"],
    items: ["Slip-On", "Weld Neck", "Blind", "Socket Weld", "Lap Joint", "Threaded", "Spectacle Blind", "Orifice Flanges"],
  },
  {
    slug: "forged-fittings",
    name: "Forged Fittings",
    short: "Socket-weld & threaded forged fittings built for high-pressure instrumentation lines.",
    grades: ["ASTM A105", "A182 F304/316", "Alloy Steel F11/F22"],
    sizes: "1/8\" to 4\", Class 2000/3000/6000/9000",
    standards: ["ASME B16.11", "MSS SP-79", "MSS SP-83"],
    items: ["Elbows", "Tees", "Couplings", "Unions", "Plugs", "Bushings", "Swage Nipples"],
  },
  {
    slug: "fasteners",
    name: "Fasteners",
    short: "Stud bolts, hex bolts & nuts manufactured to exacting torque and corrosion specs.",
    grades: ["SS 304/304L/316/316L", "B7/B8/B8M", "Duplex & Super Duplex"],
    sizes: "M6 to M100 / 1/4\" to 4\"",
    standards: ["ASTM A193", "A194", "ASME B18.2.1"],
    items: ["Stud Bolts", "Hex Bolts", "Square Bolts", "Hex Nuts", "T-Head Bolts", "U-Bolts", "Foundation Bolts"],
  },
  {
    slug: "plates-sheets",
    name: "Plates & Sheets",
    short: "Hot & cold rolled sheets, plates and coils stocked across a wide thickness range.",
    grades: ["SS 304/316/321/410/430", "Carbon Steel", "Alloy Steel", "Nickel Alloys"],
    sizes: "0.5mm to 200mm thick, up to 3000mm width",
    standards: ["ASTM A240", "A480", "NACE MR 01-75"],
    items: ["Hot Rolled Plates", "Cold Rolled Sheets", "Chequered Plates", "Coils", "Clad Plates"],
  },
  {
    slug: "pipes-tubes",
    name: "Pipes & Tubes",
    short: "Seamless & welded pipes engineered for pressure-critical transport lines.",
    grades: ["SS 304/316/317L", "Duplex 2205/2507", "Carbon Steel A106", "Nickel Alloys"],
    sizes: "1/8\" NB to 24\" NB",
    standards: ["ASTM A312", "A358", "A790", "ASME B36.10/19"],
    items: ["Seamless Pipes", "ERW/EFW Welded Pipes", "U-Tubes", "Heat Exchanger Tubes", "Instrumentation Tubing"],
  },
  {
    slug: "round-bar-wire",
    name: "Round Bar & Wire",
    short: "Bright bars and wires precision-finished for machining and fabrication.",
    grades: ["SS 303/304/316/410/630", "Alloy Steel", "Carbon Steel"],
    sizes: "3mm to 400mm dia.",
    standards: ["ASTM A276", "A479", "AISI Standards"],
    items: ["Round Bars", "Square Bars", "Hexagonal Bars", "Flat Bars", "Wire & Wire Rod"],
  },
  {
    slug: "perforated-sheets",
    name: "Perforated Sheets",
    short: "Custom-perforated sheets for filtration, architecture and screening applications.",
    grades: ["SS 304/316", "Mild Steel", "Aluminium"],
    sizes: "Custom hole patterns & sheet sizes on request",
    standards: ["As per customer drawing"],
    items: ["Round Hole", "Square Hole", "Slotted Hole", "Decorative Patterns"],
  },
  {
    slug: "electropolished-fittings",
    name: "Electropolished Fittings",
    short: "Mirror-finish fittings engineered for pharma, dairy and high-purity process lines.",
    grades: ["SS 304/316L"],
    sizes: "1/2\" to 12\" NB",
    standards: ["ASME BPE", "3-A Sanitary Standards"],
    items: ["Tri-Clamp Fittings", "Elbows", "Tees", "Reducers", "Ferrules"],
  },
  {
    slug: "electropolished-pipe",
    name: "Electropolished Pipe",
    short: "High-purity polished tubing for sanitary and semiconductor-grade systems.",
    grades: ["SS 304/316L"],
    sizes: "1/2\" to 12\" NB, Ra <20 on request",
    standards: ["ASME BPE", "SEMI F20"],
    items: ["Sanitary Tubing", "Polished Process Pipe"],
  },
  {
    slug: "wire-mesh",
    name: "Wire Mesh",
    short: "Woven and welded mesh for filtration, sieving and structural reinforcement.",
    grades: ["SS 304/316", "Carbon Steel", "Galvanized Steel"],
    sizes: "Custom mesh count & wire diameter",
    standards: ["ASTM E2016", "ISO 9044"],
    items: ["Woven Wire Mesh", "Welded Mesh", "Crimped Mesh", "Filter Discs"],
  },
  {
    slug: "instrument-fittings",
    name: "Instrument Fittings",
    short: "Compression & tube fittings engineered for precise instrumentation control lines.",
    grades: ["SS 316", "Brass", "Monel"],
    sizes: "1/8\" to 2\" tube OD",
    standards: ["Manufacturer interchange standards"],
    items: ["Compression Fittings", "Ball Valves", "Needle Valves", "Manifolds"],
  },
  {
    slug: "valves",
    name: "Valves",
    short: "Ball, gate, globe and check valves rated for demanding industrial duty cycles.",
    grades: ["SS 304/316", "Carbon Steel", "Alloy Steel"],
    sizes: "1/2\" to 24\" NB, Class 150 to 1500",
    standards: ["API 6D", "ASME B16.34", "BS 5351"],
    items: ["Ball Valves", "Gate Valves", "Globe Valves", "Check Valves", "Butterfly Valves"],
  },
];

export const industries = [
  {
    name: "Oil & Gas",
    desc: "Pressure-rated piping components engineered for upstream, midstream and downstream operations.",
  },
  {
    name: "Power Plants",
    desc: "High-temperature alloy components built to withstand continuous thermal cycling.",
  },
  {
    name: "Construction",
    desc: "Structural-grade bars, sheets and fasteners for large-scale infrastructure projects.",
  },
  {
    name: "Ship Building",
    desc: "Corrosion-resistant marine-grade fittings and plates for hull and deck systems.",
  },
  {
    name: "Refineries",
    desc: "Process-critical fittings and valves engineered for extreme pressure and chemical exposure.",
  },
  {
    name: "Pharma & Dairy",
    desc: "Electropolished, sanitary-grade tubing and fittings for high-purity process lines.",
  },
];

export const stats = [
  { label: "Years of Trade", value: 25, suffix: "+" },
  { label: "Countries Served", value: 40, suffix: "+" },
  { label: "Tonnes Stocked", value: 12000, suffix: "+" },
  { label: "Product Lines", value: 13, suffix: "" },
];

export const whyUs = [
  {
    title: "Largest Inventory",
    desc: "A deep, ready-to-ship stock across every product line keeps your project on schedule, not on backorder.",
  },
  {
    title: "Quality Assurance",
    desc: "Every batch is tested and documented under an ISO 9001:2015 quality system before it leaves our warehouse.",
  },
  {
    title: "Sourcing & Packaging",
    desc: "Materials are sourced, inspected and packed to withstand long-haul export without compromise.",
  },
  {
    title: "Third-Party Inspection",
    desc: "Independent inspection agencies verify every consignment, with full test certificates supplied as standard.",
  },
  {
    title: "On-Time Delivery",
    desc: "Stringent dimensional control and planned logistics mean delivery dates that hold, every time.",
  },
  {
    title: "Customer Support",
    desc: "A dedicated technical team stays engaged from enquiry to delivery, and well beyond it.",
  },
];

export const companyInfo = {
  name: "Siyak Steel International",
  tagline: "Engineering trust into every alloy",
  certification: "ISO 9001:2015 Certified Company",
  address: "Building No. 47, 1st Floor, Office No. 5, 5th Kumbharwada Lane, Mumbai – 400004, India",
  phones: ["+91 22 6615 1478", "+91 22 6659 5225", "+91 98209 76537"],
  emails: ["info@siyaksteel.com", "siyaksteel@gmail.com"],
  whatsapp: "919820976537",
};

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  summary: string;
  body: string;
  image: string;
  mount: string;
  bladeOptions: string[];
  beltWidth: string;
  speed: string;
  applications: string[];
  features: string[];
  specs: { label: string; value: string }[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "primary-scraper",
    name: "Primary Belt Cleaner",
    shortName: "Primary",
    category: "Head pulley",
    tagline: "Takes the bulk of the carry-back at the discharge pulley.",
    summary:
      "Torsion-mounted pre-cleaner with segmented polyurethane blades, set on the head pulley face to peel off 60–70% of clinging material before it rides the return.",
    body: "The primary cleaner sits on the face of the head pulley, just below the material trajectory. A positive rake angle (typically 30–45°) lets the blade peel wet or sticky fines without gouging the cover. Segmented blades follow worn or cupped belts; a torsion tensioner holds pressure as the urethane wears. Built in Pune to the belt width, pulley diameter, and material you actually run.",
    image: "/images/primary.jpg",
    mount: "Head pulley face, discharge side",
    bladeOptions: [
      "Polyurethane, 82–95A",
      "Abrasion-resistant PU",
      "High-temp PU (to 80°C)",
    ],
    beltWidth: "500–2000 mm",
    speed: "Up to 4.5 m/s standard; 6 m/s on request",
    applications: ["Cement", "Coal", "Iron ore", "Aggregates", "Fertilizer"],
    features: [
      "Segmented blades track belt cupping and worn covers",
      "Torsion tensioner — no tools for routine re-tension",
      "Slide-out blade cartridge for a single-shift change",
      "Frames in mild steel (painted) or SS304 for corrosive plants",
    ],
    specs: [
      { label: "Position", value: "Head pulley, 3–5 o'clock" },
      { label: "Rake", value: "Positive 30–45°" },
      { label: "Blade width", value: "150 mm segments" },
      { label: "Tensioning", value: "Torsion or spring" },
      { label: "Fastener belts", value: "Yes — PU only" },
    ],
  },
  {
    slug: "secondary-scraper",
    name: "Secondary Belt Scraper",
    shortName: "Secondary",
    category: "Return run",
    tagline: "Carbide or urethane tips that finish the clean after the primary.",
    summary:
      "Independent spring-loaded arms with tungsten-carbide or polyurethane tips, mounted just after the head pulley on the return. Negative rake so the blade shears fines instead of biting the cover.",
    body: "What the primary leaves behind is a thin, often abrasive film. The secondary cleaner sits on the return run, typically 100–250 mm past the pulley, with a shallow negative rake (3–15°). Segmented carbide tips handle clinker, sinter, and iron ore; urethane tips suit wet coal and belts with mechanical fasteners. A hold-down roller upstream keeps the belt from flapping into the tips.",
    image: "/images/secondary.jpg",
    mount: "Return belt, just after head pulley",
    bladeOptions: [
      "Tungsten carbide tips",
      "Polyurethane tips",
      "Ceramic tips for fine powder",
    ],
    beltWidth: "500–2000 mm",
    speed: "Up to 5 m/s (carbide); 3.5 m/s (PU on fasteners)",
    applications: ["Clinker", "Iron ore", "Coal", "Sinter", "Limestone"],
    features: [
      "Independent arms follow belt contour and splice steps",
      "Carbide, ceramic, or PU tips — matched to the material",
      "Safe on vulcanised splices; PU option for clip joints",
      "Quick-release cartridge, no need to drop the stringer",
    ],
    specs: [
      { label: "Position", value: "Return, 100–250 mm past pulley" },
      { label: "Rake", value: "Negative 3–15°" },
      { label: "Tip pitch", value: "150 mm independent arms" },
      { label: "Tensioning", value: "Spring or air" },
      { label: "Hold-down", value: "Optional roller" },
    ],
  },
  {
    slug: "internal-scraper",
    name: "Internal Belt Scraper",
    shortName: "Internal",
    category: "Inside the loop",
    tagline: "Sweeps the dirty side of the belt before it reaches the tail.",
    summary:
      "Diagonal or in-line internal cleaner that strips material riding on the inner cover, protecting the tail pulley from build-up, mis-tracking, and cover damage.",
    body: "Carry-back is not only on the carrying cover. Fines that wrap around the pulley or fall through skirt gaps ride the inner face toward the tail. An internal scraper, mounted between the stringers on the return, shears that film off before it packs the tail pulley. Diagonal (bias) units discharge to one side where walkways are tight; straight units suit wider galleries.",
    image: "/images/internal.jpg",
    mount: "Return strand, inner cover, ahead of tail",
    bladeOptions: ["Polyurethane", "Rubber", "Chemical-resistant PU"],
    beltWidth: "500–1800 mm",
    speed: "Up to 4 m/s",
    applications: ["Coal", "Cement", "Fertilizer", "Ports"],
    features: [
      "Protects tail pulley lagging from packed fines",
      "Diagonal or straight blade to match gallery access",
      "Low-profile frame for tight return clearances",
      "Replaceable blade without dropping idlers",
    ],
    specs: [
      { label: "Position", value: "Inner return, 1–3 m before tail" },
      { label: "Geometry", value: "Straight or bias" },
      { label: "Clearance", value: "From 180 mm" },
      { label: "Discharge", value: "One side or both" },
    ],
  },
  {
    slug: "v-plough",
    name: "V-Plough Internal Scraper",
    shortName: "V-Plough",
    category: "Return · tail protection",
    tagline: "V-blade that sheds tramp off the return before the tail pulley.",
    summary:
      "A V-shaped plough on the return strand, just ahead of the tail pulley. Lumps, spilled rock, and tramp metal are swept to both sides instead of being nipped into the pulley.",
    body: "A lump of clinker or a dropped idler roll on the return will punch through the belt the moment it hits the tail pulley nip. The V-plough sits on the dirty side of the return, nose pointing upstream, and sheds that material to both walkways. Hinged frames fold down in low galleries. Rubber for general duty; urethane where the belt is fast or the material is sharp.",
    image: "/images/vplough.jpg",
    mount: "Return strand, 1–2 m before tail pulley",
    bladeOptions: ["Rubber", "Urethane", "Hinged low-profile"],
    beltWidth: "500–2000 mm",
    speed: "Up to 5 m/s",
    applications: ["Mining", "Cement", "Power", "Ports", "Steel"],
    features: [
      "Stops tramp from entering the tail-pulley nip",
      "Hinged frame for low-clearance returns",
      "Reversible blade — flip when the leading edge wears",
      "Diagonal plough option where one-side discharge is required",
    ],
    specs: [
      { label: "Position", value: "Return, 1–2 m before tail" },
      { label: "Geometry", value: "V or diagonal" },
      { label: "Blade", value: "Rubber or urethane" },
      { label: "Duty", value: "Plant to mine-duty frames" },
    ],
  },
  {
    slug: "belt-cleaning-system",
    name: "Complete Belt Cleaning System",
    shortName: "System",
    category: "Primary + secondary + plough",
    tagline: "A matched set: pre-cleaner, finisher, and tail protection.",
    summary:
      "Specified as a package for one conveyor — primary at the head, secondary on the return, V-plough at the tail — with blades, tensioners, and spares sized to the same belt.",
    body: "Carry-back is a system problem. A primary alone leaves a film; a secondary alone loads too fast; a plough does nothing for the discharge. We size the three together against belt width, speed, material, splice type, and pulley diameter, then ship frames, blades, and a spare kit that a fitter can install in a planned outage. One drawing, one set of mounting holes, one phone number for blades.",
    image: "/images/system.jpg",
    mount: "Head pulley, return, and tail — matched",
    bladeOptions: ["Application-matched PU / carbide / ceramic"],
    beltWidth: "500–2000 mm",
    speed: "Sized to the conveyor",
    applications: ["Cement", "Power", "Mining", "Steel", "Ports"],
    features: [
      "Single specification covering head, return, and tail",
      "Shared spare-blade kit across the conveyor",
      "Installation drawing with hole centres and pullies",
      "Commissioning notes for tension and rake",
    ],
    specs: [
      { label: "Scope", value: "Primary + secondary + V-plough" },
      { label: "Spares", value: "One blade set included" },
      { label: "Drawings", value: "GA + hole pattern" },
      { label: "Lead time", value: "Built to order in Pune" },
    ],
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const MATERIALS = [
  { id: "cement", label: "Cement / limestone / fly ash", family: "dusty" },
  { id: "clinker", label: "Clinker", family: "abrasive" },
  { id: "coal-dry", label: "Dry coal", family: "dusty" },
  { id: "coal-wet", label: "Wet / sticky coal", family: "sticky" },
  { id: "iron-ore", label: "Iron ore / sinter", family: "abrasive" },
  { id: "aggregates", label: "Aggregates / crushed stone", family: "abrasive" },
  { id: "clay", label: "Clay / bauxite / wet fines", family: "sticky" },
  { id: "fertilizer", label: "Fertilizer / salts", family: "corrosive" },
] as const;

export const BELT_WIDTHS = [500, 650, 800, 1000, 1200, 1400, 1600, 1800, 2000] as const;

export const SPEEDS = [
  { id: "slow", label: "Under 2.5 m/s", ms: 2 },
  { id: "mid", label: "2.5–4 m/s", ms: 3.5 },
  { id: "fast", label: "4–6 m/s", ms: 5 },
] as const;

export type SizingInput = {
  width: (typeof BELT_WIDTHS)[number];
  materialId: (typeof MATERIALS)[number]["id"];
  speedId: (typeof SPEEDS)[number]["id"];
  fasteners: boolean;
};

export type SizingResult = {
  primary: string;
  secondary: string;
  plough: string;
  frame: string;
  segments: number;
  notes: string[];
  products: string[];
};

export function sizeSystem(input: SizingInput): SizingResult {
  const material = MATERIALS.find((m) => m.id === input.materialId) ?? MATERIALS[0];
  const speed = SPEEDS.find((s) => s.id === input.speedId) ?? SPEEDS[0];
  const segments = Math.max(4, Math.round(input.width / 150));
  const notes: string[] = [];
  const products = ["primary-scraper", "secondary-scraper", "v-plough"];

  let primary = "Segmented polyurethane primary, 82A";
  if (material.family === "sticky") {
    primary = "One-piece or wide-segment PU primary, 85–90A (wet material)";
    notes.push("Sticky fines load a segmented blade at the joints — a wider PU face holds a cleaner edge.");
  } else if (material.family === "abrasive") {
    primary = "Abrasion-resistant PU primary, 95A, segmented";
  } else if (material.family === "corrosive") {
    primary = "Chemical-resistant PU primary on an SS304 frame";
  }

  let secondary = "Segmented PU secondary";
  if (input.fasteners) {
    secondary = "Polyurethane-tipped secondary (carbide not used on clip joints)";
    notes.push("Mechanical fasteners rule out carbide tips. PU secondary + a hold-down roller.");
  } else if (material.family === "dusty") {
    secondary = "Ceramic-tipped secondary for fine powder";
  } else if (material.family === "abrasive" || speed.ms >= 4) {
    secondary = "Tungsten-carbide secondary, independent arms";
  } else if (material.family === "sticky") {
    secondary = "Carbide secondary with a hold-down roller";
    notes.push("Add a hold-down roller so a flapping return does not skip the tips.");
  }

  const plough =
    input.width >= 1400
      ? "Mine-duty V-plough, urethane blade, hinged"
      : "Plant-duty V-plough, rubber or urethane";

  const frame =
    material.family === "corrosive"
      ? "SS304 frames and hardware"
      : speed.ms >= 4 || input.width >= 1400
        ? "Heavy MS frame, painted, with extra bracing"
        : "Standard MS frame, painted";

  if (speed.ms >= 4) {
    notes.push("At 4 m/s and above, carbide secondary and a stiff primary tensioner are the baseline.");
  }
  if (input.width >= 1600) {
    notes.push("Wide belts need a centre support on the primary pole to keep blade pressure even.");
  }

  return { primary, secondary, plough, frame, segments, notes, products };
}

export type Industry = {
  slug: string;
  name: string;
  image: string;
  summary: string;
  issues: string[];
  products: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "cement",
    name: "Cement & clinker",
    image: "/images/cement.jpg",
    summary:
      "Hot, abrasive clinker and dry limestone dust. Carry-back here packs pulleys and buries return idlers within a shift.",
    issues: ["Hot clinker at the cooler", "Fine limestone dust", "Steep gallery conveyors"],
    products: ["primary-scraper", "secondary-scraper", "v-plough"],
  },
  {
    slug: "power",
    name: "Thermal power",
    image: "/images/power.jpg",
    summary:
      "Wet coal in the monsoon, dry dust in summer. Unclean belts track off, trip the yard, and send coal into the drain.",
    issues: ["Seasonal wet coal", "Yard conveyors, long centres", "Tail-pulley packing"],
    products: ["primary-scraper", "internal-scraper", "v-plough"],
  },
  {
    slug: "mining",
    name: "Mining & ore",
    image: "/images/mining.jpg",
    summary:
      "Iron ore, bauxite, and overburden on overland belts. Tramp and lumps on the return will punch a hole at the tail.",
    issues: ["High tonnage, wide belts", "Tramp on the return", "Abrasive fines"],
    products: ["secondary-scraper", "v-plough", "belt-cleaning-system"],
  },
  {
    slug: "steel",
    name: "Steel & sinter",
    image: "/images/workshop.jpg",
    summary:
      "Sinter, coke, and flux. Carbide secondaries and a plough in front of every tail pulley are the usual plant standard.",
    issues: ["Sinter fines", "Coke breeze", "Tight transfer towers"],
    products: ["primary-scraper", "secondary-scraper", "v-plough"],
  },
  {
    slug: "ports",
    name: "Ports & terminals",
    image: "/images/hero.jpg",
    summary:
      "Ship loaders and stacker-reclaimers see changing cargos. Blades have to come off quickly between vessels.",
    issues: ["Mixed cargos", "Salt air", "Fast blade changes"],
    products: ["belt-cleaning-system", "primary-scraper", "internal-scraper"],
  },
  {
    slug: "fertilizer",
    name: "Fertilizer & chemicals",
    image: "/images/internal.jpg",
    summary:
      "Hygroscopic, corrosive salts that weld themselves to the cover. Chemical-resistant PU on stainless frames.",
    issues: ["Corrosion", "Hygroscopic build-up", "Wash-down duty"],
    products: ["primary-scraper", "internal-scraper", "belt-cleaning-system"],
  },
];

import { img } from "@/lib/format";
import { CATEGORIES, type CategorySlug } from "./categories";

export type RoomType = "Living Room" | "Bedroom" | "Dining Room" | "Home Office" | "Outdoor";
export type MaterialType = "Wood" | "Fabric" | "Metal" | "Glass" | "Marble" | "Rattan & Cane" | "Ceramic" | "Textile";

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: CategorySlug;
  price: number;
  originalPrice?: number;
  images: string[];
  colours: string[];
  dimensions: string;
  material: string;
  materialTypes: MaterialType[];
  room: RoomType;
  stock: number;
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  tags: string[];
  features: string[];
  care: string[];
  order: number;
};

export const COLOUR_HEX: Record<string, string> = {
  Ivory: "#EFE8DC",
  Sand: "#D8C7B0",
  Oak: "#B58A5E",
  Walnut: "#5C4033",
  Espresso: "#382A22",
  Charcoal: "#3A3A3A",
  "Olive Grey": "#777866",
  White: "#FFFFFF",
  Black: "#1E1E1E",
  "Stone Grey": "#A9A59C",
  Terracotta: "#B5654A",
  Sage: "#A3AB8C",
  Navy: "#2F3B52",
  Cognac: "#8B5A33",
  "Natural Cane": "#D2B48C",
  Brass: "#B08D57",
  Clay: "#C08B6E",
  Mist: "#C9CDC8",
};

/** Photo pools per category (local files in /public/images). Photography is illustrative lifestyle imagery. */
const POOLS: Record<CategorySlug, number[]> = {
  sofas: [276746, 8987432, 13675290, 17586950, 29012619],
  "sectional-sofas": [276566, 25237143, 7587783, 20653874],
  armchairs: [33740273, 37652587, 6758354, 16666312],
  beds: [33312398, 9893931, 7546281, 7587775],
  "bedside-tables": [34422202, 19980080, 545048],
  wardrobes: [5404925, 90319, 7546281],
  "dining-tables": [3935326, 12119318, 14598479, 29304261],
  "dining-chairs": [29917912, 8113029, 6748972],
  "coffee-tables": [10223577, 28542161, 7607461],
  "side-tables": [545048, 14063637, 6044978],
  "tv-units": [36871613, 37834298, 19866446],
  bookshelves: [17390716, 34046705, 40457230],
  "office-desks": [13075330, 1128207, 36123565, 15062127],
  "office-chairs": [31726674, 31726663, 1957477],
  "outdoor-furniture": [12715508, 238385, 11888487, 8041135],
  lamps: [10821415, 32684360, 2332909],
  mirrors: [15269290, 29149067, 8681053],
  rugs: [18470969, 18038065, 1239298],
  "home-decor": [32002937, 19341648, 7674557],
};

const COPY: Record<CategorySlug, { features: string[]; care: string[] }> = {
  sofas: {
    features: ["Deep, supportive seat cushions", "Removable back cushions for easy shaping", "Slim track arms for a clean profile", "Tapered legs that lift the sofa off the floor"],
    care: ["Vacuum gently with a soft brush attachment", "Blot spills immediately with a clean dry cloth", "Keep away from direct, prolonged sunlight", "Rotate and plump cushions regularly"],
  },
  "sectional-sofas": {
    features: ["Generous corner seating for family gatherings", "Reversible chaise layout", "High-resilience foam seat cushions (demo specification)", "Concealed connectors keep sections aligned"],
    care: ["Vacuum weekly with a soft brush attachment", "Blot spills; avoid rubbing", "Keep away from direct heat sources", "Fluff and rotate cushions periodically"],
  },
  armchairs: {
    features: ["Sculpted back for relaxed lounging", "Compact footprint suits corners and bedrooms", "Padded seat with gentle contour", "Pairs with side tables and floor lamps"],
    care: ["Dust with a soft dry cloth", "Spot clean fabric with a damp cloth", "Avoid dragging the chair across floors", "Keep away from direct sunlight"],
  },
  beds: {
    features: ["Sturdy slatted base (mattress sold separately)", "Headboard designed for comfortable reading", "Low-profile silhouette", "Flat-packed with illustrative assembly guide"],
    care: ["Wipe frame with a soft dry cloth", "Tighten fittings occasionally", "Avoid moisture and harsh cleaners", "Use a mattress of the recommended size"],
  },
  "bedside-tables": {
    features: ["Surface sized for a lamp, book and glass", "Soft-glide drawer runners", "Compact width for narrow rooms", "Matches Forma Living beds and wardrobes"],
    care: ["Wipe with a soft slightly damp cloth, then dry", "Avoid placing hot items directly on the surface", "Do not overload drawers"],
  },
  wardrobes: {
    features: ["Hanging rail plus adjustable shelves", "Soft-close door mechanism (demo specification)", "Integrated handle detailing", "Wall-anchor kit recommended for installation"],
    care: ["Dust with a soft dry cloth", "Wipe spills immediately", "Avoid overloading rails and shelves", "Keep doors aligned and hinges clean"],
  },
  "dining-tables": {
    features: ["Seating for the stated number of guests", "Rounded edges for comfortable dining", "Stable base with levelling feet", "Pairs with Forma Living dining chairs"],
    care: ["Wipe with a soft damp cloth and dry immediately", "Use coasters and heat pads", "Avoid prolonged exposure to direct sunlight", "Do not use abrasive cleaners"],
  },
  "dining-chairs": {
    features: ["Ergonomically angled back", "Stackable-friendly proportions for tight spaces", "Felt pads protect floors", "Sold individually — order multiples for a set"],
    care: ["Dust with a soft cloth", "Spot clean upholstery gently", "Check leg fittings from time to time", "Avoid tilting on back legs"],
  },
  "coffee-tables": {
    features: ["Low profile that anchors a seating area", "Open shelf or generous surface for books and décor", "Rounded corners for safer movement", "Mix and match with side tables"],
    care: ["Wipe with a soft damp cloth", "Use coasters for drinks", "Protect surfaces from sharp objects", "Dry any spills promptly"],
  },
  "side-tables": {
    features: ["Light enough to move around easily", "Perfect beside sofas and armchairs", "Stable base", "Works as a plant stand or bedside perch"],
    care: ["Dust with a soft dry cloth", "Wipe spills immediately", "Avoid heavy loads on the top surface"],
  },
  "tv-units": {
    features: ["Cable management openings at the back", "Closed and open storage combined", "Suitable for TVs within the stated width (demo specification)", "Adjustable-height feet"],
    care: ["Dust with a soft dry cloth", "Do not exceed the stated load", "Keep ventilation openings clear", "Wipe with a slightly damp cloth if needed"],
  },
  bookshelves: {
    features: ["Open shelving for books and objects", "Clean vertical lines", "Anti-tip wall fixing included in the demo spec", "Adjustable shelf positions on selected styles"],
    care: ["Dust shelves regularly", "Distribute weight evenly", "Secure to the wall as instructed", "Avoid damp areas"],
  },
  "office-desks": {
    features: ["Spacious work surface for laptop and notes", "Cable pass-through or management channel", "Stable frame with levelling feet", "Pairs with Forma Living office chairs"],
    care: ["Wipe with a soft slightly damp cloth", "Avoid placing hot items directly on the surface", "Use a desk mat to protect the finish"],
  },
  "office-chairs": {
    features: ["Height-adjustable seat", "Supportive backrest shape", "Smooth-rolling castors", "Comfortable padded seat"],
    care: ["Dust with a soft cloth", "Spot clean fabric or mesh gently", "Check castors and fittings periodically", "Do not exceed the stated weight limit"],
  },
  "outdoor-furniture": {
    features: ["Designed for covered balconies, terraces and patios", "Weather-resistant look (demo specification)", "Removable cushion covers on selected styles", "Open weave and metal frame detailing"],
    care: ["Wipe with mild soap and water", "Store cushions indoors in wet weather", "Use a protective cover when not in use", "Avoid abrasive cleaners"],
  },
  lamps: {
    features: ["Warm, ambient glow with a suitable bulb", "Diffused shade softens light", "Inline switch or foot switch", "Bulb not included in demo listing"],
    care: ["Switch off and cool before cleaning", "Dust shade with a soft brush", "Use bulbs within the stated wattage"],
  },
  mirrors: {
    features: ["Hang or lean against a wall", "Slim frame detailing", "Fixings included in the demo specification", "Brightens and visually expands a room"],
    care: ["Clean with a soft, lint-free cloth", "Avoid spraying cleaner onto the frame", "Mount on a suitable wall as advised"],
  },
  rugs: {
    features: ["Soft textured surface", "Anchors a seating or dining area", "Low pile suits most furniture", "Anti-slip underlay recommended"],
    care: ["Vacuum regularly without a beater bar", "Blot spills immediately", "Rotate occasionally for even wear", "Professional cleaning recommended for stains"],
  },
  "home-decor": {
    features: ["A finishing touch for shelves, tables and consoles", "Handcrafted-style finish (illustrative)", "Pairs with Forma Living tables and shelves", "Sold as described in the listing"],
    care: ["Dust with a soft dry cloth", "Wipe gently with a barely damp cloth", "Handle with care — breakable items"],
  },
};

type Row = {
  n: string;
  c: CategorySlug;
  p: number;
  o?: number;
  col: string[];
  d: string;
  m: string;
  mt: MaterialType[];
  r: RoomType;
  s: number;
  t: string[];
  desc: string;
  f?: 1;
  nw?: 1;
  b?: 1;
};

const ROWS: Row[] = [
  { n: "Aria Three-Seater Sofa", c: "sofas", p: 64900, o: 79900, col: ["Ivory", "Sand", "Olive Grey"], d: "W 214 × D 94 × H 82 cm", m: "Textured woven fabric upholstery over a hardwood-style frame with foam cushions", mt: ["Fabric", "Wood"], r: "Living Room", s: 8, f: 1, b: 1, t: ["warm-minimal", "sofa", "three seater", "lounge"], desc: "A generous three-seater with soft, rounded arms and deep cushions. Aria brings quiet, cloud-like comfort to open-plan living rooms." },
  { n: "Linea Two-Seater Sofa", c: "sofas", p: 46900, col: ["Stone Grey", "Ivory", "Navy"], d: "W 168 × D 88 × H 80 cm", m: "Woven fabric upholstery with a solid frame and tapered legs", mt: ["Fabric", "Wood"], r: "Living Room", s: 12, t: ["urban-compact", "loveseat", "small space"], desc: "A compact two-seater with clean lines, ideal for apartments and reading corners without compromising comfort." },
  { n: "Corso Daybed Sofa", c: "sofas", p: 38900, col: ["Sage", "Sand", "Charcoal"], d: "W 196 × D 82 × H 76 cm", m: "Fabric upholstery with a slim timber-style base", mt: ["Fabric", "Wood"], r: "Living Room", s: 5, nw: 1, t: ["urban-compact", "daybed", "guest"], desc: "A low, flexible daybed sofa that works as everyday seating by day and an extra guest spot by night." },
  { n: "Verona L-Shape Sectional", c: "sectional-sofas", p: 114900, o: 134900, col: ["Stone Grey", "Sand", "Olive Grey"], d: "W 284 × D 170 × H 84 cm", m: "Woven fabric upholstery, hardwood-style frame, foam seat cushions", mt: ["Fabric", "Wood"], r: "Living Room", s: 4, f: 1, b: 1, t: ["warm-minimal", "sectional", "family", "L-shape"], desc: "A statement L-shaped sectional with a reversible chaise, made for family movie nights and relaxed hosting." },
  { n: "Haven Modular Sectional", c: "sectional-sofas", p: 139900, col: ["Ivory", "Charcoal"], d: "W 320 × D 160 × H 78 cm", m: "Modular fabric-covered sections with a solid internal frame", mt: ["Fabric", "Wood"], r: "Living Room", s: 0, nw: 1, t: ["scandi-calm", "modular", "sectional"], desc: "Build your layout piece by piece. Haven's modular sections reconfigure as your space and lifestyle evolve." },
  { n: "Soren Lounge Armchair", c: "armchairs", p: 24900, o: 29900, col: ["Cognac", "Ivory", "Olive Grey"], d: "W 78 × D 82 × H 76 cm", m: "Leather-look upholstery on a curved timber-style frame", mt: ["Fabric", "Wood"], r: "Living Room", s: 9, f: 1, b: 1, t: ["warm-minimal", "lounge chair", "reading"], desc: "A sculpted lounge chair with a sink-in seat and a gently curved back. The perfect reading companion." },
  { n: "Mira Accent Chair", c: "armchairs", p: 18900, col: ["Terracotta", "Sage", "Ivory"], d: "W 68 × D 72 × H 78 cm", m: "Soft fabric upholstery with slim metal legs", mt: ["Fabric", "Metal"], r: "Living Room", s: 14, nw: 1, t: ["urban-compact", "accent chair", "bedroom"], desc: "A petite accent chair that adds a pop of colour and a layer of personality to any corner." },
  { n: "Brio Cane Armchair", c: "armchairs", p: 21900, col: ["Natural Cane", "Walnut"], d: "W 72 × D 76 × H 80 cm", m: "Woven cane panels on a solid timber-style frame with a loose seat cushion", mt: ["Rattan & Cane", "Wood"], r: "Living Room", s: 6, t: ["slow-dining", "cane", "armchair"], desc: "Open-weave cane meets warm timber in a light, airy armchair that suits living rooms and sunrooms alike." },
  { n: "Halden Queen Bed", c: "beds", p: 58900, o: 69900, col: ["Oak", "Walnut", "White"], d: "W 168 × L 215 × H 96 cm (queen)", m: "Timber-style frame with a slatted base and panelled headboard", mt: ["Wood"], r: "Bedroom", s: 7, f: 1, b: 1, t: ["scandi-calm", "queen bed", "bedroom"], desc: "A calm, low-profile queen bed with a panelled headboard and clean joinery lines." },
  { n: "Noor Upholstered King Bed", c: "beds", p: 84900, col: ["Sand", "Stone Grey", "Ivory"], d: "W 190 × L 220 × H 112 cm (king)", m: "Padded fabric headboard on a timber-style frame with slatted base", mt: ["Fabric", "Wood"], r: "Bedroom", s: 3, nw: 1, f: 1, t: ["warm-minimal", "king bed", "upholstered", "headboard"], desc: "A tall, quilted headboard and soft fabric finish give Noor a hotel-inspired, restful presence." },
  { n: "Ember Platform Bed", c: "beds", p: 49900, col: ["Walnut", "Oak"], d: "W 160 × L 210 × H 82 cm (queen)", m: "Platform frame with integrated slats and a low headboard", mt: ["Wood"], r: "Bedroom", s: 10, t: ["urban-compact", "platform", "queen bed"], desc: "A grounded platform bed with a floating look and a streamlined headboard for modern bedrooms." },
  { n: "Luna Bedside Table", c: "bedside-tables", p: 11900, col: ["Oak", "White", "Walnut"], d: "W 45 × D 38 × H 52 cm", m: "Timber-style top with a single soft-glide drawer", mt: ["Wood"], r: "Bedroom", s: 18, t: ["scandi-calm", "nightstand", "drawer"], desc: "A neat, compact bedside table with one drawer and a surface sized for a lamp and a book." },
  { n: "Arlo Two-Drawer Nightstand", c: "bedside-tables", p: 13900, o: 15900, col: ["Walnut", "Sand"], d: "W 48 × D 40 × H 56 cm", m: "Timber-style carcass with two drawers and brass-tone handles", mt: ["Wood", "Metal"], r: "Bedroom", s: 11, b: 1, t: ["warm-minimal", "nightstand", "two drawer"], desc: "Two generous drawers and a refined brass-tone pull make Arlo a quietly luxurious bedside companion." },
  { n: "Atlas Three-Door Wardrobe", c: "wardrobes", p: 72900, col: ["Oak", "White"], d: "W 150 × D 55 × H 210 cm", m: "Engineered timber-style panels with hanging rail and shelves", mt: ["Wood"], r: "Bedroom", s: 6, f: 1, t: ["scandi-calm", "wardrobe", "storage"], desc: "Three doors, a full-length hanging rail and adjustable shelves create calm, organised storage." },
  { n: "Kiro Sliding Wardrobe", c: "wardrobes", p: 89900, o: 104900, col: ["Charcoal", "Ivory"], d: "W 180 × D 62 × H 215 cm", m: "Panelled sliding doors with an internal rail and drawer module", mt: ["Wood", "Metal"], r: "Bedroom", s: 4, b: 1, t: ["urban-compact", "sliding", "wardrobe", "storage"], desc: "Space-saving sliding doors and a flexible interior make Kiro ideal for compact bedrooms." },
  { n: "Terra Six-Seater Dining Table", c: "dining-tables", p: 54900, col: ["Oak", "Walnut"], d: "W 180 × D 90 × H 76 cm", m: "Timber-style top on a solid trestle-style base", mt: ["Wood"], r: "Dining Room", s: 7, f: 1, b: 1, t: ["slow-dining", "dining table", "six seater", "family"], desc: "A warm, rectangular dining table that seats six comfortably and ages beautifully into family life." },
  { n: "Orsa Oval Dining Table", c: "dining-tables", p: 62900, col: ["Walnut", "Sand"], d: "W 200 × D 100 × H 75 cm", m: "Oval timber-style top with pedestal-style legs", mt: ["Wood"], r: "Dining Room", s: 5, nw: 1, t: ["slow-dining", "oval", "dining table"], desc: "Soft oval edges encourage conversation, and the pedestal-style base keeps legroom generous for everyone." },
  { n: "Kaya Round Dining Table", c: "dining-tables", p: 39900, o: 46900, col: ["Oak", "White"], d: "Ø 120 × H 75 cm", m: "Round timber-style top with a sculpted pedestal base", mt: ["Wood"], r: "Dining Room", s: 9, t: ["urban-compact", "round", "dining table", "four seater"], desc: "A round table that suits compact dining nooks and brings an intimate rhythm to every meal." },
  { n: "Lena Dining Chair", c: "dining-chairs", p: 7900, o: 9400, col: ["Oak", "Walnut", "Black"], d: "W 46 × D 52 × H 82 cm", m: "Curved timber-style back and seat with tapered legs", mt: ["Wood"], r: "Dining Room", s: 30, b: 1, t: ["slow-dining", "dining chair", "wooden"], desc: "A gently curved dining chair with a supportive back and slim silhouette. Sold individually." },
  { n: "Fika Upholstered Chair", c: "dining-chairs", p: 9900, col: ["Sand", "Sage", "Charcoal"], d: "W 48 × D 55 × H 84 cm", m: "Padded fabric seat and back on solid timber-style legs", mt: ["Fabric", "Wood"], r: "Dining Room", s: 24, t: ["slow-dining", "upholstered", "dining chair"], desc: "A padded chair made for long dinners, with a soft fabric finish that complements any table." },
  { n: "Rue Cane-Back Chair", c: "dining-chairs", p: 8900, col: ["Natural Cane", "Black"], d: "W 44 × D 50 × H 85 cm", m: "Woven cane back and timber-style frame", mt: ["Rattan & Cane", "Wood"], r: "Dining Room", s: 16, nw: 1, t: ["slow-dining", "cane", "dining chair"], desc: "An airy cane-back chair that adds texture and a relaxed, Mediterranean feel to the dining space." },
  { n: "Dune Round Coffee Table", c: "coffee-tables", p: 17900, col: ["Oak", "Walnut", "White"], d: "Ø 85 × H 38 cm", m: "Round timber-style top with a sculpted base", mt: ["Wood"], r: "Living Room", s: 13, f: 1, b: 1, t: ["warm-minimal", "round", "coffee table"], desc: "A low, softly rounded coffee table that anchors your seating area and invites a stack of books." },
  { n: "Stratum Nesting Coffee Tables", c: "coffee-tables", p: 21900, col: ["Black", "Oak"], d: "Large Ø 70 × H 42 cm · Small Ø 45 × H 35 cm", m: "Powder-coated metal frame with timber-style tops", mt: ["Metal", "Wood"], r: "Living Room", s: 8, t: ["urban-compact", "nesting", "coffee table", "set of two"], desc: "Two nesting tables that stay compact for daily use and spread out when guests arrive." },
  { n: "Marl Marble-Top Coffee Table", c: "coffee-tables", p: 28900, o: 34900, col: ["White", "Charcoal"], d: "W 100 × D 60 × H 40 cm", m: "Marble-effect top on a slim metal base", mt: ["Marble", "Metal"], r: "Living Room", s: 5, t: ["warm-minimal", "marble", "coffee table"], desc: "A refined rectangular coffee table with a marble-effect top and a slim brass-tone base." },
  { n: "Pebble Side Table", c: "side-tables", p: 7900, col: ["Sand", "Terracotta", "White"], d: "Ø 40 × H 45 cm", m: "Moulded composite body with a matte finish", mt: ["Ceramic"], r: "Living Room", s: 20, t: ["scandi-calm", "side table", "round"], desc: "A soft, pebble-shaped side table with a matte finish — sculptural enough to stand alone." },
  { n: "Tavo Round Side Table", c: "side-tables", p: 8900, col: ["Brass", "Black"], d: "Ø 45 × H 50 cm", m: "Metal frame with a tray-style top", mt: ["Metal"], r: "Living Room", s: 15, nw: 1, t: ["urban-compact", "side table", "metal"], desc: "A tray-top side table with a slim metal frame, perfect for a morning coffee or a bedside lamp." },
  { n: "Lattice Accent Table", c: "side-tables", p: 9900, col: ["Oak", "Walnut"], d: "W 40 × D 40 × H 55 cm", m: "Timber-style slatted frame with a solid top", mt: ["Wood"], r: "Living Room", s: 10, t: ["warm-minimal", "accent table", "slatted"], desc: "An open lattice frame gives this accent table a lightweight look and a beautiful play of shadows." },
  { n: "Mesa TV Unit", c: "tv-units", p: 32900, col: ["Oak", "Walnut", "White"], d: "W 180 × D 40 × H 50 cm", m: "Timber-style carcass with cabinet doors and open compartments", mt: ["Wood"], r: "Living Room", s: 9, f: 1, b: 1, t: ["scandi-calm", "tv unit", "media", "storage"], desc: "A low TV unit with closed cabinets and open compartments for consoles, speakers and keepsakes." },
  { n: "Bruno Floating TV Console", c: "tv-units", p: 27900, o: 31900, col: ["Walnut", "White"], d: "W 160 × D 35 × H 30 cm", m: "Wall-mounted timber-style console with soft-close drawer", mt: ["Wood"], r: "Living Room", s: 7, t: ["urban-compact", "floating", "tv unit"], desc: "A wall-mounted floating console that frees up floor space and keeps cables neatly out of sight." },
  { n: "Sable Media Cabinet", c: "tv-units", p: 38900, col: ["Charcoal", "Sand"], d: "W 200 × D 42 × H 55 cm", m: "Panelled cabinet with fluted-style doors and metal handles", mt: ["Wood", "Metal"], r: "Living Room", s: 0, nw: 1, t: ["warm-minimal", "media cabinet", "fluted", "tv unit"], desc: "A wide media cabinet with fluted-style doors and concealed storage for a calm, clutter-free wall." },
  { n: "Folio Open Bookshelf", c: "bookshelves", p: 22900, col: ["Oak", "Black"], d: "W 90 × D 32 × H 180 cm", m: "Timber-style shelves with a metal frame", mt: ["Wood", "Metal"], r: "Living Room", s: 11, f: 1, t: ["work-from-home", "bookshelf", "open shelving"], desc: "A tall open bookshelf that organises books and objects with a lightweight, gallery-like presence." },
  { n: "Arc Ladder Shelf", c: "bookshelves", p: 14900, o: 17900, col: ["Walnut", "White"], d: "W 60 × D 38 × H 170 cm", m: "Leaning ladder-style frame with five timber-style shelves", mt: ["Wood"], r: "Living Room", s: 13, t: ["urban-compact", "ladder shelf", "bookshelf"], desc: "A leaning ladder shelf with five tiers — compact, airy and ideal for plants, books and photographs." },
  { n: "Gallery Display Cabinet", c: "bookshelves", p: 34900, col: ["Oak", "Charcoal"], d: "W 85 × D 36 × H 190 cm", m: "Timber-style frame with glass doors and internal shelves", mt: ["Wood", "Glass"], r: "Dining Room", s: 6, t: ["slow-dining", "display cabinet", "glass", "storage"], desc: "A glass-fronted display cabinet for treasured crockery and keepsakes, lit beautifully by daylight." },
  { n: "Studio Work Desk", c: "office-desks", p: 26900, col: ["Oak", "Walnut", "White"], d: "W 140 × D 70 × H 75 cm", m: "Timber-style top on a powder-coated metal frame", mt: ["Wood", "Metal"], r: "Home Office", s: 12, f: 1, b: 1, t: ["work-from-home", "desk", "workspace"], desc: "A clean, spacious desk with a sturdy frame and room for a laptop, notebook and a favourite lamp." },
  { n: "Meridian Writing Desk", c: "office-desks", p: 21900, col: ["Walnut", "Sand"], d: "W 120 × D 60 × H 76 cm", m: "Timber-style desk with one slim drawer and tapered legs", mt: ["Wood"], r: "Home Office", s: 9, nw: 1, t: ["work-from-home", "writing desk", "drawer"], desc: "A minimal writing desk with a slim drawer — gracefully proportioned for bedrooms and studies." },
  { n: "Corner Pro L-Desk", c: "office-desks", p: 33900, o: 38900, col: ["Black", "Oak"], d: "W 160 × D 120 × H 75 cm", m: "L-shaped timber-style top on a metal frame with cable tray", mt: ["Wood", "Metal"], r: "Home Office", s: 5, t: ["work-from-home", "L-desk", "corner", "cable management"], desc: "An L-shaped corner desk for dual monitors and extra workspace, with a discreet cable tray." },
  { n: "Task Mesh Chair", c: "office-chairs", p: 14900, col: ["Black", "Stone Grey"], d: "W 62 × D 60 × H 92–102 cm", m: "Mesh back with padded seat, nylon base and castors", mt: ["Fabric", "Metal"], r: "Home Office", s: 22, b: 1, t: ["work-from-home", "mesh", "office chair", "ergonomic style"], desc: "A breathable mesh-back task chair with adjustable height and a comfortable padded seat." },
  { n: "Hale Executive Chair", c: "office-chairs", p: 24900, o: 28900, col: ["Black", "Cognac"], d: "W 68 × D 66 × H 108–118 cm", m: "Leather-look upholstery with a padded high back and metal base", mt: ["Fabric", "Metal"], r: "Home Office", s: 6, t: ["work-from-home", "executive", "office chair"], desc: "A high-back executive chair with a plush seat and a polished silhouette for long working days." },
  { n: "Drift Upholstered Desk Chair", c: "office-chairs", p: 12900, col: ["Sage", "Sand", "Charcoal"], d: "W 56 × D 58 × H 82–90 cm", m: "Soft fabric upholstery, adjustable height, metal base", mt: ["Fabric", "Metal"], r: "Home Office", s: 17, nw: 1, t: ["work-from-home", "desk chair", "upholstered"], desc: "A soft, curved desk chair that feels more like a lounge piece than a typical office seat." },
  { n: "Cove Outdoor Lounge Set", c: "outdoor-furniture", p: 74900, o: 89900, col: ["Natural Cane", "Charcoal"], d: "Sofa W 190 × D 80 × H 75 cm · Two chairs · Table Ø 60 cm", m: "Woven resin-style wicker on a powder-coated metal frame with cushions", mt: ["Rattan & Cane", "Metal"], r: "Outdoor", s: 4, f: 1, b: 1, t: ["terrace-living", "lounge set", "patio", "wicker"], desc: "A five-piece wicker-style lounge set — sofa, two chairs and a coffee table — for relaxed outdoor evenings." },
  { n: "Terrace Dining Set", c: "outdoor-furniture", p: 59900, col: ["Black", "Sand"], d: "Table W 150 × D 90 × H 75 cm · Four chairs", m: "Metal frame with slatted tops and weather-resistant look chairs", mt: ["Metal", "Wood"], r: "Outdoor", s: 5, t: ["terrace-living", "dining set", "balcony"], desc: "A four-seater outdoor dining set for balcony breakfasts and garden suppers." },
  { n: "Sol Garden Bench", c: "outdoor-furniture", p: 18900, col: ["Oak", "Charcoal"], d: "W 130 × D 55 × H 85 cm", m: "Slatted timber-style seat and back on a metal frame", mt: ["Wood", "Metal"], r: "Outdoor", s: 10, nw: 1, t: ["terrace-living", "bench", "garden"], desc: "A slatted garden bench with a gently angled back, ready for morning coffee in the sun." },
  { n: "Halo Table Lamp", c: "lamps", p: 5900, col: ["Ivory", "Terracotta"], d: "Ø 28 × H 42 cm", m: "Ceramic-style base with a linen-look fabric shade", mt: ["Ceramic", "Fabric"], r: "Bedroom", s: 25, t: ["scandi-calm", "table lamp", "lighting"], desc: "A soft-glow table lamp with a rounded base and a diffused shade — ideal for bedsides and consoles." },
  { n: "Arc Floor Lamp", c: "lamps", p: 12900, o: 14900, col: ["Brass", "Black"], d: "W 120 × D 35 × H 190 cm", m: "Metal arched stem with a weighted base and fabric shade", mt: ["Metal", "Fabric"], r: "Living Room", s: 9, b: 1, t: ["warm-minimal", "floor lamp", "lighting", "arc"], desc: "A graceful arched floor lamp that reaches over your sofa and casts a warm, reading-friendly glow." },
  { n: "Orbit Round Mirror", c: "mirrors", p: 8900, col: ["Brass", "Black"], d: "Ø 70 cm", m: "Glass mirror with a slim metal frame", mt: ["Glass", "Metal"], r: "Living Room", s: 14, t: ["scandi-calm", "wall mirror", "round"], desc: "A round wall mirror with a slender frame — brightens entryways, bedrooms and living spaces." },
  { n: "Sunrise Wall Mirror", c: "mirrors", p: 11900, col: ["Brass", "Natural Cane"], d: "Ø 80 cm", m: "Glass mirror with a radiating sunburst-style frame", mt: ["Glass", "Metal"], r: "Dining Room", s: 8, nw: 1, t: ["warm-minimal", "sunburst", "wall mirror"], desc: "A radiating sunburst mirror that works as wall art and a light-reflecting accent at once." },
  { n: "Wabi Textured Rug", c: "rugs", p: 15900, col: ["Ivory", "Sand", "Stone Grey"], d: "200 × 290 cm", m: "Low-pile textured weave in a wool-blend-look yarn (demo specification)", mt: ["Textile"], r: "Living Room", s: 10, t: ["warm-minimal", "rug", "textured"], desc: "A tactile, low-pile rug with a subtle texture that grounds your seating area with softness." },
  { n: "Atelier Geometric Rug", c: "rugs", p: 18900, o: 22900, col: ["Sage", "Terracotta", "Mist"], d: "160 × 230 cm", m: "Flat-weave pattern in a blended-fibre look (demo specification)", mt: ["Textile"], r: "Bedroom", s: 7, t: ["urban-compact", "rug", "geometric"], desc: "A flat-weave rug with a restrained geometric pattern that adds rhythm to bedrooms and studies." },
  { n: "Clay Vase Trio", c: "home-decor", p: 4900, col: ["Clay", "Ivory", "Charcoal"], d: "Tallest H 32 cm · Set of three", m: "Matte ceramic-style finish", mt: ["Ceramic"], r: "Living Room", s: 19, f: 1, t: ["warm-minimal", "vase", "ceramic", "set of three"], desc: "Three matte vases in varied heights — grouped on a console or scattered across a shelf." },
  { n: "Stoneware Bowl Set", c: "home-decor", p: 3900, col: ["Sand", "Mist"], d: "Ø 22 × H 8 cm · Set of two", m: "Stoneware-style ceramic with a hand-glazed look", mt: ["Ceramic"], r: "Dining Room", s: 21, nw: 1, t: ["slow-dining", "bowl", "tableware", "ceramic"], desc: "A pair of hand-glazed-look bowls for centrepieces, fruit or keys by the door." },
  { n: "Linen-Look Cushion Set", c: "home-decor", p: 3400, col: ["Ivory", "Sage", "Terracotta"], d: "50 × 50 cm · Set of two", m: "Linen-look cotton blend cover with a soft insert", mt: ["Textile"], r: "Living Room", s: 40, nw: 1, t: ["scandi-calm", "cushion", "textile", "set of two"], desc: "Two relaxed linen-look cushions with removable covers to refresh your sofa in an instant." },
];

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const counters: Partial<Record<CategorySlug, number>> = {};

export const PRODUCTS: Product[] = ROWS.map((r, order) => {
  const idx = counters[r.c] ?? 0;
  counters[r.c] = idx + 1;
  const prefix = CATEGORIES.find((c) => c.slug === r.c)!.prefix;
  const pool = POOLS[r.c];
  const images = [0, 1, 2].map((k) => img(pool[(idx + k) % pool.length]));
  return {
    id: `FL-${prefix}-${String(idx + 1).padStart(3, "0")}`,
    name: r.n,
    slug: slugify(r.n),
    description: r.desc,
    category: r.c,
    price: r.p,
    originalPrice: r.o,
    images,
    colours: r.col,
    dimensions: r.d,
    material: r.m,
    materialTypes: r.mt,
    room: r.r,
    stock: r.s,
    featured: !!r.f,
    newArrival: !!r.nw,
    bestSeller: !!r.b,
    tags: r.t,
    features: COPY[r.c].features,
    care: COPY[r.c].care,
    order,
  };
});

export const getProductBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";
export const stockStatus = (p: Product): StockStatus => (p.stock <= 0 ? "out-of-stock" : p.stock <= 5 ? "low-stock" : "in-stock");
export const STOCK_LABEL: Record<StockStatus, string> = {
  "in-stock": "In Stock (demo)",
  "low-stock": "Low Stock (demo)",
  "out-of-stock": "Out of Stock (demo)",
};

export const ALL_COLOURS = Array.from(new Set(PRODUCTS.flatMap((p) => p.colours))).sort();
export const ALL_MATERIALS = Array.from(new Set(PRODUCTS.flatMap((p) => p.materialTypes))).sort() as MaterialType[];
export const ALL_ROOMS: RoomType[] = ["Living Room", "Bedroom", "Dining Room", "Home Office", "Outdoor"];
export const MAX_PRICE = Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)) / 10000) * 10000;

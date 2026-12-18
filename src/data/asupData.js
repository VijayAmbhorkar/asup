import iceCreamStickImg from "../assets/images/hero-slider/ice-cream-stick.webp";
import bannedVideo from "../assets/videos/banned.mp4";

export const CATEGORY_COLLECTIONS = {
  cutlery: {
    slug: "cutlery",
    navLabel: "Cutlery",
    navDescription: "Wooden cutlery, straws & food sticks",
    heroTitle: "Eco-Friendly Cutlery & Food Sticks",
    heroSubtitle:
      "Splinter-free wooden forks, spoons, knives, straws, stirrers, candy sticks, and ice-cream sticks supplied from Surat across India.",
    heroImage: "photo-1546549032-9571cd6b27df",
    subFilters: [
      { slug: "all", label: "All Cutlery & Sticks" },
      { slug: "forks", label: "Forks" },
      { slug: "spoons", label: "Spoons" },
      { slug: "knives", label: "Knives" },
      { slug: "straws", label: "Straws" },
      { slug: "stirrers", label: "Stirrers" },
      { slug: "candy-sticks", label: "Candy Sticks" },
      { slug: "ice-cream-sticks", label: "Ice-Cream Sticks" },
    ],
  },
  flags: {
    slug: "flags",
    navLabel: "Flags",
    navDescription: "Food-safe presentation flags & picks",
    heroTitle: "Food-Safe Presentation Flags & Picks",
    heroSubtitle:
      "Sturdy, CPCB-compliant food flags and decorative picks for burgers, sandwiches, bakery platters, and catering events.",
    heroImage: "photo-1555939594-58d7cb561ad1",
    subFilters: [
      { slug: "all", label: "All Flags & Picks" },
      { slug: "plastic-flags", label: "Plastic Flags" },
      { slug: "wooden-food-flags", label: "Eco Paper & Wooden Flags" },
    ],
  },
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Categories", to: "/categories/cutlery", categoryMenu: true },
  { label: "Contact Us", to: "/contact" },
];

export const PRODUCT_CATEGORIES = [
  { id: 0, name: "All Products", slug: "all", group: "All Products" },
  {
    id: 1,
    name: "Forks",
    slug: "forks",
    group: "Cutlery",
    description:
      "Smooth-finished wooden forks for starters, meals, and events.",
    image: "photo-1546549032-9571cd6b27df",
    imageAlt: "Wooden cutlery ready for a meal",
  },
  {
    id: 2,
    name: "Spoons",
    slug: "spoons",
    group: "Cutlery",
    description:
      "Splinter-free wooden spoons for meals, desserts, and tastings.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Wooden spoon beside a prepared meal",
  },
  {
    id: 3,
    name: "Knives",
    slug: "knives",
    group: "Cutlery",
    description: "Practical wooden knives for soft foods and bakery portions.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Bakery portions prepared for serving",
  },
  {
    id: 4,
    name: "Straws",
    slug: "straws",
    group: "Cutlery",
    description: "Drinking straws for juices, shakes, and takeaway orders.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Cold drinks prepared for serving",
  },
  {
    id: 5,
    name: "Stirrers",
    slug: "stirrers",
    group: "Cutlery",
    description:
      "Food-service stirrers for tea, coffee, and beverage counters.",
    image: "photo-1514228742587-6b1558fcca3d",
    imageAlt: "Hot drinks ready for a cafe counter",
  },
  // {
  //   id: 6,
  //   name: "Plates",
  //   slug: "plates",
  //   group: "Tableware",
  //   description:
  //     "Heavy-duty bagasse round & compartment plates for hot gravies.",
  //   image: "photo-1603199506016-b9a594b593c0",
  //   imageAlt: "Natural fibre disposable plates set for a meal",
  // },
  {
    id: 7,
    name: "Cups",
    slug: "cups",
    group: "Tableware",
    description: "Leak-proof hot masala chai & coffee cups.",
    image: "photo-1514228742587-6b1558fcca3d",
    imageAlt: "Reusable style cups arranged on a table",
  },
  {
    id: 8,
    name: "Glasses",
    slug: "glasses",
    group: "Tableware",
    description: "Sturdy cold drink & juice glasses for events and stalls.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Fresh drinks in clear glasses",
  },
  {
    id: 9,
    name: "Trays",
    slug: "trays",
    group: "Tableware",
    description:
      "Multi-compartment meal trays for cloud kitchens and catering.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Prepared meal suitable for a compartment tray",
  },
  {
    id: 10,
    name: "Candy Sticks",
    slug: "candy-sticks",
    group: "Sticks",
    description: "Precision-finished sticks for confectionery and lollipops.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Candy and confectionery assortment",
  },
  {
    id: 11,
    name: "Ice-Cream Sticks",
    slug: "ice-cream-sticks",
    group: "Sticks",
    description:
      "Food-grade, smooth-finish sticks for kulfi & ice-cream brands.",
    image: "photo-1488900128323-21503983a07e",
    imageAlt: "Colourful ice cream ready for serving",
  },
  {
    id: 12,
    name: "Wrapping & Packing Films",
    slug: "wrapping-packing-films",
    group: "Packaging & Wrapping Films",
    subtitle: "For sweet boxes & invitation cards",
    description:
      "Clear wrapping films for sweet boxes, confectionery, and invitation cards.",
    image: "photo-1603199506016-b9a594b593c0",
    imageAlt: "Confectionery and gift packaging prepared for dispatch",
  },
  {
    id: 13,
    name: "Flags",
    slug: "flags",
    group: "Flags",
    description:
      "Customisable food flags and picks for burgers, sandwiches, and platters.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Food platter set out for an event",
  },
];

export const PRODUCT_GROUPS = [
  "All Category",
  "Cutlery",
  "Tableware",
  "Sticks",
  "Packaging & Wrapping Films",
  "Flags",
];

export const productCategories = PRODUCT_CATEGORIES.filter(
  (category) => category.slug !== "all",
);

export function getCategoryPathForProductCategory(productSlug) {
  const matchingCollection = Object.values(CATEGORY_COLLECTIONS).find(
    (collection) =>
      collection.subFilters.some((filter) => filter.slug === productSlug),
  );
  const matchingFilter = matchingCollection?.subFilters.find(
    (filter) => filter.slug === productSlug,
  );
  if (matchingCollection && matchingFilter) {
    return `/categories/${matchingCollection.slug}`;
  }
  if (productSlug === "flags") {
    return "/categories/flags";
  }
  const defaultCollection = Object.values(CATEGORY_COLLECTIONS)[0];
  return `/categories/${defaultCollection.slug}`;
}

export const HERO_RIGHT_SLIDES = [
  {
    badge: "CPCB PLASTIC-BAN COMPLIANT",
    title: "Plastic-Ban Compliant Tableware Supplied From Surat Across India",
    description:
      "Heavy-duty bagasse plates, leak-proof cups, and meal trays built to hold hot Indian gravies and boiling masala chai without sagging.",
    image: "photo-1603199506016-b9a594b593c0",
    imageAlt: "Bagasse tableware set for a prepared Indian meal",
  },
  {
    badge: "CONFECTIONERY & DAIRY GRADE",
    title: "SMOOTH-FINISH CANDY & ICE-CREAM STICKS FOR EVERY SCOOP AND BITE",
    description:
      "Precision-polished, food-grade birchwood candy and ice-cream sticks—supplied in bulk cartons to dairies, kulfi makers, and confectionery brands across India.",
    image: iceCreamStickImg,
    imageAlt: "SMOOTH-FINISH CANDY & ICE-CREAM STICKS FOR EVERY SCOOP AND BITE",
  },
  // {
  //   badge: "WOODEN & BIO CUTLERY",
  //   title: "Splinter-Free Forks, Spoons, Knives, Straws & Stirrers",
  //   description:
  //     "Smooth-finished wooden cutlery and thick drinking straws engineered for dine-in restaurants, cloud kitchens, and takeaway orders.",
  //   image: "photo-1547592180-85f173990554",
  //   imageAlt: "Wooden cutlery beside a meal ready to serve",
  // },
  // {
  //   badge: "FESTIVE & COMMERCIAL PACKAGING",
  //   title: "Compostable Wrapping Films for Sweet Boxes & Invitation Cards",
  //   description:
  //     "Clear, moisture-resistant biodegradable wrapping films that protect mithai boxes and wedding cards while meeting plastic-ban norms.",
  //   image: "photo-1499195333224-3ce974eecb47",
  //   imageAlt: "Sweets arranged for festive packaging",
  // },
  // {
  //   badge: "FOOD PRESENTATION & CATERING",
  //   title: "Eco-Friendly Food Flags & Picks for Cafes and Caterers",
  //   description:
  //     "Sturdy wooden skewers with customizable paper flags that stay firm in hot burgers, sandwiches, and catering platters.",
  //   image: "photo-1555939594-58d7cb561ad1",
  //   imageAlt: "Catering platter presented with food flags and picks",
  // },
];
const clientModules = import.meta.glob(
  "../assets/images/clients/*.{png,jpg,jpeg,svg,webp}",
  {
    eager: true,
    import: "default",
  },
);

export const MARQUEE_SAMPLE_IMAGES = Object.entries(clientModules)
  .sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB, undefined, { numeric: true }),
  )
  .map(([, src], index) => ({
    image: src,
    alt: `ASUP Client ${index + 1}`,
    caption: `Client ${index + 1}`,
  }));

export const PLASTIC_IMPACT_ITEMS = [
  // =========================================================================
  // LEFT SIDE ITEMS (3 Items)
  // =========================================================================
  {
    id: "plastic-cutlery",
    side: "left",
    name: "Forks, Spoons, Knives, Straws, Stirrers, Candy Sticks, Ice-Cream Sticks",
    bannedCate: "Plastic Cutlery & Straws",
    category: "Cutlery",
    plasticImage: "photo-1584346133934-a3afd2a33c4c",
    plasticImageAlt: "Single-use disposable plastic cutlery, spoons and straws",
    productName: "ASUP Wooden Forks, Spoons, Knives, Straws & Stirrers",
    productSlug: "cutlery",
    targetPath: "/categories/cutlery",
    alternativeImage: "photo-1547592180-85f173990554",
    alternativeImageAlt:
      "Smooth wooden forks, spoons, knives, straws and stirrers for dining",
    effects: [
      "Single-use plastic forks, spoons, knives, straws, and stirrers frequently snap under dense food or shed fragments when exposed to heat.",
      "Lightweight discarded straws and stirrers slip through waste collection, clogging local drains and polluting soil.",
    ],
    benefit:
      "Smooth, splinter-free wooden forks, spoons, knives, stirrers, and thick drinking straws built for dependable dine-in, beverage, and takeaway service.",
  },
  // {
  //   id: "plastic-tableware",
  //   side: "left",
  //   name: "Plates, Cups, Glasses & Trays",
  //   bannedCate: "Plastic Tableware",
  //   category: "Tableware",
  //   plasticImage: "photo-1611284446314-60a58ac0deb9",
  //   plasticImageAlt:
  //     "Disposable single-use plastic plates, cups and takeaway containers",
  //   productName: "ASUP Bagasse Plates, Cups, Glasses & Meal Trays",
  //   productSlug: "tableware",
  //   targetPath: "/categories/cutlery",
  //   alternativeImage: "photo-1603199506016-b9a594b593c0",
  //   alternativeImageAlt:
  //     "Natural bagasse fibre plates, cups, glasses and meal trays for food service",
  //   effects: [
  //     "Thin plastic plates, cups, glasses, and trays bend or leach chemicals under piping-hot Indian gravies, dal, and boiling masala chai.",
  //     "Food-soiled disposable plasticware is difficult to sort for recycling and often ends up in open landfills.",
  //   ],
  //   benefit:
  //     "Heavy-duty moulded sugarcane bagasse plates, meal trays, leak-resistant cups, and sturdy glasses engineered to hold hot curries and cold drinks without sagging.",
  // },
  // {
  //   id: "plastic-sticks",
  //   side: "left",
  //   name: "Candy Sticks & Ice-Cream Sticks",
  //   bannedCate: "Plastic Sticks",
  //   category: "Sticks",
  //   plasticImage: "photo-1501443762994-82bd5dace89a",
  //   plasticImageAlt: "Disposable ice-cream and confectionery sticks",
  //   productName: "ASUP Smooth Birchwood Candy & Ice-Cream Sticks",
  //   productSlug: "sticks",
  //   alternativeImage: "photo-1488900128323-21503983a07e",
  //   alternativeImageAlt:
  //     "Frozen desserts and confectionery served on smooth wooden sticks",
  //   effects: [
  //     "Small single-use plastic candy and ice-cream sticks easily escape municipal waste sorting and remain in soil for decades.",
  //     "Frequently discarded outdoors around parks, schools, and street carts where they break into persistent microplastics.",
  //   ],
  //   benefit:
  //     "Precision-polished, splinter-free wooden candy sticks and ice-cream sticks made from food-grade natural wood for confectionery and frozen dessert brands.",
  // },

  // =========================================================================
  // RIGHT SIDE ITEMS (2 Items — Balanced with Left Side)
  // =========================================================================
  // {
  //   id: "plastic-packaging-films",
  //   side: "right",
  //   name: "Wrapping & Packing Films (Sweet Boxes & Invitation Cards)",
  //   bannedCate: "Plastic Wrapping Films",
  //   category: "Packaging & Wrapping Films",
  //   plasticImage: "photo-1607344645866-009c320b63e0",
  //   plasticImageAlt:
  //     "Plastic wrapping and packing film around gift and sweet boxes",
  //   productName: "ASUP Compostable Sweet Box & Card Wrapping Films",
  //   productSlug: "packaging-wrapping-films",
  //   targetPath: "/categories/cutlery",
  //   alternativeImage: "photo-1513201099705-a9746e1e201f",
  //   alternativeImageAlt:
  //     "Festive sweet boxes and invitation cards wrapped in eco-friendly protective film",
  //   effects: [
  //     "Conventional plastic wrapping and packing films around sweet boxes and invitation cards tear once and persist in landfills.",
  //     "Thin plastic films jam recycling machinery and blow easily into open storm drains during monsoon weather.",
  //   ],
  //   benefit:
  //     "Clear, moisture-resistant biodegradable wrapping and packing films that protect mithai boxes and invitation cards while meeting plastic-ban regulations.",
  // },
  {
    id: "flags",
    side: "right",
    name: "Flags",
    bannedCate: "Plastic Flags",
    category: "Flags",
    plasticImage: "photo-1532629345422-7515f3d16bb6",
    plasticImageAlt: "Single-use decorative plastic flags and food picks",
    productName: "ASUP Eco Paper & Wooden Food Flags",
    productSlug: "flags",
    targetPath: "/categories/flags",
    targetSubFilter: "plastic-flags",
    alternativeImage: "photo-1568901346375-23c9450c58cd",
    alternativeImageAlt:
      "Burgers and platters styled with eco-friendly paper and wooden flags",
    effects: [
      "Small single-use plastic flags and food picks are non-recyclable and almost always end up in mixed landfill waste.",
      "Can soften or warp when pinned into hot burgers, sandwiches, and catering platters.",
    ],
    benefit:
      "Sturdy wooden skewers paired with customizable paper flags that hold firm in hot snacks and decompose naturally after use.",
  },
];
export const ADMIN_WHATSAPP = "916355540109";

export const BOTTLE_EXCHANGE_OPTIONS = [
  {
    id: "five-one-litre",
    label: "5 Bottles (1 Litre each)",
    bottleCount: 5,
    bottleSize: "1L",
    price: 150,
    description: "Exchange 5 × 1L empty plastic bottles",
  },
  {
    id: "ten-500ml",
    label: "10 Bottles (500 ml each)",
    bottleCount: 10,
    bottleSize: "500ml",
    price: 150,
    description: "Exchange 10 × 500ml empty plastic bottles",
  },
  {
    id: "twenty-250ml",
    label: "20 Bottles (250 ml each)",
    bottleCount: 20,
    bottleSize: "250ml",
    price: 150,
    description: "Exchange 20 × 250ml empty plastic bottles",
  },
  {
    id: "direct-buy",
    label: "No Bottles (Direct Buy)",
    bottleCount: 0,
    bottleSize: null,
    price: 200,
    description: "Buy directly without bottle exchange",
  },
];

export const ABOUT_VIDEO_TESTIMONIALS = [
  {
    id: "waste-recovery-story",
    videoSrc: bannedVideo,
    posterImage: "photo-1532996122724-e3c354a0b15b",
    stats: [
      { value: "2.5 Tonnes", label: "Plastic waste avoided" },
      { value: "2.0 Tonnes", label: "Eco alternatives supplied" },
      { value: "0.8 Tonnes", label: "Carbon footprint reduced" },
    ],
    quote:
      "Working with ASUP has helped us take a more structured and sustainable approach to waste management. Their innovative solutions have given us a better way to manage waste while contributing towards a cleaner environment.",
    authorName: "Karan Gupta",
    authorRole: "CTO, Shift",
    authorAvatar: "photo-1500648767791-00dcc994a43e",
    storyLink: "/contact",
  },
  {
    id: "waste-recovery-story",
    videoSrc: bannedVideo,
    posterImage: "photo-1532996122724-e3c354a0b15b",
    stats: [
      { value: "2.5 Tonnes", label: "Plastic waste avoided" },
      { value: "2.0 Tonnes", label: "Eco alternatives supplied" },
      { value: "0.8 Tonnes", label: "Carbon footprint reduced" },
    ],
    quote:
      "Working with ASUP has helped us take a more structured and sustainable approach to waste management. Their innovative solutions have given us a better way to manage waste while contributing towards a cleaner environment.",
    authorName: "Karan Gupta",
    authorRole: "CTO, Shift",
    authorAvatar: "photo-1500648767791-00dcc994a43e",
    storyLink: "/contact",
  },
];

export const CATEGORY_TESTIMONIALS = {
  cutlery: [
    {
      id: "cutlery-1",
      quote:
        "The wooden cutlery feels sturdy and arrives neatly packed for our daily takeaway orders.",
      authorName: "Riya Shah",
      authorRole: "Cafe Owner, Surat",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
    {
      id: "cutlery-2",
      quote:
        "A practical switch for our restaurant without affecting presentation or service quality.",
      authorName: "Neel Patel",
      authorRole: "Restaurant Manager",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
    {
      id: "cutlery-3",
      quote:
        "Bulk cartons are consistent and the team responds quickly when we need product guidance.",
      authorName: "Mira Joshi",
      authorRole: "Cloud Kitchen",
      avatar: "photo-1534528741775-53994a69daeb",
      rating: 5,
    },
  ],
  spoons: [
    {
      id: "spoons-1",
      quote:
        "The spoons are smooth, strong and work well for desserts and tasting portions.",
      authorName: "Aarav Mehta",
      authorRole: "Dessert Brand",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
    {
      id: "spoons-2",
      quote:
        "Easy to order in bulk and reliable for consistent takeaway packaging.",
      authorName: "Isha Patel",
      authorRole: "Cafe Founder",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
  ],
  forks: [
    {
      id: "forks-1",
      quote:
        "Comfortable wooden forks that hold up well through busy meal-service hours.",
      authorName: "Jay Desai",
      authorRole: "Catering Partner",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
  ],
  knives: [
    {
      id: "knives-1",
      quote:
        "Useful for bakery portions and soft foods, with a clean natural finish.",
      authorName: "Naina Shah",
      authorRole: "Bakery Owner",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
  ],
  straws: [
    {
      id: "straws-1",
      quote:
        "A strong alternative for cold drinks and juice counters across our outlets.",
      authorName: "Dev Rana",
      authorRole: "Beverage Retailer",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
  ],
  stirrers: [
    {
      id: "stirrers-1",
      quote:
        "Smooth stirrers that are easy to stock and work consistently at our cafe counter.",
      authorName: "Kavya Modi",
      authorRole: "Cafe Operations",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
  ],
  flags: [
    {
      id: "flags-1",
      quote:
        "Custom flag picks add a polished finish to burgers and catering platters.",
      authorName: "Harsh Patel",
      authorRole: "QSR Partner",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
    {
      id: "flags-2",
      quote:
        "The bottle exchange option is clear and easy for our team to coordinate.",
      authorName: "Anjali Shah",
      authorRole: "Event Planner",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
  ],
  default: [
    {
      id: "default-1",
      quote:
        "ASUP made sourcing practical alternatives straightforward for our repeat bulk orders.",
      authorName: "ASUP Customer",
      authorRole: "B2B Partner",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
  ],
};

// Admin: Replace or upload your PDF brochure at public/brochure/ASUP-Brochure.pdf
export const BROCHURE_PDF_URL = "/brochure/ASUP-Brochure.pdf";
export const BROCHURE_DOWNLOAD_NAME = "ASUP-Brochure.pdf";

export function slugifyCategory(categoryName) {
  return categoryName
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function createWhatsAppUrl(message, whatsappNumber = ADMIN_WHATSAPP) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createProductInquiryUrl(
  product,
  whatsappNumber = ADMIN_WHATSAPP,
) {
  return createWhatsAppUrl(
    product.whatsappText ||
      `Hello ASUP Surat, I want to inquire about ${product.name} (Category: ${product.categoryLabel || product.category}). Please share bulk/retail details.`,
    whatsappNumber,
  );
}

const productVariants = [
  {
    id: "6-inch-round-bagasse-plate",
    category: "Plates",
    name: "6-inch Round Bagasse Plate",
    description: "A handy side plate for snacks, sweets and tasting portions.",
    image: "photo-1603199506016-b9a594b593c0",
    imageAlt: "Round natural-fibre plate set beside a freshly prepared meal",
    material: "Sugarcane bagasse",
    availableSizes: ["6 inch"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "For everyday snacks and dry-to-moist servings. Test with your menu before service.",
  },
  {
    id: "9-inch-round-bagasse-plate",
    category: "Plates",
    name: "9-inch Round Bagasse Plate",
    description: "A sturdy dinner plate for full meals and hot gravies.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Full Indian meal arranged on a natural-fibre plate",
    material: "Sugarcane bagasse",
    availableSizes: ["9 inch"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "Suitable for hot food service; check holding time with oily or liquid-heavy dishes.",
  },
  {
    id: "three-compartment-bagasse-plate",
    category: "Plates",
    name: "3-Compartment Bagasse Plate",
    description: "Keeps rice, curry and sides separate for takeaway meals.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Indian meal components portioned for serving",
    material: "Sugarcane bagasse",
    availableSizes: ["9 inch", "10 inch"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "Designed for separated meal portions. Sample-test with your hot gravy and portion size.",
  },
  {
    id: "90-ml-bagasse-tea-cup",
    category: "Cups",
    name: "90 ml Bagasse Tea Cup",
    description: "A compact cup for boiling masala chai and tasting pours.",
    image: "photo-1514228742587-6b1558fcca3d",
    imageAlt: "Small cups prepared for a hot drink service",
    material: "Moulded bagasse",
    availableSizes: ["90 ml"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "For hot beverage service. Test temperature and hold time against your chai recipe.",
  },
  {
    id: "150-ml-paper-coffee-cup",
    category: "Cups",
    name: "150 ml Paper Coffee Cup",
    description: "A practical counter cup for coffee, tea and short drinks.",
    image: "photo-1514228742587-6b1558fcca3d",
    imageAlt: "Paper drink cups arranged for a cafe counter",
    material: "Food-grade paper with product-specific lining",
    availableSizes: ["150 ml"],
    packOptions: ["Sleeve pack", "Bulk carton"],
    durability:
      "For hot drinks when used as intended. Request the lining specification for your order.",
  },
  {
    id: "250-ml-hot-drink-cup",
    category: "Cups",
    name: "250 ml Hot Drink Cup",
    description: "A larger cup for takeaway coffee, tea and café beverages.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Hot takeaway drinks prepared for a cafe order",
    material: "Food-grade paper with product-specific lining",
    availableSizes: ["250 ml"],
    packOptions: ["Sleeve pack", "Bulk carton"],
    durability:
      "For hot beverages. Check lid fit and fill level with your service setup.",
  },
  {
    id: "250-ml-cold-drink-glass",
    category: "Glasses",
    name: "250 ml Cold Drink Glass",
    description: "A clear serving cup for juice, water and chilled drinks.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Chilled juice and drinks prepared for serving",
    material: "Food-grade compliant material",
    availableSizes: ["250 ml"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "For cold drinks. Confirm current product material and single-use rules before ordering.",
  },
  {
    id: "300-ml-juice-glass",
    category: "Glasses",
    name: "300 ml Juice Glass",
    description: "A generous size for fresh juice, lemonade and cold coffee.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Fresh cold drinks in clear serving glasses",
    material: "Food-grade compliant material",
    availableSizes: ["300 ml"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "For chilled beverages. Use within the product specification and verify material details.",
  },
  {
    id: "350-ml-event-glass",
    category: "Glasses",
    name: "350 ml Event Glass",
    description:
      "A larger glass for stalls, events and cold beverage counters.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Cold drinks lined up for an outdoor event",
    material: "Food-grade compliant material",
    availableSizes: ["350 ml"],
    packOptions: ["Sleeve pack", "Bulk carton"],
    durability:
      "For cold drinks. Ask for the product specification before event procurement.",
  },
  {
    id: "birchwood-dessert-spoon",
    category: "Spoons",
    name: "Birchwood Dessert Spoon",
    description:
      "A smooth-finished spoon for ice cream, desserts and tastings.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Wooden spoon served with a dessert",
    material: "Birchwood",
    availableSizes: ["Short dessert size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability:
      "Smooth, splinter-free finish. Suitable for single-serving desserts and cold foods.",
  },
  {
    id: "birchwood-meal-spoon",
    category: "Spoons",
    name: "Birchwood Meal Spoon",
    description: "A full-size wooden spoon for rice meals and takeaway boxes.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Meal service with a smooth wooden spoon",
    material: "Birchwood",
    availableSizes: ["Meal size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability:
      "Smooth, splinter-free finish. Try with your meal and serving duration before bulk use.",
  },
  {
    id: "birchwood-tasting-spoon",
    category: "Spoons",
    name: "Birchwood Tasting Spoon",
    description:
      "A compact spoon for samples, tasting counters and dessert portions.",
    image: "photo-1490645935967-10de6ba17061",
    imageAlt: "Small tasting portions arranged for a food counter",
    material: "Birchwood",
    availableSizes: ["Tasting size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability: "Smooth-finished for tasting portions and single servings.",
  },
  {
    id: "birchwood-snack-fork",
    category: "Forks",
    name: "Birchwood Snack Fork",
    description: "A handy fork for starters, snack boxes and event platters.",
    image: "photo-1546549032-9571cd6b27df",
    imageAlt: "Fork and starter food prepared for a gathering",
    material: "Birchwood",
    availableSizes: ["Short snack size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability: "Smooth-finished for starters and snack portions.",
  },
  {
    id: "birchwood-meal-fork",
    category: "Forks",
    name: "Birchwood Meal Fork",
    description: "A full-size fork for pasta, noodles and plated meals.",
    image: "photo-1546549032-9571cd6b27df",
    imageAlt: "Meal with a wooden dining fork",
    material: "Birchwood",
    availableSizes: ["Meal size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability:
      "Smooth, splinter-free finish. Check fork strength with the foods you serve.",
  },
  {
    id: "birchwood-dessert-fork",
    category: "Forks",
    name: "Birchwood Dessert Fork",
    description: "A compact fork for cakes, pastries and dessert counters.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Dessert portions ready to serve with wooden forks",
    material: "Birchwood",
    availableSizes: ["Dessert size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability: "Smooth-finished for cakes and dessert servings.",
  },
  {
    id: "birchwood-snack-knife",
    category: "Knives",
    name: "Birchwood Snack Knife",
    description: "A compact knife for bakery portions and soft snacks.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Bakery snack served with disposable wooden cutlery",
    material: "Birchwood",
    availableSizes: ["Short snack size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability:
      "Intended for soft foods. This disposable knife is not designed for hard cutting.",
  },
  {
    id: "birchwood-meal-knife",
    category: "Knives",
    name: "Birchwood Meal Knife",
    description: "A smooth-finished option for meal boxes and catering.",
    image: "photo-1546549032-9571cd6b27df",
    imageAlt: "Catered meal served with wooden cutlery",
    material: "Birchwood",
    availableSizes: ["Meal size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability:
      "For soft food service. Check the sample with your menu before placing a large order.",
  },
  {
    id: "birchwood-bakery-knife",
    category: "Knives",
    name: "Birchwood Bakery Knife",
    description: "A serving knife for cake slices and soft bakery items.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Cake and bakery portions ready for serving",
    material: "Birchwood",
    availableSizes: ["Bakery size"],
    packOptions: ["Wrapped pack", "Bulk carton"],
    durability:
      "Made for soft bakery portions, not hard crusts or heavy cutting.",
  },
  {
    id: "paper-straw-standard",
    category: "Straws",
    name: "Standard Paper Straw",
    description: "A paper straw for juices and everyday cold drinks.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Cold juice with a paper straw",
    material: "Food-grade paper",
    availableSizes: ["Standard length", "Multiple diameters"],
    packOptions: ["Loose pack", "Individually wrapped"],
    durability:
      "Designed for cold drinks. Soak time varies by beverage; test with your menu.",
  },
  {
    id: "paper-straw-wide",
    category: "Straws",
    name: "Wide Paper Shake Straw",
    description: "A wider bore for thick shakes, smoothies and cold coffee.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Thick cold shake served with a wide paper straw",
    material: "Food-grade paper",
    availableSizes: ["Wide diameter", "Multiple lengths"],
    packOptions: ["Loose pack", "Individually wrapped"],
    durability:
      "For cold shakes and smoothies. Confirm bore size and hold time with your recipe.",
  },
  {
    id: "wrapped-paper-straw",
    category: "Straws",
    name: "Individually Wrapped Paper Straw",
    description: "A wrapped straw for takeaway counters and table service.",
    image: "photo-1544145945-f90425340c7e",
    imageAlt: "Individually prepared drinks for takeaway service",
    material: "Food-grade paper with paper wrap",
    availableSizes: ["Standard length", "Wide diameter options"],
    packOptions: ["Individually wrapped bulk carton"],
    durability:
      "For cold beverages. Match the size and soak time to the drinks you serve.",
  },
  {
    id: "three-compartment-bagasse-tray",
    category: "Trays",
    name: "3-Compartment Bagasse Meal Tray",
    description:
      "Separate meal portions for catering and cloud-kitchen orders.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Compartment meal with rice, curry and sides",
    material: "Sugarcane bagasse",
    availableSizes: ["Three compartments"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "For hot meal service. Test gravy portions and delivery duration with your menu.",
  },
  {
    id: "five-compartment-bagasse-tray",
    category: "Trays",
    name: "5-Compartment Bagasse Tray",
    description: "A larger tray for thalis, events and multi-item meals.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Multi-item Indian meal arranged in separate portions",
    material: "Sugarcane bagasse",
    availableSizes: ["Five compartments"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "Designed to keep food portions apart. Sample-test hot and oily dishes.",
  },
  {
    id: "bagasse-snack-tray",
    category: "Trays",
    name: "Bagasse Snack Tray",
    description:
      "A compact tray for snacks, counter meals and tasting portions.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Assorted snacks arranged for food service",
    material: "Sugarcane bagasse",
    availableSizes: ["Compact snack size"],
    packOptions: ["Retail sleeve", "Bulk carton"],
    durability:
      "For snack service and light meals. Confirm dimensions and portion needs before ordering.",
  },
  {
    id: "birchwood-kulfi-stick",
    category: "Ice-Cream Sticks",
    name: "Birchwood Kulfi Stick",
    description: "A smooth, food-grade stick for kulfi and frozen desserts.",
    image: "photo-1488900128323-21503983a07e",
    imageAlt: "Kulfi and frozen desserts prepared with wooden sticks",
    material: "Birchwood",
    availableSizes: ["Multiple lengths and widths"],
    packOptions: ["Bulk carton"],
    durability:
      "Smooth-finished for frozen dessert production. Confirm dimensions with your mould.",
  },
  {
    id: "birchwood-ice-cream-stick",
    category: "Ice-Cream Sticks",
    name: "Birchwood Ice-Cream Stick",
    description: "A clean-finish stick for ice-cream bars and dessert makers.",
    image: "photo-1488900128323-21503983a07e",
    imageAlt: "Ice cream bars ready for serving",
    material: "Birchwood",
    availableSizes: ["Standard and custom lengths"],
    packOptions: ["Bulk carton"],
    durability:
      "For frozen products. Request a sample to verify fit and finish on your line.",
  },
  {
    id: "birchwood-mini-dessert-stick",
    category: "Ice-Cream Sticks",
    name: "Birchwood Mini Dessert Stick",
    description: "A short stick for mini bars, bite-size kulfi and samples.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Mini frozen dessert portions on small wooden sticks",
    material: "Birchwood",
    availableSizes: ["Mini length", "Custom dimensions on request"],
    packOptions: ["Bulk carton"],
    durability: "Smooth-finished for small frozen desserts and sampling.",
  },
  {
    id: "birchwood-lollipop-stick",
    category: "Candy Sticks",
    name: "Birchwood Lollipop Stick",
    description: "A smooth stick for lollipops and confectionery production.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Lollipops and confectionery ready for packing",
    material: "Birchwood",
    availableSizes: ["Multiple lengths and diameters"],
    packOptions: ["Bulk carton"],
    durability:
      "Food-grade smooth finish. Match stick dimensions to your lollipop weight and mould.",
  },
  {
    id: "birchwood-candy-stick",
    category: "Candy Sticks",
    name: "Birchwood Candy Stick",
    description: "A precision-finished stick for candy makers and sweet shops.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Assorted candies prepared with wooden sticks",
    material: "Birchwood",
    availableSizes: ["Multiple lengths"],
    packOptions: ["Bulk carton"],
    durability:
      "Smooth-finished for confectionery use. Ask for a sample to check production fit.",
  },
  {
    id: "birchwood-cake-pop-stick",
    category: "Candy Sticks",
    name: "Birchwood Cake Pop Stick",
    description: "A neat stick for cake pops, dipped sweets and party treats.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Cake pops arranged for a party",
    material: "Birchwood",
    availableSizes: ["Multiple lengths"],
    packOptions: ["Bulk carton"],
    durability: "Smooth-finished for confectionery and cake-pop assembly.",
  },
  {
    id: "food-grade-stirrer-stick",
    category: "Stirrers",
    name: "Food-Grade Stirrer Stick",
    description: "A compact stirrer option for beverage and sampling counters.",
    image: "photo-1514228742587-6b1558fcca3d",
    imageAlt: "Drink service prepared with beverage stirrers",
    material: "Food-grade compliant material",
    availableSizes: ["Multiple lengths"],
    packOptions: ["Bulk carton"],
    durability:
      "Confirm material and current CPCB rules for this specific item before ordering.",
  },
  {
    id: "food-grade-utility-stick",
    category: "Stirrers",
    name: "Wooden Beverage Stirrer",
    description:
      "A utility format for food presentation and controlled serving use.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Food presentation arranged for counter service",
    material: "Food-grade compliant material",
    availableSizes: ["Product-specific options"],
    packOptions: ["Bulk carton"],
    durability:
      "Use only for approved applications. Verify the product specification and applicable rules.",
  },
  {
    id: "wooden-coffee-stirrer",
    category: "Stirrers",
    name: "Natural Wood Coffee Stirrer",
    description: "A smooth wooden stirrer for hot drinks and cafe service.",
    image: "photo-1514228742587-6b1558fcca3d",
    imageAlt: "Hot drinks ready for service with wooden stirrers",
    material: "Natural wood",
    availableSizes: ["Multiple lengths"],
    packOptions: ["Bulk carton"],
    durability:
      "Request current product-specific compliance documents before purchase or use.",
  },
  {
    id: "custom-burger-flag-pick",
    category: "Flags",
    parentCategorySlug: "flags",
    subCategorySlug: "wooden-food-flags",
    name: "Custom Burger Flag Pick",
    description:
      "A customisable food flag for burgers, sliders and takeaway boxes.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Burgers ready for service with food flag picks",
    material: "Food-grade compliant material and paper flag",
    availableSizes: ["Custom flag artwork and pick lengths"],
    packOptions: ["Bulk custom order"],
    durability:
      "Artwork and construction depend on the approved specification. Confirm legal compliance before production.",
  },
  {
    id: "sandwich-flag-pick",
    category: "Flags",
    parentCategorySlug: "flags",
    subCategorySlug: "wooden-food-flags",
    name: "Sandwich Flag Pick",
    description: "A branded pick for sandwiches, wraps and café platters.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Sandwich platter arranged for a cafe event",
    material: "Food-grade compliant material and paper flag",
    availableSizes: ["Custom artwork and pick lengths"],
    packOptions: ["Bulk custom order"],
    durability:
      "Confirm flag material, pick dimensions and applicable compliance documentation for the order.",
  },
  {
    id: "custom-platter-flag-pick",
    category: "Flags",
    parentCategorySlug: "flags",
    subCategorySlug: "wooden-food-flags",
    name: "Custom Platter Flag Pick",
    description: "A branded food pick for catering platters and event service.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Catering platter prepared with branded food picks",
    material: "Food-grade compliant material and paper flag",
    availableSizes: ["Custom artwork and pick lengths"],
    packOptions: ["Bulk custom order"],
    durability:
      "Confirm current product-specific material and compliance requirements before production.",
  },
  {
    id: "clear-sweet-box-wrapping-film",
    category: "Wrapping & Packing Films",
    name: "Clear Sweet Box Wrapping Film",
    description:
      "A clear protective film option for mithai boxes and confectionery packs.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Confectionery packaged for a sweet shop order",
    material: "Product-specific biodegradable wrapping film",
    availableSizes: ["Custom roll widths and lengths"],
    packOptions: ["Bulk rolls"],
    durability:
      "Confirm film thickness, food-contact suitability, and applicable documents for your use.",
  },
  {
    id: "invitation-card-wrapping-film",
    category: "Wrapping & Packing Films",
    name: "Invitation Card Protective Film",
    description:
      "A clear wrapping option to protect wedding cards and commercial invitations.",
    image: "photo-1603199506016-b9a594b593c0",
    imageAlt: "Invitation cards prepared for protective wrapping",
    material: "Product-specific biodegradable wrapping film",
    availableSizes: ["Custom roll widths and lengths"],
    packOptions: ["Bulk rolls"],
    durability:
      "Confirm dimensions, finish, and product documentation against the intended application.",
  },
  {
    id: "confectionery-packing-film",
    category: "Wrapping & Packing Films",
    name: "Confectionery Packing Film",
    description:
      "A transparent film option for sweet boxes, gift packs, and confectionery.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Confectionery ready for protective packaging",
    material: "Product-specific biodegradable wrapping film",
    availableSizes: ["Custom roll widths and lengths"],
    packOptions: ["Bulk rolls"],
    durability:
      "Request the current material and compliance specification before placing an order.",
  },
];

const categoryUseCases = {
  Cutlery:
    "Restaurants, cloud kitchens, cafes, caterers, and takeaway counters",
  Tableware: "Restaurants, cloud kitchens, sweet shops, caterers, and events",
  Sticks: "Ice-cream, kulfi, confectionery, and food manufacturing businesses",
  "Packaging & Wrapping Films":
    "Sweet shops, confectionery brands, invitation printers, and packers",
  Flags: "Cafes, caterers, QSRs, event planners, and food brands",
};

export const PRODUCTS_CATALOG = productVariants.flatMap((product) => {
  const legacyCategory = productCategories.find(
    (category) => category.name === product.category,
  );
  const subCategorySlug =
    product.subCategorySlug || slugifyCategory(product.category);
  const inferredCollection = Object.values(CATEGORY_COLLECTIONS).find(
    (categoryCollection) =>
      categoryCollection.subFilters.some(
        (filter) => filter.slug === subCategorySlug,
      ),
  );
  const parentCategorySlug =
    product.parentCategorySlug || inferredCollection?.slug;
  if (!parentCategorySlug) return [];

  const collection = CATEGORY_COLLECTIONS[parentCategorySlug];
  if (!collection) {
    throw new Error(
      `Unknown parent category "${parentCategorySlug}" for ${product.id}.`,
    );
  }
  const subFilter = collection.subFilters.find(
    (filter) => filter.slug === subCategorySlug,
  );

  if (!subFilter) return [];

  return [
    {
      ...product,
      parentCategorySlug,
      subCategorySlug,
      categorySlug: subCategorySlug,
      categoryLabel: subFilter.label,
      modalType:
        product.modalType ||
        (parentCategorySlug === "flags" ? "bottle-exchange" : "custom-logo"),
      gallery:
        Array.isArray(product.gallery) && product.gallery.length >= 3
          ? product.gallery.slice(0, 3)
          : [product.image, product.image, product.image],
      shortSummary: product.shortSummary || product.description,
      sizesAvailable:
        product.sizesAvailable || product.availableSizes.join(", "),
      idealFor:
        product.idealFor ||
        categoryUseCases[legacyCategory?.group] ||
        `Restaurants, caterers, food brands, and distributors`,
      compliance:
        product.compliance ||
        "Confirm current product-specific plastic-ban and material documentation before ordering.",
      whatsappText:
        product.whatsappText ||
        `Hello ASUP Surat, I want to inquire about ${product.name}. Please share details.`,
    },
  ];
});

export const productCatalog = PRODUCTS_CATALOG;
export const footerCategories = Object.values(CATEGORY_COLLECTIONS).flatMap(
  (collection) =>
    collection.subFilters
      .filter((filter) => filter.slug !== "all")
      .map((filter) => ({
        label: filter.label,
        to: `/categories/${collection.slug}`,
        initialSubFilter: filter.slug,
      })),
);

export const industries = [
  {
    name: "Cafes & QSRs",
    detail: "Reliable serviceware for busy counters and dining tables.",
    icon: "coffee",
  },
  {
    name: "Cloud Kitchens",
    detail: "Practical packaging accompaniments for every delivery.",
    icon: "package",
  },
  {
    name: "Caterers & Weddings",
    detail: "Bulk-ready essentials for large gatherings and events.",
    icon: "sparkles",
  },
  {
    name: "Ice-Cream & Candy Brands",
    detail: "Food sticks for kulfi, ice cream and confectionery lines.",
    icon: "icecream",
  },
  {
    name: "Corporate Offices",
    detail: "Everyday pantry and cafeteria supplies for teams.",
    icon: "building",
  },
  {
    name: "Eco-Conscious Households",
    detail: "Useful alternatives for picnics, parties and home events.",
    icon: "house",
  },
];

export const faqs = [
  {
    question:
      "Are ASUP products compliant with India’s single-use plastic rules?",
    answer:
      "ASUP supplies alternatives intended for use in place of banned single-use plastic items. Ask our team for the relevant product specifications and compliance documents before placing a bulk order.",
  },
  {
    question: "Can your plates handle hot gravy and your cups handle chai?",
    answer:
      "Our range is selected for everyday Indian food service, including hot meals and beverages. Performance varies by material and product, so request a sample to check it against your serving conditions.",
  },
  {
    question: "Can I order cartons of ice-cream or candy sticks?",
    answer:
      "Yes. Ice-cream sticks and candy sticks are available for bulk enquiry. Share the required dimensions, finish and estimated carton quantity so we can suggest the suitable option.",
  },
  {
    question:
      "What is the minimum order quantity and delivery time from Surat?",
    answer:
      "Minimum quantities and dispatch timelines depend on the product and current stock. We confirm the MOQ and estimated delivery window with your quotation; local and pan-India orders are supported.",
  },
  {
    question: "Can I request a sample kit before buying in bulk?",
    answer:
      "Yes. Send us the categories you want to test, your business name and delivery city using the bulk enquiry form. Our team can confirm sample availability and shipping.",
  },
];

export const complianceBadges = [
  "CPCB Certified",
  "GPCB Approved",
  "ISO 9001:2015",
  "FDA Food Grade",
  "100% Biodegradable",
  "Made in India",
];

export const heroImages = {
  // waste: '../assets/videos/banned.mp4 ',
  tableware:
    "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1200&q=85",
};

export const siteContent = {
  settings: {
    whatsappNumber: ADMIN_WHATSAPP,
    adminEmail: "info@asup.in",
    newsletterEndpoint: "https://formsubmit.co/ajax/info@asup.in",
  },
  navigation,
  categoryCollections: CATEGORY_COLLECTIONS,
  productCategories,
  productCatalog,
  industries,
  faqs,
  complianceBadges,
  heroImages,
  footerCategories,
  pageCopy: {
    home: {
      heroKicker:
        "​ Sustainable Choices for a Better Everyday—Without Compromise.",
      heroDisplay: ["PLASTIC", "WASTE", "STOPS", "HERE"],
      heroSummary:
        "ASUP, an initiative by the Zero Group of Companies, manufactures innovative, eco-friendly alternatives to single-use plastic—empowering food services, retail, e-commerce, and corporate brands across India and beyond.",
      heroEyebrow: "Made for Indian food businesses",
      heroTitle:
        "Plastic-ban compliant tableware supplied from Surat across India",
      heroDescription:
        "Single-use plastic pollutes, and weak substitutes fail under hot food. ASUP supplies sturdy plates, cups, cutlery, straws, and food sticks across India.",
    },
    about: {
      title:
        "About ASUP | Eco-Friendly Tableware & Sticks Supplier in Surat, India",
      description:
        "Learn about ASUP, a Surat-based supplier of plates, cups, cutlery and food-grade sticks. Explore practical alternatives for Indian food businesses and households.",
      heading: "Committed to Practical Alternatives to Single-Use Plastics",
      summary:
        "Based in Surat, Gujarat, ASUP manufactures and supplies sturdy, CPCB-compliant tableware and food-grade sticks built for Indian kitchens, brands, and households.",
    },
    contact: {
      title:
        "Contact ASUP | Bulk & Retail Tableware Supplier in Surat, Gujarat",
      description:
        "Contact ASUP in Surat, Gujarat for bulk tableware orders, sample kits, custom flags, and retail packs. Send your requirement directly to our team on WhatsApp.",
    },
    products: {
      title:
        "Eco-Friendly Tableware, Cutlery & Sticks Catalogue | ASUP Surat, India",
      description:
        "Browse ASUP plates, cups, cutlery, straws, trays and food-grade sticks. Explore product specifications and contact our Surat team directly on WhatsApp.",
    },
  },
};

export function unsplashImage(imageId, width = 720) {
  if (/^(https?:\/\/|\/)/i.test(imageId)) return imageId;
  return `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=${width}&q=80`;
}

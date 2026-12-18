import iceCreamStickImg from "../assets/images/hero-slider/ice-cream-stick.webp";
import bannedVideo from "../assets/videos/banned.mp4";

export const SITE_URL = "https://asup.in";
export const ADMIN_WHATSAPP = "916355540109";

// Admin: Replace or upload your PDF brochure at public/brochure/ASUP-Brochure.pdf
export const BROCHURE_PDF_URL = "/brochure/ASUP-Brochure.pdf";
export const BROCHURE_DOWNLOAD_NAME = "ASUP-Brochure.pdf";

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
    heroTitle:
      "​The World’s 1st Extended Individual Responsibility Drive — Give PET Bottles, Get Flags, Achieve MSW 2016 EPR.",
    heroSubtitle:
      "​Every Citizen Informed. Every Bottle Accounted. Every Flag Earned.",
    heroImage: "photo-1555939594-58d7cb561ad1",
    subFilters: [
      { slug: "all", label: "All Flags & Picks" },
      { slug: "plastic-flags", label: "Plastic Flags" },
    ],
  },
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Categories", to: " ", categoryMenu: true },
  { label: "Contact Us", to: "/contact" },
];

export const PRODUCT_CATEGORIES = [
  // { id: 0, name: "All Products", slug: "all", group: "All Products" },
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
  {
    id: 6,
    name: "Candy Sticks",
    slug: "candy-sticks",
    group: "Cutlery",
    description: "Precision-finished sticks for confectionery and lollipops.",
    image: "photo-1499195333224-3ce974eecb47",
    imageAlt: "Candy and confectionery assortment",
  },
  {
    id: 7,
    name: "Ice-Cream Sticks",
    slug: "ice-cream-sticks",
    group: "Cutlery",
    description:
      "Food-grade, smooth-finish sticks for kulfi & ice-cream brands.",
    image: "photo-1488900128323-21503983a07e",
    imageAlt: "Colourful ice cream ready for serving",
  },
  {
    id: 8,
    name: "Flags",
    slug: "flags",
    group: "Flags",
    description:
      "Customisable flags and picks for burgers, sandwiches, and platters.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Food platter set out for an event",
  },
];

export const PRODUCT_GROUPS = ["Cutlery", "Flags"];

export const productCategories = PRODUCT_CATEGORIES.filter(
  (category) => category.slug !== "all",
);

export function getCategoryLinkForProductCategory(productSlug) {
  const matchingCollection = Object.values(CATEGORY_COLLECTIONS).find(
    (collection) =>
      collection.subFilters.some((filter) => filter.slug === productSlug),
  );
  const matchingFilter = matchingCollection?.subFilters.find(
    (filter) => filter.slug === productSlug,
  );
  if (matchingCollection && matchingFilter) {
    return {
      to: `/categories/${matchingCollection.slug}`,
      state:
        matchingFilter.slug !== "all"
          ? { initialSubFilter: matchingFilter.slug }
          : undefined,
    };
  }
  if (productSlug === "flags") {
    return { to: "/categories/flags", state: undefined };
  }
  const defaultCollection = Object.values(CATEGORY_COLLECTIONS)[0];
  return { to: `/categories/${defaultCollection.slug}`, state: undefined };
}

export function getCategoryPathForProductCategory(productSlug) {
  return getCategoryLinkForProductCategory(productSlug).to;
}

export const HERO_RIGHT_SLIDES = [
  {
    badge: "CPCB PLASTIC-BAN COMPLIANT",
    title: "Wooden Cutlery, Straws & Stirrers Supplied From Surat Across India",
    description:
      "Splinter-free wooden forks, spoons, knives, drinking straws, and beverage stirrers built for dine-in service, cafes, and takeaway orders.",
    image: "photo-1547592180-85f173990554",
    imageAlt: "Wooden cutlery beside a prepared Indian meal",
  },
  {
    badge: "CONFECTIONERY & DAIRY GRADE",
    title: "SMOOTH-FINISH CANDY & ICE-CREAM STICKS FOR EVERY SCOOP AND BITE",
    description:
      "Precision-polished, food-grade birchwood candy and ice-cream sticks—supplied in bulk cartons to dairies, kulfi makers, and confectionery brands across India.",
    image: iceCreamStickImg,
    imageAlt: "Smooth-finish candy and ice-cream sticks",
  },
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
  {
    id: "plastic-cutlery",
    side: "left",
    name: "Forks, Spoons, Knives, Straws, Stirrers, Candy Sticks, Ice-Cream Sticks",
    bannedCate: "Plastic Cutlery & Straws",
    category: "Cutlery",
    plasticImage: "photo-1584346133934-a3afd2a33c4c",
    plasticImageAlt: "Single-use disposable plastic cutlery, spoons and straws",
    productName: "ASUP Wooden Cutlery, Straws & Food Sticks",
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
      "Smooth, splinter-free wooden forks, spoons, knives, stirrers, drinking straws, candy sticks, and ice-cream sticks built for dependable food service.",
  },
  {
    id: "flags",
    side: "right",
    name: "Flags",
    bannedCate: "Plastic Flags",
    category: "Flags",
    plasticImage: "photo-1532629345422-7515f3d16bb6",
    plasticImageAlt: "Decorative flags and food picks",
    productName: "ASUP Presentation Flags & Picks",
    productSlug: "flags",
    targetPath: "/categories/flags",
    targetSubFilter: "plastic-flags",
    alternativeImage: "photo-1568901346375-23c9450c58cd",
    alternativeImageAlt:
      "Burgers and platters styled with presentation flags and picks",
    effects: [
      "Unstructured single-use picks and flags often end up in mixed landfill waste when there is no recovery path.",
      "Low-grade picks can soften or warp when pinned into hot burgers, sandwiches, and catering platters.",
    ],
    benefit:
      "Sturdy, customisable presentation flags and picks with an optional empty-bottle exchange programme for bulk and event orders.",
  },
];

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
      "Working with ASUP has helped us take a more structured and sustainable approach to waste management. Their reliable cutlery and stick range has made transitioning away from banned plastics effortless.",
    authorName: "Karan Gupta",
    authorRole: "CTO, Shift",
    authorAvatar: "photo-1500648767791-00dcc994a43e",
    storyLink: "/contact",
  },
  {
    id: "cafe-cutlery-transition",
    videoSrc: bannedVideo,
    posterImage: "photo-1547592180-85f173990554",
    stats: [
      { value: "1.8 Tonnes", label: "Plastic cutlery replaced" },
      { value: "45+ Outlets", label: "Daily takeaway supply" },
      { value: "100%", label: "CPCB compliant dispatch" },
    ],
    quote:
      "ASUP's wooden forks, spoons, and stirrers hold up smoothly through hot meals and busy takeaway rushes without splintering or bending.",
    authorName: "Riya Deshmukh",
    authorRole: "Operations Lead, BrewCraft Cafes",
    authorAvatar: "photo-1494790108377-be9c29b29330",
    storyLink: "/contact",
  },
  {
    id: "dairy-sticks-supply",
    videoSrc: bannedVideo,
    posterImage: "photo-1488900128323-21503983a07e",
    stats: [
      { value: "3.2M+", label: "Birchwood sticks delivered" },
      { value: "Zero", label: "Production line jams" },
      { value: "48 Hours", label: "Surat-to-plant dispatch" },
    ],
    quote:
      "Consistent dimensions and smooth finishes matter hugely on our ice-cream and kulfi lines. ASUP delivers uniform cartons right on schedule every month.",
    authorName: "Vikram Patel",
    authorRole: "Procurement Head, FrostyDairy",
    authorAvatar: "photo-1507003211169-0a1dd7228f2d",
    storyLink: "/contact",
  },
  {
    id: "catering-flags-supply",
    videoSrc: bannedVideo,
    posterImage: "photo-1555939594-58d7cb561ad1",
    stats: [
      { value: "1.4 Tonnes", label: "Bottles exchanged" },
      { value: "120+ Events", label: "Branded platters served" },
      { value: "24 Hours", label: "Quick local turnaround" },
    ],
    quote:
      "Their bottle-exchange programme for custom flags gave our catering events both a cleaner presentation and a practical recycling workflow.",
    authorName: "Anjali Shah",
    authorRole: "Founder, Saffron Events",
    authorAvatar: "photo-1534528741775-53994a69daeb",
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
    {
      id: "cutlery-4",
      quote:
        "Smooth, splinter-free finish across forks, spoons, and knives makes guest dining effortless.",
      authorName: "Kabir Verma",
      authorRole: "Catering Director",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
    {
      id: "cutlery-5",
      quote:
        "Reliable dispatch from Surat keeps our multi-outlet food court stocked all week.",
      authorName: "Priya Nair",
      authorRole: "QSR Franchise Partner",
      avatar: "photo-1544005313-94ddf0286df2",
      rating: 5,
    },
    {
      id: "cutlery-6",
      quote:
        "Our beverage and dessert counters switched smoothly to ASUP straws, stirrers, and sticks.",
      authorName: "Rohan Desai",
      authorRole: "Hospitality Buyer",
      avatar: "photo-1506794778202-cad84cf45f1d",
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
    {
      id: "spoons-3",
      quote:
        "Birchwood meal spoons handle hot rice bowls and gravies cleanly without softening.",
      authorName: "Siddharth Rao",
      authorRole: "Cloud Kitchen Lead",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
    {
      id: "spoons-4",
      quote:
        "Our ice-cream parlour customers appreciate the clean taste and smooth edges.",
      authorName: "Tanvi Shah",
      authorRole: "Gelato Parlour Owner",
      avatar: "photo-1534528741775-53994a69daeb",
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
    {
      id: "forks-2",
      quote:
        "Strong tines that easily pick up starters, pasta, and snacks without snapping.",
      authorName: "Mehek Kapoor",
      authorRole: "Bistro Owner",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
    {
      id: "forks-3",
      quote:
        "Consistent sizing in every wrapped pack saves prep time for our takeaway counter.",
      authorName: "Arjun Kulkarni",
      authorRole: "QSR Kitchen Manager",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
    {
      id: "forks-4",
      quote:
        "Clean natural finish that matches our eco-conscious dessert and pastry platters.",
      authorName: "Sneha Iyer",
      authorRole: "Patisserie Founder",
      avatar: "photo-1534528741775-53994a69daeb",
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
    {
      id: "knives-2",
      quote:
        "Pairs cleanly with our wooden forks and spoons for complete takeaway meal kits.",
      authorName: "Kunal Bhatt",
      authorRole: "Meal Box Brand",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
    {
      id: "knives-3",
      quote:
        "Smooth handle and reliable rigidity for cakes, sandwiches, and brunch catering.",
      authorName: "Pooja Malhotra",
      authorRole: "Event Caterer",
      avatar: "photo-1534528741775-53994a69daeb",
      rating: 5,
    },
    {
      id: "knives-4",
      quote:
        "Custom-packed cartons arrive hygienically sealed and ready for counter service.",
      authorName: "Manav Soni",
      authorRole: "Cafe Procurement",
      avatar: "photo-1507003211169-0a1dd7228f2d",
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
    {
      id: "straws-2",
      quote:
        "Wide shake straws handle thick smoothies and cold coffee without collapsing mid-drink.",
      authorName: "Zoya Khan",
      authorRole: "Smoothie Bar Owner",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
    {
      id: "straws-3",
      quote:
        "Individually wrapped options give our delivery orders a clean, hygienic touch.",
      authorName: "Nikhil Jain",
      authorRole: "Cafe Chain Buyer",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
    {
      id: "straws-4",
      quote:
        "Steady carton supply and responsive Surat support during peak summer demand.",
      authorName: "Aditi Sharma",
      authorRole: "Juice Counter Operator",
      avatar: "photo-1534528741775-53994a69daeb",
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
    {
      id: "stirrers-2",
      quote:
        "Zero wood taste in hot masala chai or espresso, with neat rounded ends.",
      authorName: "Harshad Parmar",
      authorRole: "Tea Lounge Owner",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
    {
      id: "stirrers-3",
      quote:
        "Great bulk value for corporate pantry stations and office coffee kiosks.",
      authorName: "Ritika Sen",
      authorRole: "Workplace Admin",
      avatar: "photo-1534528741775-53994a69daeb",
      rating: 5,
    },
    {
      id: "stirrers-4",
      quote:
        "Uniform lengths make dispensing tidy and quick during high-volume morning service.",
      authorName: "Parth Trivedi",
      authorRole: "Coffee Roastery",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
  ],
  "candy-sticks": [
    {
      id: "candy-sticks-1",
      quote:
        "Precision-finished candy sticks feed smoothly through our confectionery moulds.",
      authorName: "Yash Choksi",
      authorRole: "Confectionery Manufacturer",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
    {
      id: "candy-sticks-2",
      quote:
        "Splinter-free, food-grade birchwood sticks keep our artisanal lollipops safe and sturdy.",
      authorName: "Neha Bansal",
      authorRole: "Artisan Sweet Maker",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
    {
      id: "candy-sticks-3",
      quote:
        "Consistent diameter and clean finish make them ideal for cake pops and party treats.",
      authorName: "Sana Sheikh",
      authorRole: "Dessert Studio",
      avatar: "photo-1534528741775-53994a69daeb",
      rating: 5,
    },
    {
      id: "candy-sticks-4",
      quote:
        "Reliable bulk carton packaging ensures moisture protection during transit.",
      authorName: "Dinesh Agarwal",
      authorRole: "Candy Distributor",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
  ],
  "ice-cream-sticks": [
    {
      id: "ice-cream-sticks-1",
      quote:
        "Uniform thickness and polished edges run smoothly on our automated kulfi line.",
      authorName: "Mihir Thakkar",
      authorRole: "Dairy & Kulfi Brand",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
    {
      id: "ice-cream-sticks-2",
      quote:
        "Food-grade birchwood sticks stay crisp and clean in deep-freeze storage.",
      authorName: "Shruti Kulkarni",
      authorRole: "Ice-Cream Manufacturer",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
    {
      id: "ice-cream-sticks-3",
      quote:
        "Mini dessert sticks are ideal for tasting bars and event kulfi platters.",
      authorName: "Farhan Merchant",
      authorRole: "Frozen Dessert Brand",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
    {
      id: "ice-cream-sticks-4",
      quote:
        "Fast seasonal restocking from Surat helps us meet peak summer orders on time.",
      authorName: "Komal Gandhi",
      authorRole: "Cold-Chain Supplier",
      avatar: "photo-1534528741775-53994a69daeb",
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
    {
      id: "flags-3",
      quote:
        "Crisp print quality and sturdy picks hold firm in gourmet sliders and wraps.",
      authorName: "Varun Malhotra",
      authorRole: "Burger Kitchen Founder",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
    {
      id: "flags-4",
      quote:
        "Great turnaround on bulk branded flags for corporate catering and festivals.",
      authorName: "Nidhi Parekh",
      authorRole: "Catering Operations",
      avatar: "photo-1534528741775-53994a69daeb",
      rating: 5,
    },
  ],
  "plastic-flags": [
    {
      id: "plastic-flags-1",
      quote:
        "Custom flag picks add a polished finish to burgers and catering platters.",
      authorName: "Harsh Patel",
      authorRole: "QSR Partner",
      avatar: "photo-1500648767791-00dcc994a43e",
      rating: 5,
    },
    {
      id: "plastic-flags-2",
      quote:
        "The bottle exchange option is clear and easy for our team to coordinate.",
      authorName: "Anjali Shah",
      authorRole: "Event Planner",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
    {
      id: "plastic-flags-3",
      quote:
        "Consistent sizing and sharp branding make every platter look event-ready.",
      authorName: "Varun Malhotra",
      authorRole: "Burger Kitchen Founder",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
    {
      id: "plastic-flags-4",
      quote:
        "Fast WhatsApp coordination and reliable bulk dispatch across Gujarat.",
      authorName: "Nidhi Parekh",
      authorRole: "Catering Operations",
      avatar: "photo-1534528741775-53994a69daeb",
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
    {
      id: "default-2",
      quote:
        "Dependable carton quality and responsive Surat support for every order.",
      authorName: "Riya Shah",
      authorRole: "Cafe Owner",
      avatar: "photo-1494790108377-be9c29b29330",
      rating: 5,
    },
    {
      id: "default-3",
      quote:
        "Smooth, splinter-free products that keep our service compliant and consistent.",
      authorName: "Neel Patel",
      authorRole: "Hospitality Manager",
      avatar: "photo-1507003211169-0a1dd7228f2d",
      rating: 5,
    },
    {
      id: "default-4",
      quote:
        "Easy sample testing and clear specifications helped us standardize across branches.",
      authorName: "Mira Joshi",
      authorRole: "Cloud Kitchen Lead",
      avatar: "photo-1534528741775-53994a69daeb",
      rating: 5,
    },
  ],
};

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
    subCategorySlug: "plastic-flags",
    name: "Custom Burger Flag Pick",
    description:
      "A customisable food flag for burgers, sliders and takeaway boxes.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Burgers ready for service with food flag picks",
    material: "Food-grade compliant flag & pick assembly",
    availableSizes: ["Custom flag artwork and pick lengths"],
    packOptions: ["Bulk custom order"],
    durability:
      "Artwork and construction depend on the approved specification. Confirm legal compliance before production.",
  },
  {
    id: "sandwich-flag-pick",
    category: "Flags",
    parentCategorySlug: "flags",
    subCategorySlug: "plastic-flags",
    name: "Sandwich Flag Pick",
    description: "A branded pick for sandwiches, wraps and café platters.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Sandwich platter arranged for a cafe event",
    material: "Food-grade compliant flag & pick assembly",
    availableSizes: ["Custom artwork and pick lengths"],
    packOptions: ["Bulk custom order"],
    durability:
      "Confirm flag material, pick dimensions and applicable compliance documentation for the order.",
  },
  {
    id: "custom-platter-flag-pick",
    category: "Flags",
    parentCategorySlug: "flags",
    subCategorySlug: "plastic-flags",
    name: "Custom Platter Flag Pick",
    description: "A branded food pick for catering platters and event service.",
    image: "photo-1555939594-58d7cb561ad1",
    imageAlt: "Catering platter prepared with branded food picks",
    material: "Food-grade compliant flag & pick assembly",
    availableSizes: ["Custom artwork and pick lengths"],
    packOptions: ["Bulk custom order"],
    durability:
      "Confirm current product-specific material and compliance requirements before production.",
  },
];

const categoryUseCases = {
  Cutlery:
    "Restaurants, cloud kitchens, cafes, caterers, and takeaway counters",
  Sticks: "Ice-cream, kulfi, confectionery, and food manufacturing businesses",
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
        "Restaurants, caterers, food brands, and distributors",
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
    question: "Can your wooden cutlery handle hot meals and hot beverages?",
    answer:
      "Our birchwood forks, spoons, knives, and stirrers are built for everyday Indian food and beverage service. Request a sample kit to check finish and strength against your serving conditions.",
  },
  {
    question: "Can I order cartons of ice-cream or candy sticks?",
    answer:
      "Yes. Ice-cream sticks and candy sticks are available for bulk enquiry. Share the required dimensions, finish and estimated carton quantity so we can suggest the suitable option.",
  },
  {
    question:
      "How do I participate in the Circular Flag Drive, and how many PET bottles are required?",
    answer:
      "Joining is simple. Collect clean, empty post-consumer PET bottles and send them to ASUP’s Material Recovery Facility (MRF) in Surat using our standardized recovery tiers: 5 bottles (1-litre), 10 bottles (500 ml / ½-litre), or 20 bottles (250 ml / ¼-litre). We recycle the collected PET into durable rPET fiber, print your Indian National Flag (or flags of other nations), and dispatch them back to you or your organization at a nominal cost.",
  },
  {
    question:
      "How does this drive support Extended Producer Responsibility (EPR) and the Plastic Ban?",
    answer:
      "Our drive is an Extended Individual Responsibility model designed to help achieve EPR compliance under the MSW Rules, 2016, while directly supporting India’s Single-Use Plastic Ban (effective 1 July 2022) and the Har Ghar Tiranga campaign. By replacing banned single-use plastic flags with recycled fabric flags made from recovered PET waste, participants turn everyday waste into a responsible, circular action.  ",
  },
  {
    question:
      "What proof or recognition do participants receive after submitting PET bottles?",
    answer:
      "Every batch sent to our MRF plant is weighed, logged, and assigned a traceability ID. Upon completion, participants receive verified PET bottle waste traceability and recycling certification along with IEC (Information, Education, and Communication) recognition—valuable credentials for school initiatives, corporate ESG reports, and CSR documentation.  ",
  },
  {
    question:
      "Who can join the drive—is it only for individuals, or can businesses and institutions participate?",
    answer:
      "Anyone can join. The Circular Flag Drive is open to individual citizens, schools, colleges, housing societies, corporate offices, retail brands, and event organizers across India. Whether you are submitting a small batch of bottles for Har Ghar Tiranga or organizing a large-scale corporate or international event, our team can coordinate bulk recovery and custom flag printing directly from Surat.",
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
      title:
        "ASUP | Eco-Friendly Cutlery, Food Sticks & Flags Supplier in Surat, India",
      description:
        "Shop CPCB-compliant wooden forks, spoons, knives, straws, stirrers, ice-cream sticks, candy sticks & custom flags in Surat, Gujarat. Bulk B2B & retail dispatch across India.",
      heroKicker:
        "Sustainable Choices for a Better Everyday—Without Compromise.",
      heroDisplay: ["PLASTIC", "WASTE", "STOPS", "HERE"],
      heroSummary:
        "ASUP, an initiative by the Zero Group of Companies, manufactures innovative, eco-friendly alternatives to single-use plastic—empowering food services, retail, e-commerce, and corporate brands across India and beyond.",
      heroEyebrow: "Made for Indian food businesses",
      heroTitle:
        "Plastic-ban compliant cutlery and food sticks supplied from Surat across India",
      heroDescription:
        "Single-use plastic pollutes, and weak substitutes fail under hot food. ASUP supplies sturdy wooden cutlery, straws, stirrers, candy sticks, ice-cream sticks, and flags across India.",
    },
    about: {
      title:
        "About ASUP | Eco-Friendly Cutlery & Sticks Supplier in Surat, India",
      description:
        "Learn about ASUP, a Surat-based supplier of wooden forks, spoons, knives, straws, stirrers, food-grade sticks, and presentation flags for Indian food businesses and households.",
      heading: "Committed to Practical Alternatives to Single-Use Plastics",
      summary:
        "Based in Surat, Gujarat, ASUP manufactures and supplies sturdy, CPCB-compliant.",
    },
    contact: {
      title:
        "Contact ASUP | Bulk & Retail Cutlery & Sticks Supplier in Surat, Gujarat",
      description:
        "Contact ASUP in Surat, Gujarat for bulk wooden cutlery, straws, stirrers, food sticks, sample kits, and custom flags. Send your requirement directly to our team on WhatsApp.",
    },
    products: {
      title:
        "Eco-Friendly Cutlery, Food Sticks & Flags Catalogue | ASUP Surat, India",
      description:
        "Browse ASUP wooden forks, spoons, knives, straws, stirrers, candy sticks, ice-cream sticks, and flags. Explore product specifications and contact our Surat team directly on WhatsApp.",
    },
  },
};

export function unsplashImage(imageId, width = 720) {
  if (!imageId) return "";
  if (/^(https?:\/\/|\/|data:)/i.test(imageId)) return imageId;
  return `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=${width}&q=80`;
}

export function resolveImageUrl(image, width = 720) {
  return unsplashImage(image, width);
}

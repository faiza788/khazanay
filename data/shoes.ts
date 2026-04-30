export interface Shoe {
  id: string;
  brand: string;
  name: string;
  subName: string;
  price: string;
  priceOriginal: string;
  description: string;
  folderPath: string;
  grade: string;
  gradeBadge: string;
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: { title: string; description: string; imageAlt: string };
  cleanSection: { title: string; description: string };
  buySection: {
    price: string;
    unit: string;
    processParams: string[];
    deliveryPromise: string;
    returnPolicy: string;
  };
  stats: { label: string; val: string }[];
  features: string[];
}

export const shoes: Shoe[] = [
  {
    id: "airmax",
    brand: "Nike",
    name: "Air Max 95 OG",
    subName: "A legend, lived in.",
    price: "PKR 8,500",
    priceOriginal: "PKR 32,000",
    description: "Grade A+ · Imported USA · Ultra Klean",
    folderPath: "/images/airmax",
    grade: "A+",
    gradeBadge: "GRADE A+",
    section1: { title: "Air Max 95 OG.", subtitle: "A legend, lived in." },
    section2: {
      title: "Imported from the USA.",
      subtitle:
        "Hand-picked from authentic American thrift sources. Every pair verified before it leaves the warehouse."
    },
    section3: {
      title: "Ultra Klean certified.",
      subtitle:
        "130°C steam, UV rays, deep brushing. Looks and smells brand new. Every single time."
    },
    section4: { title: "80% below retail. 100% real.", subtitle: "" },
    detailsSection: {
      title: "The OG Silhouette",
      description:
        "The Nike Air Max 95 is one of the most iconic sneakers ever created. This pair was sourced directly from authentic US thrift channels, inspected by our team across 12 quality checkpoints, and graded A+ — meaning near-new condition with minimal wear. The mesh upper, wavy overlays, and visible Air unit are all intact and pristine.",
      imageAlt: "Air Max 95 OG detail visual"
    },
    cleanSection: {
      title: "The Ultra Klean Process",
      description:
        "Before any shoe reaches you, it goes through Khazanay's proprietary Ultra Klean process. We use specialized deep-cleaning brushes, high-temperature steam at 130°C, UV ray sterilization, and precision air drying. The result: a shoe that looks, feels, and smells like it just came out of the box — at a fraction of the price."
    },
    buySection: {
      price: "PKR 8,500",
      unit: "Free delivery nationwide",
      processParams: ["Ultra Klean", "Grade A+", "12-Point Inspection"],
      deliveryPromise:
        "Cash on delivery available across all of Pakistan. Ships within 24 hours of order placement.",
      returnPolicy:
        "7-day return policy. Unused and with original tag. In-store returns available in Karachi and Lahore."
    },
    stats: [
      { label: "Retail Price", val: "32K" },
      { label: "You Pay", val: "8.5K" },
      { label: "You Save", val: "74%" }
    ],
    features: ["Grade A+", "Ultra Klean", "12-Point Check"]
  },
  {
    id: "jordan1",
    brand: "Jordan",
    name: "Retro 1 High OG",
    subName: "Rare. Real. Yours.",
    price: "PKR 14,000",
    priceOriginal: "PKR 55,000",
    description: "Rare Find · Imported USA · Ultra Klean",
    folderPath: "/images/jordan1",
    grade: "A",
    gradeBadge: "RARE FIND",
    section1: { title: "Jordan 1 Retro.", subtitle: "Rare. Real. Yours." },
    section2: {
      title: "The most sought-after sneaker.",
      subtitle:
        "Authenticated and sourced from verified US channels. This is the real deal — not a replica, not a copy."
    },
    section3: {
      title: "Cleaned to perfection.",
      subtitle:
        "Every crease, every panel, every sole edge — restored through our Ultra Klean process before it ships."
    },
    section4: { title: "Own the grail. Own the price.", subtitle: "" },
    detailsSection: {
      title: "The Grail You Can Afford",
      description:
        "The Air Jordan 1 Retro High OG needs no introduction. This pair was authenticated by our team through serial number verification, material inspection, and sole analysis. Graded Rare Find — exceptional condition for a pre-loved pair. The leather upper shows minimal creasing and the sole remains clean with full tread depth.",
      imageAlt: "Jordan 1 Retro detail visual"
    },
    cleanSection: {
      title: "Restored, Not Repaired",
      description:
        "We don't cover up wear — we restore it. Our Ultra Klean process removes deep-set dirt, odors, and surface scuffs without damaging the original leather or colorways. What you receive is a shoe that has been worn, cleaned to a near-new standard, and honestly graded so you know exactly what you're getting."
    },
    buySection: {
      price: "PKR 14,000",
      unit: "Free delivery nationwide",
      processParams: ["Authenticated", "Ultra Klean", "Rare Find"],
      deliveryPromise:
        "Cash on delivery. Insulated packaging to protect the shoe during transit. Arrives in perfect condition.",
      returnPolicy:
        "7-day return policy. Unused condition required. Karachi and Lahore in-store exchange available."
    },
    stats: [
      { label: "Retail Price", val: "55K" },
      { label: "You Pay", val: "14K" },
      { label: "You Save", val: "75%" }
    ],
    features: ["Authenticated", "Rare Find", "Ultra Klean"]
  },
  {
    id: "newbalance",
    brand: "New Balance",
    name: "550 White Green",
    subName: "Clean. Classic. Earned.",
    price: "PKR 7,800",
    priceOriginal: "PKR 28,000",
    description: "Hot Pick · Imported USA · Ultra Klean",
    folderPath: "/images/newbalance",
    grade: "A+",
    gradeBadge: "HOT",
    section1: { title: "New Balance 550.", subtitle: "Clean. Classic. Earned." },
    section2: {
      title: "The silhouette everyone wants.",
      subtitle:
        "The NB 550 took over the world. This pair was sourced from the US, graded A+, and priced for Pakistan."
    },
    section3: {
      title: "White stays white.",
      subtitle:
        "Our Ultra Klean process restores leather panels and sole edges to their original clean. No yellowing. No excuses."
    },
    section4: { title: "Global style. Local price.", subtitle: "" },
    detailsSection: {
      title: "The 550 Takeover",
      description:
        "The New Balance 550 went from forgotten archive to global phenomenon in just a few years. This white and green colorway is the cleanest expression of the silhouette. Sourced from the US, graded A+ — meaning the leather is smooth, the sole is clean, and the overall condition is exceptional for a pre-loved pair.",
      imageAlt: "New Balance 550 detail visual"
    },
    cleanSection: {
      title: "White Leather Restored",
      description:
        "White leather is the hardest to maintain — and the most satisfying to restore. Our Ultra Klean team specifically treats white leather panels with pH-balanced cleaning solutions before steam treatment. The result is a pair that looks freshly unboxed, with none of the yellowing or grime that comes with typical pre-loved shoes."
    },
    buySection: {
      price: "PKR 7,800",
      unit: "Free delivery nationwide",
      processParams: ["Ultra Klean", "Grade A+", "White Restored"],
      deliveryPromise:
        "Cash on delivery across Pakistan. Dispatched within 24 hours in protective packaging.",
      returnPolicy:
        "7-day hassle-free returns. In-store exchange at all 4 Khazanay locations."
    },
    stats: [
      { label: "Retail Price", val: "28K" },
      { label: "You Pay", val: "7.8K" },
      { label: "You Save", val: "72%" }
    ],
    features: ["Grade A+", "Hot Pick", "Ultra Klean"]
  }
];

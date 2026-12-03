/**
 * Guthrie Kitchen & Bath Plus — Custom Demo Configuration (Nashville, TN)
 */
window.SITE_CONFIG = {
  meta: {
    title: "Guthrie Kitchen & Bath Plus | Nashville Kitchen & Bath Design-Build",
    description:
      "Kitchen and bathroom design-build remodeling across Greater Nashville. Visit our showroom, lock in a clear scope, and remodel on a fixed schedule."
  },
  brand: {
    name: "Guthrie Kitchen & Bath Plus",
    shortMark: "GUTHRIE",
    mobileMarkTop: "GUTH",
    mobileMarkBottom: "RIE",
    estYear: "NASHVILLE, TN",
    seriesTag: "KITCHEN & BATH DESIGN-BUILD",
    regionTag: "NASHVILLE · BRENTWOOD · FRANKLIN",
    licenseNumber: "LICENSED & INSURED · TN",
    accentColor: "#E85D22"
  },
  contact: {
    email: "mike@gk-bp.com",
    phone: "(615) 247-5091",
    address: "Greater Nashville Design-Build Showroom",
    cityLine: "Nashville, TN · Kitchen & Bath Remodeling",
    ctaLabel: "Book Showroom Consult",
    secondaryCtaLabel: "Explore Our Services"
  },
  hero: {
    leadCopy:
      "Complete kitchen and bathroom remodeling across Greater Nashville—from showroom material selection to finished installation under one roof.",
    noteTag: "FULL KITCHEN REMODELS · PRIMARY BATH SUITES · SHOWROOM DESIGN-BUILD",
    image: "./assets/project-kitchen-bath.jpg",
    imageAlt: "Custom remodeled kitchen with natural stone island and warm wood cabinetry"
  },
  stats: [
    { value: "1-Stop", label: "Showroom & Build", detail: "Design, cabinetry, stone & licensed trades in-house" },
    { value: "Written", label: "Line-Item Scope", detail: "Clear allowances agreed before demolition starts" },
    { value: "Direct", label: "Owner Oversight", detail: "Work directly with Mike from plan to punch list" },
    { value: "TN", label: "Licensed & Insured", detail: "Serving Greater Nashville, Brentwood & Franklin" }
  ],
  splitShowcase: {
    eyebrow: "STRUCTURAL REMODEL PROCESS",
    heading: "From bare framing and rough-in to a finished Nashville kitchen.",
    subcopy:
      "Drag the divider to compare structural gut-out and MEP rough-in against finished custom cabinetry, natural stonework, and warm lighting.",
    leftLabel: "ROUGH-IN",
    leftSpec: "01 / STRUCTURAL FRAMING, PLUMBING & ELECTRICAL ROUGH-IN",
    leftImage: "./assets/split-raw-structure.jpg",
    rightLabel: "FINISHED",
    rightSpec: "02 / CUSTOM CABINETRY, STONEWORK & CLEAN FINAL TRIM",
    rightImage: "./assets/split-finished-living.jpg"
  },
  projects: [
    {
      id: "kitchen-design-build",
      tag: "CORE SERVICE · KITCHENS",
      title: "Full Kitchen Design-Build & Structural Reconfiguration",
      location: "Greater Nashville, TN",
      metrics: "CABINETRY · STONEWORK · WALL REMOVAL",
      summary:
        "End-to-end kitchen remodeling including load-bearing beam installation, custom cabinetry layout, natural stone islands, and coordinated appliance integration.",
      image: "./assets/project-kitchen-bath.jpg",
      specs: [
        "Cabinetry: Custom & semi-custom solid-wood cabinetry selected in-showroom",
        "Countertops: Quartzite, marble, and quartz slabs templated & installed",
        "Structure: Load-bearing wall removals with engineered beam support",
        "Job Site: Daily floor protection and dust containment for occupied homes"
      ]
    },
    {
      id: "primary-bath-suites",
      tag: "CORE SERVICE · BATHROOMS",
      title: "Primary Bath Suites, Curbless Showers & Custom Vanities",
      location: "Nashville & Brentwood, TN",
      metrics: "WATERPROOFING · TILEWORK · FRAMELESS GLASS",
      summary:
        "Complete primary bathroom transformations built around modern waterproofing systems, custom tile work, heated floors, and double vanities.",
      image: "./assets/split-finished-living.jpg",
      specs: [
        "Waterproofing: Full sealed shower envelope with linear or center drains",
        "Tile & Stone: Large-format porcelain and natural stone slab installation",
        "Comfort: Optional radiant heated flooring & quiet humidity ventilation",
        "Fixtures: Thermostatic valves, freestanding tubs & frameless glass"
      ]
    },
    {
      id: "showroom-selections",
      tag: "DESIGN-BUILD ADVANTAGE",
      title: "One-Stop Showroom Selections & Pre-Staged Materials",
      location: "Nashville, TN",
      metrics: "CABINETS · TILE · HARDWARE · PLUMBING",
      summary:
        "Touch and compare cabinetry finishes, stone samples, tile, and hardware in one place—ordered and staged before demolition day to prevent delays.",
      image: "./assets/hero-architecture.jpg",
      specs: [
        "Single Accountability: One team handles drawings, orders & field trades",
        "Pre-Staging: Long-lead cabinetry & stone verified before demo begins",
        "Permits: Metro Nashville & Williamson County trade permits coordinated",
        "Handover: Detailed walkthrough & documented workmanship backing"
      ]
    }
  ],
  process: [
    {
      step: "01 / WALKTHROUGH",
      title: "In-Home Measure & Transparent Scope",
      body: "Direct walkthrough to review layout goals, structural options, and a clear written line-item proposal."
    },
    {
      step: "02 / SHOWROOM",
      title: "Cabinetry, Stone & Fixture Lock-In",
      body: "Select cabinets, slabs, tile, and plumbing fixtures upfront so materials arrive before demolition day."
    },
    {
      step: "03 / REMODELING",
      title: "Clean, Supervised Job Site",
      body: "Dust barriers, licensed Tennessee trades, and consistent schedule updates from demolition through final trim."
    },
    {
      step: "04 / HANDOVER",
      title: "Final Punch-List Walkthrough",
      body: "Every door, drawer, grout joint, and fixture inspected together before final sign-off."
    }
  ],
  endorsements: [
    {
      noQuotes: true,
      quote:
        "Your verified Google and Houzz homeowner reviews sync directly into this section before launch—zero placeholder quotes ever go live.",
      author: "Verified Google & Houzz Reviews",
      context: "Synced directly from your live Nashville profiles at handover"
    },
    {
      noQuotes: true,
      quote:
        "Written line-item scope, pre-staged showroom materials, and direct owner communication from demolition day to final walkthrough.",
      author: "The Guthrie Design-Build Standard",
      context: "Greater Nashville · Call (615) 247-5091"
    }
  ],
  form: {
    title: "Request a Showroom or In-Home Walkthrough",
    subtitle: "Tell us about your kitchen or bath project and Mike's team will follow up directly.",
    scopes: [
      "Full Kitchen Remodel",
      "Primary Bath Suite Remodel",
      "Kitchen + Bath Package",
      "Custom Cabinetry & Stone Upgrade"
    ],
    suburbPlaceholder: "e.g. Belle Meade / Brentwood 37027",
    notesPlaceholder: "Room dimensions, target timeline, or layout goals..."
  }
};

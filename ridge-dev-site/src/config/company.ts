export const COMPANY = {
  legalName: "Ridge Dev LLC",
  shortName: "Ridge Dev",
  stateOfIncorporation: "Florida, United States",
  domain: "ridgedev.io", // UPDATE_ME
  websiteUrl: "https://ridgedev.io", // UPDATE_ME
  supportEmail: "support@ridgedev.io", // UPDATE_ME
  contactEmail: "contact@ridgedev.io", // UPDATE_ME
  phoneDisplay: "+1 (305) 555-0194", // UPDATE_ME
  phoneHref: "+13055550194", // UPDATE_ME
  address: {
    street: "1234 NW 84th Ave, Suite 100", // UPDATE_ME
    city: "Miami",
    state: "FL",
    zip: "33166",
    country: "US",
    fullFormatted: "1234 NW 84th Ave, Suite 100, Miami, FL 33166, USA", // UPDATE_ME
  },
  supportHours: "Monday – Friday, 9:00 AM – 5:00 PM EST",
  copyrightYear: 2026,
  products: [
    {
      name: "ApexBid™",
      category: "Mobile Application · Android / Google Play",
      status: "Active Development",
      description:
        "Mobile estimating, NEC technical calculators, work order PDF generation, and field job management software built for licensed electrical contractors.",
      url: "#contact",
    },
    {
      name: "LeadRadar Miami™",
      category: "Web Platform · B2B & B2C Marketplace",
      status: "Production",
      description:
        "Digital lead intake and routing platform connecting residential and commercial property owners in Miami-Dade County with verified, licensed electrical contractors.",
      url: "https://leadradar-miami-main.vercel.app",
    },
  ],
} as const;

import type { NotFoundCopy } from "./types";

export const notFoundCopy = {
  statusLabel: "Error 404 · Page Not Found",
  heading: "This page could not be found.",
  arabicHeading: "الصفحة غير موجودة — تعذّر العثور على الصفحة المطلوبة.",
  description:
    "The link you followed may be outdated or moved during our site updates. Return to the homepage or jump directly to our TQM and ISO certification services.",
  homeAction: "Return to Home",
  contactAction: "Contact Our Consultants",
  brandLabel: "Global Elite Crew",
  brandTagline: "The Power to Make Difference",
  destinationsHeading: "Where would you like to go?",
  destinationsDescription:
    "Explore our core quality management and international certification programs.",
  destinations: [
    {
      title: "ISO Management Systems",
      subtitle: "ISO 9001, 14001, 45001, 22000 & 27001",
      description:
        "Full preparation, documented systems, and ERP-ready quality processes.",
      href: "/services",
    },
    {
      title: "Social & Textile Audits",
      subtitle: "BSCI, SEDEX, SA8000, GOTS & OEKO-TEX",
      description:
        "Ethical trade compliance and global textile certification readiness.",
      href: "/services",
    },
    {
      title: "About Global Elite Crew",
      subtitle: "TQM Consultancy & Client Success",
      description:
        "Meet our consultants and explore our supported international standards.",
      href: "/about",
    },
  ],
} satisfies NotFoundCopy;

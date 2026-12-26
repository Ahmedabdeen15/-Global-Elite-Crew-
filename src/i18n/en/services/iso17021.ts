import type { ServiceSection } from "../../service-types";

/** ISO/IEC 17021-1:2015 readiness support for management-system certification bodies. */
export const iso17021: readonly ServiceSection[] = [
  {
    id: "iso-17021-1",
    name: "ISO/IEC 17021-1:2015 Readiness",
    heading: "ISO/IEC 17021-1:2015 Readiness Support",
    subheading:
      "Advisory support for bodies that audit and certify management systems",
    intro:
      "ISO/IEC 17021-1:2015 sets requirements for the competence, consistent operation, and impartiality of bodies providing management-system audit and certification. It applies to certification bodies—not to organizations seeking certification to standards such as ISO 9001. Our readiness support helps relevant organizations review their processes and documented information against the standard.",
    image: "/images/qms.jpg",
    imageAlt: "Quality management system documentation and process review",
    bulletsHeading: "Readiness support can include:",
    bulletsType: "ul",
    bullets: [
      {
        kind: "item",
        title: "Gap assessment:",
        text: "Reviewing relevant governance, processes, and documented information against applicable ISO/IEC 17021-1:2015 requirements.",
      },
      {
        kind: "item",
        title: "Impartiality safeguards:",
        text: "Assessing how impartiality risks are identified, evaluated, and addressed within the certification body's activities.",
      },
      {
        kind: "item",
        title: "Competence and resources:",
        text: "Reviewing competence criteria and processes for selecting, evaluating, and monitoring personnel involved in audit and certification activities.",
      },
      {
        kind: "item",
        title: "Certification processes:",
        text: "Reviewing applicable processes for application review, audit planning and delivery, certification decisions, surveillance, and recertification.",
      },
      {
        kind: "item",
        title: "Complaints, appeals, and records:",
        text: "Assessing documented processes for handling complaints and appeals, protecting confidential information, and maintaining certification records.",
      },
      {
        kind: "item",
        title: "Improvement planning:",
        text: "Identifying findings and supporting practical actions to strengthen the management system and prepare for relevant external assessments.",
      },
    ],
  },
] satisfies readonly ServiceSection[];

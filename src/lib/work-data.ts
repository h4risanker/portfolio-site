export type WorkItem = {
  slug: string;
  title: string;
  tags: string[];
  year: string;
  status?: "Live" | "Failed" | "Sunset";
  category: "case-study" | "project";
  summary: string;
  description: string;
  externalUrl?: string;
  /** Local PDF asset path (in /public). Renders an in-page PDF viewer on the detail route. */
  pdfUrl?: string;
  sections?: { label: string; body: string }[];
};

export const workItems: WorkItem[] = [
  {
    slug: "smart-battery-management-ev",
    title: "Smart Battery Management System for EV Delivery Partners",
    tags: ["UX Research", "System Design", "EV / Clean Tech"],
    year: "2024",
    category: "case-study",
    externalUrl:
      "https://tidal-menu-dd1.notion.site/Smart-Battery-Management-System-for-EV-Delivery-PartnersProduct-Requirement-Document-186d9cd819868006b42ec5b443f0e0f3?pvs=143",
    summary:
      "Redesigning the battery monitoring and alert experience for last-mile EV delivery partners across urban India.",
    description:
      "Redesigning the monitoring, alert, and battery swap experience for urban EV delivery fleets.",
  },
  {
    slug: "no-code-adoption-study",
    title:
      "A Comprehensive Study on the Adoption and Challenges of No-Code Platforms",
    tags: ["Product Research", "No-Code", "SMB"],
    year: "2024",
    category: "case-study",
    externalUrl:
      "https://medium.com/@h4risanker/a-comprehensive-study-on-the-adoption-and-challenges-of-no-code-f263cfb2af94",
    summary:
      "Mapping how small businesses adopt no-code tools — motivations, friction points, and the gap between promise and practice.",
    description:
      "Mapping how small businesses adopt no-code tools — motivations, friction points, and the gap between promise and practice.",
  },
  {
    slug: "instagram-collections-revamp",
    title: "Instagram Collections Revamp",
    tags: ["Product Design", "Content Tools", "Social Media"],
    year: "2025",
    category: "case-study",
    pdfUrl: "/instagram-collections-revamp.pdf",
    summary:
      "Rethinking how people save, organize, and revisit content inside Instagram Collections — a deck-driven walkthrough.",
    description:
      "Rethinking how people save, organize, and revisit content inside Instagram Collections.",
  },
  {
    slug: "community-marketplace",
    title: "The Community Marketplace for Individuals and Businesses",
    tags: ["Marketplace", "Community Platform", "Web"],
    year: "2024",
    category: "project",
    externalUrl:
      "https://tidal-menu-dd1.notion.site/The-community-marketplace-for-individuals-and-Businesses-186d9cd81986815c92e8e19ebcd4a91b?pvs=143",
    summary:
      "A two-sided marketplace enabling individuals and local businesses to discover and transact on community services.",
    description:
      "A two-sided marketplace enabling individuals and local businesses to discover and transact on community services.",
  },
  {
    slug: "fitsol-marketplace",
    title: "Fitsol Marketplace Website",
    tags: ["Fitness", "Marketplace", "Web Product"],
    year: "2024",
    status: "Live",
    category: "project",
    externalUrl:
      "https://tidal-menu-dd1.notion.site/Fitsol-Marketplace-Website-186d9cd8198681519f13d62816263fa3?pvs=143",
    summary:
      "Product design and strategy for a fitness marketplace connecting certified trainers with clients.",
    description:
      "Product design and strategy for a fitness marketplace connecting certified trainers with clients.",
  },
  {
    slug: "she-drives",
    title: "SheDrives — Ride sharing, by women, for women",
    tags: ["Mobility", "Safety", "Marketplace", "0 → 1"],
    year: "2025",
    status: "Failed",
    category: "project",
    externalUrl: "https://www.linkedin.com/company/shedrivesindia",
    summary:
      "A women-only ride sharing app where every driver is a woman — built to make late-night commutes feel like a friend picking you up. We shipped, learned hard lessons about unit economics and supply, and shut it down.",
    description:
      "A women-only ride sharing app where every driver is a woman. I led product as a founding team member — scoped the MVP, ran the driver onboarding pilot, and translated safety needs into the booking flow.",
  },
];

export const caseStudies = workItems.filter((w) => w.category === "case-study");
export const projects = workItems.filter((w) => w.category === "project");

export function getNeighbors(slug: string) {
  const list = workItems;
  const idx = list.findIndex((w) => w.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx < list.length - 1 ? list[idx + 1] : null,
  };
}

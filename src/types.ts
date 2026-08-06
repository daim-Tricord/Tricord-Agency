/**
 * Types and static data for Tricord Website
 */

export type { BlogPost, BlogPostFrontmatter } from "./lib/posts";

export interface Company {

  id: string;
  number: string;
  badge: string;
  name: string;
  description: string;
  websiteUrl: string;
  highlighted?: boolean;
}

export const COMPANIES: Company[] = [
  {
    id: "digital",
    number: "01",
    badge: "WEBSITES & TECHNOLOGY",
    name: "Tricord Digital",
    description: "Websites, branding, and technology support that help small businesses grow.",
    websiteUrl: "https://digital.tricord.co",
  },
  {
    id: "care",
    number: "02",
    badge: "COMPASSIONATE SUPPORT",
    name: "Tricord Care",
    description: "Compassionate home care, elder care support, and family assistance tailored to individual needs.",
    websiteUrl: "https://care.tricord.co",
    highlighted: true,
  },
  {
    id: "electrical",
    number: "03",
    badge: "ELECTRICAL CONTRACTING",
    name: "Tricord Electrical",
    description: "Professional, safe, and reliable electrical contracting, installations, and repairs built on honesty and quality craftsmanship.",
    websiteUrl: "https://electrical.tricord.co",
  },
  {
    id: "services",
    number: "04",
    badge: "BUSINESS SUPPORT",
    name: "Tricord Services",
    description: "Dependable administrative and back-office support for our family of companies.",
    websiteUrl: "https://services.tricord.co",
  },
  {
    id: "funds",
    number: "05",
    badge: "INVESTMENT STEWARDSHIP",
    name: "Tricord Funds",
    description: "Steady, long-term investment management and financial stewardship.",
    websiteUrl: "https://funds.tricord.co",
  }
];

export { POSTS, BLOG_POSTS } from "./lib/posts";

// Portfolio data. To add a new design:
// 1. Put the image file in public/images/portfolio/
// 2. Add an entry to the `projects` array below.
// Only add your own work here.

export const categories = [
  "Social Media Post",
  "Banner & Flyer",
  "Certificate Design",
  "Logo Design",
  "CV & Resume Design",
  "Facebook Cover Design",
  "Invitation & Visiting Card",
  "Other Graphic Design",
] as const;

export type Category = (typeof categories)[number];

export type Project = {
  id: string;
  title: string;
  category: Category;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const projects: Project[] = [
  {
    id: "nexophic-services-flyer",
    title: "Nexophic Services Flyer",
    category: "Banner & Flyer",
    src: "/images/portfolio/nexophic-services-flyer.jpg",
    alt: "Nexophic digital marketing services flyer with service list and contact details",
    width: 1414,
    height: 2000,
  },
  {
    id: "nexophic-facebook-cover",
    title: "Nexophic Facebook Cover",
    category: "Facebook Cover Design",
    src: "/images/portfolio/nexophic-facebook-cover.jpg",
    alt: "Nexophic Facebook cover design listing marketing and design services",
    width: 851,
    height: 315,
  },
  {
    id: "nexophic-logo",
    title: "Nexophic Logo",
    category: "Logo Design",
    src: "/images/logos/nexophic-logo.jpg",
    alt: "Nexophic logo with a gradient N and X monogram and a brain-gear icon",
    width: 2000,
    height: 2000,
  },
];

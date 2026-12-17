export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string; // key into the icon map in Services.tsx
};

export const services: Service[] = [
  { id: "fb-page-setup", title: "Facebook Page Setup & Optimization", description: "A complete, professional Facebook page setup with optimized details, branding and call-to-action.", icon: "facebook" },
  { id: "fb-ads", title: "Facebook Ads Campaign Setup", description: "Campaign structure, audience and ad setup to help your offers reach the right people.", icon: "target" },
  { id: "on-page-seo", title: "On-Page SEO", description: "Optimizing titles, content and page structure so your website is easier to find.", icon: "search" },
  { id: "off-page-seo", title: "Off-Page SEO", description: "Building your online visibility beyond your website through off-page SEO activities.", icon: "link" },
  { id: "social-post", title: "Social Media Post Design", description: "Clean, eye-catching post designs that match your brand and message.", icon: "image" },
  { id: "fb-cover", title: "Facebook Cover Design", description: "Custom Facebook cover designs that present your page professionally.", icon: "layout" },
  { id: "banner-flyer", title: "Banner & Flyer Design", description: "Banners and flyers designed to communicate clearly for print and online use.", icon: "file" },
  { id: "canva", title: "Canva Design", description: "Flexible, polished designs created in Canva for many everyday needs.", icon: "palette" },
  { id: "content-writing", title: "Content Writing", description: "Clear, purposeful written content for your pages, posts and marketing.", icon: "pen" },
  { id: "caption-writing", title: "Caption Writing", description: "Engaging captions that fit your brand voice and social media goals.", icon: "message" },
  { id: "page-management", title: "Facebook Page Management", description: "Regular upkeep of your Facebook page so it stays active and organized.", icon: "settings" },
  { id: "fb-marketing", title: "Facebook Marketing", description: "Marketing activities on Facebook to grow awareness and engagement.", icon: "megaphone" },
  { id: "custom-graphic", title: "Customize Graphic Design", description: "Custom graphic design made around your specific idea and requirements.", icon: "sparkles" },
  { id: "cv-resume", title: "CV & Resume Design", description: "Well-structured, professional CV and resume layouts.", icon: "user" },
  { id: "invitation", title: "Invitation Card Design", description: "Tasteful invitation card designs for personal and business events.", icon: "mail" },
  { id: "visiting-card", title: "Visiting Card Design", description: "Professional visiting card designs that leave a good impression.", icon: "card" },
];

export function serviceMessage(title: string) {
  return `Hello, I am interested in your ${title} service. Please provide more details.`;
}

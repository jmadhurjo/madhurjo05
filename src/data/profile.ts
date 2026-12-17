// Central personal information. Edit values here; the whole site updates.

export const profile = {
  name: "Jannatul Maowa Madhurjo",
  shortName: "J. Maowa Madhurjo",
  title: "Digital Marketer & Freelancer",
  tagline: "Helping Brands Grow Through Digital Marketing & Creative Design.",
  location: "Lakshmipur, Bangladesh",
  email: "jmadhurjo1026@gmail.com",
  whatsappDisplay: "01313946620",
  whatsappInternational: "8801313946620",
  brand: "Nexophic",
  // Original, unmodified photograph. Shown in full (object-fit: contain).
  photo: "/images/profile-photo.png",
  photoSize: { width: 1254, height: 1254 },
  nexophicLogo: "/images/logos/nexophic-logo.jpg",
  about: [
    "I am Jannatul Maowa Madhurjo, a Digital Marketer and Freelancer from Lakshmipur, Bangladesh. I am passionate about digital marketing, creative design, and helping businesses strengthen their online presence.",
    "I am currently pursuing a B.Sc. Honours degree in Botany while building my professional skills in digital marketing and graphic design.",
    "Through my freelance work and my brand Nexophic, I focus on social media marketing, Facebook page optimization, SEO, creative content, and digital design solutions.",
    "I keep learning and improving so that every service I offer is creative, clear, and quality-focused.",
  ],
};

export const skillGroups = [
  {
    title: "Digital Marketing",
    icon: "megaphone",
    skills: [
      "Facebook Page Setup & Optimization",
      "Facebook Ads Campaign Setup",
      "Facebook Marketing",
      "Facebook Page Management",
      "Social Media Marketing",
      "On-Page SEO",
      "Off-Page SEO",
      "Email Marketing",
    ],
  },
  {
    title: "Graphic Design",
    icon: "palette",
    skills: [
      "Canva Design",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Social Media Post Design",
      "Banner & Flyer Design",
      "Customize Graphic Design",
    ],
  },
  {
    title: "Content & Office",
    icon: "pen",
    skills: ["Content Writing", "Caption Writing", "Microsoft Word", "Microsoft Excel"],
  },
] as const;

export const experience = [
  {
    title: "Freelance Digital Marketing",
    org: "Self-employed",
    period: null as string | null,
    description: "Professional area: Digital Marketing and Creative Design.",
  },
  {
    title: "Digital Marketing / Brand Activities",
    org: "Nexophic",
    period: "3 months",
    description:
      "Developing digital marketing activities and creative content for my own digital marketing brand, Nexophic.",
  },
];

export const education = {
  degree: "B.Sc. Honours",
  department: "Botany",
  institution: "Gridhakalindia Hazera Hasmot University College",
  start: "2025",
  expectedGraduation: "2029",
};

export const training = {
  name: "Freelancing Course",
  institute: "E-learning & Earning Ltd.",
};

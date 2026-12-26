export interface ProjectSecondaryLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  link?: string;
  toastMessage?: string;
  techUsed: string;
  description: string;
  badge?: string;
  installCommand?: string;
  metaLabel?: string;
  secondaryLinks?: ProjectSecondaryLink[];
  imgUrl?: string;
  alt?: string;
  width?: number;
  height?: number;
  kind: "web" | "open-source" | "native";
}

export const WEB_PROJECTS: Project[] = [
  {
    id: "veet",
    name: "Veet",
    link: "https://joinveet.com/",
    techUsed: "Nest.js MongoDB Redis Docker AWS",
    description:
      "My biggest personal project so far, built for tech aspirants looking for mentors. I led the product engineering team of 6; used by more than 3,000 people.",
    imgUrl:
      "https://res.cloudinary.com/dwa1jtluu/image/upload/v1673204918/kenjimmy.me/veet-shot_lerl5h.jpg",
    alt: "Screenshot of Veet mentorship platform",
    width: 1200,
    height: 750,
    kind: "web",
  },
  {
    id: "mazino",
    name: "Mazino Makeovers",
    link: "https://mazinomakeovers.netlify.app",
    techUsed: "Nuxt Tailwind Node.js Moment.js",
    description:
      "A hobby project built for my cousin that shows my frontend skills. Her real customers use it to book makeover appointments.",
    imgUrl:
      "https://res.cloudinary.com/dwa1jtluu/image/upload/q_auto,f_auto/v1663252544/kenjimmy.me/444_a17rec.jpg",
    alt: "Screenshot of Mazino Makeovers booking website",
    width: 1200,
    height: 750,
    kind: "web",
  },
  {
    id: "kenjimmy",
    name: "Omonigho Kenneth Jimmy",
    toastMessage: "Ken appreciates you 😎. Thanks for visiting! :)",
    techUsed: "Nuxt 4 TypeScript Tailwind CSS v4 GSAP Lenis Nuxt Content",
    description:
      "This portfolio, showcasing my frontend skills, smooth motion, and technical SEO.",
    imgUrl:
      "https://res.cloudinary.com/dwa1jtluu/image/upload/q_auto,f_auto/v1702742359/kenjimmy.me/kenjimmyxyz_y4ynfn.png",
    alt: "Screenshot of Omonigho Kenneth Jimmy portfolio website",
    width: 1200,
    height: 750,
    kind: "web",
  },
];

export const OPEN_SOURCE_PROJECTS: Project[] = [
  {
    id: "mca-nodejs-sdk",
    name: "MyCover.ai Node.js SDK",
    badge: "Unofficial",
    link: "https://github.com/Glitzyken/mca-nodejs-sdk",
    installCommand: "npm install mca-nodejs-sdk",
    metaLabel: "TypeScript · v2.0.0 · Apache-2.0",
    techUsed: "TypeScript Node.js Jest tsup",
    description:
      "Unofficial, dependency-free TypeScript SDK built for MyCover.ai customers and integrators with full TypeScript types, unified error handling, fluent method chaining, and automatic async polling for policy purchases and renewals.",
    secondaryLinks: [
      { label: "GitHub", href: "https://github.com/Glitzyken/mca-nodejs-sdk" },
      { label: "npm", href: "https://www.npmjs.com/package/mca-nodejs-sdk" },
      { label: "Docs", href: "https://glitzyken.github.io/mca-nodejs-sdk" },
    ],
    kind: "open-source",
  },
];

export const NATIVE_PROJECTS: Project[] = [
  {
    id: "ipa-mastery",
    name: "IPA Mastery",
    link: "https://play.google.com/store/apps/details?id=com.visualapplet.ipamastery",
    techUsed: "Flutter",
    description:
      "A hobby Flutter app for learning the English International Phonetic Alphabet (IPA), showing my Flutter skills. Live on the Google Play Store with thousands of downloads.",
    imgUrl: "/images/ipa-mastery.jpg",
    alt: "Preview of IPA Mastery Flutter mobile application screens",
    width: 1000,
    height: 770,
    kind: "native",
  },
];

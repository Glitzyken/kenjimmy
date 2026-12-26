export interface Project {
  id: string
  name: string
  link?: string
  toastMessage?: string
  techUsed: string
  imgUrl: string
  alt: string
  width: number
  height: number
  kind: 'web' | 'native'
}

export const WEB_PROJECTS: Project[] = [
  {
    id: 'veet',
    name: 'Veet',
    link: 'https://joinveet.com/',
    techUsed: 'Nest.js MongoDB Redis Docker AWS',
    imgUrl:
      'https://res.cloudinary.com/dwa1jtluu/image/upload/v1673204918/kenjimmy.me/veet-shot_lerl5h.jpg',
    alt: 'Screenshot of Veet mentorship platform',
    width: 1200,
    height: 750,
    kind: 'web',
  },
  {
    id: 'spasora',
    name: 'Spasora',
    link: 'https://spasora.xyz/',
    techUsed: 'Nuxt.js TailwindCSS Node.js Express MongoDB',
    imgUrl:
      'https://res.cloudinary.com/dwa1jtluu/image/upload/q_auto,f_auto/v1663252550/kenjimmy.me/333_kq5r5b.jpg',
    alt: 'Screenshot of Spasora space booking marketplace',
    width: 1200,
    height: 750,
    kind: 'web',
  },
  {
    id: 'kenjimmy',
    name: 'Kenneth Jimmy',
    toastMessage: 'Ken appreciates you 😎. Thanks for visiting! :)',
    techUsed: 'Nuxt.js TailwindCSS GSAP Storyblok',
    imgUrl:
      'https://res.cloudinary.com/dwa1jtluu/image/upload/q_auto,f_auto/v1702742359/kenjimmy.me/kenjimmyxyz_y4ynfn.png',
    alt: 'Screenshot of Kenneth Jimmy portfolio website',
    width: 1200,
    height: 750,
    kind: 'web',
  },
  {
    id: 'mazino',
    name: 'Mazino Makeovers',
    link: 'https://mazinomakeovers.netlify.app',
    techUsed: 'Nuxt Tailwind Node.js Moment.js',
    imgUrl:
      'https://res.cloudinary.com/dwa1jtluu/image/upload/q_auto,f_auto/v1663252544/kenjimmy.me/444_a17rec.jpg',
    alt: 'Screenshot of Mazino Makeovers booking website',
    width: 1200,
    height: 750,
    kind: 'web',
  },
]

export const NATIVE_PROJECTS: Project[] = [
  {
    id: 'ipa-mastery',
    name: 'IPA Mastery',
    link: 'https://play.google.com/store/apps/details?id=com.visualapplet.ipamastery',
    techUsed: 'Flutter',
    imgUrl: '/images/ipa-mastery.jpg',
    alt: 'Preview of IPA Mastery Flutter mobile application screens',
    width: 1000,
    height: 770,
    kind: 'native',
  },
]

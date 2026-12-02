export const SITE = {
  name: 'Rogers Tech Hub',
  tagline: 'Turning Ideas Into Powerful Digital Experiences',
  url: 'https://rogerstechhub.vercel.app',
  email: 'rogerstechhub744@gmail.com',
  whatsapp: '+256741798579',
  whatsappLink: 'https://wa.me/256741798579',
  location: 'Uganda',
  developer: 'Rogers',
  social: {
    github: 'https://github.com/rogerstechhub/Rogers-Tech-Hub-Bolt',
    tiktok: 'https://www.tiktok.com/@rogers.tech.hub',
    youtube: 'https://www.youtube.com/@RogersTechHub',
  },
};

export function whatsappText(message: string) {
  return `${SITE.whatsappLink}?text=${encodeURIComponent(message)}`;
}

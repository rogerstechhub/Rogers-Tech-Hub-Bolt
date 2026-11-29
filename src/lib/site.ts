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
    github: 'https://github.com/rogerstechhub/Rogershub.github.io',
    twitter: '',
    linkedin: '',
    youtube: '',
  },
};

export function whatsappText(message: string) {
  return `${SITE.whatsappLink}?text=${encodeURIComponent(message)}`;
}

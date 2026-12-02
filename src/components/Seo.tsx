import { Helmet } from 'react-helmet-async';
import { SITE } from '@/lib/site';

type Props = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: string;
};

export default function Seo({ title, description, path = '/', image, type = 'website' }: Props) {
  const fullTitle = title ? `${title} — ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`;
  const desc = description || 'Rogers Tech Hub — Turning ideas into powerful digital experiences. Web design, development, e-commerce, SEO and digital consulting from Uganda for the world.';
  const url = `${SITE.url}${path}`;
  const img = image ? (image.startsWith('http') ? image : `${SITE.url}${image.startsWith('/') ? '' : '/'}${image}`) : `${SITE.url}/og-image.svg`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/icon-192.svg`,
        email: SITE.email,
        description: desc,
        address: { '@type': 'PostalAddress', addressCountry: 'UG', addressCountryName: 'Uganda' },
        sameAs: Object.values(SITE.social).filter(Boolean),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: SITE.email,
          telephone: SITE.whatsapp,
          availableLanguage: ['English'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        publisher: { '@id': `${SITE.url}/#organization` },
        inLanguage: 'en',
      },
    ],
  };
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      <meta property="og:site_name" content={SITE.name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
}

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
  const img = image || `${SITE.url}/og-image.svg`;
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
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  );
}

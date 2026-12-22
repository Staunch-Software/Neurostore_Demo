import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SITE = 'https://neurostore.in';

function SEO({
  title,
  description,
  ogImage = 'https://neurostore.in/og-image.webp',
  ogType = 'website',
  noindex = false,
  canonical = null,
  jsonLd = null
}) {
  const location = useLocation();
  const cleanPath = location.pathname.replace(/\/+$/, '') || '/';
  // `canonical` overrides the current path (e.g. Adobe SKU variants point at their family page).
  const canonicalUrl = canonical
    ? (/^https?:\/\//i.test(canonical) ? canonical : `${SITE}${canonical.startsWith('/') ? '' : '/'}${canonical}`)
    : `${SITE}${cleanPath}`;
  // Social previews (WhatsApp, LinkedIn, X) need an absolute image URL.
  const ogImageUrl = /^https?:\/\//i.test(ogImage || '')
    ? ogImage
    : ogImage ? `${SITE}${ogImage.startsWith('/') ? '' : '/'}${ogImage}` : `${SITE}/og-image.webp`;

  return (
    <Helmet>
      {/* ── Basic SEO ── */}
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {/* meta keywords intentionally not rendered: search engines ignore them and they expose targeting */}
      {noindex
        ? <meta name="robots" content="noindex, follow" />
        : <link rel="canonical" href={canonicalUrl} />}

      {/* ── Open Graph ── */}
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:site_name" content="Neurostore" />

      {/* ── Twitter Card ── */}
      <meta name="twitter:card" content="summary_large_image" />
      {title && <meta name="twitter:title" content={title} />}
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImageUrl} />

      {/* ── Structured data (JSON-LD) ── */}
      {jsonLd && (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map((item, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(item)}</script>
      ))}
    </Helmet>
  );
}

export default SEO;
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

function SEO({
  title,
  description,
  keywords,
  ogImage = 'https://neurostore.in/og-image.webp',
  ogType = 'website',
  noindex = false,
  jsonLd = null
}) {
  const location = useLocation();
  const cleanPath = location.pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = `https://neurostore.in${cleanPath}`;

  return (
    <Helmet>
      {/* ── Basic SEO ── */}
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {noindex
        ? <meta name="robots" content="noindex, follow" />
        : <link rel="canonical" href={canonicalUrl} />}

      {/* ── Open Graph ── */}
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Neurostore" />

      {/* ── Twitter Card ── */}
      <meta name="twitter:card" content="summary_large_image" />
      {title && <meta name="twitter:title" content={title} />}
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImage} />

      {/* ── Structured data (JSON-LD) ── */}
      {jsonLd && (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map((item, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(item)}</script>
      ))}
    </Helmet>
  );
}

export default SEO;
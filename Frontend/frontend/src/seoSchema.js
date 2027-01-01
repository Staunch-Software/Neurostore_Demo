// JSON-LD builders for SEO / AI search. Keep output factual: only data the page shows.
import { isQuoteOnly } from './pricing';

const SITE = 'https://neurostore.in';

const abs = (url) => {
    if (!url) return `${SITE}/og-image.webp`;
    if (/^https?:\/\//i.test(url)) return url;
    return `${SITE}${url.startsWith('/') ? '' : '/'}${url}`;
};

import { LIVE_REVIEWER, TEAM } from './authors.js';
import { getAnswer } from './answers.js';

export const ORG_ID = `${SITE}/#organization`;
export const LOCAL_ID = `${SITE}/#localbusiness`;

// Trim text to a meta-description length at a word boundary.
export const trimMeta = (text, max = 155) => {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max - 1);
    const lastSpace = cut.lastIndexOf(' ');
    return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length).replace(/[\s,;:.-]+$/, '')}\u2026`;
};

export const organizationSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'NeuroStore',
    legalName: 'Staunch Technologies Pvt Ltd',
    url: SITE,
    logo: `${SITE}/og-image.webp`,
    description:
        'NeuroStore is the online store of Staunch Technologies Pvt Ltd, a GeM-registered enterprise IT and cybersecurity provider in Chennai, India. It sells genuine Microsoft and Adobe software licences, AI workstations and IT services to businesses and government buyers.',
    email: 'info@staunchtec.com',
    telephone: '+91-93848-13818',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'No.18 (Old No. 166-A), 2nd Floor, Standard House, Mount Road, Little Mount',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600015',
        addressCountry: 'IN',
    },
    location: [
        { '@id': LOCAL_ID },
        { '@type': 'Place', name: 'Staunch Technologies, Singapore office', address: { '@type': 'PostalAddress', addressCountry: 'SG' } },
    ],
    contactPoint: [
        {
            '@type': 'ContactPoint',
            contactType: 'sales',
            telephone: '+91-93848-13818',
            email: 'info@staunchtec.com',
            areaServed: 'IN',
            availableLanguage: ['English'],
        },
    ],
});

// Chennai head office as a LocalBusiness node (only details published on the site).
export const localBusinessSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': LOCAL_ID,
    name: 'NeuroStore by Staunch Technologies Pvt Ltd',
    url: SITE,
    image: `${SITE}/og-image.webp`,
    telephone: ['+91-93848-13818', '+91-44-22353175'],
    email: 'info@staunchtec.com',
    parentOrganization: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'India' },
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'No.18 (Old No. 166-A), 2nd Floor, Standard House, Mount Road, Little Mount',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600015',
        addressCountry: 'IN',
    },
});

export const webSiteSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: SITE,
    name: 'NeuroStore',
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
});

export const breadcrumbSchema = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: abs(item.path),
    })),
});

export const faqSchema = (faqs = []) =>
    faqs.length
        ? {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
          }
        : null;

const isoDate = (d) => d.toISOString().slice(0, 10);

// Price validity: the distributor's "Price List Valid To" date when it is still in the future,
// otherwise 90 days from when the page is built (pages are rebuilt on every deploy).
const priceValidUntil = (product) => {
    const raw = product.additionalInfo?.['Price List Valid To'];
    const m = typeof raw === 'string' && raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); // M/D/YYYY
    if (m) {
        const d = new Date(Date.UTC(Number(m[3]), Number(m[1]) - 1, Number(m[2])));
        if (d.getTime() > Date.now()) return isoDate(d);
    }
    return isoDate(new Date(Date.now() + 90 * 86400000));
};

export const productSchema = (product, { url, sku, images = [] } = {}) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.shortDescription || product.description || product.name,
        image: (images.length ? images : [product.image]).filter(Boolean).map(abs),
        url,
        brand: product.brand ? { '@type': 'Brand', name: product.brand } : undefined,
        sku: sku ? String(sku) : String(product.id),
        category: product.category || undefined,
        mpn: product.partNumber || product.additionalInfo?.['Part Number'] || undefined,
    };
    if (!isQuoteOnly(product)) {
        const oos = /out/i.test(product.stockAvailability || '');
        schema.offers = {
            '@type': 'Offer',
            url,
            priceCurrency: 'INR',
            price: String(Number(product.price)),
            availability: oos ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            seller: { '@id': ORG_ID },
            priceValidUntil: priceValidUntil(product),
            hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                applicableCountry: 'IN',
                returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnDays: 7,
                merchantReturnLink: `${SITE}/refund-policy`,
            },
        };
        // Licence keys are delivered by email: no shipping cost
        if (/email/i.test(product.additionalInfo?.Delivery || '')) {
            schema.offers.shippingDetails = {
                '@type': 'OfferShippingDetails',
                shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'INR' },
                shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' },
                deliveryTime: {
                    '@type': 'ShippingDeliveryTime',
                    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
                    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
                },
            };
        }
    }
    return schema;
};

export const collectionSchema = ({ name, description, url, products = [] }) => ({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url,
    isPartOf: { '@id': `${SITE}/#website` },
    mainEntity: {
        '@type': 'ItemList',
        numberOfItems: products.length,
        itemListElement: products.slice(0, 50).map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: p.url,
            name: p.name,
        })),
    },
});

// Person entity for the named author (only when a real author is configured in src/authors.js).
export const personSchema = (author = LIVE_REVIEWER) => author && ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE}/author/${author.slug}#person`,
    name: author.name,
    jobTitle: author.jobTitle,
    url: `${SITE}/author/${author.slug}`,
    worksFor: { '@id': ORG_ID },
    ...(author.credentials?.length ? { hasCredential: author.credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })) } : {}),
    ...(author.linkedin ? { sameAs: [author.linkedin] } : {}),
});

// Articles are written by the team (part of the organisation). The named reviewer is added
// separately, as reviewedBy, and only once the review has been confirmed.
const authorRef = () => ({ '@type': 'Organization', name: TEAM.name, parentOrganization: { '@id': ORG_ID } });

// WebPage node carrying the reviewer (null until the review is confirmed).
export const reviewedPageSchema = (url) => LIVE_REVIEWER && ({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    reviewedBy: { '@id': `${SITE}/author/${LIVE_REVIEWER.slug}#person` },
});

export const articleSchema = ({ title, description, url, datePublished, dateModified, slug }) => ({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished,
    dateModified: dateModified || datePublished,
    inLanguage: 'en-IN',
    ...(getAnswer(slug) ? { abstract: getAnswer(slug) } : {}),
    author: authorRef(),
    publisher: { '@id': ORG_ID },
});

const wordsIn = (post) =>
    [post.intro, ...post.sections.flatMap((x) => [...(x.p || []), ...(x.list || [])])].join(' ').split(/\s+/).filter(Boolean).length;

// BlogPosting for one blog article. The FAQ and breadcrumb schemas are added separately in the page,
// built from the same data that is shown on the page, so the markup always matches the visible text.
export const blogPostingSchema = (post, { url, dateModified } = {}) => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: `${SITE}/og-image.webp`,
    datePublished: post.date,
    dateModified: dateModified || post.updated || post.date,
    inLanguage: 'en-IN',
    ...(getAnswer(post.slug) ? { abstract: getAnswer(post.slug) } : {}),
    articleSection: post.tag,
    keywords: [post.tag, post.category.label, 'NeuroStore', 'India'].join(', '),
    wordCount: wordsIn(post),
    about: { '@type': 'Thing', name: post.category.label },
    isPartOf: { '@type': 'Blog', '@id': `${SITE}/blog#blog`, name: 'NeuroStore Blog', url: `${SITE}/blog` },
    author: authorRef(),
    publisher: { '@id': ORG_ID },
});

// Blog index: a Blog entity listing its posts, plus an ItemList in order.
export const blogSchema = (posts = []) => ({
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE}/blog#blog`,
    name: 'NeuroStore Blog',
    description: 'Practical articles on Windows, Windows Server, SQL Server, Office, Adobe and backup for Indian businesses.',
    url: `${SITE}/blog`,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
    blogPost: posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${SITE}/blog/${p.slug}`,
        datePublished: p.date,
    })),
});

export const blogListSchema = (posts = []) => ({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: posts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE}/blog/${p.slug}`,
        name: p.title,
    })),
});

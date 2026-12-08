// JSON-LD builders for SEO / AI search. Keep output factual: only data the page shows.
import { isQuoteOnly } from './pricing';

const SITE = 'https://neurostore.in';

const abs = (url) => {
    if (!url) return `${SITE}/og-image.webp`;
    if (/^https?:\/\//i.test(url)) return url;
    return `${SITE}${url.startsWith('/') ? '' : '/'}${url}`;
};

export const ORG_ID = `${SITE}/#organization`;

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
        };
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

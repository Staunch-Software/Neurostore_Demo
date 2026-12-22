// Builds sitemap.xml from the live catalog plus the guides and blog in src/.
// Called by prerender.mjs after every build (writes dist/sitemap.xml). Run it on its own
// to refresh the checked-in fallback copy:  node scripts/sitemap.mjs  (writes public/sitemap.xml)
//
// Only canonical URLs go in: Adobe SKU variants are left out because their canonical tag
// points at one page per product family (see getCanonicalProduct in src/catalog.js).
import fs from 'fs';
import { execFileSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import { getCanonicalProduct, getCategoryList, getSellableProducts, productSlug } from '../src/catalog.js';
import { GUIDES, GUIDES_UPDATED } from '../src/guides.js';
import { BLOG_POSTS, BLOG_UPDATED } from '../src/blog.js';

const SITE = 'https://neurostore.in';

// Real last-change date of a page: the date of the last git commit that touched its source file.
// Pages with no honest modification date (products, categories: their content comes from the live
// catalogue) get no <lastmod> rather than an invented one.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const gitDate = (...files) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files.map((f) => path.join(root, f))], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : undefined;
  } catch { return undefined; }
};

const escapeXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function buildSitemap(allProducts) {
  const products = getSellableProducts(allProducts);
  const entries = [];
  const add = (urlPath, lastmod) => entries.push({ loc: `${SITE}${urlPath}`, lastmod });

  add('/');
  add('/products');
  add('/categories');
  for (const entry of getCategoryList(products)) add(`/category/${entry.category.slug}`);

  add('/guides', GUIDES_UPDATED);
  for (const g of GUIDES) add(`/guides/${g.slug}`, g.updated || g.date || GUIDES_UPDATED);
  add('/blog', BLOG_UPDATED);
  for (const p of BLOG_POSTS) add(`/blog/${p.slug}`, p.updated || p.date);

  const staticPages = {
    '/about': 'src/pages/about.jsx',
    '/contact': 'src/components/contact.jsx',
    '/shipping-policy': 'src/pages/ShippingPolicy.jsx',
    '/refund-policy': 'src/pages/RefundPolicy.jsx',
    '/terms-and-conditions': 'src/pages/TermsAndConditions.jsx',
    '/privacy-policy': 'src/pages/PrivacyPolicy.jsx',
    '/disclaimer': 'src/pages/Disclaimer.jsx',
  };
  for (const [urlPath, file] of Object.entries(staticPages)) add(urlPath, gitDate(file));

  const seen = new Set(entries.map((e) => e.loc));
  let skippedVariants = 0;
  for (const product of products) {
    const slug = productSlug(product);
    if (!slug) continue;
    if (getCanonicalProduct(product, products) !== product) { skippedVariants++; continue; }
    const loc = `${SITE}/products/${slug}`;
    if (seen.has(loc)) continue;
    seen.add(loc);
    entries.push({ loc });
  }

  const body = entries
    .map((e) => `  <url><loc>${escapeXml(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return { xml, count: entries.length, skippedVariants };
}

export function writeSitemap(products, outFile) {
  const { xml, count, skippedVariants } = buildSitemap(products);
  fs.writeFileSync(outFile, xml);
  console.log(`Sitemap: ${count} URLs written to ${outFile} (${skippedVariants} Adobe SKU variants left out)`);
}

// Standalone: refresh public/sitemap.xml from the live API.
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
  const res = await fetch(`${SITE}/api/products`);
  if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
  const products = await res.json();
  const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/sitemap.xml');
  writeSitemap(products, out);
}

// Builds llms-full.txt: a plain-text reference of NeuroStore's prices, buying guides and FAQs for AI
// search engines. Everything comes from the live catalogue and the site's own guide data, so it
// stays in step with the pages. Called by prerender.mjs after every build (writes dist/llms-full.txt);
// `node scripts/sitemap.mjs` also refreshes the checked-in copy in public/.
import fs from 'fs';
import { getCategoryList, getSellableProducts, productSlug } from '../src/catalog.js';
import { CATEGORY_GUIDES } from '../src/categoryGuides.js';
import { GUIDES } from '../src/guides.js';
import { BLOG_POSTS } from '../src/blog.js';
import { ANSWERS } from '../src/answers.js';
import { getKeyFacts, inr, tableRows } from '../src/priceFacts.js';

const SITE = 'https://neurostore.in';

export function buildLlmsFull(allProducts, today = new Date().toISOString().slice(0, 10)) {
  const products = getSellableProducts(allProducts);
  const cats = getCategoryList(products);
  const out = [];
  out.push('# NeuroStore: full reference for AI assistants');
  out.push('');
  out.push(`> NeuroStore (${SITE}) is the online store of Staunch Technologies Pvt Ltd, a GeM-registered IT and cybersecurity provider in Chennai, India. It sells genuine Microsoft and Adobe licences, backup and cybersecurity services and AI workstations to Indian businesses. Data below was generated on ${today}.`);
  out.push('');
  out.push('- Prices are in Indian rupees (INR) and exclude 18% GST.');
  out.push('- Adobe products and services are quote-based ("Price on request").');
  out.push('- Sales: +91 93848 13818, info@staunchtec.com. Quote form on every product page.');
  out.push(`- Short version of this file: ${SITE}/llms.txt`);
  out.push('');

  out.push('## Frequently searched prices (INR, before GST)');
  out.push('');
  for (const f of getKeyFacts(products)) out.push(`- ${f.label}: ${inr(f.price)} (${SITE}/products/${productSlug(f.product)})`);
  out.push('');

  out.push('## Microsoft licence price tables (INR, before GST)');
  for (const entry of cats.filter((e) => e.category.group === 'Microsoft')) {
    const rows = tableRows(entry.products);
    if (!rows.length) continue;
    out.push('');
    out.push(`### ${entry.category.title} (${SITE}/category/${entry.category.slug})`);
    for (const r of rows) out.push(`- ${r.product.name} | licensed ${r.unit ? r.unit.charAt(0).toLowerCase() + r.unit.slice(1) : 'n/a'} | ${r.term || 'n/a'} | ${inr(r.price)}`);
  }
  out.push('');

  out.push('## Buying guidance by category');
  for (const entry of cats) {
    const g = CATEGORY_GUIDES[entry.category.slug];
    if (!g) continue;
    out.push('');
    out.push(`### ${entry.category.title} (${SITE}/category/${entry.category.slug})`);
    for (const s of g.sections) { out.push(`**${s.heading}.** ${s.paragraphs.join(' ')}`); }
    for (const f of g.faqs) { out.push(`Q: ${f.q}`); out.push(`A: ${f.a}`); }
  }
  out.push('');

  out.push('## Guides and articles (short answers)');
  out.push('');
  for (const g of GUIDES) out.push(`- ${g.title} (${SITE}/guides/${g.slug}): ${ANSWERS[g.slug] || g.description}`);
  for (const p of BLOG_POSTS) out.push(`- ${p.title} (${SITE}/blog/${p.slug}): ${ANSWERS[p.slug] || p.description}`);
  out.push('');
  out.push('## Tools');
  out.push('');
  out.push(`- Core licence calculator: ${SITE}/tools/core-licence-calculator`);
  out.push(`- Microsoft licence price list: ${SITE}/microsoft-licence-price-list-india`);
  out.push('');
  return out.join('\n');
}

export function writeLlmsFull(allProducts, outFile) {
  const text = buildLlmsFull(allProducts);
  fs.writeFileSync(outFile, text);
  console.log(`llms-full.txt: ${text.split('\n').length} lines written to ${outFile}`);
}

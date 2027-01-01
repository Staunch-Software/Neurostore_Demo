import puppeteer from 'puppeteer';
import { preview } from 'vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getCategoryList, getSellableProducts } from '../src/catalog.js';
import { GUIDES } from '../src/guides.js';
import { BLOG_POSTS } from '../src/blog.js';
import { LIVE_REVIEWER } from '../src/authors.js';
import { writeSitemap } from './sitemap.mjs';
import { writeLlmsFull } from './llms-full.mjs';

if (process.env.SKIP_PRERENDER === '1') {
  console.log('SKIP_PRERENDER=1: skipping prerender (local build only).');
  process.exit(0);
}

// The live site uses a self-signed certificate in this environment.
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

// Must match generateSlug() in src/pages/ProductDetails.jsx exactly
function generateSlug(text) {
  if (!text) return '';
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

// Windows Chrome path — adjust if yours differs
const WIN_CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CHROME_PATH = process.env.CHROME_PATH || (fs.existsSync(WIN_CHROME) ? WIN_CHROME : undefined);

async function newPage(browser) {
  const p = await browser.newPage();
  await p.setRequestInterception(true);
  p.on('request', (req) => {
    const u = req.url();
    if (u.includes('google-analytics.com') || u.includes('googletagmanager.com') || u.includes('/api/track/view')) {
      req.abort();
    } else {
      req.continue();
    }
  });
  return p;
}

async function main() {
  console.log('Fetching product list from live API...');
  const res = await fetch('https://neurostore.in/api/products');
  if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
  const allProducts = await res.json();
  // Discontinued Adobe 3YC offers are not rendered, listed or put in the sitemap
  const products = getSellableProducts(allProducts);
  console.log(`Fetched ${allProducts.length} products, ${allProducts.length - products.length} discontinued hidden, ${products.length} rendered`);

  // Sitemap with canonical URLs only (replaces the static public/sitemap.xml copy in dist/)
  writeSitemap(products, path.join(distDir, 'sitemap.xml'));
  writeLlmsFull(allProducts, path.join(distDir, 'llms-full.txt'));

  // Keep an untouched copy of Vite's SPA shell before home overwrites dist/index.html.
  // nginx serves it for client-only routes (/cart, /checkout, /login, ...) and for product
  // URLs created after the last build, instead of serving the homepage HTML for them.
  const shellFile = path.join(distDir, 'app-shell.html');
  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  if (/<div id="root"><\/div>/.test(indexHtml)) fs.writeFileSync(shellFile, indexHtml);
  else if (!fs.existsSync(shellFile)) throw new Error('dist/index.html is already prerendered and no app-shell.html exists: run a fresh `vite build` first');

  let browser = null;
  let previewServer = null;
  let browserClosedNormally = false;

  try {
    console.log('Starting local preview server for dist/...');
    previewServer = await preview({
      preview: {
        port: 4173,
        proxy: {
          '/api': { target: 'https://neurostore.in', changeOrigin: true, secure: false },
        },
      },
    });
    const port = previewServer.config.preview.port;
    const baseUrl = `http://localhost:${port}`;

        async function launchBrowser() {
      const b = await puppeteer.launch({
        ...(CHROME_PATH ? { executablePath: CHROME_PATH } : {}),
        headless: 'new',
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-gpu',
        ],
      });
      b.on('disconnected', () => {
        if (!browserClosedNormally && !b._intentionalClose) {
          console.error('\n!! Chrome disconnected/crashed unexpectedly !!');
        }
      });
      return b;
    }

    browser = await launchBrowser();
    let browserGeneration = 0;
    let restarting = null;

    // Safely replace the shared browser (only one worker does the restart)
    async function restartBrowser(seenGeneration) {
      if (seenGeneration !== browserGeneration) return; // someone already restarted
      if (!restarting) {
        restarting = (async () => {
          console.log('Restarting Chrome...');
          const old = browser;
          browser = await launchBrowser();
          browserGeneration++;
          old._intentionalClose = true;
          await old.close().catch(() => {});
          restarting = null;
        })();
      }
      await restarting;
    }

    // ---------- Parallel rendering ----------
    const CONCURRENCY = Number(process.env.PRERENDER_CONCURRENCY) || 2;
    const RECYCLE_EVERY = 20; // per worker

    let success = 0;
    let failed = 0;
    let skipped = 0;
    let completed = 0;
    let consecutiveFails = 0;
    let fatalError = null;

    // Build the job queue (skip empty slugs and already-rendered pages)
    const queue = [];
    for (const product of products) {
      const slug = product.slug || generateSlug(product.name);
      if (!slug) { console.warn(`Skipping product with empty slug: ${product.id}`); continue; }

      const outDir = path.join(distDir, 'products', slug);
      const outFile = path.join(outDir, 'index.html');

      if (fs.existsSync(outFile)) {
        skipped++;
        completed++;
        continue;
      }
      queue.push({ urlPath: `/products/${slug}`, selector: 'h1.pd-title', outDir, outFile });
    }

    // Category pages: /categories plus one page per category that contains products
    const categoryPaths = ['/categories', ...getCategoryList(products).map((entry) => `/category/${entry.category.slug}`)];
    for (const urlPath of categoryPaths) {
      const outDir = path.join(distDir, ...urlPath.split('/').filter(Boolean));
      const outFile = path.join(outDir, 'index.html');
      if (fs.existsSync(outFile)) {
        skipped++;
        completed++;
        continue;
      }
      queue.push({ urlPath, selector: 'h1.cat-title', outDir, outFile });
    }

    let deferredHomeJob = null;
    // Static pages: always re-rendered (dist/index.html always exists after a build).
    // `selector` may be an array: all must appear before the HTML is captured.
    const staticPages = [
      { urlPath: '/', selector: ['.storefront-hero h1', '.storefront-home a[href^="/products/"]'], file: 'index.html' },
      { urlPath: '/products', selector: ['.neuro-products-header', 'a[href^="/products/"]'] },
      { urlPath: '/about', selector: ['h1'] },
      { urlPath: '/contact', selector: ['h1'] },
      { urlPath: '/privacy-policy', selector: ['h1'] },
      { urlPath: '/terms-and-conditions', selector: ['h1'] },
      { urlPath: '/shipping-policy', selector: ['h1'] },
      { urlPath: '/refund-policy', selector: ['h1'] },
      // Any unknown URL renders the NotFound page; saved as dist/404.html for nginx's error_page.
      { urlPath: '/__not-found__', selector: ['.not-found-page h1'], outDir: distDir, file: '404.html' },
      { urlPath: '/disclaimer', selector: ['h1'] },
      { urlPath: '/guides', selector: ['h1'] },
      ...GUIDES.map((g) => ({ urlPath: `/guides/${g.slug}`, selector: ['article h1'] })),
      { urlPath: '/microsoft-licence-price-list-india', selector: ['h1', 'table.guide-table tbody tr'] },
      { urlPath: '/tools/core-licence-calculator', selector: ['h1', '.calc-result'] },
      ...(LIVE_REVIEWER ? [{ urlPath: `/author/${LIVE_REVIEWER.slug}`, selector: ['h1'] }] : []),
      { urlPath: '/blog', selector: ['h1'] },
      ...BLOG_POSTS.map((p) => ({ urlPath: `/blog/${p.slug}`, selector: ['article h1'] })),
    ];
    // PRERENDER_ONLY_STATIC=1: skip products/categories (quick test of the static pages)
    if (process.env.PRERENDER_ONLY_STATIC === '1') queue.length = 0;
    for (const page of staticPages) {
      const outDir = page.outDir || (page.urlPath === '/' ? distDir : path.join(distDir, ...page.urlPath.split('/').filter(Boolean)));
      const job = { urlPath: page.urlPath, selector: page.selector, outDir, outFile: path.join(outDir, page.file || 'index.html') };
      // Home overwrites dist/index.html, which the preview server uses as the SPA shell for every
      // other route. Render it LAST so no other page is captured with home's head tags in the shell.
      if (page.urlPath === '/') deferredHomeJob = job;
      else queue.push(job);
    }
    const totalJobs = queue.length + skipped + (deferredHomeJob ? 1 : 0);

    let nextIndex = 0;
    let lastRestartAt = completed;

    async function renderOne(page, job) {
      const url = `${baseUrl}${job.urlPath}`;
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
          for (const sel of [].concat(job.selector)) {
            await page.waitForSelector(sel, { timeout: 15000 });
          }
          break;
        } catch (e) {
          if (attempt === 3) throw e;
          await new Promise((r) => setTimeout(r, 2000));
        }
      }
      await new Promise((r) => setTimeout(r, 300));

      const html = await page.content();
      fs.mkdirSync(job.outDir, { recursive: true });
      fs.writeFileSync(job.outFile, html);
    }

        async function worker() {
      let gen = browserGeneration;
      let page = await newPage(browser);
      let processed = 0;
      try {
        while (!fatalError) {
          const i = nextIndex++;
          if (i >= queue.length) break;
          const job = queue[i];

          try {
            // Browser was restarted by another worker: get a fresh tab
            if (gen !== browserGeneration) {
              gen = browserGeneration;
              page = await newPage(browser);
            }

            await renderOne(page, job);
            success++;
            consecutiveFails = 0;
            console.log(`[${++completed}/${totalJobs}] OK  ${job.urlPath}`);
          } catch (err) {
            // Put the job back so it is retried, instead of counting it failed
            const crashed = !browser.connected;
            console.error(`FAIL ${job.urlPath} — ${err.message}`);
            consecutiveFails++;

            if (consecutiveFails >= 5 * CONCURRENCY) {
              failed++;
              fatalError = new Error('Too many pages failed in a row - aborting early');
              break;
            }

            if (crashed || /detached|Connection closed|Target closed|Session closed/i.test(err.message)) {
              await restartBrowser(gen);
              gen = browserGeneration;
              page = await newPage(browser);
              processed = 0;
            } else {
              await page.close().catch(() => {});
              page = await newPage(browser);
              processed = 0;
            }

            queue.push(job); // retry later
            continue;
          }

          processed++;
          if (processed >= RECYCLE_EVERY) {
            processed = 0;
            await page.close().catch(() => {});
            page = await newPage(browser);
          }

          // Proactively restart Chrome every 300 pages to stop memory build-up
          if (completed - lastRestartAt >= 300) {
            lastRestartAt = completed;
            await restartBrowser(gen);

            gen = browserGeneration;
            page = await newPage(browser);
          }
        }
      } catch (err) {
        fatalError = fatalError || err;
      } finally {
        await page.close().catch(() => {});
      }
    }

    console.log(`Rendering ${queue.length} pages with ${CONCURRENCY} parallel workers...`);
    await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

    if (fatalError) throw fatalError;

    if (deferredHomeJob) {
      const homePage = await newPage(browser);
      try {
        await renderOne(homePage, deferredHomeJob);
        success++;
        console.log(`[${++completed}/${totalJobs}] OK  / (home, rendered last)`);
      } finally {
        await homePage.close().catch(() => {});
      }
    }

    console.log(`\nDone. ${success} rendered, ${skipped} already done, ${failed} failed.`);
    if (failed > 0) throw new Error(`${failed} pages failed to render`);
    verifyOutput();
  } finally {
    browserClosedNormally = true;

    if (browser) {
      await browser.close().catch(() => {});
    }

    if (previewServer?.httpServer) {
      await new Promise((resolve) => {
        previewServer.httpServer.close(() => resolve());
      }).catch(() => {});
    }
  }
}

// Fail the build (and so the deploy) if key SEO pages came out wrong.
function verifyOutput() {
  const read = (rel) => {
    const f = path.join(distDir, rel);
    if (!fs.existsSync(f)) throw new Error(`Prerender check failed: ${rel} is missing`);
    return fs.readFileSync(f, 'utf8');
  };
  const checks = [
    ['products/index.html', (h) => /<title>All Products/i.test(h) && h.includes('href="https://neurostore.in/products"'), '/products must have its own title and canonical'],
    ['404.html', (h) => /name="robots" content="noindex/i.test(h) && h.includes('not-found-page'), '404 page must be noindex'],
    ['refund-policy/index.html', (h) => /<title>Refund and Cancellation Policy/i.test(h), '/refund-policy must be prerendered'],
    ['app-shell.html', (h) => /<div id="root"><\/div>/.test(h), 'app-shell.html must be the empty SPA shell'],
    ['index.html', (h) => /<h1/i.test(h) && h.includes('href="https://neurostore.in/"'), 'home must be prerendered'],
  ];
  for (const [rel, ok, msg] of checks) {
    if (!ok(read(rel))) throw new Error(`Prerender check failed: ${msg} (${rel})`);
  }
  console.log('Prerender output checks passed.');
}

main().catch((err) => {
  console.error('\nFATAL ERROR — script stopped:');
  console.error(err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('\nUNHANDLED REJECTION — this is likely why the process died silently before:');
  console.error(err);
  process.exit(1);
});
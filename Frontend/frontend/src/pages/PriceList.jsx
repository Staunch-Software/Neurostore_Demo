/* global __BUILD_DATE__ */
import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import QuickQuoteForm from '../components/QuickQuoteForm';
import { ShopContext } from '../components/context/ShopContext';
import { getCategoryList, productSlug } from '../catalog';
import { getKeyFacts, getCorePrices, inr, tableRows } from '../priceFacts';
import { breadcrumbSchema, faqSchema, organizationSchema, trimMeta } from '../seoSchema';
import './Guides.css';

const BUILD = typeof __BUILD_DATE__ === 'string' ? __BUILD_DATE__ : new Date().toISOString().slice(0, 10);
const YEAR = BUILD.slice(0, 4);
const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

const FAQS = [
    { q: 'Are these prices inclusive of GST?', a: 'No. Prices are in Indian rupees and exclude 18% GST. GST is added on your invoice.' },
    { q: 'Do you give a discount for bulk orders?', a: 'Yes, for volume orders send us your quantity through the quote form and we will reply with a price. Prices on this page are the standard listed prices.' },
    { q: 'Are these perpetual or subscription licences?', a: 'The Term column shows whether each listing is perpetual or a 1-year or 3-year term licence. Check it before you order.' },
    { q: 'How do I know how many core licences I need?', a: 'Use our core licence calculator. Windows Server needs at least 8 cores per processor and 16 per server, and SQL Server needs at least 4 cores per processor.' },
    { q: 'Where are the Adobe prices?', a: 'Adobe products are quote-based, so they are not on this list. Use the quote form on any Adobe product page.' },
];

export default function PriceList() {
    const { products } = useContext(ShopContext);
    const facts = useMemo(() => getKeyFacts(products), [products]);
    const core = useMemo(() => getCorePrices(products), [products]);
    const groups = useMemo(
        () => getCategoryList(products).filter((e) => e.category.group === 'Microsoft')
            .map((e) => ({ entry: e, rows: tableRows(e.products) })).filter((g) => g.rows.length),
        [products],
    );
    const ws = facts.find((f) => /Standard, 16 cores/.test(f.label));
    const dc = facts.find((f) => /Datacenter, 16 cores/.test(f.label));
    const esu2 = facts.find((f) => /ESU Year 2/.test(f.label));
    const parts = [
        ws && dc && `Windows Server 2025 Standard with 16 cores costs ${inr(ws.price)} and Datacenter with 16 cores costs ${inr(dc.price)}`,
        esu2 && `Windows 10 ESU Year 2 costs ${inr(esu2.price)} per device`,
    ].filter(Boolean);
    const shortAnswer = `${parts.length ? `${parts.join('. ')}. ` : ''}All prices are in Indian rupees, before 18% GST, and were refreshed on ${fmtDate(BUILD)}.`;

    return (
        <>
            <SEO
                title={`Microsoft Licence Price List India ${YEAR} (INR, before GST) | NeuroStore`}
                description={trimMeta(`Current prices in INR for Windows Server, SQL Server, Office LTSC, Windows 10 ESU and CALs in India. Refreshed ${fmtDate(BUILD)}. Excludes 18% GST.`)}
                jsonLd={[
                    organizationSchema(),
                    faqSchema(FAQS),
                    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Microsoft licence price list', path: '/microsoft-licence-price-list-india' }]),
                ].filter(Boolean)}
            />
            <div className="guide-page">
                <div className="guide-container">
                    <nav className="guide-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link><ChevronRight size={14} /><span>Microsoft licence price list</span>
                    </nav>
                    <article>
                        <h1 className="guide-title">Microsoft Licence Price List India {YEAR}</h1>
                        <p className="guide-meta">Prices in INR, before 18% GST · Refreshed {fmtDate(BUILD)}</p>
                        <p className="short-answer"><strong>Short answer:</strong> {shortAnswer}</p>

                        {facts.length > 0 && (
                            <section>
                                <h2>Most searched prices</h2>
                                <div className="guide-table-wrap">
                                    <table className="guide-table">
                                        <thead><tr><th>Product</th><th className="num">Price (INR, before GST)</th></tr></thead>
                                        <tbody>
                                            {facts.map((f) => (
                                                <tr key={f.label}>
                                                    <td><Link to={`/products/${productSlug(f.product)}`}>{f.label}</Link></td>
                                                    <td className="num">{inr(f.price)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        )}

                        {core.wsStd && core.wsDc && (
                            <section>
                                <h2>Windows Server 2025: Standard vs Datacenter</h2>
                                <div className="guide-table-wrap">
                                    <table className="guide-table">
                                        <thead><tr><th>Edition</th><th>Virtual machines covered</th><th className="num">2-core pack</th><th className="num">16-core licence</th></tr></thead>
                                        <tbody>
                                            <tr><td>Standard</td><td>2 per fully licensed set of cores</td><td className="num">{inr(core.wsStd)}</td><td className="num">{ws ? inr(ws.price) : '-'}</td></tr>
                                            <tr><td>Datacenter</td><td>Unlimited on the licensed host</td><td className="num">{inr(core.wsDc)}</td><td className="num">{dc ? inr(dc.price) : '-'}</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                                <p>A server needs at least 16 core licences, plus CALs for every user or device. Work out your own quantity with the <Link to="/tools/core-licence-calculator">core licence calculator</Link>.</p>
                            </section>
                        )}

                        {groups.map(({ entry, rows }) => (
                            <section key={entry.category.slug}>
                                <h2><Link to={`/category/${entry.category.slug}`}>{entry.category.title}</Link></h2>
                                <div className="guide-table-wrap">
                                    <table className="guide-table">
                                        <thead><tr><th>Product</th><th>Licensed per</th><th>Term</th><th className="num">Price (INR)</th></tr></thead>
                                        <tbody>
                                            {rows.map((r) => (
                                                <tr key={r.product.id || r.product.name}>
                                                    <td><Link to={`/products/${productSlug(r.product)}`}>{r.product.name}</Link></td>
                                                    <td>{r.unit || '-'}</td>
                                                    <td>{r.term || '-'}</td>
                                                    <td className="num">{inr(r.price)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        ))}

                        <section>
                            <h2>About these prices</h2>
                            <ul>
                                <li>Prices are the current listed prices on NeuroStore, in Indian rupees, before 18% GST.</li>
                                <li>Prices can change. The price at checkout or on your quote is the price that applies.</li>
                                <li>Volume orders: send your quantity through the quote form for a price.</li>
                                <li>Adobe products are quote-based and are not listed here.</li>
                            </ul>
                        </section>

                        <section>
                            <h2>Frequently asked questions</h2>
                            {FAQS.map((f) => (
                                <details className="guide-faq" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                            ))}
                        </section>
                    </article>
                    <QuickQuoteForm id="price-list-quote" source="price_list" product="Microsoft licences" title="Get a quote" subtitle="Tell us your products and quantities and our team will email you a quote." />
                </div>
            </div>
        </>
    );
}

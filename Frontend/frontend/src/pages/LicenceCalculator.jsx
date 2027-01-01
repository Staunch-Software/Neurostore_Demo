import React, { useContext, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import QuickQuoteForm from '../components/QuickQuoteForm';
import { ShopContext } from '../components/context/ShopContext';
import { coresNeeded, getCorePrices, inr, standardSets } from '../priceFacts';
import { breadcrumbSchema, faqSchema, organizationSchema, trimMeta } from '../seoSchema';
import './Guides.css';

const FAQS = [
    { q: 'How many core licences do I need for Windows Server?', a: 'At least 16 per server and at least 8 per physical processor. If your processors have more than 8 cores, license every physical core. Count physical cores on the host, not virtual cores given to virtual machines.' },
    { q: 'How many core licences do I need for SQL Server?', a: 'License every physical core, with a minimum of 4 core licences per physical processor. SQL Server core licences are sold in 2-core packs.' },
    { q: 'How many core licences do I need for BizTalk Server 2020?', a: 'BizTalk Server 2020 is licensed per core with a minimum of 4 core licences per physical processor, or per virtual machine if you license virtual cores.' },
    { q: 'How many virtual machines does Windows Server Standard cover?', a: 'Two per fully licensed set of cores. To run more, license the cores again for each additional pair of virtual machines, or choose Datacenter for unlimited virtual machines.' },
    { q: 'Does the calculator include CALs?', a: 'No. Windows Server needs a CAL for every user or device that connects, in addition to the core licences.' },
];

const PRODUCTS = {
    'windows-server': { label: 'Windows Server 2022 / 2025', rule: 'at least 8 cores per processor and 16 per server' },
    'sql-server': { label: 'SQL Server', rule: 'at least 4 cores per processor' },
    biztalk: { label: 'BizTalk Server 2020', rule: 'at least 4 cores per processor' },
};

export default function LicenceCalculator() {
    const { products } = useContext(ShopContext);
    const price = useMemo(() => getCorePrices(products), [products]);
    const [kind, setKind] = useState('windows-server');
    const [processors, setProcessors] = useState(1);
    const [cores, setCores] = useState(8);
    const [vms, setVms] = useState(2);

    const need = coresNeeded(kind, processors, cores);
    const packs = Math.ceil(need / 2);
    const sets = standardSets(vms);
    const perPackStd = kind === 'windows-server' ? price.wsStd : kind === 'sql-server' ? price.sqlStd : null;
    const perPackDc = kind === 'windows-server' ? price.wsDc : kind === 'sql-server' ? price.sqlEnt : null;

    const shortAnswer = 'Windows Server needs at least 8 core licences per processor and at least 16 per server. SQL Server and BizTalk Server need at least 4 per processor. Licence every physical core if the server has more cores than the minimum, then add CALs for Windows Server.';

    return (
        <>
            <SEO
                title="Core Licence Calculator: Windows Server, SQL Server, BizTalk | NeuroStore"
                description={trimMeta('Free calculator for core licences: enter processors and cores to see how many Windows Server, SQL Server or BizTalk Server core licences and 2-core packs you need.')}
                jsonLd={[
                    organizationSchema(),
                    faqSchema(FAQS),
                    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Core licence calculator', path: '/tools/core-licence-calculator' }]),
                ].filter(Boolean)}
            />
            <div className="guide-page">
                <div className="guide-container">
                    <nav className="guide-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link><ChevronRight size={14} /><span>Core licence calculator</span>
                    </nav>
                    <article>
                        <h1 className="guide-title">Core Licence Calculator for Windows Server, SQL Server and BizTalk</h1>
                        <p className="short-answer"><strong>Short answer:</strong> {shortAnswer}</p>

                        <div className="calc-card">
                            <div className="calc-grid">
                                <label>Product
                                    <select value={kind} onChange={(e) => setKind(e.target.value)}>
                                        {Object.entries(PRODUCTS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                                    </select>
                                </label>
                                <label>Physical processors
                                    <input type="number" min="1" max="16" value={processors} onChange={(e) => setProcessors(e.target.value)} />
                                </label>
                                <label>Cores per processor
                                    <input type="number" min="1" max="128" value={cores} onChange={(e) => setCores(e.target.value)} />
                                </label>
                                {kind === 'windows-server' && (
                                    <label>Virtual machines to run
                                        <input type="number" min="0" max="500" value={vms} onChange={(e) => setVms(e.target.value)} />
                                    </label>
                                )}
                            </div>
                            <div className="calc-result" aria-live="polite">
                                <div>Core licences needed: <strong>{need}</strong> ({packs} x 2-core packs)</div>
                                <div>Rule applied: {PRODUCTS[kind].rule}.</div>
                                {kind === 'windows-server' && (
                                    <>
                                        <div>Standard: {sets} set{sets > 1 ? 's' : ''} of {need} cores to cover {Math.max(0, Math.floor(vms) || 0)} virtual machine{Math.floor(vms) === 1 ? '' : 's'} ({sets * need} core licences in total){perPackStd ? `, about ${inr(sets * packs * perPackStd)}` : ''}.</div>
                                        <div>Datacenter: {need} core licences cover unlimited virtual machines{perPackDc ? `, about ${inr(packs * perPackDc)}` : ''}.</div>
                                    </>
                                )}
                                {kind === 'sql-server' && perPackStd && (
                                    <div>Estimated price of the perpetual 2-core packs: Standard about {inr(packs * perPackStd)}, Enterprise about {inr(packs * perPackDc)}.</div>
                                )}
                            </div>
                            <p className="calc-note">Estimates use the current perpetual 2-core pack prices on NeuroStore, before 18% GST. Windows Server also needs CALs for users or devices. Final quantity and price are confirmed on your quote.</p>
                        </div>

                        <section>
                            <h2>How to count cores</h2>
                            <ul>
                                <li>Count physical cores on the host server, not the virtual cores given to virtual machines.</li>
                                <li>Windows Server: every processor is licensed for at least 8 cores and every server for at least 16 cores.</li>
                                <li>SQL Server and BizTalk Server 2020: every processor is licensed for at least 4 cores.</li>
                                <li>Core licences are sold in packs, so a 16-core requirement can be eight 2-core packs or one 16-core licence.</li>
                            </ul>
                        </section>
                        <section>
                            <h2>Worked examples</h2>
                            <ul>
                                <li>One processor with 8 cores, Windows Server: 16 core licences, because of the 16-per-server minimum.</li>
                                <li>Two processors with 12 cores each, Windows Server: 24 core licences, one for every physical core.</li>
                                <li>One processor with 4 cores, SQL Server: 4 core licences, which is two 2-core packs.</li>
                                <li>Two processors with 2 cores each, SQL Server: still 8 core licences, because each processor needs at least 4.</li>
                            </ul>
                        </section>
                        <section>
                            <h2>Next steps</h2>
                            <p>See current prices on the <Link to="/microsoft-licence-price-list-india">Microsoft licence price list</Link>, or read the <Link to="/guides/windows-server-licensing-india">Windows Server licensing guide</Link> and the <Link to="/blog/sql-server-standard-licensing-cores-vs-cal">SQL Server per-core vs CAL article</Link>.</p>
                        </section>
                        <section>
                            <h2>Frequently asked questions</h2>
                            {FAQS.map((f) => (
                                <details className="guide-faq" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                            ))}
                        </section>
                    </article>
                    <QuickQuoteForm id="calc-quote" source="core_calculator" product="Core licences" title="Get a quote" subtitle="Send us your server details and we will confirm the licences and price." />
                </div>
            </div>
        </>
    );
}

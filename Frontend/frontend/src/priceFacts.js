// Price facts taken from the live catalog, used by the price list page, the calculator and llms-full.txt.
// Nothing here is hard-coded: if a product or price changes in the catalog, the facts follow.
import { getLicenceUnit } from './catalog.js';

export const inr = (n) => `₹${Math.round(Number(n)).toLocaleString('en-IN')}`;

export const termOf = (p) => (p.additionalInfo?.Term || p.term || '').toString();

// First priced product whose name matches.
export const findPriced = (products, regex) =>
    products.find((p) => Number(p.price) > 0 && regex.test(p.name)) || null;

export const KEY_FACTS = [
    { label: 'Windows Server 2025 Standard, 16 cores (perpetual)', re: /^Windows Server 2025 Standard - 16 Core/i },
    { label: 'Windows Server 2025 Datacenter, 16 cores (perpetual)', re: /^Windows Server 2025 Datacenter - 16 Core$/i },
    { label: 'Windows Server 2025 User CAL (perpetual)', re: /^Windows Server 2025 - 1 User CAL$/i },
    { label: 'Windows Server 2025 Device CAL (perpetual)', re: /^Windows Server 2025 - 1 Device CAL$/i },
    { label: 'SQL Server 2025 Standard, 2-core pack (perpetual)', re: /^SQL Server 2025 Standard core - 2 core/i },
    { label: 'SQL Server 2025 Enterprise, 2-core pack (perpetual)', re: /^SQL Server 2025 Enterprise core - 2 core/i },
    { label: 'Office LTSC Standard 2024 (perpetual)', re: /^Office LTSC Standard 2024$/i },
    { label: 'Windows 10 ESU Year 1 (per device)', re: /^Windows 10 ESU Year 1/i },
    { label: 'Windows 10 ESU Year 2 (per device)', re: /^Windows 10 ESU Year 2/i },
    { label: 'Windows 10 ESU Year 3 (per device)', re: /^Windows 10 ESU Year 3/i },
];

export const getKeyFacts = (products) =>
    KEY_FACTS.map((f) => ({ ...f, product: findPriced(products, f.re) })).filter((f) => f.product)
        .map((f) => ({ label: f.label, product: f.product, price: Number(f.product.price) }));

// Per-core estimate from the perpetual 2-core packs (used by the calculator).
export const getCorePrices = (products) => {
    const std = findPriced(products, /^Windows Server 2025 Standard - 2 Core$/i);
    const dc = findPriced(products, /^Windows Server 2025 Datacenter - 2 Core$/i);
    const sqlStd = findPriced(products, /^SQL Server 2025 Standard core - 2 core/i);
    const sqlEnt = findPriced(products, /^SQL Server 2025 Enterprise core - 2 core/i);
    const per2 = (p) => (p ? Number(p.price) : null);
    return { wsStd: per2(std), wsDc: per2(dc), sqlStd: per2(sqlStd), sqlEnt: per2(sqlEnt) };
};

// Rows for a category table: name, unit, term, price.
export const tableRows = (entryProducts) =>
    entryProducts.filter((p) => Number(p.price) > 0).map((p) => ({ product: p, unit: getLicenceUnit(p), term: termOf(p), price: Number(p.price) }));

// Licences required. Windows Server: at least 8 per processor and 16 per server.
// SQL Server / BizTalk: at least 4 per processor.
export const coresNeeded = (kind, processors, coresPerProcessor) => {
    const procs = Math.max(1, Math.floor(processors) || 1);
    const cores = Math.max(1, Math.floor(coresPerProcessor) || 1);
    if (kind === 'windows-server') return Math.max(16, procs * Math.max(8, cores));
    return procs * Math.max(4, cores);
};

// Standard covers 2 VMs per fully licensed set of cores.
export const standardSets = (vms) => Math.max(1, Math.ceil((Math.max(0, Math.floor(vms) || 0)) / 2));

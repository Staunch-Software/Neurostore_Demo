// Buying guides: plain data, shared by the guide pages (src/pages/Guides.jsx) and the prerender script.
// Keep statements factual and tied to Microsoft's published licensing rules; send prices to the
// category pages instead of hard-coding them here.

export const GUIDES_UPDATED = '2026-12-10';

export const GUIDES = [
    {
        slug: 'windows-10-esu-india',
        title: 'Windows 10 ESU for Business in India: Who Needs It and How to Buy',
        shortTitle: 'Windows 10 ESU guide',
        description:
            'Windows 10 support ended on 14 October 2025. Learn what Extended Security Updates (ESU) cover, how the 3-year pricing works, and how Indian businesses can buy them.',
        category: { slug: 'windows-10-esu', label: 'Windows 10 ESU licences' },
        intro:
            'Microsoft ended regular support for Windows 10 on 14 October 2025. Computers that still run it no longer get security fixes unless the business buys Extended Security Updates (ESU). This guide explains what ESU is, what it costs in structure, and what to check before you buy.',
        sections: [
            {
                h: 'What Windows 10 ESU gives you',
                p: [
                    'ESU delivers critical and important security updates for Windows 10 after end of support. It is a bridge that gives a business time to move to Windows 11 or replace old hardware.',
                    'ESU is security-only. It does not add new features, and it is not a substitute for planning an upgrade.',
                ],
            },
            {
                h: 'How long can a business buy ESU?',
                p: [
                    'Businesses can buy ESU for up to three years after end of support, one year at a time. The price per device increases each year, which is why we list Year 1, Year 2 and Year 3 as separate products.',
                    'Microsoft treats the years as cumulative, so check the current Microsoft terms before buying a later year on its own.',
                ],
            },
            {
                h: 'Which devices can use it',
                list: [
                    'ESU is bought per device, not per user.',
                    'Devices should be on a supported Windows 10 version (22H2) before ESU is applied.',
                    'Count every Windows 10 PC and laptop that must stay in use, including machines used only occasionally.',
                ],
            },
            {
                h: 'What to check before you buy',
                list: [
                    'The seller should issue a GST invoice so you can claim input tax credit.',
                    'Confirm the product is a genuine commercial ESU licence for the year you need, not a consumer or region-locked key.',
                    'Ask for the activation steps in writing. Delivery of the licence details is by email for NeuroStore ESU products.',
                    'Prices on NeuroStore are shown before 18% GST.',
                ],
            },
        ],
        faqs: [
            { q: 'Is Windows 10 still safe to use after 14 October 2025?', a: 'Without ESU it no longer receives security updates, so risk grows over time. ESU keeps the device patched while you plan an upgrade.' },
            { q: 'Is ESU priced per user or per device?', a: 'Per device. Each Windows 10 computer that needs updates needs its own ESU licence.' },
            { q: 'Can a business get ESU for more than one year?', a: 'Yes, for up to three years. Each additional year costs more per device.' },
            { q: 'Where can I get a quote for many devices?', a: 'Use the quote form on this page or call +91 93848 13818 with your device count.' },
        ],
    },
    {
        slug: 'sql-server-2014-esu-india',
        title: 'SQL Server 2014 Extended Security Updates (ESU) in India: A Buyer’s Guide',
        shortTitle: 'SQL Server 2014 ESU guide',
        description:
            'SQL Server 2014 reached end of support on 9 July 2024. See how SQL Server 2014 ESU works, who is eligible, when it ends and how to buy it in India.',
        category: { slug: 'sql-server-esu', label: 'SQL Server ESU licences' },
        intro:
            'SQL Server 2014 reached end of support on 9 July 2024. If you still run it on your own servers, Extended Security Updates (ESU) keep it receiving critical security fixes while you plan a migration.',
        sections: [
            {
                h: 'Key dates',
                list: [
                    'End of support for SQL Server 2014: 9 July 2024.',
                    'ESU is available for up to three years, ending on 12 July 2027.',
                    'Because ESU is sold per year, plan the migration before the last ESU year ends.',
                ],
            },
            {
                h: 'Who can buy SQL Server 2014 ESU',
                p: [
                    'For servers on your own premises, Microsoft requires the customer to have Software Assurance or an equivalent subscription to buy ESU, and it is sold through licensing channels such as Cloud Solution Provider (CSP) or an Enterprise Agreement.',
                    'SQL Server 2014 running in Azure virtual machines receives ESU at no extra charge, and there is also an Azure Arc subscription option. A business planning a move to Azure may not need to buy ESU separately.',
                ],
            },
            {
                h: 'How ESU is sold',
                list: [
                    'ESU is licensed by core, in packs, and by edition (Standard or Enterprise).',
                    'NeuroStore lists the packs and per-server options as separate products so you can match your environment.',
                    'Prices are shown before 18% GST. Some products are quoted on request.',
                ],
            },
            {
                h: 'Before you order',
                list: [
                    'List every SQL Server 2014 instance, its edition and its core count.',
                    'Confirm whether the servers are on-premises, in Azure or in another cloud, because the rules differ.',
                    'Ask for a written quote with the licence term and the GST invoice details.',
                ],
            },
        ],
        faqs: [
            { q: 'When did SQL Server 2014 support end?', a: 'On 9 July 2024. ESU can extend security updates for up to three years, until 12 July 2027.' },
            { q: 'Is ESU free in Azure?', a: 'Microsoft provides ESU at no extra charge for SQL Server 2014 running in Azure virtual machines.' },
            { q: 'Do I need Software Assurance to buy ESU?', a: 'For on-premises servers Microsoft requires Software Assurance or an equivalent subscription. Check your agreement or ask us to confirm.' },
            { q: 'Can NeuroStore quote for several servers?', a: 'Yes. Send the edition and core count for each server using the form on this page.' },
        ],
    },
    {
        slug: 'windows-server-licensing-india',
        title: 'Windows Server Licensing in India: Cores, CALs and Editions Explained',
        shortTitle: 'Windows Server licensing guide',
        description:
            'How Windows Server 2022 and 2025 are licensed: per-core licences, 2-core and 16-core packs, CALs for users and devices, and Standard vs Datacenter.',
        category: { slug: 'windows-server', label: 'Windows Server licences' },
        intro:
            'Windows Server is licensed per physical core, and every user or device that connects also needs a Client Access Licence (CAL). Getting these two parts right avoids buying too little or too much.',
        sections: [
            {
                h: 'Core licences',
                list: [
                    'Windows Server is licensed by the physical cores in the server.',
                    'Each processor is licensed for a minimum of 8 cores, and each server for a minimum of 16 cores.',
                    'Core licences are sold in packs, commonly 2-core and 16-core packs, so a 16-core server can use one 16-core pack or eight 2-core packs.',
                ],
            },
            {
                h: 'CALs: users or devices',
                p: [
                    'A server licence lets you run the software. A CAL lets people or devices use it.',
                ],
                list: [
                    'User CAL: one licence per person, who can then use any number of devices.',
                    'Device CAL: one licence per device, shared by any number of users.',
                    'Pick the type that needs fewer licences for your office. Shift-based sites often suit Device CALs, while staff with several devices suit User CALs.',
                ],
            },
            {
                h: 'Standard or Datacenter?',
                list: [
                    'Standard is for physical or lightly virtualised servers, and covers a limited number of virtual machines per licensed server.',
                    'Datacenter is for heavily virtualised environments and covers unlimited virtual machines.',
                    'Check the current Microsoft product terms for the exact virtualisation rights of the version you choose.',
                ],
            },
            {
                h: 'Buying checklist',
                list: [
                    'Note the version you need (2022 or 2025), the edition, and your core count.',
                    'Count users or devices for the CALs.',
                    'Ask for a GST invoice. NeuroStore prices are shown before 18% GST.',
                    'Request a quote for 10 or more licences to ask about volume pricing.',
                ],
            },
        ],
        faqs: [
            { q: 'How many cores must I license?', a: 'At least 8 per processor and 16 per server, or more if the server has more physical cores.' },
            { q: 'Do I need CALs as well as the server licence?', a: 'Yes. Each user or device accessing the server needs a CAL, with some exceptions in Microsoft’s terms.' },
            { q: 'What is the difference between Standard and Datacenter?', a: 'Standard covers a limited number of virtual machines; Datacenter covers unlimited virtual machines.' },
            { q: 'Does NeuroStore offer volume pricing?', a: 'Send your core and CAL counts with the quote form on this page and our team will reply with a quote.' },
        ],
    },
];

export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug);

// Product category slug -> the guide that explains it (used for internal links on product pages)
export const GUIDE_BY_CATEGORY = Object.fromEntries(
    GUIDES.map((g) => [g.category.slug, g]).concat([
        ['windows-server-cals', GUIDES[2]],
    ]),
);

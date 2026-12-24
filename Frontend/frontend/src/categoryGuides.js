// Buying-guide copy shown on category pages (below the product list) and as FAQ structured data.
// Keep statements factual and tied to Microsoft's published licensing rules; never put prices or
// unconfirmed dates here (listings carry the prices and coverage dates). Keyed by category slug.
// Shape: { sections: [{ heading, paragraphs: [string] }], faqs: [{ q, a }] }

export const CATEGORY_GUIDES = {
    'windows-server': {
        sections: [
            {
                heading: 'How Windows Server is licensed',
                paragraphs: [
                    'Windows Server 2022 and 2025 are licensed per physical core. Every physical processor must be licensed for at least 8 cores, and every server for at least 16 cores. Cores are sold in packs: a 2-core pack, an 8-core pack or a 16-core licence, so a server with one 8-core processor needs 16 cores of licences, for example eight 2-core packs. Count the physical cores on the host, not the virtual cores given to each virtual machine.',
                ],
            },
            {
                heading: 'Standard or Datacenter',
                paragraphs: [
                    'Standard edition covers up to two virtual machines on a host when all of its cores are licensed, and it suits physical servers and lightly virtualised hosts. Datacenter edition covers an unlimited number of virtual machines on the licensed host and adds features such as Storage Spaces Direct, which makes it the usual choice for heavily virtualised hosts. If you need more than two virtual machines on Standard you can license the host\'s cores again, so compare the cost of that against Datacenter once you pass a handful of virtual machines.',
                ],
            },
            {
                heading: 'Remember the Client Access Licences',
                paragraphs: [
                    'Server licences do not include access rights. Each user or device that connects to Windows Server needs a Client Access Licence (CAL), and Remote Desktop sessions need Remote Desktop Services CALs on top. The CAL version must be the same as or newer than the server version, so Windows Server 2025 needs 2025 CALs. Browse our Windows Server CALs category for User and Device variants.',
                ],
            },
            {
                heading: 'Perpetual and term licences',
                paragraphs: [
                    'Several products here are offered as a perpetual licence and as 1-year or 3-year term licences. The term is part of each product name, so check it before you order. System Center, listed in this category, is also licensed per core, in Standard and Datacenter editions.',
                ],
            },
        ],
        faqs: [
            { q: 'How many Windows Server core licences do I need for one server?', a: 'At least 16 core licences per server, and at least 8 per physical processor. A single-processor server with 8 cores still needs 16 cores of licences, for example eight 2-core packs. A server with more cores needs a licence for every physical core.' },
            { q: 'Can I run more than two virtual machines on Windows Server Standard?', a: 'Standard covers two virtual machines for each fully licensed set of cores. To run more, license the cores again for each additional pair of virtual machines, or choose Datacenter, which covers unlimited virtual machines on the host.' },
            { q: 'Do I need CALs as well as core licences?', a: 'Yes. Core licences cover the server itself. Every user or device that accesses the server also needs a CAL of the same or a newer Windows Server version, and Remote Desktop use needs RDS CALs.' },
            { q: 'Which edition is right for me?', a: 'Choose Standard for physical servers and hosts running one or two virtual machines. Choose Datacenter for hosts that run many virtual machines or need Datacenter-only features. Send us your core and virtual machine counts and we will confirm the edition and quantity.' },
        ],
    },

    'windows-server-cals': {
        sections: [
            {
                heading: 'What a CAL is',
                paragraphs: [
                    'A Client Access Licence gives a user or a device the right to connect to a licensed Windows Server. It does not include the server software, so you still need a licensed server. Every user or device that accesses the server needs a CAL, even when the access is indirect, for example through another application or a web front end.',
                ],
            },
            {
                heading: 'User CAL or Device CAL',
                paragraphs: [
                    'A User CAL licenses one named person to access the server from any number of devices. It suits staff who use a desktop, a laptop and a phone. A Device CAL licenses one device, and any number of people can use that device to reach the server. It suits shared PCs, kiosks and shift-based workstations. You can mix both types in one organisation, and many businesses buy User CALs for office staff and Device CALs for shared machines.',
                ],
            },
            {
                heading: 'Version, Remote Desktop and external users',
                paragraphs: [
                    'The CAL version must be the same as or newer than the server it connects to, so a Windows Server 2025 server needs 2025 CALs. Remote Desktop Services needs its own RDS CALs in addition to the Windows Server CAL. If people outside your organisation, such as customers or partners, use the server, an External Connector licence for that server can replace individual CALs for them. Employees and contractors still need CALs.',
                ],
            },
        ],
        faqs: [
            { q: 'Do I need a CAL for every employee?', a: 'You need a CAL for every user or device that accesses the server. Count users if people work across several devices, or devices if many people share the same machines, and buy whichever gives the lower total.' },
            { q: 'Can I use a 2022 CAL with a Windows Server 2025 server?', a: 'No. A CAL must be the same version as the server or newer, so a 2025 server needs 2025 CALs. Older CALs work with older servers, and a newer CAL also covers an older server.' },
            { q: 'Do CALs include Remote Desktop access?', a: 'No. Remote Desktop Services needs RDS CALs in addition to the Windows Server CAL.' },
            { q: 'Are CALs a subscription or a one-time purchase?', a: 'Both appear in this category. Each listing states whether it is perpetual or a 1-year or 3-year term, so check the term in the product name.' },
        ],
    },

    'sql-server': {
        sections: [
            {
                heading: 'Two ways to license SQL Server',
                paragraphs: [
                    'SQL Server is licensed either per core or, for Standard edition, with a server licence plus Client Access Licences. In the per-core model you license the cores that run SQL Server, in 2-core packs, with a minimum of 4 core licences per physical processor (or per virtual machine when you license virtual machines). Per-core licensing needs no CALs, which makes it the simpler choice for internet-facing applications or when you cannot count users. The server plus CAL model suits small internal deployments where you know exactly how many users or devices connect.',
                ],
            },
            {
                heading: 'Standard or Enterprise',
                paragraphs: [
                    'Standard edition covers core database, reporting and analytics needs for many departmental and mid-sized workloads. Enterprise edition raises the scale limits and adds high-availability, security and performance features for larger or mission-critical systems. Because the limits and feature lists differ by version, check the features you need against Microsoft\'s edition comparison for your SQL Server version before you decide.',
                ],
            },
            {
                heading: 'Which version to buy',
                paragraphs: [
                    'Buy the newest version your applications support. Older versions reach end of support, after which they receive no security updates unless you buy Extended Security Updates. If you are still on SQL Server 2014, see the SQL Server Extended Security Updates category while you plan an upgrade.',
                ],
            },
        ],
        faqs: [
            { q: 'Do I need CALs if I license SQL Server per core?', a: 'No. Per-core licensing covers access for any number of users or devices. CALs apply only to the server plus CAL model for Standard edition.' },
            { q: 'What is the minimum number of cores I must license?', a: 'Each physical processor needs at least 4 core licences. When you license individual virtual machines, each needs at least 4 core licences.' },
            { q: 'Can I license Enterprise edition with a server plus CAL model?', a: 'Current Enterprise editions are licensed per core. The server plus CAL option applies to Standard edition. Our team can confirm the model for your version.' },
            { q: 'My SQL Server version is out of support. What should I do?', a: 'Plan an upgrade to a supported version. If you cannot move yet, Extended Security Updates give critical security fixes for a limited period.' },
        ],
    },

    'windows-10-esu': {
        sections: [
            {
                heading: 'What Windows 10 ESU is',
                paragraphs: [
                    'Microsoft ended regular support for Windows 10 on 14 October 2025. Extended Security Updates (ESU) let a business keep receiving critical and important security updates for Windows 10 devices after that date. ESU is security-only: it adds no new features and no standard technical support, and it is meant as a bridge while you move to Windows 11 or replace old hardware.',
                ],
            },
            {
                heading: 'How it is bought',
                paragraphs: [
                    'ESU is licensed per device, so each Windows 10 computer that needs updates needs its own licence. It is sold in yearly coverage periods for up to three years after end of support, and each listing in this category states its coverage year and edition. Devices need to be on Windows 10 version 22H2 to receive the updates. Check the coverage year on each product before ordering, as pricing differs by year.',
                ],
            },
            {
                heading: 'Plan the move off Windows 10',
                paragraphs: [
                    'ESU keeps devices patched but does not remove the need to migrate. Use the time to check which machines meet Windows 11 requirements, which can be upgraded and which need replacing. Read our guide to Windows 10 ESU for business in India for a step-by-step explanation.',
                ],
            },
        ],
        faqs: [
            { q: 'Is Windows 10 still safe to use without ESU?', a: 'Without ESU, Windows 10 no longer receives security updates, so risk grows over time. ESU keeps devices patched while you plan your upgrade.' },
            { q: 'Is ESU priced per user or per device?', a: 'Per device. Each Windows 10 computer that needs updates needs its own ESU licence.' },
            { q: 'How long can I buy ESU for?', a: 'Businesses can buy ESU for up to three years after end of support, one year at a time. Each product listing shows its coverage year.' },
            { q: 'Does ESU include new features or support calls?', a: 'No. ESU delivers security updates only.' },
        ],
    },

    'sql-server-esu': {
        sections: [
            {
                heading: 'What SQL Server ESU covers',
                paragraphs: [
                    'When a SQL Server version passes its end-of-support date, Microsoft stops issuing regular security updates for it. Extended Security Updates (ESU) provide critical security updates for a limited number of additional years, so databases that cannot be upgraded yet are not left unpatched. ESU is security-only and does not add features or fix non-security bugs.',
                ],
            },
            {
                heading: 'Reading the listings',
                paragraphs: [
                    'Each product states the SQL Server version and edition it covers, how it is licensed (a core pack or per server) and the coverage year. Match the edition and licensing metric to what you run today, and make sure the coverage period matches the year you need. Our SQL Server 2014 ESU guide explains how the yearly coverage works.',
                ],
            },
            {
                heading: 'ESU is a bridge, not a destination',
                paragraphs: [
                    'Coverage ends after the final ESU year, so it is not a long-term plan. Use the time to move to a supported SQL Server version, or to move databases to a managed cloud service, and ask our team if you want help sizing the replacement licences.',
                ],
            },
        ],
        faqs: [
            { q: 'Does ESU add features or performance fixes?', a: 'No. ESU delivers critical security updates only.' },
            { q: 'Do I have to buy every year?', a: 'You buy the coverage year you need. Each listing shows its coverage period, and cover ends once the final ESU year has passed.' },
            { q: 'How do I know how many ESU licences I need?', a: 'Licence the same cores or servers you are running. If you run Enterprise edition on 8 cores, you need ESU for those 8 cores. Send us your configuration and we will confirm the quantity.' },
        ],
    },

    'exchange-server': {
        sections: [
            {
                heading: 'How Exchange Server is licensed',
                paragraphs: [
                    'Exchange Server needs a server licence for each server that runs it, and Client Access Licences for every user or device that connects. This category lists the CALs. There are two levels, Standard CAL and Enterprise CAL. The Enterprise CAL is an add-on that is bought in addition to the Standard CAL, and it unlocks features such as advanced compliance and archiving capabilities, so a user with an Enterprise CAL needs both.',
                ],
            },
            {
                heading: 'User or Device CALs',
                paragraphs: [
                    'A User CAL licenses one person to use Exchange from any device. A Device CAL licenses one device used by any number of people. Choose User CALs where staff use several devices and Device CALs for shared machines.',
                ],
            },
            {
                heading: 'Check the support status',
                paragraphs: [
                    'Exchange Server 2016 and 2019 reached end of support on 14 October 2025. Mail servers face the internet all day, so unpatched ones are a common target. Read our article on Exchange Server end of support for the options: moving to the Subscription Edition or to a cloud mailbox service.',
                ],
            },
        ],
        faqs: [
            { q: 'Do I need both a Standard and an Enterprise CAL?', a: 'If you want Enterprise features for a user or device, yes. The Enterprise CAL is added on top of the Standard CAL.' },
            { q: 'Does a CAL include the server software?', a: 'No. A CAL gives access rights only. You also need a licensed Exchange Server.' },
            { q: 'Is Exchange Server 2019 still supported?', a: 'Exchange Server 2016 and 2019 reached end of support on 14 October 2025. Talk to us about upgrade and migration options.' },
        ],
    },

    'sharepoint-server': {
        sections: [
            {
                heading: 'How SharePoint Server is licensed',
                paragraphs: [
                    'SharePoint Server needs a server licence for each server running it, and CALs for the users or devices that access it. Standard CAL and Enterprise CAL are both listed here. Enterprise CAL is additive: a user who needs the extra Enterprise features needs the Standard CAL and the Enterprise CAL together.',
                ],
            },
            {
                heading: 'User or Device CALs',
                paragraphs: [
                    'Pick User CALs when people reach SharePoint from several devices, and Device CALs when many people share a few workstations. External users such as partners can be licensed separately, so ask us if you publish sites to people outside your company.',
                ],
            },
            {
                heading: 'Before you buy',
                paragraphs: [
                    'Confirm the version of SharePoint Server you run, because CALs are version-specific, and check Microsoft\'s lifecycle page for its current support status. Our team can confirm the CAL mix that fits your user count and the features you use.',
                ],
            },
        ],
        faqs: [
            { q: 'What is the difference between Standard and Enterprise CALs?', a: 'The Standard CAL covers core SharePoint capabilities. The Enterprise CAL adds advanced features and is bought in addition to the Standard CAL.' },
            { q: 'Do CALs include the SharePoint server licence?', a: 'No. You need a licensed SharePoint Server and then CALs for the people or devices that access it.' },
            { q: 'Can I mix User and Device CALs?', a: 'Yes. Many organisations use User CALs for staff and Device CALs for shared PCs.' },
        ],
    },

    'office-ltsc': {
        sections: [
            {
                heading: 'What Office LTSC is',
                paragraphs: [
                    'Office LTSC 2024 is the long-term servicing channel version of Office for organisations. You pay once for a licence, and the apps stay the same: they receive security and quality fixes but no new features. That makes it a good fit for locked-down environments, offices with limited internet access, shared or kiosk PCs and regulated sites where stability and a predictable cost matter more than new features.',
                ],
            },
            {
                heading: 'Suite or single app',
                paragraphs: [
                    'Office LTSC Professional Plus includes the full desktop suite, including Access. Office LTSC Standard covers the core apps such as Word, Excel, PowerPoint and Outlook. If your team needs only one application, buy Word, Excel, Outlook, PowerPoint or Access on its own. Mac versions are listed separately where available.',
                ],
            },
            {
                heading: 'LTSC compared with Microsoft 365',
                paragraphs: [
                    'Microsoft 365 is a per-user subscription that keeps adding features and cloud services. Office LTSC does not include cloud services and does not receive new features. Many businesses use both, with subscriptions for staff who need the latest tools and LTSC for fixed-function PCs. Our article on Office LTSC 2024 versus Microsoft 365 walks through the choice.',
                ],
            },
        ],
        faqs: [
            { q: 'Is Office LTSC a subscription?', a: 'No. It is a one-time purchase for the version you buy. It does not renew.' },
            { q: 'Will Office LTSC get new features?', a: 'No. It receives security and quality updates but not new features.' },
            { q: 'Can I mix Office LTSC and Microsoft 365?', a: 'Yes. Some businesses use Microsoft 365 for staff who need the newest features and Office LTSC on fixed-function or restricted PCs.' },
            { q: 'Does Office LTSC come with a Mac version?', a: 'Mac versions of Office LTSC are listed separately in this category where available.' },
        ],
    },

    'windows-desktop': {
        sections: [
            {
                heading: 'Choosing a Windows edition',
                paragraphs: [
                    'Windows 11 Pro suits most office PCs. Windows Enterprise LTSC editions are meant for fixed-function and regulated systems that should not change often: they keep the same features for the life of the release and receive security and quality updates only. Windows IoT Enterprise LTSC is built for dedicated devices such as kiosks, signage, medical and industrial machines.',
                ],
            },
            {
                heading: 'Upgrade licences',
                paragraphs: [
                    'Upgrade licences, such as Windows 11 Pro Upgrade, apply to devices that already carry a qualifying base Windows licence. They cost less than a full licence, but they are not valid on a machine without the qualifying base licence, so check your starting point before you order.',
                ],
            },
            {
                heading: 'Windows 10 and the move to Windows 11',
                paragraphs: [
                    'Windows 10 reached end of support on 14 October 2025. Devices that cannot yet move to Windows 11 can stay protected with Extended Security Updates, listed under Windows 10 ESU, while you plan the migration.',
                ],
            },
        ],
        faqs: [
            { q: 'What is an LTSC edition?', a: 'Long-Term Servicing Channel editions keep the same feature set for the life of the release and receive only security and quality updates. They suit fixed-function systems.' },
            { q: 'Do I need an existing Windows licence for an upgrade product?', a: 'Yes. Upgrade licences require a qualifying base Windows licence on the device.' },
            { q: 'Are these licences per device?', a: 'Yes, Windows desktop licences are assigned to each device.' },
        ],
    },

    'biztalk-server': {
        sections: [
            {
                heading: 'What BizTalk Server is for',
                paragraphs: [
                    'BizTalk Server is an integration platform that connects line-of-business applications, B2B partners and databases by routing, transforming and delivering messages reliably. Organisations use it to link systems that cannot talk to each other directly, such as an ERP, a bank interface and a partner EDI feed.',
                ],
            },
            {
                heading: 'Branch, Standard or Enterprise',
                paragraphs: [
                    'BizTalk Server 2020 Branch is designed for hub-and-spoke deployments, where small sites feed a central hub. Standard is for organisations with moderate message volume and deployment scale. Enterprise is for high volume, reliability and availability requirements. Pick the edition by the scale of the integration you need, because the editions differ in their limits.',
                ],
            },
            {
                heading: 'Get the sizing right',
                paragraphs: [
                    'BizTalk Server 2020 is licensed per processor core, so the number of licences depends on the hardware that runs it. Microsoft\'s licensing terms require a licence for every physical core on the server, with a minimum of four core licences per physical processor (or per virtual machine when you license virtual cores). Send us the number of servers and cores you plan to use and we will confirm the edition and quantity.',
                ],
            },
        ],
        faqs: [
            { q: 'Which BizTalk edition should I choose?', a: 'Branch for hub-and-spoke sites, Standard for moderate volume and scale, Enterprise for high volume, reliability and availability.' },
            { q: 'Is BizTalk Server 2020 a perpetual licence?', a: 'The listings in this category are perpetual licences. Each product page states the licence term.' },
            { q: 'How is BizTalk Server 2020 licensed?', a: 'Per processor core. You license the physical cores on the server, with a minimum of four core licences per physical processor.' },
            { q: 'Can you help me size the licences?', a: 'Yes. Use the quote form on this page with your server and core counts.' },
        ],
    },

    'project-server': {
        sections: [
            {
                heading: 'How Project Server is licensed',
                paragraphs: [
                    'Project Server 2019 uses the server plus CAL model: it needs one server licence for each running instance of the software, and Project Server CALs for the users or devices that access it. This category lists the server and the User and Device CALs. People who only view and update their own tasks need a CAL, and project managers who create and edit projects in the desktop app also need a Project Professional licence.',
                ],
            },
            {
                heading: 'User or Device CALs',
                paragraphs: [
                    'A User CAL covers one person on any number of devices, and a Device CAL covers one device used by any number of people. Choose by how your team works: individual staff with several devices suit User CALs, and shared stations suit Device CALs.',
                ],
            },
        ],
        faqs: [
            { q: 'Do team members need a CAL?', a: 'Yes. Anyone who accesses Project Server, even only to update task progress, needs a CAL.' },
            { q: 'Do project managers need Project Professional?', a: 'Project managers who author and edit projects with the desktop app need a Project Professional licence in addition to Project Server access.' },
        ],
    },
};

export const getCategoryGuide = (slug) => CATEGORY_GUIDES[slug] || null;

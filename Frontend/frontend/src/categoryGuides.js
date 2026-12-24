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
            {
                heading: 'Count before you order',
                paragraphs: [
                    'For User CALs, count every named person who connects to the server, including part-time staff and contractors, however many devices each person uses. For Device CALs, count every PC, thin client or kiosk that connects, however many people share it. You can mix the two: many organisations buy Device CALs for shared workstations and User CALs for everyone else. Keep your proof of purchase with your records so you can show what you own if you are ever audited, and send us your counts if you want a second opinion before ordering.',
                ],
            },
        ],
        faqs: [
            { q: 'Do I need a CAL for every employee?', a: 'You need a CAL for every user or device that accesses the server. Count users if people work across several devices, or devices if many people share the same machines, and buy whichever gives the lower total.' },
            { q: 'Can I use a 2022 CAL with a Windows Server 2025 server?', a: 'No. A CAL must be the same version as the server or newer, so a 2025 server needs 2025 CALs. Older CALs work with older servers, and a newer CAL also covers an older server.' },
            { q: 'Do CALs include Remote Desktop access?', a: 'No. Remote Desktop Services needs RDS CALs in addition to the Windows Server CAL.' },
            { q: 'Are CALs a subscription or a one-time purchase?', a: 'Both appear in this category. Each listing states whether it is perpetual or a 1-year or 3-year term, so check the term in the product name.' },
            { q: 'Should I buy User CALs or Device CALs?', a: 'Buy User CALs when staff use several devices, such as a laptop, a desktop and a phone. Buy Device CALs when many people share a few devices, such as shift-based or front-desk computers.' },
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
            {
                heading: 'Count your licences',
                paragraphs: [
                    'For per-core licensing, count the physical cores on the server, or the virtual cores of each virtual machine if you license per VM, and remember the 4-core minimum for each processor. Core licences in this category are sold in 2-core packs, so an 8-core processor needs four packs. For the server plus CAL model you need one server licence and a CAL for every user or device that connects. Per-core licensing avoids counting users, which is why it suits applications with large or public user bases. Send us your core counts if you want the quantity confirmed before you order.',
                ],
            },
        ],
        faqs: [
            { q: 'Do I need CALs if I license SQL Server per core?', a: 'No. Per-core licensing covers access for any number of users or devices. CALs apply only to the server plus CAL model for Standard edition.' },
            { q: 'What is the minimum number of cores I must license?', a: 'Each physical processor needs at least 4 core licences. When you license individual virtual machines, each needs at least 4 core licences.' },
            { q: 'Can I license Enterprise edition with a server plus CAL model?', a: 'Current Enterprise editions are licensed per core. The server plus CAL option applies to Standard edition. Our team can confirm the model for your version.' },
            { q: 'My SQL Server version is out of support. What should I do?', a: 'Plan an upgrade to a supported version. If you cannot move yet, Extended Security Updates give critical security fixes for a limited period.' },
            { q: 'How many 2-core packs do I need?', a: 'Divide your licensed cores by two, with at least four core licences (two packs) per processor. For example, a single 8-core processor needs four 2-core packs.' },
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
            {
                heading: 'Check before you order',
                paragraphs: [
                    'Match the edition and the coverage year on each listing to the devices you plan to cover, and count the devices, because each one needs its own licence. Microsoft treats ESU years as a sequence, so a device that needs cover in a later year should have had the earlier years covered as well. If you are unsure which years you need, send us your device count and Windows 10 editions and we will confirm the right products. Keep your licence records, as they are your proof of cover for each device.',
                ],
            },
        ],
        faqs: [
            { q: 'Is Windows 10 still safe to use without ESU?', a: 'Without ESU, Windows 10 no longer receives security updates, so risk grows over time. ESU keeps devices patched while you plan your upgrade.' },
            { q: 'Is ESU priced per user or per device?', a: 'Per device. Each Windows 10 computer that needs updates needs its own ESU licence.' },
            { q: 'How long can I buy ESU for?', a: 'Businesses can buy ESU for up to three years after end of support, one year at a time. Each product listing shows its coverage year.' },
            { q: 'Does ESU include new features or support calls?', a: 'No. ESU delivers security updates only.' },
            { q: 'Do I need to buy every ESU year in order?', a: 'ESU years follow one another, so a device that needs cover in a later year should have the earlier years covered too. Ask us if you are unsure which years apply to your devices.' },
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
            {
                heading: 'Security and audit risk',
                paragraphs: [
                    'Running a database engine that no longer gets security fixes can fail customer security reviews and audits, and it leaves a gap if a new vulnerability is found. ESU closes that gap for the coverage year you buy. It does not extend feature support or technical support, so treat it as a planned bridge: set a date for moving to a supported SQL Server version and use the ESU years only for as long as the migration needs.',
                ],
            },
            {
                heading: 'Choosing the right listing',
                paragraphs: [
                    'Match each listing to how your SQL Server is licensed today. Servers licensed per core use the 2-core pack listings, and servers licensed as a server plus CALs use the per-server listings. Pick the edition that matches the installation (Standard or Enterprise) and the coverage year you need, and send us your server and core counts if you want the quantities confirmed.',
                ],
            },
        ],
        faqs: [
            { q: 'Does ESU add features or performance fixes?', a: 'No. ESU delivers critical security updates only.' },
            { q: 'Do I have to buy every year?', a: 'You buy the coverage year you need. Each listing shows its coverage period, and cover ends once the final ESU year has passed.' },
            { q: 'How do I know how many ESU licences I need?', a: 'Licence the same cores or servers you are running. If you run Enterprise edition on 8 cores, you need ESU for those 8 cores. Send us your configuration and we will confirm the quantity.' },
            { q: 'Are Standard and Enterprise ESU priced the same?', a: 'No. Each edition has its own listing and price, so choose the edition that matches your installation.' },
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
            {
                heading: 'Planning your next step',
                paragraphs: [
                    'Mailbox servers that have reached end of support still run, but they no longer receive security updates, which matters for a system that faces the internet. Most organisations either upgrade to a supported on-premises version or move mailboxes to a hosted service. Whichever way you go, count the users or devices that will access the server, buy matching CALs, and confirm the licences for the new version before you start the migration, so the cut-over date is not held up by a missing licence.',
                ],
            },
        ],
        faqs: [
            { q: 'Do I need both a Standard and an Enterprise CAL?', a: 'If you want Enterprise features for a user or device, yes. The Enterprise CAL is added on top of the Standard CAL.' },
            { q: 'Does a CAL include the server software?', a: 'No. A CAL gives access rights only. You also need a licensed Exchange Server.' },
            { q: 'Is Exchange Server 2019 still supported?', a: 'Exchange Server 2016 and 2019 reached end of support on 14 October 2025. Talk to us about upgrade and migration options.' },
            { q: 'Do I need new CALs when I upgrade the server version?', a: 'Yes. CALs must be the same version as the server or newer, so moving to a newer server version means buying CALs for that version.' },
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
            {
                heading: 'What else you need',
                paragraphs: [
                    'SharePoint Server stores its content in SQL Server and runs on Windows Server, and both of those are licensed separately from SharePoint. Plan for the operating system licence, the database licence and the SharePoint server licence, then add CALs for the people or devices that use the farm. If you plan more than one server in a farm, each server running SharePoint needs a server licence. Send us your farm design and user count and we will confirm what to buy.',
                ],
            },
        ],
        faqs: [
            { q: 'What is the difference between Standard and Enterprise CALs?', a: 'The Standard CAL covers core SharePoint capabilities. The Enterprise CAL adds advanced features and is bought in addition to the Standard CAL.' },
            { q: 'Do CALs include the SharePoint server licence?', a: 'No. You need a licensed SharePoint Server and then CALs for the people or devices that access it.' },
            { q: 'Can I mix User and Device CALs?', a: 'Yes. Many organisations use User CALs for staff and Device CALs for shared PCs.' },
            { q: 'Is SQL Server included with SharePoint Server?', a: 'No. SharePoint Server needs SQL Server for its databases, and that licence is bought separately.' },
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
            {
                heading: 'Deployment and activation',
                paragraphs: [
                    'Office LTSC is a volume-licensed product that you install on each device with Microsoft\'s deployment tooling and activate with volume activation. It suits locked-down, regulated or offline environments where features must not change, and where a fixed, supported version is easier to manage than a subscription. Count one licence for every device that will run Office LTSC, add single-app licences for devices that only need Word, Excel or a similar app, and keep the licence records with your asset list.',
                ],
            },
        ],
        faqs: [
            { q: 'Is Office LTSC a subscription?', a: 'No. It is a one-time purchase for the version you buy. It does not renew.' },
            { q: 'Will Office LTSC get new features?', a: 'No. It receives security and quality updates but not new features.' },
            { q: 'Can I mix Office LTSC and Microsoft 365?', a: 'Yes. Some businesses use Microsoft 365 for staff who need the newest features and Office LTSC on fixed-function or restricted PCs.' },
            { q: 'Does Office LTSC come with a Mac version?', a: 'Mac versions of Office LTSC are listed separately in this category where available.' },
            { q: 'Is Office LTSC licensed per device or per user?', a: 'Per device. Each device that runs Office LTSC needs its own licence.' },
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
            {
                heading: 'Count devices and check hardware',
                paragraphs: [
                    'Windows desktop licences are assigned per device, so count every PC that will run the product. Before you plan a move to Windows 11, check the hardware: Windows 11 needs a supported 64-bit processor, TPM 2.0 and UEFI with Secure Boot, and machines that do not meet these need replacing rather than upgrading. Machines that stay on Windows 10 need Extended Security Updates once regular support ends, which are listed in our Windows 10 ESU category. Send us your device list if you want help choosing the right mix.',
                ],
            },
        ],
        faqs: [
            { q: 'What is an LTSC edition?', a: 'Long-Term Servicing Channel editions keep the same feature set for the life of the release and receive only security and quality updates. They suit fixed-function systems.' },
            { q: 'Do I need an existing Windows licence for an upgrade product?', a: 'Yes. Upgrade licences require a qualifying base Windows licence on the device.' },
            { q: 'Are these licences per device?', a: 'Yes, Windows desktop licences are assigned to each device.' },
            { q: 'Can every Windows 10 PC be upgraded to Windows 11?', a: 'No. Windows 11 needs a supported processor, TPM 2.0 and Secure Boot, so older machines may need replacing.' },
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
            {
                heading: 'Core counting example',
                paragraphs: [
                    'BizTalk Server 2020 is licensed on physical cores with a minimum of four core licences per processor. A server with one 4-core processor needs four core licences, and a server with two 6-core processors has twelve cores, so it needs twelve. A processor with only two cores still needs four. If you license virtual machines instead, the same four-licence minimum applies to each virtual machine. Because the listings are per edition rather than per core count, send us your core count and we will confirm how many units to order.',
                ],
            },
        ],
        faqs: [
            { q: 'Which BizTalk edition should I choose?', a: 'Branch for hub-and-spoke sites, Standard for moderate volume and scale, Enterprise for high volume, reliability and availability.' },
            { q: 'Is BizTalk Server 2020 a perpetual licence?', a: 'The listings in this category are perpetual licences. Each product page states the licence term.' },
            { q: 'How is BizTalk Server 2020 licensed?', a: 'Per processor core. You license the physical cores on the server, with a minimum of four core licences per physical processor.' },
            { q: 'Can you help me size the licences?', a: 'Yes. Use the quote form on this page with your server and core counts.' },
            { q: 'Is there a minimum number of cores to license?', a: 'Yes. Microsoft requires at least four core licences for each physical processor, or for each virtual machine when you license virtual cores.' },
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
            {
                heading: 'What Project Server needs to run',
                paragraphs: [
                    'Project Server 2019 runs on SharePoint Server, with SQL Server for its databases, so those need to be in place and licensed in addition to the Project Server licence and CALs. If you are building a new environment, plan the server licences, the CALs and the Project Professional licences together so that every user has the right access. Send us the number of project managers and team members, and the version of SharePoint Server and SQL Server you already run, and we will confirm the licences before you order.',
                ],
            },
        ],
        faqs: [
            { q: 'Do team members need a CAL?', a: 'Yes. Anyone who accesses Project Server, even only to update task progress, needs a CAL.' },
            { q: 'Do project managers need Project Professional?', a: 'Project managers who author and edit projects with the desktop app need a Project Professional licence in addition to Project Server access.' },
            { q: 'Do I need SharePoint and SQL Server as well?', a: 'Project Server runs on SharePoint Server and uses SQL Server for its data, and both are licensed separately. Check the infrastructure with us before you order.' },
        ],
    },

    'windows-server-esu': {
        sections: [
            {
                heading: 'What Windows Server ESU covers',
                paragraphs: [
                    'Extended Security Updates (ESU) for Windows Server give you critical and important security updates after a Windows Server version reaches the end of its normal support. This category lists ESU for Windows Server Standard and Datacenter, sold in core packs. ESU is security-only: it adds no new features and no standard technical support, so use it to keep a server protected while you plan a move to a supported version.',
                ],
            },
            {
                heading: 'Standard or Datacenter',
                paragraphs: [
                    'Choose the ESU that matches the edition you run. Windows Server Standard and Windows Server Datacenter each have their own ESU listings, and the price differs between them, just as the base licences do. If you are not sure which edition a server runs, check it before ordering, because ESU for the wrong edition will not cover the server.',
                ],
            },
            {
                heading: 'Count the cores',
                paragraphs: [
                    'Like the underlying server licence, ESU is based on cores. The listings here are sold as 2-core and 8-core packs for each coverage year, so count the physical cores on each server and buy enough packs to cover all of them. ESU follows the cores you license for the server, so match the number of packs to the cores covered by your Windows Server licences.',
                ],
            },
            {
                heading: 'Coverage years and planning',
                paragraphs: [
                    'Each listing states the Windows Server version and the coverage year it applies to. Check both before you order, and note that cover for a year runs for that year only, so you need to buy again for the next one if you still need it. Use the time ESU buys you to move workloads to a supported version of Windows Server or to a hosted platform, rather than relying on ESU for the long term.',
                ],
            },
        ],
        faqs: [
            { q: 'Does ESU add new features?', a: 'No. ESU delivers security updates only. It adds no new features and no standard technical support.' },
            { q: 'Is Windows Server ESU priced per server or per core?', a: 'Per core. The listings are sold in core packs, and each coverage year is a separate product.' },
            { q: 'Do I need ESU for every server?', a: 'You need it for every server that still runs the older Windows Server version and that you want to keep receiving security updates.' },
            { q: 'Can you confirm the number of packs I need?', a: 'Yes. Send us your server, processor and core counts through the quote form and we will confirm the products and quantities.' },
        ],
    },

    'skype-for-business-server': {
        sections: [
            {
                heading: 'How Skype for Business Server is licensed',
                paragraphs: [
                    'Skype for Business Server 2019 uses the server plus CAL model. The server itself needs a licence, and every user or device that uses the server needs a Client Access Licence (CAL). The listings in this category are the CALs: the Standard CAL, the Enterprise CAL and the Plus CAL, each in a User and a Device version.',
                ],
            },
            {
                heading: 'Standard, Enterprise and Plus CALs',
                paragraphs: [
                    'The three CAL levels add capabilities on top of each other. The Standard CAL covers the core features such as instant messaging and presence. The Enterprise CAL adds further features for users who need them, and the Plus CAL adds voice features such as Enterprise Voice. You only need the higher levels for the users or devices that use those features, and the higher CALs are bought in addition to the Standard CAL, not instead of it.',
                ],
            },
            {
                heading: 'User or Device CALs',
                paragraphs: [
                    'Choose User CALs when each person uses several devices to reach the server, and Device CALs when several people share one device, such as a reception phone or a meeting-room system. You can mix the two types in one deployment. Count users or devices carefully and buy for the version of the server you run, since CALs must match the server version or be newer.',
                ],
            },
            {
                heading: 'Before you buy',
                paragraphs: [
                    'Confirm the version and support status of your server first, and check what you plan to do about it over the longer term. If you are planning to replace the platform, a conversation with us about timing can save you from buying licences you will only use for a short time. Send us your user and device counts and the features you need, and we will confirm the CALs to order.',
                ],
            },
        ],
        faqs: [
            { q: 'Do CALs include the server software?', a: 'No. A CAL gives access rights only. You also need a licensed Skype for Business Server.' },
            { q: 'Do I need a Standard CAL if I buy an Enterprise CAL?', a: 'Yes. The Enterprise and Plus CALs are bought in addition to the Standard CAL.' },
            { q: 'Should I buy User or Device CALs?', a: 'Buy User CALs when people use several devices, and Device CALs when many people share a device.' },
            { q: 'Can you help me choose the CALs?', a: 'Yes. Send us your user numbers and the features you need through the quote form.' },
        ],
    },

    'project-visio-visual-studio': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category lists desktop and developer products from Microsoft: Project Standard and Project Professional 2024 for planning, Visio LTSC Standard and Professional 2024 for diagrams, and Visual Studio Professional 2026 for software development. They are licences for the person or device that uses the software, not server products.',
                ],
            },
            {
                heading: 'Project: Standard or Professional',
                paragraphs: [
                    'Project Standard and Project Professional both let you plan, schedule and track projects on a desktop. Professional adds team planning and collaboration features, including the ability to connect to Project Server or Project Online for shared plans. If one person plans alone, Standard is usually enough. If several people need to share and manage plans together, Professional is the safer choice.',
                ],
            },
            {
                heading: 'Visio: Standard or Professional',
                paragraphs: [
                    'Visio Standard creates flowcharts, org charts and basic diagrams. Visio Professional adds more templates and shapes, data-linked diagrams and the extra features needed for technical and process diagrams. Choose Professional if you need those, and Standard if your needs are simple.',
                ],
            },
            {
                heading: 'Per device and per user',
                paragraphs: [
                    'Project and Visio LTSC licences are assigned to a device, so count each PC that will run them. Visual Studio Professional is licensed per user, so each developer who uses it needs a licence. Each listing is a perpetual licence, so you pay once for the version you choose and it does not renew. Send us your counts and requirements and we will confirm the right products before you order.',
                ],
            },
        ],
        faqs: [
            { q: 'Are these perpetual licences?', a: 'Yes. The listings in this category are perpetual licences for the version named in the product title.' },
            { q: 'Is Visual Studio licensed per user?', a: 'Yes. Each developer who uses Visual Studio Professional needs a licence.' },
            { q: 'Can I run Project Professional on more than one PC?', a: 'Each device needs its own licence, so count the PCs that will run it.' },
            { q: 'Which Visio edition should I buy?', a: 'Choose Standard for simple diagrams and Professional if you need the extra templates and data-linked diagrams.' },
        ],
    },

    'backup-and-recovery': {
        sections: [
            {
                heading: 'What this category covers',
                paragraphs: [
                    'These are backup and recovery services for organisations that cannot afford to lose data. They include backup for servers and workloads, backup for public cloud and Microsoft 365, disaster recovery, email archiving and file-sharing and sync products. Each is sold on a quote basis, because the right size and price depend on how much data you protect and where it lives.',
                ],
            },
            {
                heading: 'Work out what you need to protect',
                paragraphs: [
                    'Start by listing what must be recoverable: physical and virtual servers, desktops and laptops, databases, cloud workloads and Microsoft 365 mailboxes and files. Note how much data each holds and how fast it grows, because cost usually follows the amount of data or the number of protected workloads. A short inventory makes quoting quick and accurate.',
                ],
            },
            {
                heading: 'Backup is not disaster recovery',
                paragraphs: [
                    'Backup keeps copies of your data so that you can restore it after deletion, corruption or ransomware. Disaster recovery goes further and lets you bring whole systems back up, often in another location, within a recovery time you choose. If a few hours of downtime is acceptable, backup may be enough. If your business stops when a system is down, ask about disaster recovery as well.',
                ],
            },
            {
                heading: 'Targets to agree before buying',
                paragraphs: [
                    'Two numbers shape the design. The recovery point objective is how much recent data you can afford to lose, and the recovery time objective is how long you can afford to be offline. Tell us both, together with any retention period that your industry or customers require, and we will quote a solution that meets them. Test restores regularly, because a backup you have never restored is a backup you cannot trust.',
                ],
            },
        ],
        faqs: [
            { q: 'How is backup priced?', a: 'Pricing depends on what you protect, such as the number of workloads, devices or mailboxes and the amount of data. Send us your inventory through the quote form for a quotation.' },
            { q: 'Do you back up Microsoft 365?', a: 'Yes. There is a Microsoft 365 backup listing in this category. Tell us your mailbox and storage numbers for a quote.' },
            { q: 'What is the difference between backup and disaster recovery?', a: 'Backup restores data. Disaster recovery restores running systems, often at another site, within a recovery time you choose.' },
            { q: 'Can I protect cloud servers too?', a: 'Yes. Public cloud backup is listed here. Tell us which cloud and how many workloads you run.' },
        ],
    },

    'cybersecurity-services': {
        sections: [
            {
                heading: 'What this category covers',
                paragraphs: [
                    'This category lists security services for businesses that want protection without building a security team: endpoint security for laptops, desktops and servers, security for SaaS applications such as Microsoft 365, and security awareness training for staff. All three are quote-based, because the price depends on how many users and devices you protect.',
                ],
            },
            {
                heading: 'Endpoint security',
                paragraphs: [
                    'Endpoint security protects the devices your staff use against malware, ransomware and other attacks. Count the laptops, desktops and servers you want to cover, and tell us whether you need protection only or also detection and response, where a team watches for threats and helps you act on them. Ask about operating-system coverage if you run a mix of Windows, macOS and Linux.',
                ],
            },
            {
                heading: 'SaaS security',
                paragraphs: [
                    'Email and collaboration tools are a common way in for attackers. SaaS security watches the cloud applications your staff use, such as Microsoft 365, for phishing, malicious links and risky sharing. Give us your user numbers and the applications you want covered, and we will quote the matching service.',
                ],
            },
            {
                heading: 'Security awareness training',
                paragraphs: [
                    'Many attacks succeed because someone clicks a link or opens a file. Security awareness training teaches staff to spot phishing and unsafe behaviour, and usually includes simulated phishing tests so that you can see progress over time. It is usually priced per user, so send us your head count. Technology and training work best together, so most organisations buy both.',
                ],
            },
        ],
        faqs: [
            { q: 'How are these services priced?', a: 'By the number of users or devices covered, and by the level of service. Use the quote form to tell us your numbers.' },
            { q: 'Do I need endpoint security if I already have antivirus?', a: 'Endpoint security usually goes further than basic antivirus by adding detection and response. Tell us what you have today and we can advise.' },
            { q: 'Can training be run for all staff at once?', a: 'Yes. Training is normally bought for all of your users. Send us your head count for a quote.' },
            { q: 'Do these cover Microsoft 365?', a: 'SaaS security is designed for applications such as Microsoft 365. Tell us what you use and we will confirm coverage.' },
        ],
    },

    'it-operations-services': {
        sections: [
            {
                heading: 'What this category covers',
                paragraphs: [
                    'This category lists tools used by IT service providers and internal IT teams to run their operations: Remote Monitoring and Management (RMM) to watch and manage devices, and Professional Services Automation (PSA) to run tickets, projects and billing. Both are quote-based, because pricing depends on how many devices or technicians you manage.',
                ],
            },
            {
                heading: 'Remote Monitoring and Management',
                paragraphs: [
                    'RMM software installs a small agent on each managed computer and server, so that your team can monitor health, deploy patches, run scripts and fix problems remotely. It is typically priced by the number of managed devices, so count the endpoints and servers you look after, and tell us which operating systems they run. RMM is most valuable when you manage many devices with a small team.',
                ],
            },
            {
                heading: 'Professional Services Automation',
                paragraphs: [
                    'PSA software handles the business side of IT services: tickets, time tracking, projects, contracts and invoicing. It is usually priced by the number of technicians or users who work in it. If you run a managed services business or a busy internal service desk, a PSA brings the work into one place and makes billing and reporting easier.',
                ],
            },
            {
                heading: 'Getting the most from the tools',
                paragraphs: [
                    'RMM and PSA are strongest when they are connected, so that an alert from a device creates a ticket and the technician\'s time goes straight onto the invoice. Tell us what you use today and how many devices and technicians you have, and we will quote the right products and explain how they fit together.',
                ],
            },
        ],
        faqs: [
            { q: 'What is the difference between RMM and PSA?', a: 'RMM manages and monitors devices. PSA manages tickets, projects, time and billing.' },
            { q: 'How is RMM priced?', a: 'Usually by the number of managed devices. Send us your counts for a quote.' },
            { q: 'How is PSA priced?', a: 'Usually by the number of technicians or users. Send us your numbers for a quote.' },
            { q: 'Can I buy only one of them?', a: 'Yes. They can be bought separately, but they work well together.' },
        ],
    },

    'ai-workstations': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category lists AI workstations for teams that train, fine-tune or run AI models locally instead of sending data to the cloud. The AI PC M5 Series in this category is built around an AMD Ryzen AI Max+ 395 processor with 128 GB of memory and a 1 TB SSD, and it is sold per unit. Ask us about other configurations if you need different specifications.',
                ],
            },
            {
                heading: 'Why memory matters',
                paragraphs: [
                    'Local AI work is often limited by memory. Large language models and image models need to fit in memory to run well, so a machine with plenty of memory that the processor and its graphics can share can run larger models than a typical office PC. Work out the size of the models you want to run, and tell us, so that we can confirm that the configuration fits.',
                ],
            },
            {
                heading: 'Who local AI suits',
                paragraphs: [
                    'Running models on your own hardware keeps sensitive data inside your premises, avoids per-use cloud charges and works without an internet connection. It suits developers, analysts, designers and research teams who use AI daily with confidential information. It is less suitable for training very large models from scratch, which needs data-centre scale hardware.',
                ],
            },
            {
                heading: 'Buying for a team',
                paragraphs: [
                    'Decide how many people will use AI workstations at the same time, and whether you want one shared machine or one per person. Check your software too, because tools differ in how well they use the processor and memory. Tell us your use case and quantity through the quote form, and we will confirm the configuration, availability and delivery for you.',
                ],
            },
        ],
        faqs: [
            { q: 'Is the price per unit?', a: 'Yes. The AI PC is sold per unit, so quote the number of machines you need.' },
            { q: 'Can I run large language models on it?', a: 'The large shared memory makes it suitable for running many models locally. Tell us which models you plan to use so that we can confirm.' },
            { q: 'Can I get a different configuration?', a: 'Contact us with your requirements and we will check what is available.' },
            { q: 'Does it include software licences?', a: 'Please ask us. Tell us which operating system and software you need and we will quote it together.' },
        ],
    },

    'adobe-acrobat-sign': {
        sections: [
            {
                heading: 'Two ways to buy Acrobat Sign',
                paragraphs: [
                    'Acrobat Sign is Adobe\'s e-signature service. It is sold in two ways. User-based listings are licensed per named user or per user, and are best when a known group of people send documents for signature. Transaction-based listings are licensed per transaction, where one transaction is one document sent for signature, and they suit businesses that send many agreements to customers or partners but have few senders.',
                ],
            },
            {
                heading: 'Small business, business and enterprise',
                paragraphs: [
                    'Acrobat Sign for small business is the simplest option for small teams. Acrobat Sign Solutions for business adds more features and integrations for departments and growing companies. Acrobat Sign Solutions for enterprise is aimed at larger organisations that need stronger administration and compliance controls. Choose by the size of your team and the features you need, and ask us if you want the plans compared.',
                ],
            },
            {
                heading: 'Transaction tiers and starter offers',
                paragraphs: [
                    'Transaction listings are priced in tiers by volume, from 1 to 999 transactions up to much larger bands, so work out how many documents you expect to send in a year and choose that tier. Some listings are starter offers for new Acrobat Sign customers only, such as a 1,500-transaction bundle, and some are for education customers. The conditions of each offer are shown on its product page.',
                ],
            },
            {
                heading: 'Quotes, terms and delivery',
                paragraphs: [
                    'Adobe products on NeuroStore are quote-based, so there is no price on the page. Send us your quantity and programme through the quote form and we reply with pricing. Licences run for the term shown on the listing, usually 12 months, and are delivered electronically by Adobe after your order is confirmed. Taxes are extra.',
                ],
            },
        ],
        faqs: [
            { q: 'What is a transaction in Acrobat Sign?', a: 'One transaction is one document or set of documents sent out for signature. Each listing shows how many transactions it includes.' },
            { q: 'Should I choose per-user or per-transaction?', a: 'Choose per-user when a known group of people send documents, and per-transaction when you send a large number of agreements from a few senders.' },
            { q: 'Who can buy the new customer offers?', a: 'Only new Acrobat Sign customers. We check this before we quote.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },

    'adobe-acrobat-pdf': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category covers the Acrobat family: Acrobat Standard for creating, editing and signing PDFs, Acrobat Pro for advanced editing, comparison and protection, Acrobat Studio, the AI Assistant for Acrobat that answers questions about your documents, Acrobat 2024 desktop licences, and Acrobat Services API for developers who build PDF features into their own software.',
                ],
            },
            {
                heading: 'Standard, Pro or Studio',
                paragraphs: [
                    'Acrobat Standard covers everyday PDF work on Windows. Acrobat Pro adds more advanced editing, document comparison, redaction and protection tools, and works on both Windows and Mac. Acrobat Studio brings Acrobat together with more creative and AI features. Most business users choose Pro. Choose Standard if your team only needs the basics, and ask us if you want a feature compared before you buy.',
                ],
            },
            {
                heading: 'Services API and AI Assistant',
                paragraphs: [
                    'Acrobat Services API is a subscription for developers who generate, extract, combine or protect PDFs from code. Listings are sold by transaction volume, in bands such as 25,000, 75,000, 250,000, 500,000 and 750,000 transactions, so estimate your yearly volume first. The AI Assistant for Acrobat is a separate add-on that lets users ask questions about their PDFs, and it is sold per user.',
                ],
            },
            {
                heading: 'How Adobe programmes and levels work',
                paragraphs: [
                    'Adobe products on NeuroStore are sold through Adobe\'s volume licensing programmes. Commercial and Education listings are for businesses and for qualifying education customers, and NCA listings are for new Adobe customers only, who are verified by company name and email domain before we quote. Within a programme, a pricing level is a quantity band: Level 1 is 1 to 9 licences, Level 2 is 10 to 49, Level 3 is 50 to 99 and Level 4 is 100 or more. Pick the band that matches the number of licences you are buying, and we confirm it when we quote.',
                ],
            },
            {
                heading: 'Teams or enterprise',
                paragraphs: [
                    'Many Adobe products have a \'for teams\' listing and a \'for enterprise\' listing. The teams version is aimed at small and mid-sized teams, and the enterprise version at larger organisations that want enterprise-level administration. The software is similar, so choose by the size of your organisation and the administration you need, and ask us if you are not sure which one Adobe expects you to use.',
                ],
            },
        ],
        faqs: [
            { q: 'Which Acrobat should my team buy?', a: 'Most teams buy Acrobat Pro for its editing, comparison and protection tools. Choose Standard if people only need the basics.' },
            { q: 'How is Acrobat Services API sold?', a: 'As a subscription in transaction-volume bands. Pick the band that matches the volume you expect.' },
            { q: 'Is the AI Assistant included in Acrobat?', a: 'It is sold separately as an add-on listing in this category.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },

    'adobe-creative-cloud': {
        sections: [
            {
                heading: 'All Apps or single apps',
                paragraphs: [
                    'Creative Cloud All Apps gives each licensed person access to Adobe\'s whole creative suite, including Photoshop, Illustrator, InDesign, Premiere and After Effects. Single-app listings, such as Photoshop or Illustrator on their own, cost less and suit people who only use one tool. If your team uses three or more apps, All Apps usually works out better, and it also covers future updates to every app.',
                ],
            },
            {
                heading: 'Creative Cloud Pro and Pro Plus',
                paragraphs: [
                    'Creative Cloud Pro and Pro Plus are newer Creative Cloud plans that combine the creative apps with Adobe\'s generative AI features, and they are available in teams and enterprise forms. Compare the apps and the generative credits each plan includes before you choose, and ask us if you want the plans compared side by side.',
                ],
            },
            {
                heading: 'Teams or enterprise',
                paragraphs: [
                    'Many Adobe products have a \'for teams\' listing and a \'for enterprise\' listing. The teams version is aimed at small and mid-sized teams, and the enterprise version at larger organisations that want enterprise-level administration. The software is similar, so choose by the size of your organisation and the administration you need, and ask us if you are not sure which one Adobe expects you to use.',
                ],
            },
            {
                heading: 'Editions and order limits',
                paragraphs: [
                    'Some listings carry an edition number, such as Edition 3 or Edition 4, which identifies the version of the Adobe offer. If you are renewing, match the edition on your previous order, and ask us if you are not sure. Creative Cloud Standard All Apps for teams has an order limit of a minimum of 2 and a maximum of 9 units per product per order.',
                ],
            },
            {
                heading: 'How Adobe programmes and levels work',
                paragraphs: [
                    'Adobe products on NeuroStore are sold through Adobe\'s volume licensing programmes. Commercial and Education listings are for businesses and for qualifying education customers, and NCA listings are for new Adobe customers only, who are verified by company name and email domain before we quote. Within a programme, a pricing level is a quantity band: Level 1 is 1 to 9 licences, Level 2 is 10 to 49, Level 3 is 50 to 99 and Level 4 is 100 or more. Pick the band that matches the number of licences you are buying, and we confirm it when we quote.',
                ],
            },
        ],
        faqs: [
            { q: 'What is the difference between All Apps and a single app?', a: 'All Apps includes the full creative suite for each person. A single-app listing includes only one application.' },
            { q: 'Is Creative Cloud licensed per named user?', a: 'Most listings are per named user. Some listings are per workstation, and the licensing unit is shown on each product page.' },
            { q: 'What does Edition 4 mean?', a: 'It identifies the version of the Adobe offer. Match the edition on your previous order when you renew, or ask us.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },

    'adobe-web-and-servers': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category covers Adobe\'s web and server products: ColdFusion for building and hosting web applications, InDesign Server for automating page layout on a server, and Dreamweaver for designing and coding websites. They are sold as annual subscriptions through Adobe\'s volume programmes.',
                ],
            },
            {
                heading: 'ColdFusion Standard or Enterprise',
                paragraphs: [
                    'ColdFusion Standard suits small deployments and single-server setups, while ColdFusion Enterprise adds features for larger, multi-server and high-availability deployments, such as clustering and enhanced administration. ColdFusion listings are licensed on a technical basis rather than per person, so each product page shows what is counted, such as cores or instances. Read the licensing unit on the page you choose, and tell us about your server before ordering.',
                ],
            },
            {
                heading: 'InDesign Server',
                paragraphs: [
                    'InDesign Server runs InDesign\'s layout engine on a server without a desktop interface, and is used to automate catalogues, reports and other documents. It is licensed per server, so count the servers that will run it. Plan it together with the development work that calls it, and ask us if you want the configuration checked.',
                ],
            },
            {
                heading: 'Dreamweaver',
                paragraphs: [
                    'Dreamweaver is licensed per user, in teams and enterprise forms. The teams listings also include versions that come with Adobe Stock standard assets for designers who need stock images. Choose by team size and administration needs.',
                ],
            },
            {
                heading: 'How Adobe programmes and levels work',
                paragraphs: [
                    'Adobe products on NeuroStore are sold through Adobe\'s volume licensing programmes. Commercial and Education listings are for businesses and for qualifying education customers, and NCA listings are for new Adobe customers only, who are verified by company name and email domain before we quote. Within a programme, a pricing level is a quantity band: Level 1 is 1 to 9 licences, Level 2 is 10 to 49, Level 3 is 50 to 99 and Level 4 is 100 or more. Pick the band that matches the number of licences you are buying, and we confirm it when we quote.',
                ],
            },
        ],
        faqs: [
            { q: 'How is ColdFusion licensed?', a: 'By what the listing counts, such as cores or instances, as shown on each product page. Check the licensing unit before you order.' },
            { q: 'Is InDesign Server per user or per server?', a: 'Per server. Count each server that runs it.' },
            { q: 'Do these include Adobe Stock?', a: 'Only the Dreamweaver listings that say so. Others do not.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },

    'adobe-elearning-technical': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category covers Adobe\'s tools for training and technical documentation: Captivate for building interactive e-learning, FrameMaker for structured technical documents, RoboHelp for help systems and knowledge bases, FrameMaker Publishing Server and RoboHelp Server for publishing online, and Technical Suite, which bundles the technical authoring tools together.',
                ],
            },
            {
                heading: 'Captivate',
                paragraphs: [
                    'Captivate creates e-learning content such as software simulations, quizzes and responsive courses that run on desktops and mobile devices. It is a good fit for training and learning teams. Each listing is licensed per user, in teams and enterprise forms, with annual terms.',
                ],
            },
            {
                heading: 'FrameMaker, RoboHelp and Technical Suite',
                paragraphs: [
                    'FrameMaker is built for long, structured documents such as manuals and standards. RoboHelp Office creates help systems and knowledge bases from the same content. Technical Suite brings the main technical authoring tools together in one licence, which works out better than buying each separately if your writers use several of them. Choose by the formats you publish.',
                ],
            },
            {
                heading: 'Server products',
                paragraphs: [
                    'FrameMaker Publishing Server and RoboHelp Server publish content to the web and manage it centrally. They are server products, so tell us how many servers you plan to run and how the content will be reached. We can confirm the licensing before you order.',
                ],
            },
            {
                heading: 'How Adobe programmes and levels work',
                paragraphs: [
                    'Adobe products on NeuroStore are sold through Adobe\'s volume licensing programmes. Commercial and Education listings are for businesses and for qualifying education customers, and NCA listings are for new Adobe customers only, who are verified by company name and email domain before we quote. Within a programme, a pricing level is a quantity band: Level 1 is 1 to 9 licences, Level 2 is 10 to 49, Level 3 is 50 to 99 and Level 4 is 100 or more. Pick the band that matches the number of licences you are buying, and we confirm it when we quote.',
                ],
            },
        ],
        faqs: [
            { q: 'Is Technical Suite cheaper than buying each tool?', a: 'It is designed for teams that use several of the tools, so ask us for a comparison with your tools.' },
            { q: 'Which tool should I use for e-learning?', a: 'Captivate is the Adobe tool for building interactive e-learning content.' },
            { q: 'Can I publish help content online?', a: 'Yes. RoboHelp and the server products are designed for that. Tell us your setup for a recommendation.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },

    'adobe-video-audio': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category covers Adobe\'s video, audio and animation tools: Premiere for editing video, After Effects for motion graphics and visual effects, Audition for recording and cleaning audio, Animate for animation and interactive content, and Premiere Elements for simpler editing. Each is available as a single-app subscription, and they are also part of Creative Cloud All Apps.',
                ],
            },
            {
                heading: 'Single app or All Apps',
                paragraphs: [
                    'If your editors need only Premiere or After Effects, a single-app listing is the simplest purchase. If they also use Photoshop, Illustrator or other tools, Creative Cloud All Apps, listed in our Creative Cloud category, usually costs less than buying several single apps. Count the apps each person really uses before you choose.',
                ],
            },
            {
                heading: 'Teams or enterprise',
                paragraphs: [
                    'Many Adobe products have a \'for teams\' listing and a \'for enterprise\' listing. The teams version is aimed at small and mid-sized teams, and the enterprise version at larger organisations that want enterprise-level administration. The software is similar, so choose by the size of your organisation and the administration you need, and ask us if you are not sure which one Adobe expects you to use.',
                ],
            },
            {
                heading: 'Edition numbers and Adobe Stock',
                paragraphs: [
                    'Some single-app listings carry an edition number such as Edition 4, which identifies the Adobe offer version, so match it to your previous order when renewing. Listings that say \'with Adobe Stock standard assets\' include a stock allowance for designers who use stock footage and images. Choose those only if you need the stock assets.',
                ],
            },
            {
                heading: 'How Adobe programmes and levels work',
                paragraphs: [
                    'Adobe products on NeuroStore are sold through Adobe\'s volume licensing programmes. Commercial and Education listings are for businesses and for qualifying education customers, and NCA listings are for new Adobe customers only, who are verified by company name and email domain before we quote. Within a programme, a pricing level is a quantity band: Level 1 is 1 to 9 licences, Level 2 is 10 to 49, Level 3 is 50 to 99 and Level 4 is 100 or more. Pick the band that matches the number of licences you are buying, and we confirm it when we quote.',
                ],
            },
        ],
        faqs: [
            { q: 'Do I need a powerful computer for these apps?', a: 'Video and effects work is demanding, so check Adobe\'s system requirements for each app before buying.' },
            { q: 'Can one licence be used on two computers?', a: 'Adobe licences are per named user, who can usually sign in on more than one computer. The terms are set by Adobe, so ask us if you need to confirm.' },
            { q: 'Which should I choose, Premiere or Premiere Elements?', a: 'Premiere is the professional editor. Premiere Elements is a simpler editor for basic projects.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },

    'adobe-photo-imaging': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category covers Adobe\'s photo tools: Photoshop for image editing and compositing, Lightroom for organising and adjusting photographs in the cloud, Lightroom with Classic for desktop-based photo workflows, and Photoshop Elements for simpler editing. They are sold as annual subscriptions, with Photoshop Elements and its video-editing bundle available for lighter use.',
                ],
            },
            {
                heading: 'Photoshop or Lightroom',
                paragraphs: [
                    'Photoshop is the tool for detailed retouching, design and compositing. Lightroom is built for managing and adjusting large numbers of photographs quickly, which makes it popular with photographers and marketing teams. Many professionals use both, and both are included in Creative Cloud All Apps, so compare the cost of the two single apps against All Apps if your team uses other tools too.',
                ],
            },
            {
                heading: 'Lightroom and Lightroom Classic',
                paragraphs: [
                    'Lightroom stores photographs in the cloud so that you can edit on any device. Lightroom Classic keeps your catalogue on your own computer, which some teams prefer for large local libraries. Listings that say Lightroom with Classic include both, so choose by how your team stores and shares its photographs.',
                ],
            },
            {
                heading: 'Teams or enterprise',
                paragraphs: [
                    'Many Adobe products have a \'for teams\' listing and a \'for enterprise\' listing. The teams version is aimed at small and mid-sized teams, and the enterprise version at larger organisations that want enterprise-level administration. The software is similar, so choose by the size of your organisation and the administration you need, and ask us if you are not sure which one Adobe expects you to use.',
                ],
            },
            {
                heading: 'How Adobe programmes and levels work',
                paragraphs: [
                    'Adobe products on NeuroStore are sold through Adobe\'s volume licensing programmes. Commercial and Education listings are for businesses and for qualifying education customers, and NCA listings are for new Adobe customers only, who are verified by company name and email domain before we quote. Within a programme, a pricing level is a quantity band: Level 1 is 1 to 9 licences, Level 2 is 10 to 49, Level 3 is 50 to 99 and Level 4 is 100 or more. Pick the band that matches the number of licences you are buying, and we confirm it when we quote.',
                ],
            },
        ],
        faqs: [
            { q: 'Is Photoshop included in Lightroom?', a: 'No. They are separate applications, and both are included in Creative Cloud All Apps.' },
            { q: 'What is Photoshop Elements for?', a: 'It is a simpler editor for basic photo and video projects, and it is sold to organisations in the enterprise listings.' },
            { q: 'Do I need Adobe Stock with these?', a: 'Only if you want stock images. Some teams listings include Adobe Stock standard assets, and others do not.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },

    'adobe-design-layout': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category covers Adobe\'s design and layout tools: Illustrator for vector graphics and logos, InDesign for print and digital layout, InCopy for writers and editors who work on InDesign layouts, Adobe Express for quick everyday designs, Adobe XD, Dimension for 3D mock-ups, Fresco for drawing and painting, and the Substance 3D collection for 3D design.',
                ],
            },
            {
                heading: 'Illustrator, InDesign and InCopy',
                paragraphs: [
                    'Illustrator creates logos, icons and illustrations that stay sharp at any size. InDesign lays out brochures, magazines, reports and e-books. InCopy lets writers edit text in an InDesign layout without changing the design, so it suits publishing teams where designers and editors work side by side. A small design team often needs Illustrator and InDesign together.',
                ],
            },
            {
                heading: 'Adobe Express and the rest',
                paragraphs: [
                    'Adobe Express is a simple design tool for marketing staff who need social posts, flyers and short videos without design skills. Dimension, Fresco and the Substance 3D products serve specialist work in 3D and digital painting, so choose them only if your team has that need.',
                ],
            },
            {
                heading: 'One app or All Apps',
                paragraphs: [
                    'If your designers use three or more Adobe applications, the Creative Cloud All Apps plan in our Creative Cloud category is usually better value than separate subscriptions. For a single role, such as a layout artist who only uses InDesign, a single-app listing is the simplest choice.',
                ],
            },
            {
                heading: 'Teams or enterprise',
                paragraphs: [
                    'Many Adobe products have a \'for teams\' listing and a \'for enterprise\' listing. The teams version is aimed at small and mid-sized teams, and the enterprise version at larger organisations that want enterprise-level administration. The software is similar, so choose by the size of your organisation and the administration you need, and ask us if you are not sure which one Adobe expects you to use.',
                ],
            },
            {
                heading: 'How Adobe programmes and levels work',
                paragraphs: [
                    'Adobe products on NeuroStore are sold through Adobe\'s volume licensing programmes. Commercial and Education listings are for businesses and for qualifying education customers, and NCA listings are for new Adobe customers only, who are verified by company name and email domain before we quote. Within a programme, a pricing level is a quantity band: Level 1 is 1 to 9 licences, Level 2 is 10 to 49, Level 3 is 50 to 99 and Level 4 is 100 or more. Pick the band that matches the number of licences you are buying, and we confirm it when we quote.',
                ],
            },
        ],
        faqs: [
            { q: 'Is Adobe XD still sold?', a: 'The XD listings in this category are available as shown. Check the product page for the current offer, and ask us if you need to confirm.' },
            { q: 'What is InCopy for?', a: 'InCopy lets writers and editors work on text inside an InDesign layout without changing the design.' },
            { q: 'Should marketing staff use Express or Illustrator?', a: 'Adobe Express is simpler and suits everyday marketing designs. Illustrator is for professional vector design.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },

    'adobe-stock-and-credits': {
        sections: [
            {
                heading: 'What is in this category',
                paragraphs: [
                    'This category covers Adobe\'s content and AI credits: Adobe Stock for licensed images, video and templates, Stock credit packs, monthly generative credit plans for Firefly and Creative Cloud, and Adobe Firefly plans for teams. They are used with Adobe applications and the Adobe Firefly generative AI service.',
                ],
            },
            {
                heading: 'Adobe Stock plans',
                paragraphs: [
                    'Adobe Stock for teams is sold in Small, Large and Other plans, which differ in how many assets you can license each month. Pick the plan that matches how many images, videos or templates your team uses. Stock credit packs are an alternative for teams that use stock content occasionally, where you buy a pack of credits and spend them as you need.',
                ],
            },
            {
                heading: 'Generative credits',
                paragraphs: [
                    'Generative credits are used when you create content with Adobe\'s generative AI features, such as Firefly. Listings are sold by the number of credits you receive each month, for example 2,000, 7,000 or 50,000 monthly credits, in teams and enterprise forms. Estimate how many AI generations your team will run, and choose a plan with some margin.',
                ],
            },
            {
                heading: 'Firefly plans for teams',
                paragraphs: [
                    'Adobe Firefly plans for teams bundle a monthly credit allowance, such as 4,000, 10,000 or 50,000 credits, for people who mainly use Firefly. They suit creative and marketing teams who use generative AI heavily but do not need the full Creative Cloud suite.',
                ],
            },
            {
                heading: 'How Adobe programmes and levels work',
                paragraphs: [
                    'Adobe products on NeuroStore are sold through Adobe\'s volume licensing programmes. Commercial and Education listings are for businesses and for qualifying education customers, and NCA listings are for new Adobe customers only, who are verified by company name and email domain before we quote. Within a programme, a pricing level is a quantity band: Level 1 is 1 to 9 licences, Level 2 is 10 to 49, Level 3 is 50 to 99 and Level 4 is 100 or more. Pick the band that matches the number of licences you are buying, and we confirm it when we quote.',
                ],
            },
        ],
        faqs: [
            { q: 'What is a credit pack?', a: 'A credit pack is a set of credits that you buy once and spend on Adobe Stock content or AI generations as listed on the product page.' },
            { q: 'How many generative credits do I need?', a: 'It depends on how many images and videos your team generates. Start with a smaller plan and ask us about moving up.' },
            { q: 'Are credits included in Creative Cloud?', a: 'Some Creative Cloud plans include credits. These listings add more or are for people who do not use Creative Cloud.' },
            { q: 'How is Adobe pricing shown on NeuroStore?', a: 'Adobe products here are quote-based. Use the quote form on a product page with your quantity and programme, and we reply with pricing for your order.' },
        ],
    },
};

export const getCategoryGuide = (slug) => CATEGORY_GUIDES[slug] || null;

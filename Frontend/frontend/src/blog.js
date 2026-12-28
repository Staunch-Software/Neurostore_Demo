// Blog posts: plain data, shared by the blog pages (src/pages/Blog.jsx) and the prerender script.
// Keep statements factual and general; send prices and exact terms to the category pages and to
// Microsoft / Adobe's own published pages instead of hard-coding them here.
// Each post: slug, date, tag, title, shortTitle, description, category {slug,label}, intro,
// sections [{h, p[], list[]}], faqs [{q,a}].

export const BLOG_UPDATED = "2026-12-28";

export const BLOG_POSTS = [
    {
        slug: "windows-10-end-of-support-checklist",
        date: "2026-12-10",
        tag: "Windows",
        title: "Windows 10 End of Support: A Practical Checklist for Indian IT Teams",
        shortTitle: "Windows 10 end-of-support checklist",
        description:
            "Windows 10 reached end of support on 14 October 2025. Use this checklist to count devices, decide between upgrading and ESU, and plan the move to Windows 11.",
        category: { slug: "windows-10-esu", label: "Windows 10 ESU licences" },
        intro:
            "Windows 10 reached end of support on 14 October 2025. PCs that still run it no longer receive regular security fixes, which makes them an easy target for attackers. If your office still has Windows 10 machines, this checklist walks you through what to do with each one, in order.",
        sections: [
            {
                h: "What end of support actually means",
                p: [
                    "Your Windows 10 PCs do not stop working. What stops is the flow of free security updates. Every new weakness that is found after that date stays open on those machines unless you buy Extended Security Updates (ESU) or move to a supported system.",
                    "For a business this matters more than for a home user. A single unpatched laptop connected to your network, file server or email can become the way in for ransomware, and cyber insurers and customers increasingly ask whether your systems are supported.",
                ],
            },
            {
                h: "Step 1: Build a complete device list",
                list: [
                    "List every Windows 10 PC and laptop, including spare machines, shared reception PCs and computers that run only one old application.",
                    "Record the Windows version. A device should be on version 22H2 to be eligible for ESU.",
                    "Record the age, processor and memory of each device, because this decides whether it can run Windows 11.",
                    "Note who uses each device and what business application depends on it.",
                ],
            },
            {
                h: "Step 2: Decide what happens to each device",
                list: [
                    "Hardware that meets the Windows 11 requirements: upgrade it. This is the best long-term fix and it costs the least.",
                    "Hardware that cannot run Windows 11 but must stay in use for now: buy ESU as a bridge while you plan a replacement.",
                    "Machines that are old, slow or no longer needed: retire them, and wipe the drives securely before disposal.",
                    "Machines that run an application which does not work on Windows 11: keep them on ESU, and put them on a separate, restricted network segment.",
                ],
            },
            {
                h: "Step 3: Work out the budget",
                p: [
                    "ESU is bought per device and per year, for up to three years, and the price rises each year. That makes it sensible for a small number of machines, but expensive to run for a whole fleet for three years.",
                    "A simple test: compare the three-year ESU cost of a device with the cost of replacing it. If the replacement costs about the same, replacing it is usually the better decision, because you also get better performance and a longer support period.",
                    "Prices on our site are shown before 18% GST. If you have more than a handful of devices, ask for a bulk quote so we can price all the years together.",
                ],
            },
            {
                h: "Step 4: Protect the machines that stay behind",
                list: [
                    "Apply every ESU update promptly once you have bought it.",
                    "Keep antivirus or endpoint protection up to date, and remove administrator rights from daily users.",
                    "Block risky activity such as opening email attachments from unknown senders on these machines.",
                    "Back up their data regularly, and test that you can restore it.",
                ],
            },
        ],
        faqs: [
            {
                q: "Do Windows 10 PCs stop working after end of support?",
                a: "No. They keep working, but they stop receiving regular security updates unless ESU is purchased. That raises the risk of malware and data loss.",
            },
            {
                q: "Is ESU a permanent solution?",
                a: "No. ESU is available for a limited period, up to three years, and is meant to give you time to upgrade or replace devices.",
            },
            {
                q: "Can I buy ESU for only some of my PCs?",
                a: "Yes. ESU is licensed per device, so you buy it only for the machines you need to keep running on Windows 10.",
            },
            {
                q: "Where can I read more about ESU?",
                a: "See our guide to Windows 10 ESU for business in India, which explains coverage, the three-year structure and how to buy.",
            },
            {
                q: "What is the difference between end of support and end of life?",
                a: "For Windows 10 they mean the same practical thing: Microsoft stops providing regular security updates, technical support and fixes. The software still runs, but it is no longer maintained unless you buy Extended Security Updates.",
            },
            {
                q: "Which Windows 10 version is needed for ESU?",
                a: "Devices should be on Windows 10 version 22H2 to be eligible for Extended Security Updates. Update any older machines to 22H2 before you apply ESU.",
            },
            {
                q: "Is ESU licensed per user or per device?",
                a: "ESU is licensed per device. You buy it only for the Windows 10 machines you need to keep running, and the price per device rises in each of the three years.",
            },
            {
                q: "Should we replace old PCs or buy ESU?",
                a: "Compare the three-year ESU cost of a device with the cost of a replacement. If the two are close, replacing is usually better, because the new machine also gives you better performance and a longer support period.",
            },
        ],
    },
    {
        slug: "windows-11-upgrade-planning-for-business",
        date: "2026-12-11",
        tag: "Windows",
        title: "Windows 11 Upgrade Planning for Business: Requirements, Rollout and Licences",
        shortTitle: "Windows 11 upgrade planning",
        description:
            "Planning a Windows 11 rollout for your office? Learn the hardware requirements, how to test applications, how to phase the rollout and what licences you need.",
        category: { slug: "windows-desktop", label: "Windows 10 and Windows 11 licences" },
        intro:
            "Moving a whole office to Windows 11 is easier when you treat it as a small project instead of a weekend task. A short plan covering hardware, applications, rollout order and licences avoids most of the surprises.",
        sections: [
            {
                h: "Check the hardware first",
                p: [
                    "Windows 11 has stricter hardware requirements than Windows 10. In general a PC needs a 64-bit processor from a supported list, at least 4 GB of memory, at least 64 GB of storage, UEFI firmware with Secure Boot, and a TPM 2.0 security chip.",
                    "As a rough guide, many PCs bought in the last five or six years qualify, while older ones often do not. Microsoft publishes the supported processor list, and its PC Health Check tool shows whether a specific machine passes.",
                ],
            },
            {
                h: "Test your business applications",
                list: [
                    "List the applications every department depends on, such as accounting, ERP, design tools and printer or scanner software.",
                    "Ask each software vendor whether their current version supports Windows 11.",
                    "Install the applications on a pilot PC and test the daily tasks, not just whether the program opens.",
                    "Pay special attention to old in-house tools and hardware drivers, which are the most common problem.",
                ],
            },
            {
                h: "Roll out in phases",
                p: [
                    "Start with a small pilot group of five to ten users from different departments, ideally people who are comfortable reporting problems. Fix the issues they find, then widen the rollout department by department.",
                    "Keep a few spare PCs ready so a user whose machine has a problem can keep working. Schedule upgrades outside busy periods such as month-end closing.",
                ],
            },
            {
                h: "Licences and editions",
                list: [
                    "Windows 11 Pro is the usual choice for business PCs, because it adds the management and security features that Home does not have.",
                    "Computers bought with a licence pre-installed already carry the right to run that edition. New PCs bought for the upgrade need to be licensed properly.",
                    "Confirm the licence type before you buy, because rights differ between pre-installed, volume and other licence types.",
                ],
            },
            {
                h: "What to do with PCs that cannot upgrade",
                p: [
                    "Plan to replace them over time. If some must stay on Windows 10 for a while, use Extended Security Updates to keep them protected until they are replaced, and keep them away from your most sensitive systems.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is the Windows 11 upgrade free?",
                a: "Eligible Windows 10 PCs with a valid licence can usually be upgraded, but the licence must be valid and appropriate for the edition. Confirm your licence type with us before you start.",
            },
            {
                q: "How long does an upgrade take per PC?",
                a: "Often less than an hour of machine time, but allow for backups, driver checks and testing. Plan the rollout, not just the install.",
            },
            {
                q: "What if my PC fails the compatibility check?",
                a: "Do not force the upgrade on unsupported hardware. Use ESU as a bridge and plan a replacement, because unsupported installs can miss updates.",
            },
            {
                q: "Can you supply Windows licences in bulk?",
                a: "Yes. Send us the number of PCs and the edition you need and we will reply with a bulk quote.",
            },
            {
                q: "What are the main Windows 11 hardware requirements?",
                a: "In general a PC needs a supported 64-bit processor, at least 4 GB of memory, at least 64 GB of storage, UEFI firmware with Secure Boot and a TPM 2.0 chip. Check Microsoft's supported processor list for each model.",
            },
            {
                q: "How do I check whether a PC can run Windows 11?",
                a: "Run Microsoft's PC Health Check app on the machine. It reports whether the PC meets the requirements and which requirement it fails.",
            },
            {
                q: "Should I upgrade all PCs at once?",
                a: "No. Start with a small pilot group, fix the problems they find, then roll out department by department. This limits disruption and gives you a fallback.",
            },
            {
                q: "Which Windows 11 edition should a business choose?",
                a: "Windows 11 Pro is the usual choice for business, because it adds management and security features that the Home edition does not include. Confirm the edition and licence type before you buy.",
            },
        ],
    },
    {
        slug: "windows-server-2025-vs-2022-vs-2019",
        date: "2026-12-10",
        tag: "Windows Server",
        title: "Windows Server 2025 vs 2022 vs 2019: Which Version Should You Buy?",
        shortTitle: "Windows Server version comparison",
        description:
            "Compare Windows Server 2025, 2022 and 2019 for Indian businesses: support timelines, when to choose a newer version, and how licences are counted.",
        category: { slug: "windows-server", label: "Windows Server licences" },
        intro:
            "A server is a long-term purchase, so the version you choose decides how many years of security updates you get before the next migration. This post gives a simple way to compare the three versions most businesses consider today.",
        sections: [
            {
                h: "Start with the support timeline",
                p: [
                    "Every Windows Server version has a mainstream support phase, followed by an extended phase that provides security fixes only. Once extended support ends, the version no longer receives security updates unless you buy a special programme.",
                    "A newer version simply gives you more years before you must migrate again. Check the exact end dates on Microsoft's lifecycle page before you buy, because the dates differ for each version and edition.",
                ],
            },
            {
                h: "When to choose the newest version",
                list: [
                    "You are building a new server that you expect to run for five years or more.",
                    "Your application vendors confirm support for the newer release.",
                    "You want current security features, and the latest management and networking options.",
                    "You want to avoid paying for another migration soon after this one.",
                ],
            },
            {
                h: "When an older version can make sense",
                list: [
                    "A vendor application is certified only on an older release.",
                    "You are extending an existing cluster or domain and want versions to match.",
                    "You have a short-term project and know the server will be replaced soon.",
                    "In many cases a newer licence can be used to run an older version through downgrade rights. Confirm the rights for your licence type first.",
                ],
            },
            {
                h: "How the licences are counted",
                p: [
                    "Current Windows Server editions are licensed per physical core. Every processor needs at least 8 core licences, and every server needs at least 16. Extra cores are added in packs of 2 or 16.",
                    "Each person or device that connects to the server also needs a Client Access Licence (CAL), and CALs must be the same version as the server or newer. A move to a newer server version therefore usually needs matching CALs.",
                ],
            },
            {
                h: "Standard or Datacenter?",
                p: [
                    "Standard allows a small number of virtual machines per licensed server and suits most small and mid-size offices. Datacenter allows unlimited virtual machines on the licensed host and suits heavily virtualised environments.",
                    "Our Windows Server licensing guide explains the difference in more detail, with examples.",
                ],
            },
        ],
        faqs: [
            {
                q: "Can I run an older Windows Server version on a new licence?",
                a: "Microsoft generally allows downgrade rights to earlier versions. Confirm the exact rights for your licence type with us before you buy.",
            },
            {
                q: "Do I need new CALs when I move to a newer version?",
                a: "Yes. CALs must be the same version as the server or newer, so a newer server version usually needs matching CALs.",
            },
            {
                q: "Is Datacenter or Standard right for me?",
                a: "Standard suits servers with a few virtual machines. Datacenter suits highly virtualised hosts. Send us your setup and we will suggest an edition.",
            },
            {
                q: "What if my server version is already out of support?",
                a: "Plan an upgrade. Some versions have paid Extended Security Updates available. See our Windows Server ESU products or ask us for the current options.",
            },
            {
                q: "How many cores do I need to license on a Windows Server?",
                a: "Every processor must be licensed for at least 8 cores, and every server for at least 16 cores. Additional cores are licensed in packs, so count the physical cores of the host.",
            },
            {
                q: "What is the difference between mainstream and extended support?",
                a: "Mainstream support includes feature fixes and security updates. Extended support provides security updates only. After extended support ends, the version receives no security updates unless you buy a special programme.",
            },
            {
                q: "Which Windows Server version is best for a new server?",
                a: "For a server you plan to keep for several years, the newest version usually gives the longest support, provided your applications are supported on it. Check with your application vendors first.",
            },
            {
                q: "Can I upgrade a server in place to a newer version?",
                a: "In-place upgrades are possible for some version paths, but they carry risk. Many businesses prefer to build a new server and migrate, so the old one stays available as a fallback.",
            },
        ],
    },
    {
        slug: "windows-server-licensing-mistakes",
        date: "2026-12-11",
        tag: "Windows Server",
        title: "7 Common Windows Server Licensing Mistakes (and How to Avoid Them)",
        shortTitle: "Windows Server licensing mistakes",
        description:
            "Under-licensed cores, missing CALs and wrong editions are common. Learn seven Windows Server licensing mistakes Indian businesses make and how to avoid them.",
        category: { slug: "windows-server", label: "Windows Server licences" },
        intro:
            "Windows Server licensing has several moving parts: cores, editions, CALs and virtual machines. Small gaps are easy to miss and can cause compliance trouble during an audit. These are the mistakes we see most often.",
        sections: [
            {
                h: "1. Forgetting the minimum core count",
                p: [
                    "Licences are counted per physical core, but there is a minimum of 8 cores per processor and 16 cores per server. A small server with only four physical cores still needs the minimum of 16 core licences.",
                ],
            },
            {
                h: "2. Buying server licences but no CALs",
                p: [
                    "The server licence lets you run the software. Each user or device that accesses the server also needs a Client Access Licence. Without CALs the setup is not fully licensed, even if the server licence is correct.",
                ],
            },
            {
                h: "3. Using old CALs on a newer server",
                p: [
                    "CALs must be the same version as the server or newer. CALs for an older version do not cover a newer server, so a version upgrade often means buying new CALs.",
                ],
            },
            {
                h: "4. Mixing up user CALs and device CALs",
                list: [
                    "User CALs suit staff who use several devices, such as a laptop, a phone and a desktop.",
                    "Device CALs suit shared machines, such as shift-based PCs used by many people.",
                    "Choosing the wrong type can mean paying for more licences than you need.",
                ],
            },
            {
                h: "5. Ignoring virtual machines",
                p: [
                    "Standard edition allows a limited number of virtual machines per licensed host. If you run more, you need to license additional cores or move to Datacenter. Count the virtual machines on every host, including test machines.",
                ],
            },
            {
                h: "6. Not licensing every host a VM can move to",
                p: [
                    "If virtual machines can move between hosts in a cluster, every host they can run on must be licensed for them. Licensing only the host they run on today is a common gap.",
                ],
            },
            {
                h: "7. Keeping no records",
                p: [
                    "Keep the invoice, product details and licence quantities in one place. During an audit, a renewal or a hardware change, you will need to show what you own. A simple spreadsheet is enough.",
                    "If you are unsure, send us your server and user counts and we will check the quantities for you.",
                ],
            },
        ],
        faqs: [
            {
                q: "Do I need CALs for external users?",
                a: "Rules differ for users outside your organisation. Ask us about your exact case so we can confirm the licences you need.",
            },
            {
                q: "Does hardware age change the licence count?",
                a: "No, the count depends on physical cores, not the age of the server.",
            },
            {
                q: "Can you review my existing licences?",
                a: "Yes. Send us your server specifications and the number of users and devices, and we will tell you what is needed.",
            },
            {
                q: "Where can I read a full explanation?",
                a: "Our Windows Server licensing guide explains cores, CALs and editions step by step.",
            },
            {
                q: "How many virtual machines does Windows Server Standard allow?",
                a: "Standard allows a limited number of virtual machines per fully licensed host, while Datacenter allows unlimited virtual machines. If you run more virtual machines than Standard covers, you need to license additional cores or move to Datacenter.",
            },
            {
                q: "What is the difference between a user CAL and a device CAL?",
                a: "A user CAL lets one person access the server from any number of devices. A device CAL lets one device be used by any number of people. Choose by whether people or shared devices are the better thing to count.",
            },
            {
                q: "Are CALs needed for administrators who only manage the server?",
                a: "Remote administration rules are specific. Ask us about your exact setup so we can confirm which licences are needed.",
            },
            {
                q: "What happens if I am found under-licensed?",
                a: "You may need to buy the missing licences, and publishers can require back-payment. It is far cheaper and simpler to count cores, users and virtual machines correctly before you buy.",
            },
        ],
    },
    {
        slug: "exchange-server-2016-2019-end-of-support",
        date: "2026-12-11",
        tag: "Exchange Server",
        title: "Exchange Server 2016 and 2019 End of Support: What Businesses Should Do",
        shortTitle: "Exchange Server end of support",
        description:
            "Exchange Server 2016 and 2019 reached end of support on 14 October 2025. Learn the risks and your options: upgrade, Subscription Edition or move to the cloud.",
        category: { slug: "exchange-server", label: "Exchange Server licences" },
        intro:
            "If your company runs its own mail server, the end of support for Exchange Server 2016 and 2019 on 14 October 2025 matters. Email servers face the internet all day, which makes unpatched ones a favourite target.",
        sections: [
            {
                h: "Why email servers are high risk",
                p: [
                    "An on-premises Exchange server is reachable from outside your network so people can read email on the go. That exposure is exactly why attackers target it, and why security updates for it are important.",
                    "Once support ends, new weaknesses are not fixed for those versions. Running an unsupported mail server is one of the riskier things a business can do.",
                ],
            },
            {
                h: "Option 1: Move to Exchange Server Subscription Edition",
                list: [
                    "Subscription Edition is the supported on-premises version of Exchange.",
                    "It suits businesses that need to keep mail on their own servers, for compliance or connectivity reasons.",
                    "You will still need server licences, CALs and a supported version of Windows Server underneath.",
                ],
            },
            {
                h: "Option 2: Move mail to the cloud",
                list: [
                    "Hosted email removes the need to run and patch a mail server.",
                    "It suits businesses that prefer a per-user monthly cost and want less server work.",
                    "Plan the migration of mailboxes, shared mailboxes and any apps that send mail through the server.",
                ],
            },
            {
                h: "A simple decision guide",
                p: [
                    "Keep mail on-premises if you have strong reasons such as regulations, special integrations or limited internet reliability. Move to the cloud if you want fewer servers to manage and your internet connection is dependable.",
                    "Many businesses choose a hybrid setup for a while, moving mailboxes in stages.",
                ],
            },
            {
                h: "What to do this month",
                list: [
                    "Check which Exchange version you run and which operating system it sits on.",
                    "Make a full backup of mailboxes and server settings before any change.",
                    "Count mailboxes and decide whether on-premises or cloud suits you.",
                    "Ask us for a quote for the licences your plan needs.",
                ],
            },
        ],
        faqs: [
            {
                q: "Will my Exchange 2016 or 2019 server stop working?",
                a: "No. It keeps running, but it no longer receives security fixes, which makes it riskier to keep exposed to the internet.",
            },
            {
                q: "Do I need new CALs for Subscription Edition?",
                a: "Typically yes. Check the current licensing terms with us so you buy the correct CALs.",
            },
            {
                q: "Can I upgrade directly from Exchange 2016?",
                a: "Upgrade paths have conditions. Plan the migration carefully and test it, or ask a specialist to help.",
            },
            {
                q: "Do you sell Exchange Server licences?",
                a: "Yes. Browse our Exchange Server category or request a quote for your mailbox count.",
            },
            {
                q: "When did Exchange Server 2016 and 2019 reach end of support?",
                a: "Both reached end of support on 14 October 2025. After that date they no longer receive security updates or technical support.",
            },
            {
                q: "What is Exchange Server Subscription Edition?",
                a: "Subscription Edition is the supported on-premises version of Exchange. It suits businesses that must keep mail on their own servers, and it still needs server licences, CALs and a supported Windows Server.",
            },
            {
                q: "Is it safe to keep running an unsupported Exchange server?",
                a: "It is risky. Exchange servers face the internet, so unpatched weaknesses are attractive targets. If you must delay, limit exposure and plan the migration quickly.",
            },
            {
                q: "How long does an Exchange migration take?",
                a: "It depends on the number of mailboxes, the data size and whether you move to a new on-premises version or to the cloud. Plan a pilot and a staged move rather than a single weekend cutover.",
            },
        ],
    },
    {
        slug: "office-2019-end-of-support-what-to-do",
        date: "2026-12-11",
        tag: "Office",
        title: "Office 2016 and 2019 End of Support: Your Options for Business",
        shortTitle: "Office 2016/2019 end of support",
        description:
            "Office 2016 and Office 2019 reached end of support on 14 October 2025. See your options: Office LTSC 2024, Microsoft 365 or staying put, and the risks of each.",
        category: { slug: "office-ltsc", label: "Office LTSC 2024 licences" },
        intro:
            "Many offices still run Office 2016 or Office 2019. Both reached end of support on 14 October 2025, so they no longer receive security updates. Here is how to decide what to move to.",
        sections: [
            {
                h: "What changes when support ends",
                p: [
                    "The applications keep opening and saving files. What changes is that new security weaknesses are not fixed. Office files are a common route for malware, so unpatched Office on staff PCs is a real exposure.",
                ],
            },
            {
                h: "Option 1: Office LTSC 2024",
                list: [
                    "A one-time licence for a fixed set of apps, with no feature changes during its life.",
                    "A good match for offices that dislike change and want a predictable one-time cost.",
                    "Works on shared PCs and on machines with limited internet access.",
                ],
            },
            {
                h: "Option 2: Microsoft 365",
                list: [
                    "A per-user subscription with regular feature updates and cloud services.",
                    "Suits teams who work on several devices and want shared storage and collaboration.",
                    "Costs continue for as long as you use it.",
                ],
            },
            {
                h: "Option 3: Do nothing (not recommended)",
                p: [
                    "Staying on an unsupported version saves money today, but increases risk, can fail audits and can cause compatibility issues with newer file formats and add-ins. If you must delay, restrict internet access on those PCs and keep antivirus current.",
                ],
            },
            {
                h: "How to choose",
                p: [
                    "Count your users and decide how they work. If most people use one office PC and need standard apps, LTSC is usually enough. If your team travels, shares documents live and uses several devices, a subscription is a better fit.",
                    "Windows must also be supported. If those PCs run Windows 10, plan their upgrade at the same time.",
                ],
            },
        ],
        faqs: [
            {
                q: "Can I install Office LTSC 2024 on Windows 10?",
                a: "System requirements apply. Check Microsoft's current requirements for the version, or ask us before buying.",
            },
            {
                q: "Will my old files open in the new version?",
                a: "Yes. Newer Office versions open files from older versions.",
            },
            {
                q: "Do I buy per user or per device?",
                a: "LTSC is licensed per device. Subscriptions are licensed per user. Tell us your setup and we will confirm.",
            },
            {
                q: "Do you offer bulk pricing?",
                a: "Yes. Send us the quantity and we will reply with a bulk quote.",
            },
            {
                q: "When did Office 2016 and 2019 reach end of support?",
                a: "Both reached end of support on 14 October 2025. They no longer receive security updates, so files and add-ins carry a higher risk.",
            },
            {
                q: "Can I keep using Office 2019 after support ends?",
                a: "The applications continue to open and save files, but new security weaknesses are not fixed. It is better to move to a supported version.",
            },
            {
                q: "Is Office LTSC 2024 licensed per device or per user?",
                a: "Office LTSC is licensed per device. Microsoft 365 is licensed per user. Tell us your setup and we will confirm the right licence type.",
            },
            {
                q: "Will my existing documents and macros work in the new version?",
                a: "Newer versions open files from older versions. Macros and add-ins should be tested first, especially old or custom ones, before you roll out to everyone.",
            },
        ],
    },
    {
        slug: "office-ltsc-2024-vs-microsoft-365",
        date: "2026-12-10",
        tag: "Office",
        title: "Office LTSC 2024 vs Microsoft 365: Which Is Right for Your Business?",
        shortTitle: "Office LTSC vs Microsoft 365",
        description:
            "Office LTSC 2024 is a one-time licence for fixed desktop apps, while Microsoft 365 is a subscription. See which suits your business and how to decide.",
        category: { slug: "office-ltsc", label: "Office LTSC 2024 licences" },
        intro:
            "Both options give your team Word, Excel and PowerPoint, but they are sold, updated and paid for in different ways. The better choice depends less on price and more on how your people work.",
        sections: [
            {
                h: "Office LTSC 2024: the one-time licence",
                list: [
                    "You pay once per licence instead of every year.",
                    "The apps stay the same: they receive security and quality fixes but no new features.",
                    "Works well on shared or kiosk PCs, in offices with limited internet access and in locked-down environments.",
                    "Well suited to businesses that value stability and a predictable cost.",
                ],
            },
            {
                h: "Microsoft 365: the subscription",
                list: [
                    "You pay on a recurring basis, per user.",
                    "Apps receive new features regularly, and the subscription can include cloud storage, email and collaboration tools depending on the plan.",
                    "Users can install on several devices, which suits people who work from the office, home and on the move.",
                    "Costs continue for as long as you use it, so budget for it as an ongoing expense.",
                ],
            },
            {
                h: "A simple way to compare",
                p: [
                    "Think of LTSC as buying a fixed tool, and Microsoft 365 as renting a service that keeps improving. Over many years a one-time licence can cost less if your needs stay simple. If you rely on cloud collaboration and the newest features, the subscription earns its cost.",
                ],
            },
            {
                h: "Questions to ask your team",
                list: [
                    "Do people need the same documents on several devices?",
                    "Do we need live co-authoring or cloud storage?",
                    "Do some computers have limited or no internet access?",
                    "Would we rather pay once or budget monthly?",
                ],
            },
            {
                h: "Can I mix both?",
                p: [
                    "Yes. Some businesses use LTSC on fixed office PCs and a subscription for the staff who travel or collaborate heavily. Tell us how many users you have and how they work, and we will suggest a mix.",
                ],
            },
        ],
        faqs: [
            {
                q: "Does Office LTSC get feature updates?",
                a: "No. It receives security and quality fixes but not new features, which is the point of the long-term servicing channel.",
            },
            {
                q: "Can I mix both in one company?",
                a: "Yes. Some businesses use LTSC on fixed machines and a subscription for users who need the latest features.",
            },
            {
                q: "Is the price shown with GST?",
                a: "Prices on our site are shown before 18% GST, which is added on the invoice.",
            },
            {
                q: "Which is cheaper?",
                a: "It depends on how many years you keep the software and which plan you compare. Send us your user count and we will help you compare.",
            },
            {
                q: "Does Office LTSC include Outlook, Word, Excel and PowerPoint?",
                a: "The suite includes the core desktop apps such as Word, Excel, PowerPoint and Outlook. The exact set depends on the edition, so check the product page before you buy.",
            },
            {
                q: "Can Office LTSC be used without an internet connection?",
                a: "Yes. Once installed and activated, the apps run offline, which is why LTSC suits restricted or isolated environments.",
            },
            {
                q: "What happens to Microsoft 365 apps if I stop paying?",
                a: "Subscription apps move to a limited mode, so you can view documents but not edit them. LTSC licences do not expire in this way, because they are a one-time purchase.",
            },
            {
                q: "How many devices can one licence be installed on?",
                a: "LTSC is licensed per device. Microsoft 365 plans are licensed per user and allow installation on several devices. Confirm the terms for the plan you choose.",
            },
        ],
    },
    {
        slug: "sql-server-standard-licensing-cores-vs-cal",
        date: "2026-12-10",
        tag: "SQL Server",
        title: "SQL Server Licensing: Per-Core vs Server + CAL, Explained Simply",
        shortTitle: "SQL Server licensing models",
        description:
            "SQL Server can be licensed per core or by Server plus CALs. Learn the difference, when each model fits, and what to check before you buy in India.",
        category: { slug: "sql-server", label: "SQL Server licences" },
        intro:
            "SQL Server licensing confuses many buyers because there is more than one model, and the right one depends on how your database is used. This post explains the two common models in plain language and the questions to answer before you buy.",
        sections: [
            {
                h: "Per-core licensing",
                p: [
                    "You license the processor cores of the server that runs SQL Server. The number of users or devices that connect does not matter, so you can serve as many people as the server can handle.",
                    "There is a minimum number of core licences per processor, and core licences are sold in packs. This model suits public-facing applications, websites and any workload where you cannot count the users.",
                ],
            },
            {
                h: "Server + CAL licensing",
                p: [
                    "You buy one server licence, plus a Client Access Licence (CAL) for each user or device that connects.",
                    "This can cost less when a small, known group of people uses the database, such as the staff of one office. It is available for the Standard edition, but not for every edition, so check this before you plan around it.",
                ],
            },
            {
                h: "Standard or Enterprise?",
                list: [
                    "Standard covers the needs of most small and mid-size businesses.",
                    "Enterprise adds advanced availability, scale and performance features for large or critical systems.",
                    "Choose the edition by the features you need, not by habit, because Enterprise costs substantially more.",
                ],
            },
            {
                h: "Virtual machines and Software Assurance",
                p: [
                    "If SQL Server runs inside a virtual machine, the virtual cores are licensed, subject to a minimum per virtual machine. Software Assurance adds benefits such as version upgrades and, in some cases, rights for failover servers.",
                    "Virtual licensing has its own rules, so give us your host and virtual machine details and we will price it correctly.",
                ],
            },
            {
                h: "What to check before buying",
                list: [
                    "The edition and version you need.",
                    "How many cores the server (or virtual machine) has.",
                    "How many users or devices connect, and whether they are internal or external.",
                    "Whether you need failover or high-availability servers.",
                    "Whether the application vendor requires a particular version.",
                ],
            },
        ],
        faqs: [
            {
                q: "Which model is cheaper?",
                a: "It depends on your user count and server size. Send us the details and we will compare both for you.",
            },
            {
                q: "Are there minimum core requirements?",
                a: "Yes. Core-based licensing has a minimum number of cores per processor or virtual machine. We will confirm the current rule for your version.",
            },
            {
                q: "What if I run an old SQL Server version?",
                a: "Old versions may be out of support. See our SQL Server 2014 ESU guide for options.",
            },
            {
                q: "Do you sell SQL Server licences in bulk?",
                a: "Yes. Request a quote with your core count and edition.",
            },
            {
                q: "What is the minimum core licence for SQL Server?",
                a: "Core-based licensing has a minimum number of cores per physical processor, and per virtual machine. We confirm the current rule for your version when we quote.",
            },
            {
                q: "Is Server + CAL available for Enterprise edition?",
                a: "No. Server plus CAL licensing is available for the Standard edition. Enterprise is licensed per core.",
            },
            {
                q: "What is Software Assurance for SQL Server?",
                a: "Software Assurance is an add-on that provides benefits such as version upgrade rights and, in certain cases, rights for failover servers. Whether you need it depends on your plans.",
            },
            {
                q: "Can I license SQL Server on a virtual machine?",
                a: "Yes. You licence the virtual cores assigned to the virtual machine, subject to a minimum. Send us your host and virtual machine details so we can price it correctly.",
            },
        ],
    },
    {
        slug: "backup-strategy-for-small-business-india",
        date: "2026-12-10",
        tag: "Backup",
        title: "A Simple Backup Strategy for Small Businesses in India (the 3-2-1 Rule)",
        shortTitle: "Small business backup strategy",
        description:
            "Learn the 3-2-1 backup rule and how a small Indian business can protect servers, laptops and cloud data from ransomware and hardware failure.",
        category: { slug: "backup-and-recovery", label: "Backup and recovery" },
        intro:
            "Losing data to ransomware, hardware failure, theft or a simple mistake can stop a business for days. A clear backup plan costs far less than the downtime. Start with one easy rule.",
        sections: [
            {
                h: "The 3-2-1 rule",
                list: [
                    "3 copies of your data: the original and two backups.",
                    "2 different types of storage, for example a local disk and the cloud.",
                    "1 copy kept offsite, away from your office, so a fire or flood cannot destroy everything.",
                ],
            },
            {
                h: "What to back up",
                list: [
                    "File servers and shared folders.",
                    "Databases such as accounting and ERP systems.",
                    "Virtual machines and critical applications.",
                    "Laptops of people who store important files locally.",
                    "Cloud data such as email and shared files, which providers do not always back up for you.",
                ],
            },
            {
                h: "Two numbers that guide every plan",
                p: [
                    "Recovery Point Objective (RPO) is how much recent data you can afford to lose, for example one hour or one day. It decides how often you back up.",
                    "Recovery Time Objective (RTO) is how long you can afford to be down. It decides what kind of backup and restore tools you need.",
                    "Write both numbers down for each important system. They turn a vague wish into a plan you can price.",
                ],
            },
            {
                h: "Protect backups from ransomware",
                list: [
                    "Keep at least one copy that attackers cannot change or delete, such as an offline or immutable copy.",
                    "Do not leave backup drives permanently connected to the network.",
                    "Use separate credentials for the backup system.",
                ],
            },
            {
                h: "Test your restores",
                p: [
                    "A backup is only useful if you can restore from it. At least a few times a year, restore a file, a folder and a whole system to a test machine, and note how long it takes.",
                    "Many businesses discover a broken backup only on the day they need it. A scheduled test removes that risk.",
                ],
            },
        ],
        faqs: [
            {
                q: "How often should we back up?",
                a: "It depends on how much data you can afford to lose. Many businesses back up critical systems daily or more often.",
            },
            {
                q: "Do you provide backup software?",
                a: "Yes. Browse our Backup and recovery products or request a quote and we will suggest a fit for your setup.",
            },
            {
                q: "Is cloud backup enough?",
                a: "It helps, but follow the 3-2-1 rule so a single failure does not take out every copy.",
            },
            {
                q: "Does Microsoft 365 back up my data?",
                a: "It provides availability and some recovery options, but a separate backup protects you against deletion, errors and attacks.",
            },
            {
                q: "What are RPO and RTO?",
                a: "Recovery Point Objective is how much recent data you can afford to lose. Recovery Time Objective is how long you can afford to be down. Together they decide how often you back up and what tools you need.",
            },
            {
                q: "What is an immutable backup?",
                a: "An immutable backup cannot be altered or deleted for a set period, even by an administrator. It protects your data when ransomware attacks your main systems.",
            },
            {
                q: "How often should I test restores?",
                a: "At least a few times a year, and after any major change. Restore a file, a folder and a full system to a test machine, and note how long it takes.",
            },
            {
                q: "Do I need to back up laptops?",
                a: "Yes, if people keep important files on them. Either back up the laptops or make sure the work is saved to a server or cloud location that is backed up.",
            },
        ],
    },
    {
        slug: "ransomware-recovery-plan-small-business",
        date: "2026-12-11",
        tag: "Security",
        title: "Ransomware Recovery Plan for Small Businesses: What to Prepare Before It Happens",
        shortTitle: "Ransomware recovery plan",
        description:
            "A practical ransomware recovery plan for small businesses in India: prevention basics, backups, who to call, and a step-by-step response checklist.",
        category: { slug: "backup-and-recovery", label: "Backup and recovery" },
        intro:
            "Ransomware is software that locks your files and demands payment. You cannot make a business completely immune, but a plan written in advance turns a crisis into a recovery.",
        sections: [
            {
                h: "How ransomware usually gets in",
                list: [
                    "Phishing emails with attachments or links.",
                    "Unpatched software and unsupported operating systems.",
                    "Weak or reused passwords, especially on remote access.",
                    "Infected downloads and pirated software.",
                ],
            },
            {
                h: "Prevention basics",
                list: [
                    "Keep Windows, Office and servers on supported versions and install updates.",
                    "Use endpoint protection on every PC and server.",
                    "Turn on multi-factor authentication for email and remote access.",
                    "Give people only the access they need.",
                    "Train staff to recognise suspicious emails.",
                ],
            },
            {
                h: "Backups are your safety net",
                p: [
                    "If your backups are intact and out of the attacker's reach, you can restore and carry on without paying anything. That is why the backup design matters more than almost any other control.",
                    "Keep an offline or immutable copy, and test restores. Our post on the 3-2-1 backup rule explains the basics.",
                ],
            },
            {
                h: "If an attack happens: first hour",
                list: [
                    "Disconnect affected computers from the network, but do not switch them off if you plan to investigate.",
                    "Tell your IT contact and management immediately.",
                    "Do not use infected machines or log in with administrator accounts on them.",
                    "Identify which systems and data are affected.",
                ],
            },
            {
                h: "Recovery steps",
                list: [
                    "Clean or rebuild affected systems before restoring data.",
                    "Restore from the most recent clean backup.",
                    "Change passwords, starting with administrator and email accounts.",
                    "Find how the attacker got in and close that gap.",
                    "Report the incident as required, for example to CERT-In or your cyber insurer where applicable.",
                ],
            },
            {
                h: "Write the plan down now",
                p: [
                    "Keep a one-page plan with names, phone numbers, backup locations and the order of recovery. Store a printed copy, because your systems may be unavailable when you need it.",
                ],
            },
        ],
        faqs: [
            {
                q: "Should we pay the ransom?",
                a: "Paying does not guarantee you get your data back and can encourage further attacks. Good backups reduce the need. Seek professional and legal advice.",
            },
            {
                q: "Do small businesses get attacked?",
                a: "Yes. Attackers target businesses of all sizes, and smaller ones often have fewer protections.",
            },
            {
                q: "Can you help with backup and recovery tools?",
                a: "Yes. Request a quote and tell us about your servers and data size.",
            },
            {
                q: "Does supported software really help?",
                a: "Yes. Keeping systems supported and patched closes many of the doors attackers use.",
            },
            {
                q: "What should we do first if we see a ransom message?",
                a: "Disconnect the affected computers from the network, tell your IT contact and management at once, and avoid using the infected machines. Do not delete anything until you know what is affected.",
            },
            {
                q: "Can we recover without paying?",
                a: "Often yes, if you have clean backups that attackers could not reach. This is why offline or immutable backups and regular restore tests matter.",
            },
            {
                q: "Should we report a ransomware incident?",
                a: "Many organisations are required, or advised, to report serious incidents, for example to CERT-In or to a cyber insurer. Take professional advice on your obligations.",
            },
            {
                q: "What are the most effective ways to reduce the risk?",
                a: "Keep software supported and patched, use endpoint protection, enable multi-factor authentication, limit access rights, train staff on phishing and keep tested backups.",
            },
        ],
    },
    {
        slug: "adobe-creative-cloud-for-teams-buying-guide",
        date: "2026-12-10",
        tag: "Adobe",
        title: "Adobe Creative Cloud for Teams: What to Check Before You Buy",
        shortTitle: "Adobe Creative Cloud for teams",
        description:
            "Buying Adobe Creative Cloud for a team in India? Check apps, number of users, term and admin needs first. Request a bulk quote for team licences.",
        category: { slug: "adobe-creative-cloud", label: "Adobe Creative Cloud licences" },
        intro:
            "Team licences work differently from individual plans: one administrator manages them, and the company owns the account. A few questions answered before you buy keep the purchase simple and the price accurate.",
        sections: [
            {
                h: "Questions to answer first",
                list: [
                    "Which apps does each person actually need: one app, or the full set?",
                    "How many people need a licence today, and how many in the next year?",
                    "Do you want a one-year term, and do you need to add users during the term?",
                    "Do you need shared cloud storage, brand libraries or admin controls?",
                ],
            },
            {
                h: "Single app or all apps?",
                p: [
                    "A person who only edits photos may need just one app, while a designer who moves between layout, photo editing and video may need the full set. Buying the full set for everyone is simple, but may cost more than you need.",
                    "Count how many people use each app, and mix plans if that is cheaper.",
                ],
            },
            {
                h: "Why team licences help",
                list: [
                    "An administrator can assign and reassign licences when people join or leave.",
                    "The account belongs to the company, not to an individual employee.",
                    "Invoices are in the company name, which makes accounting and tax records easier.",
                    "Support and license management are centralised.",
                ],
            },
            {
                h: "Named-user licences",
                p: [
                    "Adobe team licences are generally assigned to named users. A licence is not a shared pool for any number of people, so plan one licence per person who needs the software.",
                ],
            },
            {
                h: "How to buy from NeuroStore",
                p: [
                    "Many Adobe products are quote-based, because the right plan depends on your team. Send us your user count, the apps needed and the term, and we will reply with a quote. You can use the quote form below or call us.",
                ],
            },
        ],
        faqs: [
            {
                q: "Can I add users later?",
                a: "Usually yes. Tell us your expected growth and we will plan the licence quantity with you.",
            },
            {
                q: "Do I get a GST invoice?",
                a: "Ask us for the invoice details when you request a quote. Prices on our site are shown before 18% GST.",
            },
            {
                q: "How do I get a price?",
                a: "Use the quote form on this page or call us. Most Adobe products are priced on request.",
            },
            {
                q: "Can one licence be shared by two people?",
                a: "Generally no. Team licences are assigned to named users.",
            },
            {
                q: "What is the difference between single-app and all-apps plans?",
                a: "A single-app plan covers one Adobe application, while an all-apps plan covers the full Creative Cloud set. Count how many people use each app, because mixing plans can cost less than buying all apps for everyone.",
            },
            {
                q: "Can an administrator reassign a licence?",
                a: "Yes. Team licences are managed by an administrator, who can reassign a licence when a person leaves or changes role.",
            },
            {
                q: "What is the usual licence term?",
                a: "Many team licences are sold for a one-year term. Tell us how long you need the licences and whether you expect to add users, and we will plan the quote.",
            },
            {
                q: "Can I get a quote for a mix of Adobe products?",
                a: "Yes. Send us the apps and the number of users for each, and we will reply with a combined quote.",
            },
        ],
    },
    {
        slug: "acrobat-pro-vs-standard-for-business",
        date: "2026-12-11",
        tag: "Adobe",
        title: "Adobe Acrobat Pro vs Standard for Business: Which Do You Need?",
        shortTitle: "Acrobat Pro vs Standard",
        description:
            "Acrobat Standard or Acrobat Pro? Compare typical business needs such as editing, signing, redaction and Mac support, and get a quote for your team.",
        category: { slug: "adobe-acrobat-pdf", label: "Adobe Acrobat and PDF" },
        intro:
            "Most offices handle PDFs daily: contracts, invoices, forms and reports. Acrobat comes in more than one plan, and picking the right one avoids paying for features that nobody uses.",
        sections: [
            {
                h: "What most people need",
                list: [
                    "Open, read and annotate PDF files.",
                    "Fill in and sign forms.",
                    "Combine, split and reorder pages.",
                    "Convert PDF files to Word or Excel and back.",
                ],
            },
            {
                h: "When a Standard plan can be enough",
                p: [
                    "Teams that mainly create, edit, combine and sign PDFs on Windows PCs may find a Standard plan covers the daily work. It is the cost-conscious choice for general office use.",
                ],
            },
            {
                h: "When to choose Pro",
                list: [
                    "You use Mac computers, or a mix of Mac and Windows.",
                    "You need advanced tools such as redaction, which permanently removes sensitive text.",
                    "You prepare documents for accessibility, print production or compare versions of documents.",
                    "You want the fullest feature set for staff who work with PDFs all day.",
                ],
            },
            {
                h: "Mix plans by role",
                p: [
                    "You do not have to buy the same plan for everyone. Give Pro to the few people who need advanced tools, and a simpler plan to everyone else. Adobe's own plan comparison page lists current differences, which can change over time.",
                ],
            },
            {
                h: "Digital signatures and Acrobat Sign",
                p: [
                    "If you send contracts for signature regularly, ask about Acrobat Sign too. It handles sending, tracking and storing signed documents, and may fit better than signing files by hand.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is Acrobat Reader enough?",
                a: "Reader is free for viewing and basic commenting. For editing and creating PDFs you need a paid plan.",
            },
            {
                q: "Can I buy for just a few users?",
                a: "Yes. Tell us the quantity and plan and we will quote it.",
            },
            {
                q: "Do you offer bulk pricing?",
                a: "Yes. Ask for a bulk quote with the number of users.",
            },
            {
                q: "Do the plans change?",
                a: "Adobe updates its plans over time, so we confirm current details when we quote.",
            },
            {
                q: "Does Acrobat Standard work on Mac?",
                a: "Acrobat Standard is generally for Windows, while Acrobat Pro is available for both Windows and Mac. Check Adobe's current plan comparison when you choose.",
            },
            {
                q: "What is PDF redaction?",
                a: "Redaction permanently removes sensitive text or images from a PDF, which is different from simply covering them. Redaction is an advanced tool and is part of the Pro plan.",
            },
            {
                q: "Can I use Acrobat to sign documents?",
                a: "Yes. Acrobat lets you fill in forms and sign documents. For sending contracts for signature and tracking them, ask us about Acrobat Sign.",
            },
            {
                q: "Can different people in the same company have different plans?",
                a: "Yes. You can give Pro to the people who need advanced tools and a simpler plan to everyone else.",
            },
        ],
    },
    {
        slug: "how-to-buy-genuine-software-licences-india",
        date: "2026-12-10",
        tag: "Buying tips",
        title: "How to Buy Genuine Software Licences in India: A Buyer’s Checklist",
        shortTitle: "Genuine software licence checklist",
        description:
            "Avoid fake or misused software licences. A short checklist for Indian businesses covering GST invoices, licence proof, seller checks and red flags.",
        category: { slug: "windows-server", label: "Microsoft licences" },
        intro:
            "An unusually cheap licence can be unsupported, misused or invalid, and the cost shows up later in the form of audits, blocked updates or lost data. This checklist helps a business buy with confidence.",
        sections: [
            {
                h: "Why it matters",
                p: [
                    "Software publishers can audit companies, and unlicensed software also carries security risk because it may not receive updates or may be modified. The money saved on a doubtful licence is rarely worth the exposure.",
                ],
            },
            {
                h: "Before you pay",
                list: [
                    "Ask for a written quote that names the exact product, edition, version, term and quantity.",
                    "Confirm the seller will issue a proper GST invoice in your company name.",
                    "Ask how the licence will be delivered and how you can verify it.",
                    "Check that the licence type fits your use, for example per core, per user or per device.",
                ],
            },
            {
                h: "Red flags",
                list: [
                    "A price far below every other quote.",
                    "No invoice, or an invoice in an unrelated name.",
                    "Pressure to pay immediately or to pay into a personal account.",
                    "Keys sold with no explanation of licence type or terms.",
                    "Sellers who cannot answer simple questions about the product.",
                ],
            },
            {
                h: "Why a GST invoice helps",
                p: [
                    "A proper invoice is your proof of purchase. A GST-registered business may also be able to claim input tax credit on it. Check the details with your accountant.",
                ],
            },
            {
                h: "Keep your records",
                p: [
                    "Store the invoice, licence details and delivery email together. They matter for audits, renewals, support requests and when you change hardware.",
                ],
            },
        ],
        faqs: [
            {
                q: "Why does licence type matter?",
                a: "Different licence types have different usage rights, for example per core, per user or per device. The right type avoids compliance problems.",
            },
            {
                q: "Can I ask for a quote before ordering?",
                a: "Yes. Use the quote form and we will confirm the product, quantity and invoice details before you pay.",
            },
            {
                q: "Are prices shown with GST?",
                a: "Prices on our site are shown before 18% GST, which is added on the invoice.",
            },
            {
                q: "What should I do if I already bought a doubtful key?",
                a: "Contact us with the details, and we can help you move to a properly licensed product.",
            },
            {
                q: "How can I verify that a licence is genuine?",
                a: "Ask the seller for a written quote and invoice that name the product, edition, term and quantity, and ask how delivery and verification work. If the seller cannot explain these, do not buy.",
            },
            {
                q: "What should a software invoice contain?",
                a: "It should show the seller and buyer names, GST details, product name, quantity, price and tax. Keep it with your licence records.",
            },
            {
                q: "Can I claim GST input credit on software?",
                a: "A GST-registered business may be able to claim input tax credit on a valid tax invoice. Confirm the position for your business with your accountant.",
            },
            {
                q: "Is a very cheap key safe to buy?",
                a: "Not usually. A price far below normal can mean a misused, regional or invalid key, which may stop working or fail an audit. Ask for proof and a proper invoice.",
            },
        ],
    },
    {
        slug: "adobe-volume-licensing-india-programmes-and-levels",
        date: "2026-12-28",
        tag: "Adobe",
        title: "Adobe Volume Licensing in India: Commercial, Education, New Customer Offers and Pricing Levels",
        shortTitle: "Adobe programmes and levels",
        description:
            "How Adobe volume licences are sold in India: Commercial and Education programmes, new-customer offers, quantity levels and terms. Request a quote from NeuroStore.",
        category: { slug: "adobe-creative-cloud", label: "Adobe Creative Cloud licences" },
        intro:
            "If you have looked at Adobe listings on NeuroStore, you will have seen words like Commercial, Education, NCA and Level 2. They describe how Adobe sells volume licences. Knowing them makes your quote faster and more accurate.",
        sections: [
            {
                h: "Three programmes",
                p: [
                    "Commercial listings are for businesses. Education listings are for qualifying education customers. NCA listings are new customer offers for organisations that have not bought from Adobe before, and we verify eligibility with your company name and email domain before we quote.",
                    "Choose the programme that matches who you are, because Adobe sets who can buy each one.",
                ],
            },
            {
                h: "What a pricing level means",
                p: [
                    "Within a programme, each product has pricing levels that are quantity bands.",
                ],
                list: [
                    "Level 1: 1 to 9 licences",
                    "Level 2: 10 to 49 licences",
                    "Level 3: 50 to 99 licences",
                    "Level 4: 100 or more licences",
                ],
            },
            {
                h: "Teams and enterprise listings",
                p: [
                    "Many products come in a teams version and an enterprise version. Teams is aimed at small and mid-sized teams, and enterprise at larger organisations that want enterprise-level administration. Check which one Adobe expects for your organisation, or ask us.",
                ],
            },
            {
                h: "Terms, units and delivery",
                p: [
                    "Most listings run for 12 months. Each listing shows what is licensed, such as a named user, a transaction, a credit pack or a server, so read the licensed-per line on the product page. Adobe generates and delivers the licence electronically after your order is confirmed. Taxes are extra.",
                ],
            },
            {
                h: "How to get a quote",
                p: [
                    "Adobe products are quote-based. Tell us the product, the number of licences, the programme and the term, and we reply with pricing. If you are renewing, send the details of your previous order so that we match the edition.",
                ],
            },
        ],
        faqs: [
            {
                q: "What does NCA mean on an Adobe listing?",
                a: "It is a new customer offer for organisations that have not bought from Adobe before. We verify eligibility before we quote.",
            },
            {
                q: "Which pricing level applies to me?",
                a: "It depends on the number of licences you buy: 1 to 9, 10 to 49, 50 to 99, or 100 or more. We confirm it when we quote.",
            },
            {
                q: "Are Adobe prices shown on the site?",
                a: "No. Adobe products are quote-based. Use the quote form on the product page.",
            },
            {
                q: "How long do Adobe licences last?",
                a: "Most listings are for 12 months. Each product page shows the term.",
            },
            {
                q: "Are taxes included?",
                a: "No. Prices are quoted before GST, and taxes are extra.",
            },
        ],
    },
    {
        slug: "adobe-acrobat-sign-per-user-vs-per-transaction",
        date: "2026-12-28",
        tag: "Adobe",
        title: "Adobe Acrobat Sign: Per User or Per Transaction Licensing?",
        shortTitle: "Acrobat Sign licensing",
        description:
            "Choosing between per-user and per-transaction Adobe Acrobat Sign licences for your business in India. Compare the options and request a quote.",
        category: { slug: "adobe-acrobat-sign", label: "Adobe Acrobat Sign" },
        intro:
            "Acrobat Sign is Adobe's e-signature service. NeuroStore lists it in two forms, and picking the wrong one is the most common way to overpay. This short guide helps you choose.",
        sections: [
            {
                h: "The two ways to license it",
                p: [
                    "User-based listings are licensed per user or per named user. They suit a known group of people who send documents for signature, such as HR, sales or legal staff.",
                    "Transaction-based listings are licensed per transaction, where one transaction is one document or set of documents sent for signature. They suit businesses that send many agreements but have only a few senders.",
                ],
            },
            {
                h: "Which one fits you",
                list: [
                    "Few senders and many documents: look at per-transaction.",
                    "Many senders and a modest number of documents each: look at per-user.",
                    "A sudden project, such as sending hundreds of contracts: a transaction pack fits better.",
                    "Steady daily use by a team: per-user is simpler to plan.",
                ],
            },
            {
                h: "Small business, business and enterprise",
                p: [
                    "Acrobat Sign for small business is the simplest plan. Acrobat Sign Solutions for business adds more features and integrations, and Acrobat Sign Solutions for enterprise is aimed at larger organisations that need stronger administration and compliance controls. Pick the one that matches your size and the controls you need.",
                ],
            },
            {
                h: "Transaction tiers and new customer offers",
                p: [
                    "Transaction listings are sold in volume tiers, from 1 to 999 transactions upward, so estimate the number of documents you send in a year. Some listings are starter offers for new Acrobat Sign customers only, and some are for education customers. The conditions are shown on each product page.",
                ],
            },
            {
                h: "How to get a quote",
                p: [
                    "Send us the plan, your number of senders and your yearly document volume, and we will reply with a quote.",
                ],
            },
        ],
        faqs: [
            {
                q: "What counts as a transaction?",
                a: "One transaction is one document, or set of documents, sent out for signature.",
            },
            {
                q: "Which is cheaper, per-user or per-transaction?",
                a: "It depends on your volume and the number of senders. Send us both numbers and we will compare.",
            },
            {
                q: "Can anyone buy the starter bundle?",
                a: "No. Starter offers are for new Acrobat Sign customers only, and we verify this before we quote.",
            },
            {
                q: "Do the recipients need to pay or buy a licence?",
                a: "No. Only the people who send documents are licensed.",
            },
            {
                q: "How long is the licence term?",
                a: "Each listing shows its term. Many are 12 months, and transaction listings run for the subscription term shown.",
            },
        ],
    },
    {
        slug: "adobe-firefly-and-stock-credits-explained",
        date: "2026-12-28",
        tag: "Adobe",
        title: "Adobe Firefly Credits and Adobe Stock Plans: What to Buy for Your Team",
        shortTitle: "Adobe credits and Stock",
        description:
            "Generative credits, Firefly plans and Adobe Stock for teams explained: how they differ and how to size them for your team. Request a quote from NeuroStore.",
        category: { slug: "adobe-stock-and-credits", label: "Adobe Stock, Firefly and credits" },
        intro:
            "Adobe sells content and AI usage separately from its apps. NeuroStore lists Adobe Stock plans, Stock credit packs, monthly generative credit plans and Firefly plans for teams. They solve different problems.",
        sections: [
            {
                h: "Adobe Stock for teams",
                p: [
                    "Adobe Stock gives your team licensed images, video and templates. NeuroStore lists Small, Large and Other plans for teams, which differ in how much content you can license each month. Choose the plan that matches the number of assets your team uses.",
                ],
            },
            {
                h: "Stock credit packs",
                p: [
                    "A credit pack is a set of credits that you buy and spend as you need. It suits teams that use stock content occasionally, instead of every month.",
                ],
            },
            {
                h: "Generative credits",
                p: [
                    "Generative credits are consumed when your team uses Adobe's generative AI features such as Firefly. Listings are sold by the credits you receive each month, for example 2,000, 7,000 or 50,000, in teams and enterprise forms.",
                ],
            },
            {
                h: "Firefly plans for teams",
                p: [
                    "Firefly plans for teams bundle a monthly allowance of 4,000, 10,000 or 50,000 credits. They suit teams that mainly use generative AI and do not need the full Creative Cloud suite.",
                ],
            },
            {
                h: "Sizing your purchase",
                list: [
                    "Count how many AI generations your team runs in a month.",
                    "List how many stock assets you license in a typical month.",
                    "Start with a plan that leaves some margin.",
                    "Tell us the numbers, and we will quote a matching plan.",
                ],
            },
        ],
        faqs: [
            {
                q: "Are generative credits included in Creative Cloud?",
                a: "Some Creative Cloud plans include credits. These listings are for teams that need more or that do not use Creative Cloud.",
            },
            {
                q: "What is the difference between Stock plans and credit packs?",
                a: "Stock plans give a monthly allowance of content. Credit packs are bought once and spent as needed.",
            },
            {
                q: "Do I need Firefly if I already have Creative Cloud?",
                a: "Only if your team uses more generative credits than your plan includes.",
            },
            {
                q: "Can I buy several of these together?",
                a: "Yes. Send us the mix and we will quote them together.",
            },
            {
                q: "Are prices shown on the site?",
                a: "No. Adobe products are quote-based.",
            },
        ],
    },
    {
        slug: "biztalk-server-2020-licensing-explained",
        date: "2026-12-28",
        tag: "BizTalk Server",
        title: "BizTalk Server 2020 Licensing Explained: Editions and Core Counting",
        shortTitle: "BizTalk Server 2020 licensing",
        description:
            "BizTalk Server 2020 is licensed per processor core. Learn how to count cores and choose between Branch, Standard and Enterprise editions. Get a quote from NeuroStore.",
        category: { slug: "biztalk-server", label: "BizTalk Server licences" },
        intro:
            "BizTalk Server 2020 is Microsoft's integration platform for connecting business systems. It is licensed per processor core, which surprises buyers who expect a per-user or per-server price. Here is how it works.",
        sections: [
            {
                h: "Per core licensing",
                p: [
                    "Microsoft licenses BizTalk Server 2020 by the physical cores on the server. There is a minimum of four core licences for each physical processor. If you license a virtual machine instead, the same minimum of four applies to each virtual machine.",
                ],
            },
            {
                h: "Counting example",
                list: [
                    "One processor with 4 cores: 4 core licences.",
                    "One processor with 2 cores: still 4 core licences, because of the minimum.",
                    "Two processors with 6 cores each: 12 core licences.",
                ],
            },
            {
                h: "Branch, Standard or Enterprise",
                p: [
                    "Branch is for hub-and-spoke deployments with many small sites. Standard suits moderate volume and scale. Enterprise is for high volume, high availability and large deployments. Standard and Branch carry use limits that Enterprise does not, so check the edition against your design.",
                ],
            },
            {
                h: "Perpetual licences",
                p: [
                    "The BizTalk Server 2020 listings are perpetual licences, so you buy for the version and it does not renew. Software Assurance and support terms are separate, so tell us if you need them.",
                ],
            },
            {
                h: "How to order",
                p: [
                    "Because the listings are per edition, send us your core count and the edition you are considering, and we will confirm the quantity to order.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is BizTalk licensed per user?",
                a: "No. BizTalk Server 2020 is licensed per processor core.",
            },
            {
                q: "Is there a minimum number of cores?",
                a: "Yes. At least four core licences for each physical processor or virtual machine.",
            },
            {
                q: "Which edition should I choose?",
                a: "Branch for hub-and-spoke sites, Standard for moderate volume, and Enterprise for high volume and high availability.",
            },
            {
                q: "Can you help me count cores?",
                a: "Yes. Send your server and processor details through the quote form.",
            },
            {
                q: "Do I need CALs?",
                a: "Per-core licensing covers access, so you do not count users. Ask us if your design is unusual.",
            },
        ],
    },
    {
        slug: "windows-server-esu-core-packs-explained",
        date: "2026-12-28",
        tag: "Windows Server",
        title: "Windows Server Extended Security Updates (ESU): How Core Packs Work",
        shortTitle: "Windows Server ESU explained",
        description:
            "How Windows Server Extended Security Updates are bought in India: Standard and Datacenter core packs, coverage years and how to count cores. Request a quote.",
        category: { slug: "windows-server-esu", label: "Windows Server ESU licences" },
        intro:
            "When a Windows Server version reaches the end of its support, Extended Security Updates (ESU) keep it receiving security fixes for a limited time. They are sold in core packs, which is different from how most people buy software.",
        sections: [
            {
                h: "What ESU gives you",
                p: [
                    "ESU delivers critical and important security updates. It adds no new features and no standard technical support. It is a bridge while you migrate to a supported version.",
                ],
            },
            {
                h: "Standard and Datacenter",
                p: [
                    "There are separate ESU listings for Windows Server Standard and for Datacenter. Match the listing to the edition each server runs, because ESU for the wrong edition does not cover the server.",
                ],
            },
            {
                h: "Core packs",
                p: [
                    "ESU follows the cores you license on the server. The listings on NeuroStore are sold as 2-core and 8-core packs for each coverage year, so count the cores covered by your Windows Server licences and buy enough packs to match.",
                ],
            },
            {
                h: "Coverage years",
                p: [
                    "Each listing states the Windows Server version and the coverage year. Cover for a year applies to that year only, so you need to buy again if you still need updates the next year. Check the coverage period on the product page before you order.",
                ],
            },
            {
                h: "Plan the migration",
                p: [
                    "Use the time ESU gives you to move workloads to a supported version of Windows Server. Our guide to Windows Server licensing explains cores, CALs and editions for the new version.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is Windows Server ESU per server or per core?",
                a: "Per core. It is sold in core packs.",
            },
            {
                q: "Do I need ESU for Standard and Datacenter separately?",
                a: "Yes. Each edition has its own listings.",
            },
            {
                q: "Does ESU include new features?",
                a: "No. It delivers security updates only.",
            },
            {
                q: "How many packs do I need?",
                a: "Match the cores you license on the server. Send us your details and we will confirm.",
            },
            {
                q: "How long can I keep buying ESU?",
                a: "Each listing covers one year. Check the product pages for the years offered.",
            },
        ],
    },
    {
        slug: "sharepoint-server-licensing-explained",
        date: "2026-12-28",
        tag: "SharePoint",
        title: "SharePoint Server Licensing Explained: Server, CALs and What Else You Need",
        shortTitle: "SharePoint Server licensing",
        description:
            "How SharePoint Server is licensed: server licence, Standard and Enterprise CALs, User or Device CALs, and the SQL Server and Windows Server you also need.",
        category: { slug: "sharepoint-server", label: "SharePoint Server licences" },
        intro:
            "SharePoint Server is Microsoft's platform for intranets, document libraries and team sites that run on your own servers. It uses the server plus CAL model, and it depends on other licensed products, so the full cost is more than the SharePoint licence alone.",
        sections: [
            {
                h: "Server plus CALs",
                p: [
                    "You need a licence for each SharePoint server, and a Client Access Licence (CAL) for every user or device that uses it. The server licence gives no access rights on its own.",
                ],
            },
            {
                h: "Standard or Enterprise CAL",
                p: [
                    "The Standard CAL covers core SharePoint capabilities. The Enterprise CAL adds further features for the users or devices that need them, and it is bought in addition to the Standard CAL. You can give Enterprise CALs only to the people who need them.",
                ],
            },
            {
                h: "User or Device CALs",
                list: [
                    "User CALs suit staff who reach SharePoint from several devices.",
                    "Device CALs suit shared PCs used by several people.",
                    "You can mix both types in one deployment.",
                    "CALs must be the same version as the server or newer.",
                ],
            },
            {
                h: "What else you need",
                p: [
                    "SharePoint stores its content in SQL Server and runs on Windows Server. Both are licensed separately, so budget for the operating system, the database and SharePoint together.",
                ],
            },
            {
                h: "Before you order",
                p: [
                    "Confirm your SharePoint version and its support status, count your users and devices, and send us the details. We will confirm the server and CAL quantities.",
                ],
            },
        ],
        faqs: [
            {
                q: "Does a CAL include the server licence?",
                a: "No. You need a licensed SharePoint Server as well as CALs.",
            },
            {
                q: "Do I need SQL Server for SharePoint?",
                a: "Yes. SharePoint uses SQL Server for its databases, and that licence is separate.",
            },
            {
                q: "Can I mix User and Device CALs?",
                a: "Yes.",
            },
            {
                q: "Do I need a Standard CAL if I buy an Enterprise CAL?",
                a: "Yes. Enterprise is added on top of Standard.",
            },
            {
                q: "Can you help me count CALs?",
                a: "Yes. Use the quote form with your user and device numbers.",
            },
        ],
    },
    {
        slug: "project-server-2019-licensing-explained",
        date: "2026-12-28",
        tag: "Project Server",
        title: "Project Server 2019 Licensing Explained: Server, CALs and Project Professional",
        shortTitle: "Project Server 2019 licensing",
        description:
            "How Project Server 2019 is licensed: one server licence per running instance, User or Device CALs, and Project Professional for project managers.",
        category: { slug: "project-server", label: "Project Server licences" },
        intro:
            "Project Server 2019 lets teams share project plans and track work on your own servers. Buyers often miss that the people who view and update tasks need licences too, and that project managers need a desktop product as well.",
        sections: [
            {
                h: "Server plus CAL",
                p: [
                    "Project Server uses the server plus CAL model. You need one server licence for each running instance of the software, and Project Server CALs for the users or devices that access it.",
                ],
            },
            {
                h: "Who needs what",
                list: [
                    "Team members who view and update their own tasks need a Project Server CAL.",
                    "Project managers who create and edit plans in the desktop app need a Project Professional licence, as well as a CAL.",
                    "Executives who only read reports still need a CAL if they connect to the server.",
                ],
            },
            {
                h: "User or Device CALs",
                p: [
                    "Choose User CALs when people reach Project Server from several devices, and Device CALs for shared PCs. You can mix both.",
                ],
            },
            {
                h: "Infrastructure",
                p: [
                    "Project Server runs on SharePoint Server, with SQL Server for its data. Those are licensed separately, so plan them together.",
                ],
            },
            {
                h: "How to order",
                p: [
                    "Send us the number of project managers and team members and the SharePoint and SQL Server versions you run. We will confirm the licences.",
                ],
            },
        ],
        faqs: [
            {
                q: "Does a team member need a CAL just to update tasks?",
                a: "Yes. Anyone who accesses Project Server needs a CAL.",
            },
            {
                q: "Do project managers need Project Professional?",
                a: "Yes, if they author and edit projects with the desktop app.",
            },
            {
                q: "Is Project Server licensed per user?",
                a: "The server is licensed per running instance, and access is licensed per user or device with CALs.",
            },
            {
                q: "Do I need SharePoint as well?",
                a: "Project Server runs on SharePoint Server, which is licensed separately.",
            },
            {
                q: "Can you check my licence count?",
                a: "Yes. Use the quote form.",
            },
        ],
    },
    {
        slug: "skype-for-business-server-2019-cals-explained",
        date: "2026-12-28",
        tag: "Skype for Business",
        title: "Skype for Business Server 2019 CALs: Standard, Enterprise and Plus Explained",
        shortTitle: "Skype for Business CALs",
        description:
            "Skype for Business Server 2019 uses server plus CAL licensing. Learn the Standard, Enterprise and Plus CALs and User versus Device CALs.",
        category: { slug: "skype-for-business-server", label: "Skype for Business Server licences" },
        intro:
            "Skype for Business Server 2019 is Microsoft's on-premises platform for messaging, meetings and voice. The licences on NeuroStore are the CALs that give people or devices access to the server.",
        sections: [
            {
                h: "Server plus CALs",
                p: [
                    "The server itself needs a licence, and every user or device that uses it needs a CAL. A CAL does not include the server software.",
                ],
            },
            {
                h: "Three CAL levels",
                list: [
                    "Standard CAL: the core features, such as instant messaging and presence.",
                    "Enterprise CAL: further features for users who need them.",
                    "Plus CAL: voice features such as Enterprise Voice.",
                    "Enterprise and Plus CALs are bought in addition to the Standard CAL.",
                ],
            },
            {
                h: "User or Device",
                p: [
                    "User CALs suit people who use several devices. Device CALs suit shared devices, such as reception phones or meeting-room systems. You can mix both.",
                ],
            },
            {
                h: "Plan your platform",
                p: [
                    "Check the support status of your version and decide how long you will keep it before buying licences. If you plan to move to another platform, tell us the timing so you buy only what you need.",
                ],
            },
            {
                h: "How to order",
                p: [
                    "Send your user and device counts and the features you need, and we will confirm the CALs.",
                ],
            },
        ],
        faqs: [
            {
                q: "Do I need a Standard CAL with an Enterprise CAL?",
                a: "Yes. Higher CALs are added to the Standard CAL.",
            },
            {
                q: "What does the Plus CAL add?",
                a: "Voice features such as Enterprise Voice.",
            },
            {
                q: "User or Device CALs?",
                a: "User CALs for people on several devices, Device CALs for shared devices.",
            },
            {
                q: "Does a CAL include the server?",
                a: "No.",
            },
            {
                q: "Can you recommend the mix?",
                a: "Yes. Send us your numbers through the quote form.",
            },
        ],
    },
    {
        slug: "project-visio-visual-studio-licences-explained",
        date: "2026-12-28",
        tag: "Microsoft",
        title: "Project, Visio and Visual Studio: Which Edition Does Your Team Need?",
        shortTitle: "Project, Visio and Visual Studio",
        description:
            "Choosing between Project Standard and Professional 2024, Visio LTSC Standard and Professional 2024, and Visual Studio Professional 2026 for your business.",
        category: { slug: "project-visio-visual-studio", label: "Project, Visio and Visual Studio" },
        intro:
            "NeuroStore lists three desktop and developer products that are often bought together by planning, design and development teams. Each has two levels, and the licensing unit differs.",
        sections: [
            {
                h: "Project Standard or Professional",
                p: [
                    "Both plan, schedule and track projects on a desktop. Professional adds team planning and collaboration features, including connection to Project Server or Project Online for shared plans. Choose Standard for one person planning alone, and Professional when plans are shared.",
                ],
            },
            {
                h: "Visio Standard or Professional",
                p: [
                    "Visio Standard covers flowcharts, org charts and basic diagrams. Visio Professional adds more templates and shapes and data-linked diagrams for technical and process work.",
                ],
            },
            {
                h: "Visual Studio Professional",
                p: [
                    "Visual Studio Professional is the development environment for building apps and services. It is licensed per user, so each developer needs a licence.",
                ],
            },
            {
                h: "Per device or per user",
                list: [
                    "Project and Visio LTSC 2024 licences are assigned per device.",
                    "Visual Studio Professional is per user.",
                    "All the listings are perpetual, so you buy once for the version shown.",
                ],
            },
            {
                h: "How to order",
                p: [
                    "Send us the number of planners, diagram authors and developers, and the editions you want.",
                ],
            },
        ],
        faqs: [
            {
                q: "Are these perpetual licences?",
                a: "Yes. Each listing is perpetual for the version in its name.",
            },
            {
                q: "Is Visual Studio per user?",
                a: "Yes.",
            },
            {
                q: "Which Project edition for a team?",
                a: "Professional, if plans are shared through Project Server or Project Online.",
            },
            {
                q: "Is Visio included in Project?",
                a: "No. They are separate products.",
            },
            {
                q: "Can you quote a mix?",
                a: "Yes.",
            },
        ],
    },
    {
        slug: "cybersecurity-services-for-small-business-india",
        date: "2026-12-28",
        tag: "Security",
        title: "Endpoint, SaaS Security and Awareness Training: What Your Business Needs",
        shortTitle: "Cybersecurity services",
        description:
            "Endpoint security, SaaS security and security awareness training explained for Indian businesses, and how to size each service for a quote.",
        category: { slug: "cybersecurity-services", label: "Cybersecurity services" },
        intro:
            "Three of the most common ways businesses get hit are infected devices, compromised cloud accounts and staff who click the wrong link. NeuroStore lists a service for each. They work best together.",
        sections: [
            {
                h: "Endpoint security",
                p: [
                    "Endpoint security protects laptops, desktops and servers from malware and ransomware. Count the devices you want to cover, and tell us whether you also want detection and response, where a team watches for threats and helps you act.",
                ],
            },
            {
                h: "SaaS security",
                p: [
                    "Email and collaboration tools, such as Microsoft 365, are a common way in for attackers. SaaS security watches these applications for phishing, malicious links and risky sharing. Give us your user numbers and the applications to cover.",
                ],
            },
            {
                h: "Security awareness training",
                p: [
                    "Training teaches staff to spot phishing and unsafe habits, usually with simulated phishing tests so you can see progress. It is usually priced per user.",
                ],
            },
            {
                h: "Sizing a quote",
                list: [
                    "Number of users.",
                    "Number and type of devices, including servers.",
                    "The cloud applications you use.",
                    "Whether you need monitoring and response, or protection only.",
                ],
            },
            {
                h: "Pair it with backup",
                p: [
                    "Security reduces the chance of an incident, and backup lets you recover when one happens anyway. See our backup category for the recovery side.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is endpoint security the same as antivirus?",
                a: "It usually goes further, with detection and response. Tell us what you have today.",
            },
            {
                q: "Do these cover Microsoft 365?",
                a: "SaaS security is designed for applications such as Microsoft 365.",
            },
            {
                q: "How is training priced?",
                a: "Usually per user.",
            },
            {
                q: "Can I buy only one service?",
                a: "Yes.",
            },
            {
                q: "How do I get a price?",
                a: "Use the quote form with your numbers.",
            },
        ],
    },
    {
        slug: "rmm-and-psa-for-it-service-providers",
        date: "2026-12-28",
        tag: "IT Operations",
        title: "RMM and PSA: The Tools That Run an IT Service Business",
        shortTitle: "RMM and PSA explained",
        description:
            "Remote Monitoring and Management (RMM) and Professional Services Automation (PSA) explained for IT service providers and internal IT teams.",
        category: { slug: "it-operations-services", label: "IT operations services" },
        intro:
            "Managing many customers or many offices from a small team needs two kinds of software. One looks after the devices, and the other looks after the work and the billing.",
        sections: [
            {
                h: "RMM: look after the devices",
                p: [
                    "Remote Monitoring and Management installs a small agent on each computer and server. Your team can then monitor health, deploy patches, run scripts and fix problems remotely. It is usually priced by managed device.",
                ],
            },
            {
                h: "PSA: run the business",
                p: [
                    "Professional Services Automation handles tickets, time tracking, projects, contracts and invoicing. It is usually priced by technician or user.",
                ],
            },
            {
                h: "Why connect them",
                list: [
                    "An alert from a device creates a ticket automatically.",
                    "Technician time goes onto the right invoice.",
                    "Reports show which customers cost the most to support.",
                ],
            },
            {
                h: "What to tell us",
                list: [
                    "Number of managed devices and operating systems.",
                    "Number of technicians.",
                    "What you use today.",
                ],
            },
            {
                h: "Who needs them",
                p: [
                    "Managed service providers use both every day. Internal IT teams with several offices often start with RMM, and add a PSA as the service desk grows.",
                ],
            },
        ],
        faqs: [
            {
                q: "What is the difference between RMM and PSA?",
                a: "RMM manages devices. PSA manages tickets, time and billing.",
            },
            {
                q: "How is RMM priced?",
                a: "Usually by managed device.",
            },
            {
                q: "How is PSA priced?",
                a: "Usually by technician or user.",
            },
            {
                q: "Can I buy only one?",
                a: "Yes.",
            },
            {
                q: "Can you quote both together?",
                a: "Yes.",
            },
        ],
    },
    {
        slug: "ai-workstations-for-local-ai-in-india",
        date: "2026-12-28",
        tag: "AI Hardware",
        title: "Running AI Locally: What to Look for in an AI Workstation",
        shortTitle: "AI workstation guide",
        description:
            "Why teams run AI models on local workstations, how memory decides which models fit, and what to check before buying an AI PC in India.",
        category: { slug: "ai-workstations", label: "AI workstations" },
        intro:
            "Many teams want to use AI on confidential documents without sending them to a cloud service. A local AI workstation makes that possible. NeuroStore lists the AI PC M5 Series with an AMD Ryzen AI Max+ 395 processor, 128 GB of memory and a 1 TB SSD, sold per unit.",
        sections: [
            {
                h: "Why run AI locally",
                list: [
                    "Sensitive data stays on your premises.",
                    "No per-use cloud charges.",
                    "Works without an internet connection.",
                    "Predictable performance for daily work.",
                ],
            },
            {
                h: "Memory decides what fits",
                p: [
                    "Models need to fit in memory to run well. A machine with plenty of memory that the processor and its graphics can share can run larger models than a typical office PC. Find out the size of the models you want to use before you choose.",
                ],
            },
            {
                h: "What it is not for",
                p: [
                    "Training very large models from scratch needs data-centre hardware. A workstation is best for running and fine-tuning models, and for daily AI-assisted work.",
                ],
            },
            {
                h: "Buying for a team",
                p: [
                    "Decide whether you want one shared machine or one per person, and check that your software uses the processor and memory well. Ask us about the operating system and software you need.",
                ],
            },
            {
                h: "How to order",
                p: [
                    "Send us your use case and quantity through the quote form.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is the AI PC sold per unit?",
                a: "Yes.",
            },
            {
                q: "Can it run large language models?",
                a: "The large memory suits running many models locally. Tell us which models you plan to use.",
            },
            {
                q: "Can I get other specifications?",
                a: "Contact us and we will check availability.",
            },
            {
                q: "Is software included?",
                a: "Ask us. Tell us the software you need and we will quote it together.",
            },
            {
                q: "Is local AI private?",
                a: "Data processed on the machine stays on it, subject to the software you run.",
            },
        ],
    },
    {
        slug: "adobe-coldfusion-and-indesign-server-licensing",
        date: "2026-12-28",
        tag: "Adobe",
        title: "Adobe ColdFusion and InDesign Server: How They Are Licensed",
        shortTitle: "ColdFusion and InDesign Server",
        description:
            "How Adobe ColdFusion Standard and Enterprise and InDesign Server are licensed: what is counted, and what to tell us before you ask for a quote.",
        category: { slug: "adobe-web-and-servers", label: "Adobe web and server products" },
        intro:
            "ColdFusion and InDesign Server are server products, so they are not counted per person like most Adobe tools. Reading the licensing unit before you order avoids buying the wrong quantity.",
        sections: [
            {
                h: "ColdFusion Standard and Enterprise",
                p: [
                    "ColdFusion Standard suits smaller and single-server deployments. ColdFusion Enterprise adds features for larger and multi-server deployments, such as clustering and enhanced administration.",
                ],
            },
            {
                h: "What is counted",
                p: [
                    "ColdFusion listings are licensed on a technical basis, such as cores or instances, and the product page shows the unit. Check it and tell us about your servers.",
                ],
            },
            {
                h: "InDesign Server",
                p: [
                    "InDesign Server runs InDesign's layout engine on a server with no desktop interface, for automating catalogues and reports. It is licensed per server.",
                ],
            },
            {
                h: "Dreamweaver in this category",
                p: [
                    "Dreamweaver is licensed per user, in teams and enterprise forms, and some teams listings include Adobe Stock standard assets.",
                ],
            },
            {
                h: "How to get a quote",
                p: [
                    "Adobe products are quote-based. Tell us the product, the number of licences, the programme (Commercial, Education or new customer) and the term, and we reply with pricing. Prices are before GST.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is ColdFusion licensed per user?",
                a: "No. It is licensed on a technical basis, such as cores or instances, as shown on the product page.",
            },
            {
                q: "Is InDesign Server per user?",
                a: "No. Per server.",
            },
            {
                q: "Which ColdFusion edition?",
                a: "Standard for small deployments, Enterprise for larger ones.",
            },
            {
                q: "Is Dreamweaver included?",
                a: "It is a separate per-user listing.",
            },
            {
                q: "How long is the term?",
                a: "Most listings are 12 months.",
            },
        ],
    },
    {
        slug: "adobe-premiere-after-effects-teams-buying-guide",
        date: "2026-12-28",
        tag: "Adobe",
        title: "Adobe Premiere, After Effects and Audition: Buying for a Video Team",
        shortTitle: "Adobe video and audio tools",
        description:
            "Choosing between Premiere, After Effects, Audition, Animate and Premiere Elements for a video team, and when All Apps costs less.",
        category: { slug: "adobe-video-audio", label: "Adobe video and audio" },
        intro:
            "Video teams rarely use only one Adobe tool. Whether to buy single apps or the full Creative Cloud set depends on how many applications each person really uses.",
        sections: [
            {
                h: "What each tool does",
                list: [
                    "Premiere: video editing.",
                    "After Effects: motion graphics and visual effects.",
                    "Audition: recording and cleaning audio.",
                    "Animate: animation and interactive content.",
                    "Premiere Elements: simpler editing for basic projects.",
                ],
            },
            {
                h: "Single app or All Apps",
                p: [
                    "An editor who only cuts video may need just Premiere. A team that also uses Photoshop, Illustrator and After Effects will often pay less with Creative Cloud All Apps. Count the apps each person uses.",
                ],
            },
            {
                h: "Teams or enterprise",
                p: [
                    "Teams listings suit small and mid-sized teams. Enterprise listings suit larger organisations that want enterprise administration.",
                ],
            },
            {
                h: "Edition numbers and stock",
                p: [
                    "Some listings show an edition number, such as Edition 4. Match it to your previous order when renewing. Listings with Adobe Stock standard assets include a stock allowance.",
                ],
            },
            {
                h: "How to get a quote",
                p: [
                    "Adobe products are quote-based. Tell us the product, the number of licences, the programme (Commercial, Education or new customer) and the term, and we reply with pricing. Prices are before GST.",
                ],
            },
        ],
        faqs: [
            {
                q: "Do I need a powerful computer?",
                a: "Video and effects work is demanding. Check Adobe's system requirements.",
            },
            {
                q: "Premiere or Premiere Elements?",
                a: "Premiere is the professional editor. Elements is simpler.",
            },
            {
                q: "Is After Effects in All Apps?",
                a: "Yes.",
            },
            {
                q: "Can a licence be used on two computers?",
                a: "Adobe sets the rules. Ask us if you need to confirm.",
            },
            {
                q: "What is Edition 4?",
                a: "A version of the Adobe offer. Match your previous order.",
            },
        ],
    },
    {
        slug: "adobe-photoshop-lightroom-business-buying-guide",
        date: "2026-12-28",
        tag: "Adobe",
        title: "Adobe Photoshop and Lightroom for Business: Which One, or Both?",
        shortTitle: "Photoshop and Lightroom for business",
        description:
            "Photoshop, Lightroom, Lightroom Classic and Photoshop Elements compared for businesses and photo teams, with tips for buying.",
        category: { slug: "adobe-photo-imaging", label: "Adobe Photoshop and Lightroom" },
        intro:
            "Photoshop and Lightroom are often confused. They do different jobs, and many teams need both.",
        sections: [
            {
                h: "Photoshop",
                p: [
                    "Photoshop is for detailed retouching, design and compositing.",
                ],
            },
            {
                h: "Lightroom and Lightroom Classic",
                p: [
                    "Lightroom is built for managing and adjusting large numbers of photographs and stores them in the cloud. Lightroom Classic keeps the catalogue on your own computer. Listings that say Lightroom with Classic include both.",
                ],
            },
            {
                h: "Photoshop Elements",
                p: [
                    "Elements is a simpler editor for basic photo projects, offered to organisations in the enterprise listings.",
                ],
            },
            {
                h: "Compare the cost",
                p: [
                    "If your team also uses other Adobe apps, compare two single apps against Creative Cloud All Apps.",
                ],
            },
            {
                h: "How to get a quote",
                p: [
                    "Adobe products are quote-based. Tell us the product, the number of licences, the programme (Commercial, Education or new customer) and the term, and we reply with pricing. Prices are before GST.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is Photoshop included in Lightroom?",
                a: "No. They are separate.",
            },
            {
                q: "Classic or cloud Lightroom?",
                a: "Classic for local catalogues, Lightroom for cloud storage.",
            },
            {
                q: "Is Elements for business?",
                a: "It is available in the enterprise listings.",
            },
            {
                q: "Do I need Adobe Stock?",
                a: "Only if you license stock images.",
            },
            {
                q: "Teams or enterprise?",
                a: "By organisation size.",
            },
        ],
    },
    {
        slug: "adobe-illustrator-indesign-express-for-business",
        date: "2026-12-28",
        tag: "Adobe",
        title: "Adobe Illustrator, InDesign and Express: Choosing the Right Design Tool",
        shortTitle: "Adobe design and layout tools",
        description:
            "Illustrator, InDesign, InCopy, Adobe Express and 3D tools compared for design and marketing teams in India.",
        category: { slug: "adobe-design-layout", label: "Adobe design and layout" },
        intro:
            "Design teams and marketing teams need different tools. Buying the right one for each role avoids paying for software that is not used.",
        sections: [
            {
                h: "Illustrator, InDesign and InCopy",
                p: [
                    "Illustrator creates logos, icons and illustrations. InDesign lays out brochures, reports and e-books. InCopy lets writers edit text inside an InDesign layout without changing the design.",
                ],
            },
            {
                h: "Adobe Express",
                p: [
                    "Express is a simple tool for quick social posts and flyers, suited to staff without design skills.",
                ],
            },
            {
                h: "3D and specialist tools",
                p: [
                    "Dimension, Fresco and the Substance 3D products serve 3D and digital painting work. Buy them only for roles that need them.",
                ],
            },
            {
                h: "All Apps or single apps",
                p: [
                    "If designers use three or more Adobe applications, All Apps is usually better value.",
                ],
            },
            {
                h: "How to get a quote",
                p: [
                    "Adobe products are quote-based. Tell us the product, the number of licences, the programme (Commercial, Education or new customer) and the term, and we reply with pricing. Prices are before GST.",
                ],
            },
        ],
        faqs: [
            {
                q: "What is InCopy for?",
                a: "Editing text in an InDesign layout without changing the design.",
            },
            {
                q: "Express or Illustrator?",
                a: "Express for simple designs, Illustrator for professional vector work.",
            },
            {
                q: "Is XD still sold?",
                a: "Check the product page for the current offer.",
            },
            {
                q: "Teams or enterprise?",
                a: "By organisation size and admin needs.",
            },
            {
                q: "Can I mix products?",
                a: "Yes.",
            },
        ],
    },
    {
        slug: "adobe-captivate-framemaker-robohelp-guide",
        date: "2026-12-28",
        tag: "Adobe",
        title: "Adobe Captivate, FrameMaker and RoboHelp: Tools for Training and Documentation",
        shortTitle: "Captivate, FrameMaker and RoboHelp",
        description:
            "Which Adobe tool for e-learning, technical manuals and help systems: Captivate, FrameMaker, RoboHelp and Technical Suite.",
        category: { slug: "adobe-elearning-technical", label: "Adobe e-learning and technical communication" },
        intro:
            "Training teams and technical writers use a different set of Adobe tools from designers. Picking the right one saves time.",
        sections: [
            {
                h: "Captivate",
                p: [
                    "Captivate builds interactive e-learning, including simulations, quizzes and responsive courses.",
                ],
            },
            {
                h: "FrameMaker",
                p: [
                    "FrameMaker is for long, structured documents such as manuals and standards.",
                ],
            },
            {
                h: "RoboHelp",
                p: [
                    "RoboHelp creates help systems and knowledge bases. RoboHelp Server publishes them online.",
                ],
            },
            {
                h: "Technical Suite",
                p: [
                    "Technical Suite bundles the technical authoring tools into one licence, which suits writers who use several of them.",
                ],
            },
            {
                h: "How to get a quote",
                p: [
                    "Adobe products are quote-based. Tell us the product, the number of licences, the programme (Commercial, Education or new customer) and the term, and we reply with pricing. Prices are before GST.",
                ],
            },
        ],
        faqs: [
            {
                q: "Which tool for e-learning?",
                a: "Captivate.",
            },
            {
                q: "Is Technical Suite cheaper?",
                a: "Ask us to compare with the tools you use.",
            },
            {
                q: "Do I need a server product?",
                a: "Only if you publish centrally.",
            },
            {
                q: "Teams or enterprise?",
                a: "By organisation size.",
            },
            {
                q: "What is the term?",
                a: "Most listings are 12 months.",
            },
        ],
    },
];

export const getPost = (slug) => BLOG_POSTS.find((p) => p.slug === slug);

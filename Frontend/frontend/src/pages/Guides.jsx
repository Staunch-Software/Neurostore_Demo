import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import QuickQuoteForm from '../components/QuickQuoteForm';
import { GUIDES, GUIDES_UPDATED, getGuide } from '../guides';
import { getAnswer } from '../answers';
import Byline from '../components/Byline';
import { articleSchema, breadcrumbSchema, faqSchema, personSchema, reviewedPageSchema, trimMeta } from '../seoSchema';
import './Guides.css';

const SITE = 'https://neurostore.in';

export const GuidesIndex = () => (
    <>
        <SEO
            title="Buying Guides: Windows 10 ESU, SQL Server ESU, Windows Server Licensing | NeuroStore"
            description={trimMeta('Plain-language buying guides for Indian businesses: Windows 10 ESU, SQL Server 2014 ESU and Windows Server licensing, with links to current products.')}
            jsonLd={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }])]}
        />
        <div className="guide-page">
            <div className="guide-container">
                <nav className="guide-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link><ChevronRight size={14} /><span>Guides</span>
                </nav>
                <h1 className="guide-title">Software licensing guides</h1>
                <p className="guide-intro">
                    Short, practical guides to help Indian businesses choose the right Microsoft licences.
                    Each guide links to the matching products and a quote form.
                </p>
                <ul className="guide-list">
                    {GUIDES.map((g) => (
                        <li key={g.slug}>
                            <Link to={`/guides/${g.slug}`}>
                                <strong>{g.title}</strong>
                                <span>{g.description}</span>
                                <em>Read the guide <ArrowRight size={14} /></em>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </>
);

export const GuidePage = () => {
    const { guideSlug } = useParams();
    const guide = getGuide(guideSlug);

    if (!guide) {
        return (
            <>
                <SEO title="Guide not found | NeuroStore" description="This guide is not available." noindex />
                <div className="guide-page"><div className="guide-container">
                    Guide not found. <Link to="/guides">See all guides</Link>
                </div></div>
            </>
        );
    }

    const url = `${SITE}/guides/${guide.slug}`;
    const others = GUIDES.filter((g) => g.slug !== guide.slug);

    return (
        <>
            <SEO
                title={`${guide.title} | NeuroStore`}
                description={trimMeta(guide.description)}
                ogType="article"
                jsonLd={[
                    articleSchema({ title: guide.title, description: guide.description, url, datePublished: GUIDES_UPDATED, slug: guide.slug }),
                    personSchema(),
                    reviewedPageSchema(url),
                    faqSchema(guide.faqs),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Guides', path: '/guides' },
                        { name: guide.shortTitle, path: `/guides/${guide.slug}` },
                    ]),
                ].filter(Boolean)}
            />
            <div className="guide-page">
                <div className="guide-container">
                    <nav className="guide-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link><ChevronRight size={14} />
                        <Link to="/guides">Guides</Link><ChevronRight size={14} />
                        <span>{guide.shortTitle}</span>
                    </nav>

                    <article>
                        <h1 className="guide-title">{guide.title}</h1>
                        <p className="guide-meta">Updated {new Date(GUIDES_UPDATED).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                        <Byline />
                        {getAnswer(guide.slug) && (
                            <p className="short-answer"><strong>Short answer:</strong> {getAnswer(guide.slug)}</p>
                        )}
                        <p className="guide-intro">{guide.intro}</p>

                        <Link className="guide-cta" to={`/category/${guide.category.slug}`}>
                            View {guide.category.label} <ArrowRight size={16} />
                        </Link>

                        {guide.sections.map((s) => (
                            <section key={s.h}>
                                <h2>{s.h}</h2>
                                {(s.p || []).map((t) => <p key={t}>{t}</p>)}
                                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                            </section>
                        ))}

                        <section>
                            <h2>Frequently asked questions</h2>
                            {guide.faqs.map((f) => (
                                <details className="guide-faq" key={f.q}>
                                    <summary>{f.q}</summary>
                                    <p>{f.a}</p>
                                </details>
                            ))}
                        </section>
                    </article>

                    <QuickQuoteForm
                        id="guide-quote"
                        source={`guide_${guide.slug}`}
                        product={guide.category.label}
                        title="Get a quote"
                        subtitle="Tell us your quantity or server details and our team will email you a quote."
                    />

                    <section className="guide-more">
                        <h2>More guides</h2>
                        <ul>
                            {others.map((g) => (
                                <li key={g.slug}><Link to={`/guides/${g.slug}`}>{g.title}</Link></li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </>
    );
};

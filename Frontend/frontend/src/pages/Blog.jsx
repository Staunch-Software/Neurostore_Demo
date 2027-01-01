import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import QuickQuoteForm from '../components/QuickQuoteForm';
import { BLOG_POSTS, getPost } from '../blog';
import { getGuide } from '../guides';
import { getAnswer } from '../answers';
import Byline from '../components/Byline';
import { blogPostingSchema, blogSchema, blogListSchema, breadcrumbSchema, faqSchema, organizationSchema, personSchema, reviewedPageSchema, trimMeta } from '../seoSchema';
import './Guides.css';

const SITE = 'https://neurostore.in';

// Blog post -> related buying guide (optional internal link).
const RELATED_GUIDE = {
    'windows-10-end-of-support-checklist': 'windows-10-esu-india',
    'windows-server-2025-vs-2022-vs-2019': 'windows-server-licensing-india',
    'sql-server-standard-licensing-cores-vs-cal': 'sql-server-2014-esu-india',
    'windows-11-upgrade-planning-for-business': 'windows-10-esu-india',
    'windows-server-licensing-mistakes': 'windows-server-licensing-india',
};

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const BlogIndex = () => (
    <>
        <SEO
            title="NeuroStore Blog: Software Licensing Tips for Indian Businesses"
            description={trimMeta('Practical articles on Windows, Windows Server, SQL Server, Office, Adobe and backup for Indian businesses, with links to current products.')}
            jsonLd={[
                organizationSchema(),
                blogSchema(BLOG_POSTS),
                blogListSchema(BLOG_POSTS),
                breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]),
            ]}
        />
        <div className="guide-page">
            <div className="guide-container">
                <nav className="guide-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link><ChevronRight size={14} /><span>Blog</span>
                </nav>
                <h1 className="guide-title">NeuroStore Blog</h1>
                <p className="guide-intro">
                    Practical tips on software licensing, security and backup for Indian businesses.
                    Looking for step-by-step explainers? See our <Link to="/guides">buying guides</Link>.
                </p>
                <ul className="guide-list">
                    {BLOG_POSTS.map((p) => (
                        <li key={p.slug}>
                            <Link to={`/blog/${p.slug}`}>
                                <strong>{p.title}</strong>
                                <span>{p.tag} · {fmt(p.date)}</span>
                                <span>{p.description}</span>
                                <em>Read the article <ArrowRight size={14} /></em>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </>
);

export const BlogPostPage = () => {
    const { postSlug } = useParams();
    const post = getPost(postSlug);

    if (!post) {
        return (
            <>
                <SEO title="Article not found | NeuroStore" description="This article is not available." noindex />
                <div className="guide-page"><div className="guide-container">
                    Article not found. <Link to="/blog">See all articles</Link>
                </div></div>
            </>
        );
    }

    const url = `${SITE}/blog/${post.slug}`;
    const others = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
    const guide = getGuide(RELATED_GUIDE[post.slug]);

    return (
        <>
            <SEO
                title={`${post.title} | NeuroStore`}
                description={trimMeta(post.description)}
                ogType="article"
                jsonLd={[
                    organizationSchema(),
                    blogPostingSchema(post, { url }),
                    personSchema(),
                    reviewedPageSchema(url),
                    faqSchema(post.faqs),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Blog', path: '/blog' },
                        { name: post.shortTitle, path: `/blog/${post.slug}` },
                    ]),
                ].filter(Boolean)}
            />
            <div className="guide-page">
                <div className="guide-container">
                    <nav className="guide-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link><ChevronRight size={14} />
                        <Link to="/blog">Blog</Link><ChevronRight size={14} />
                        <span>{post.shortTitle}</span>
                    </nav>

                    <article>
                        <h1 className="guide-title">{post.title}</h1>
                        <p className="guide-meta">
                            {post.tag} · Published {fmt(post.date)}
                            {post.updated && post.updated !== post.date ? ` · Updated ${fmt(post.updated)}` : ''}
                        </p>
                        <Byline />
                        {getAnswer(post.slug) && (
                            <p className="short-answer"><strong>Short answer:</strong> {getAnswer(post.slug)}</p>
                        )}
                        <p className="guide-intro">{post.intro}</p>

                        <Link className="guide-cta" to={`/category/${post.category.slug}`}>
                            View {post.category.label} <ArrowRight size={16} />
                        </Link>

                        {post.sections.map((s) => (
                            <section key={s.h}>
                                <h2>{s.h}</h2>
                                {(s.p || []).map((t) => <p key={t}>{t}</p>)}
                                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                            </section>
                        ))}

                        {guide && (
                            <p>Related guide: <Link to={`/guides/${guide.slug}`}>{guide.title}</Link></p>
                        )}

                        <section>
                            <h2>Frequently asked questions</h2>
                            {post.faqs.map((f) => (
                                <details className="guide-faq" key={f.q}>
                                    <summary>{f.q}</summary>
                                    <p>{f.a}</p>
                                </details>
                            ))}
                        </section>
                    </article>

                    <QuickQuoteForm
                        id="blog-quote"
                        source={`blog_${post.slug}`}
                        product={post.category.label}
                        title="Get a quote"
                        subtitle="Tell us your quantity or requirements and our team will email you a quote."
                    />

                    <section className="guide-more">
                        <h2>More articles</h2>
                        <ul>
                            {others.map((p) => (
                                <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link></li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </>
    );
};

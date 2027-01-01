import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import { getAuthor } from '../authors';
import { BLOG_POSTS } from '../blog';
import { GUIDES } from '../guides';
import { breadcrumbSchema, organizationSchema, personSchema } from '../seoSchema';
import './Guides.css';

export default function Author() {
    const { authorSlug } = useParams();
    const author = getAuthor(authorSlug);

    if (!author) {
        return (
            <>
                <SEO title="Author not found | NeuroStore" description="This author page is not available." noindex />
                <div className="guide-page"><div className="guide-container">Author not found. <Link to="/blog">See all articles</Link></div></div>
            </>
        );
    }

    return (
        <>
            <SEO
                title={`${author.name}, ${author.jobTitle} | NeuroStore`}
                description={`${author.name} reviews NeuroStore's guides and articles on Microsoft and Adobe licensing for accuracy. ${author.bio || ''}`.slice(0, 155)}
                jsonLd={[
                    organizationSchema(),
                    personSchema(author),
                    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: author.name, path: `/author/${author.slug}` }]),
                ]}
            />
            <div className="guide-page">
                <div className="guide-container">
                    <nav className="guide-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link><ChevronRight size={14} /><span>{author.name}</span>
                    </nav>
                    <article>
                        <h1 className="guide-title">{author.name}</h1>
                        <p className="guide-meta">{author.jobTitle}, Staunch Technologies Pvt Ltd (NeuroStore). Reviews NeuroStore guides and articles for accuracy.</p>
                        {author.bio && <p className="guide-intro">{author.bio}</p>}
                        {author.credentials?.length > 0 && (
                            <section><h2>Credentials and experience</h2><ul>{author.credentials.map((c) => <li key={c}>{c}</li>)}</ul></section>
                        )}
                        {author.linkedin && <p><a href={author.linkedin} rel="me noopener" target="_blank">{author.name} on LinkedIn</a></p>}
                        <section>
                            <h2>Guides and articles reviewed</h2>
                            <ul>
                                {GUIDES.map((g) => <li key={g.slug}><Link to={`/guides/${g.slug}`}>{g.title}</Link></li>)}
                                {BLOG_POSTS.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link></li>)}
                            </ul>
                        </section>
                    </article>
                </div>
            </div>
        </>
    );
}

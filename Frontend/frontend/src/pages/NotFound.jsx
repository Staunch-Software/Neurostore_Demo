import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

// Shown for any URL that matches no route. Prerendered to dist/404.html, which nginx
// serves with a real 404 status, so search engines never index it as a duplicate of home.
const NotFound = () => (
  <>
    <SEO
      title="Page not found | NeuroStore"
      description="The page you are looking for does not exist on NeuroStore."
      noindex
    />
    <main className="not-found-page" style={{ maxWidth: 720, margin: '0 auto', padding: '80px 20px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: 12 }}>Page not found</h1>
      <p style={{ color: '#555', marginBottom: 28 }}>
        This page doesn&apos;t exist or has moved. Try the catalog, or ask us for a quote.
      </p>
      <p style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/">Home</Link>
        <Link to="/products">All products</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/contact">Contact us</Link>
      </p>
    </main>
  </>
);

export default NotFound;

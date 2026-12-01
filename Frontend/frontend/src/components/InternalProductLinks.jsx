import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { isQuoteOnly } from '../pricing';
import { productSlug } from '../catalog';
import '../pages/ProductExtras.css';

const hashSeed = (value) => {
    let hash = 0;
    for (const char of String(value)) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    return hash;
};

export const selectPageProducts = (products, seed, limit = 8) => {
    if (!Array.isArray(products) || products.length === 0) return [];
    const start = hashSeed(seed) % products.length;
    const selected = [];
    const seen = new Set();

    for (let step = 0; step < products.length && selected.length < limit; step++) {
        const product = products[(start + step) % products.length];
        if (product && product.id != null && !seen.has(product.id)) {
            seen.add(product.id);
            selected.push(product);
        }
    }

    return selected;
};

const InternalProductLinks = ({
    products,
    seed,
    title = 'Explore related products',
    subtitle = 'Browse solutions that complement this page.',
}) => {
    const relatedProducts = selectPageProducts(products, seed, 8);

    if (relatedProducts.length === 0) return null;

    return (
        <section className="pd-extra-section internal-product-links" aria-label={title}>
            <h2>{title}</h2>
            <p className="pd-extra-note">{subtitle}</p>
            <div className="pd-related-grid">
                {relatedProducts.map((product) => (
                    <Link
                        className="pd-related-card"
                        to={`/products/${productSlug(product)}`}
                        key={product.id}
                        title={product.name}
                    >
                        <span className="pd-related-media">
                            {product.term && <span className="pd-related-chip">{product.term}</span>}
                            <img src={product.image} alt={product.name} loading="lazy" />
                        </span>
                        <span className="pd-related-body">
                            <span className="pd-related-name">{product.name}</span>
                            <span className="pd-related-price">
                                {isQuoteOnly(product) ? (
                                    <strong className="pd-related-quote">Price on Request</strong>
                                ) : (
                                    <>
                                        <strong>₹{Number(product.price).toLocaleString('en-IN')}</strong>
                                        <small>+ GST</small>
                                    </>
                                )}
                            </span>
                            <span className="pd-related-cta">View product <ArrowRight size={15} /></span>
                        </span>
                    </Link>
                ))}
            </div>
            <nav className="pd-context-links" aria-label="Explore NeuroStore">
                <Link to="/categories">All Categories</Link>
                <Link to="/products">All Products</Link>
                <Link to="/about">About NeuroStore</Link>
                <Link to="/">Home</Link>
            </nav>
        </section>
    );
};

export default InternalProductLinks;

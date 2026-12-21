import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { ShopContext } from './context/ShopContext';
import { isQuoteOnly } from '../pricing';
import { productSlug } from '../catalog';

const MAX_RESULTS = 6;

// Home-page search box. Same behaviour as the navbar search (live product results,
// click opens the product and is tracked for admin analytics), plus keyboard support.
const HeroSearch = () => {
    const { products } = useContext(ShopContext);
    const navigate = useNavigate();
    const wrapRef = useRef(null);
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);

    const results = useMemo(() => {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        if (words.length === 0 || !products) return [];
        const matches = products.filter((p) => {
            const haystack = `${p.name || ''} ${p.category || ''} ${p.brand || ''}`.toLowerCase();
            return words.every((w) => haystack.includes(w));
        });
        // Priced products first, so people see what they can buy online before quote-only SKUs
        return [...matches.filter((p) => !isQuoteOnly(p)), ...matches.filter((p) => isQuoteOnly(p))];
    }, [query, products]);

    // Close the dropdown on outside click
    useEffect(() => {
        const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', onDown);
        return () => document.removeEventListener('mousedown', onDown);
    }, []);

    const openProduct = (product) => {
        // Fire-and-forget search-click tracking, same as the navbar search
        try {
            const storedUser = JSON.parse(localStorage.getItem('neuroUser') || 'null');
            const headers = { 'Content-Type': 'application/json' };
            if (storedUser?.email) headers['User-Email'] = storedUser.email;
            fetch('/api/track/search', {
                method: 'POST',
                headers,
                body: JSON.stringify({ product_id: product.id, query }),
            }).catch(() => { });
        } catch { /* tracking must never block navigation */ }

        setOpen(false);
        setQuery('');
        setActive(-1);
        navigate(`/products/${productSlug(product)}`);
    };

    const submit = (e) => {
        e.preventDefault();
        if (results.length === 0) return;
        openProduct(results[active >= 0 ? active : 0]);
    };

    const onKeyDown = (e) => {
        const shown = Math.min(results.length, MAX_RESULTS);
        if (e.key === 'ArrowDown' && shown) { e.preventDefault(); setOpen(true); setActive((i) => (i + 1) % shown); }
        else if (e.key === 'ArrowUp' && shown) { e.preventDefault(); setActive((i) => (i <= 0 ? shown - 1 : i - 1)); }
        else if (e.key === 'Escape') { setOpen(false); setActive(-1); }
    };

    const showDropdown = open && query.trim().length > 0;

    return (
        <div className="storefront-search" ref={wrapRef}>
            <form className="storefront-search-prompt" role="search" onSubmit={submit} aria-label="Search the NeuroStore catalog">
                <Search size={20} aria-hidden="true" />
                <input
                    type="text"
                    className="storefront-search-input"
                    placeholder="What technology are you looking for?"
                    value={query}
                    autoComplete="off"
                    aria-label="Search products"
                    aria-expanded={showDropdown}
                    onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(-1); }}
                    onFocus={() => setOpen(true)}
                    onKeyDown={onKeyDown}
                />
                {query && (
                    <button type="button" className="storefront-search-clear" aria-label="Clear search" onClick={() => { setQuery(''); setActive(-1); }}>
                        <X size={16} />
                    </button>
                )}
                <button type="submit" className="storefront-search-submit">Search catalog</button>
            </form>

            {showDropdown && (
                <div className="storefront-search-results" role="listbox">
                    {results.length > 0 ? (
                        <>
                            {results.slice(0, MAX_RESULTS).map((product, i) => (
                                <div
                                    key={product.id}
                                    role="option"
                                    aria-selected={i === active}
                                    className={`storefront-search-item${i === active ? ' is-active' : ''}`}
                                    onMouseEnter={() => setActive(i)}
                                    onClick={() => openProduct(product)}
                                >
                                    {product.image && <img src={product.image} alt="" loading="lazy" />}
                                    <div className="storefront-search-info">
                                        <h4>{product.name}</h4>
                                        <p>{isQuoteOnly(product) ? 'Price on request' : `₹${Number(product.price).toLocaleString('en-IN')} + GST`}</p>
                                    </div>
                                </div>
                            ))}
                            {results.length > MAX_RESULTS && (
                                <div className="storefront-search-more">
                                    Showing {MAX_RESULTS} of {results.length} matches. Keep typing to narrow down.
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="storefront-search-empty">No products found. Try a different word, or request a quote.</div>
                    )}
                </div>
            )}
        </div>
    );
};

export default HeroSearch;

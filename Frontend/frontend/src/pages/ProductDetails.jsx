import React, { useContext, useState, useEffect, useMemo, useRef } from 'react';
import SEO from '../components/SEO';
import { productSchema, breadcrumbSchema, faqSchema, trimMeta } from '../seoSchema';
import { GUIDE_BY_CATEGORY } from '../guides';
import { trackEvent, trackAdsConversion } from '../adsTracking'; 
import { useParams, Link, useNavigate,  } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { ShopContext } from '../components/context/ShopContext';
import QuoteRequestModal from '../components/QuoteRequestModal';
import useLoginGate from '../components/useLoginGate';
import { isQuoteOnly } from '../pricing';
import { buildProductContent, getAdobeUnit, getCanonicalProduct, getCategory, getLicenceUnit, getProductVariants, isConsolidatedFamily, getRelatedProducts, getVariantLabel, productSlug } from '../catalog';
import { Phone, CheckCircle2, Truck, Package, ShieldCheck, Mail, ChevronLeft, ShoppingCart, Check, Heart, X, Plus, Minus, Trash2, ArrowRight, ShieldCheck as Shield, Smartphone, CreditCard, Building2, WalletCards } from 'lucide-react';
import './ProductDetails.css';
import './ProductExtras.css';
const ADS_ADD_TO_CART = 'AW-17996663122/PASTE_THE_VALUE_FROM_GOOGLE_ADS';

const generateSlug = (text) => {
    if (!text) return '';
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

const getBrandCode = (product) => product.brandCode || ({
    microsoft: 'MS',
    acronis: 'AC',
    'ai pc': 'AI PC',
    adobe: 'AD',
    docusign: 'DS'
}[product.brand?.toLowerCase()]);

const ProductDetails = () => {
    const { productName } = useParams();
    const { products, cartItems, addToCart, removeFromCart, updateCartItemCount, getTotalCartAmount, wishlistItems, toggleWishlist } = useContext(ShopContext);
    const navigate = useNavigate();
    const { requireLogin } = useLoginGate();

    const lastViewedProductId = useRef(null);
   
    const [activeTab, setActiveTab]       = useState('description');
    const [showModal, setShowModal]       = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess]   = useState(false);
    const [justAdded, setJustAdded]       = useState(false);
    const [wishlistAnim, setWishlistAnim] = useState(false);
    const [showCartDrawer, setShowCartDrawer] = useState(false);
    const [showQuote, setShowQuote] = useState(false);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const product = products.find((p) => (p.slug || generateSlug(p.name)) === productName);

    const category = useMemo(() => (product ? getCategory(product) : null), [product]);
    const extraContent = useMemo(() => (product ? buildProductContent(product) : null), [product]);
    const variants = useMemo(() => (product ? getProductVariants(product, products) : []), [product, products]);
    const relatedProducts = useMemo(
        () => (product ? getRelatedProducts(product, products, 8).slice(0, 8) : []),
        [product, products],
    );
    
    // GA4 View Item Tracking
    useEffect(() => {
        if (!product || product.id == null) return;

    // Prevent duplicate events for the same product
        if (lastViewedProductId.current === product.id) return;

        lastViewedProductId.current = product.id;

        window.dataLayer = window.dataLayer || [];

        window.dataLayer.push({
            ecommerce: null
        });

    window.dataLayer.push({
        event: "view_item",
        ecommerce: {
            currency: "INR",
            value: Number(product.price),
            items: [
                {
                    item_id: String(product.id),
                    item_name: product.name,
                    price: Number(product.price),
                    quantity: 1
                }
            ]
        }
    });

    console.log("GA4 View Item Event:", product.name);

}, [product?.id, product?.name, product?.price]);

    const productImages = Array.isArray(product?.images) && product.images.length > 0
        ? product.images
        : [product?.image].filter(Boolean);

    const activeImage = productImages[selectedImageIndex] || productImages[0] || product?.image;

    const handleAddToCart = () => {
        addToCart(product.id);
        setJustAdded(true);
        setShowCartDrawer(true);
        setTimeout(() => setJustAdded(false), 1800);
    };

    const handleWishlist = () => {
        toggleWishlist(product.id);
        setWishlistAnim(true);
        setTimeout(() => setWishlistAnim(false), 300);
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [productName]);

    useEffect(() => {
        if (showCartDrawer) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [showCartDrawer]);

    useEffect(() => {
        setSelectedImageIndex(0);
    }, [productName]);

    // Track product page view for admin analytics (fire-and-forget)
    useEffect(() => {
        if (!product) return;
        try {
            const storedUser = JSON.parse(localStorage.getItem('neuroUser') || 'null');
            const headers = { 'Content-Type': 'application/json' };
            if (storedUser?.email) headers['User-Email'] = storedUser.email;
            fetch('/api/track/view', {
                method: 'POST',
                headers,
                body: JSON.stringify({ product_id: product.id }),
            }).catch(() => {}); // silently ignore network errors
        // eslint-disable-next-line no-unused-vars, no-empty
        } catch (_) {}
    }, [product?.id]);

    if (!product) {
        // Product list empty (not loaded yet): neutral state, never noindex
        if (!products || products.length === 0) {
            return (
                <div className="product-not-found">
                    Loading product...
                </div>
            );
        }

        // Product list loaded, but this slug doesn't exist
        return (
            <>
                <SEO
                    title="Product not found | Neurostore"
                    description="This product is no longer available on Neurostore."
                    noindex
                />
                <div className="product-not-found">
                    Product not found! <Link to="/products">Go back</Link>
                </div>
            </>
        );
    }

    const inCart       = cartItems && cartItems[product.id] > 0;
    const cartCount    = cartItems?.[product.id] || 0;
    const isWishlisted = wishlistItems?.[product.id] > 0;
    const brandCode    = getBrandCode(product);
    const productId    = product.additionalInfo?.['Product ID'] || product.productId;
    const basePrice    = Number(product.price) || 0;
    const gstAmount    = basePrice * 0.18;
    const totalPrice   = basePrice + gstAmount;
    const formatPrice  = (amount) => amount.toLocaleString('en-IN', {
        minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
        maximumFractionDigits: 2,
    });

    const productUrl = `https://neurostore.in/products/${productName}`;
    // Microsoft units are derived (the feed says "Per user" for everything); other brands use the feed's MOQ.
    const licenceUnit = product.brand === 'Microsoft' ? getLicenceUnit(product) : '';
    const unitBadge = product.brand === 'Microsoft'
        ? (licenceUnit ? `Licensed ${licenceUnit.charAt(0).toLowerCase()}${licenceUnit.slice(1)}` : '')
        : product.brand === 'Adobe'
            ? (getAdobeUnit(product) ? `Licensed per ${getAdobeUnit(product).replace(/^per\s+/i, '').toLowerCase()}` : '')
            : (product.moq ? `MOQ: ${product.moq}` : '');
    const quoteOnly = isQuoteOnly(product);
    // Adobe licences are generated and delivered by Adobe after the order is processed: not instant.
    const isAdobeProduct = product.brand === 'Adobe';
    // DocuSign accounts are provisioned online by DocuSign after the order is confirmed: not instant either.
    const isDocusignProduct = product.brand === 'DocuSign';
    // Adobe SKU variants share one indexable family page (see getCanonicalProduct in catalog.js).
    const canonicalProduct = getCanonicalProduct(product, products);
    const canonicalPath = `/products/${productSlug(canonicalProduct)}`;
    const programmeVariants = variants.filter((v) => v.additionalInfo?.Agreement === product.additionalInfo?.Agreement);
    const consolidated = isConsolidatedFamily(product) && programmeVariants.length > 1 && product.family;
    const seoName = consolidated ? product.family.trim() : product.name;
    const seoTitle = `Buy ${seoName} Licence in India${quoteOnly ? ' - Get Quote' : ` - ₹${formatPrice(basePrice)} + GST`} | NeuroStore`;
    // Keep the useful tail (price, quote, delivery) intact; shorten only a very long product name.
    const descTail = consolidated
        ? `Genuine Adobe licence, ${programmeVariants.length} licensing levels and terms. Volume pricing on request, GST invoice.`
        : `Genuine ${product.brand || ''} licence, ${quoteOnly ? 'bulk quote on request' : `₹${formatPrice(basePrice)} + GST. Bulk quote`}, ${isAdobeProduct ? 'e-licence delivered by Adobe' : isDocusignProduct ? 'account provisioned by DocuSign' : 'instant email delivery'}.`.replace(/\s+/g, ' ');
    const seoDescription = `${trimMeta(seoName, 155 - descTail.length - 2)}: ${descTail}`;

    const handleQuoteClick = (source) => {
        trackEvent('quote_click', { lead_source: source, item_id: String(product.id), item_name: product.name, currency: 'INR', value: basePrice });
    };

    const cartProducts = products.filter(p => cartItems[p.id] > 0);
    const totalAmount  = getTotalCartAmount();
    const quoteProducts = cartProducts.filter(isQuoteOnly);
    const hasPricedItems = cartProducts.some((p) => !isQuoteOnly(p));
    const totalItems   = cartProducts.reduce((t, p) => t + cartItems[p.id], 0);

    const handleInquirySubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const inquiryData = {
            name:    e.target.name.value,
            email:   e.target.email.value,
            phone:   e.target.phone.value || 'Not Provided',
            product: `[Product Page Inquiry] ${product.name}`,
            message: e.target.message.value
        };
        try {
            const response = await fetch('https://neurostore.in/api/inquiry', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify(inquiryData)
            });
            if (response.ok) {
                trackEvent('generate_lead', { lead_source: 'product_inquiry_form', item_id: String(product.id), item_name: product.name, currency: 'INR', value: basePrice });
                setShowSuccess(true);
                setShowModal(false);
                e.target.reset();
            } else {
                alert('Failed to send inquiry.');
            }
        } catch (error) {
            console.error('Backend Error:', error);
            alert('Could not connect to the backend server.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const cartDrawer = createPortal(
        <>
            <div
                className={`cart-drawer-overlay ${showCartDrawer ? 'cart-drawer-overlay--open' : ''}`}
                onClick={() => setShowCartDrawer(false)}
            />
            <div className={`cart-drawer ${showCartDrawer ? 'cart-drawer--open' : ''}`}>
                <div className="cart-drawer__header">
                    <div className="cart-drawer__header-left">
                        <ShoppingCart size={20} />
                        <span>Your Cart</span>
                        {totalItems > 0 && <span className="cart-drawer__badge">{totalItems}</span>}
                    </div>
                    <button className="cart-drawer__close" onClick={() => setShowCartDrawer(false)}>
                        <X size={20} />
                    </button>
                </div>
                <div className="cart-drawer__body">
                    {cartProducts.length === 0 ? (
                        <div className="cart-drawer__empty">
                            <ShoppingCart size={48} color="#ddd" />
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        cartProducts.map(p => (
                            <div className="cart-drawer__item" key={p.id}>
                                <div className="cart-drawer__item-img">
                                    <img src={p.image} alt={p.name} />
                                </div>
                                <div className="cart-drawer__item-info">
                                    <p className="cart-drawer__item-name">{p.name}</p>
                                    <p className="cart-drawer__item-cat">{p.category}</p>
                                    <p className="cart-drawer__item-price">
                                        {isQuoteOnly(p)
                                            ? 'Price on Request'
                                            : `₹${(p.price * cartItems[p.id]).toLocaleString()}`}
                                    </p>
                                    <div className="cart-drawer__qty">
                                        <button onClick={() => removeFromCart(p.id)}>
                                            <Minus size={13} />
                                        </button>
                                        <span>{cartItems[p.id]}</span>
                                        <button onClick={() => addToCart(p.id)}>
                                            <Plus size={13} />
                                        </button>
                                        <button
                                            className="cart-drawer__remove"
                                            onClick={() => updateCartItemCount(0, p.id)}
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
                {cartProducts.length > 0 && (
                    <div className="cart-drawer__footer">
                        {hasPricedItems && (
                            <div className="cart-drawer__summary">
                                <div className="cart-drawer__summary-row">
                                    <span>Subtotal</span>
                                    <span>₹{totalAmount.toLocaleString()}</span>
                                </div>
                                <div className="cart-drawer__summary-row">
                                    <span>Tax (18%)</span>
                                    <span>₹{(totalAmount * 0.18).toLocaleString()}</span>
                                </div>
                                <div className="cart-drawer__summary-row cart-drawer__summary-row--total">
                                    <span>Total</span>
                                    <span>₹{(totalAmount * 1.18).toLocaleString()}</span>
                                </div>
                            </div>
                        )}
                        {quoteProducts.length > 0 && (
                            <button
                                className="cart-drawer__checkout-btn"
                                onClick={() => requireLogin(() => setShowQuote(true))}
                            >
                                Request Quote ({quoteProducts.length} item{quoteProducts.length > 1 ? 's' : ''}) <ArrowRight size={18} />
                            </button>
                        )}
                        {hasPricedItems && (
                            <button
                                className="cart-drawer__checkout-btn"
                                onClick={() => { setShowCartDrawer(false); navigate('/checkout'); }}
                            >
                                Proceed to Checkout <ArrowRight size={18} />
                            </button>
                        )}
                        <button
                            className="cart-drawer__view-btn"
                            onClick={() => { setShowCartDrawer(false); navigate('/cart'); }}
                        >
                            View Full Cart
                        </button>
                        <div className="cart-drawer__secure">
                            <Shield size={13} /> 256-bit SSL Secure Checkout
                        </div>
                    </div>
                )}
            </div>
        </>,
        document.body
    );

    return (
        <>
            <SEO
                title={seoTitle}
                description={seoDescription}
                keywords={`buy ${product.name} India, ${product.name} price India, ${product.name} online India, ${product.brand || ''} ${product.name}, ${product.category || ''} India, neurostore`}
                ogImage={product.image || "https://neurostore.in/og-image.webp"}
                ogType="product"
                canonical={canonicalPath}
                jsonLd={[
                    productSchema(product, { url: productUrl, sku: productId || product.id, images: productImages }),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Categories', path: '/categories' },
                        { name: category.title, path: `/category/${category.slug}` },
                        { name: product.name, path: `/products/${productName}` },
                    ]),
                    faqSchema(extraContent.faqs),
                ].filter(Boolean)}
            />
        <div className="product-details-wrapper">
            <div className="container">

                <Link to="/products" className="back-link">
                    <ChevronLeft size={16} /> Back
                </Link>

                <nav className="pd-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/categories">Categories</Link>
                    <span aria-hidden="true">/</span>
                    <Link to={`/category/${category.slug}`}>{category.title}</Link>
                    <span aria-hidden="true">/</span>
                    <span>{product.name}</span>
                </nav>

                <div className="pd-top-section">

                    <div className="pd-image-col">
                        <div className="pd-image-slider">
                            <div className="pd-main-image-wrap">
                                {productImages.length > 1 && (
                                    <button
                                        type="button"
                                        className="pd-slider-nav pd-slider-nav--prev"
                                        onClick={() => setSelectedImageIndex((selectedImageIndex - 1 + productImages.length) % productImages.length)}
                                        aria-label="Previous product image"
                                    >
                                        ‹
                                    </button>
                                )}
                                <img src={activeImage} alt={product.name} />
                                {productImages.length > 1 && (
                                    <button
                                        type="button"
                                        className="pd-slider-nav pd-slider-nav--next"
                                        onClick={() => setSelectedImageIndex((selectedImageIndex + 1) % productImages.length)}
                                        aria-label="Next product image"
                                    >
                                        ›
                                    </button>
                                )}
                            </div>

                            {productImages.length > 1 && (
                                <div className="pd-thumb-row">
                                    {productImages.map((img, index) => (
                                        <button
                                            key={`${product.id}-${index}`}
                                            type="button"
                                            className={`pd-thumb ${index === selectedImageIndex ? 'pd-thumb--active' : ''}`}
                                            onClick={() => setSelectedImageIndex(index)}
                                            aria-label={`Show product image ${index + 1}`}
                                        >
                                            <img src={img} alt={`${product.name} preview ${index + 1}`} />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="pd-info-col">

                        <div className="pd-title-row">
                            <div className="pd-heading-group">
                                {productId && (
                                    <span className="pd-product-id">
                                        Product ID: <strong>{brandCode ? `${brandCode} - ` : ''}{productId}</strong>
                                    </span>
                                )}
                                <h1 className="pd-title">{product.name}</h1>
                            </div>

                            {/* ── CHANGED: size 22→30, stroke #94a3b8→#475569, strokeWidth 2→2.5, button 48px→62px ── */}
                            <button
                                className={`pd-wishlist-btn ${isWishlisted ? 'pd-wishlist-btn--active' : ''} ${wishlistAnim ? 'pd-wishlist-btn--pop' : ''}`}
                                onClick={handleWishlist}
                                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                            >
                                <Heart
                                    size={30}
                                    fill={isWishlisted ? '#ef4444' : 'none'}
                                    stroke={isWishlisted ? '#ef4444' : '#475569'}
                                    strokeWidth={2.5}
                                />
                            </button>
                        </div>

                        <p className="pd-short-desc">{product.shortDescription}</p>

                        <div className="pd-price-row-box">
                            <div className="pd-price-topline">
                                {isQuoteOnly(product) ? (
                                    <div className="pd-enquiry-price">Pricing available on request</div>
                                ) : (
                                    <div className="pd-price-main">
                                        <span className="pd-currency">₹</span>
                                        <span className="pd-amount">{formatPrice(basePrice)}</span>
                                        <span className="pd-gst">+ 18% GST</span>
                                    </div>
                                )}
                                <div className="pd-license-badge">
                                    <span>{isAdobeProduct ? 'E-licence delivered by Adobe' : isDocusignProduct ? 'Account provisioned by DocuSign' : '⚡ Instant Digital Activation'}</span>
                                </div>
                            </div>
                            {!isQuoteOnly(product) && (
                                <div className="pd-price-breakdown">
                                    <div className="pd-price-item">
                                        <span>Product price</span>
                                        <strong>₹{formatPrice(basePrice)}</strong>
                                    </div>
                                    <div className="pd-price-item">
                                        <span>GST (18%)</span>
                                        <strong>₹{formatPrice(gstAmount)}</strong>
                                    </div>
                                    <div className="pd-price-item pd-total-item">
                                        <span>Total payable</span>
                                        <strong>₹{formatPrice(totalPrice)}</strong>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="pd-stock-status" role="status" aria-label={`Stock: ${product.stockAvailability || 'Available'}`}>
                            <span className="stock-status-dot" aria-hidden="true" />
                            <span className="stock-status-label">Stock:</span>
                            <strong>{product.stockAvailability || 'Available'}</strong>
                        </div>

                        {product.features && product.features.length > 0 && (
                            <div className="pd-highlights-box">
                                <h4 className="pd-highlights-title">Key Highlights:</h4>
                                <ul className="pd-highlights-list">
                                    {product.features.map((feat, idx) => (
                                        <li key={idx}><span className="pd-hl-dot">✦</span> {feat}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="pd-action-row">
                            <a href="tel:+919384813818" className="pd-call-btn" onClick={() => handleQuoteClick('phone_click')}>
                                <Phone size={16} /> Call Sales
                            </a>
                            <a
                                href={`https://wa.me/919384813818?text=Hi, I'm interested in ${encodeURIComponent(product.name)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pd-call-btn pd-whatsapp-btn"
                                onClick={() => handleQuoteClick('whatsapp_click')}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                </svg>
                                WhatsApp
                            </a>
                            {unitBadge && <span className="pd-moq-badge">{unitBadge}</span>}
                        </div>

                        <div className="pd-meta">
                            {/* <p><strong>Category:</strong> {product.category}</p> */}
                            <p><strong>Brand:</strong> {product.brand}</p>
                        </div>

                        {GUIDE_BY_CATEGORY[category.slug] && (
                            <p className="pd-guide-link">
                                Not sure which to choose? <Link to={`/guides/${GUIDE_BY_CATEGORY[category.slug].slug}`}>Read our {GUIDE_BY_CATEGORY[category.slug].shortTitle}</Link>
                            </p>
                        )}

                        <div className="pd-features">
                            <span><CheckCircle2 size={16} color="#10b981" /> 100% Genuine License</span>
                            <span><Truck        size={16} color="#10b981" /> {isAdobeProduct ? 'E-licence from Adobe by email' : isDocusignProduct ? 'Online account from DocuSign' : 'Instant Email Delivery'}</span>
                            <span><Package      size={16} color="#10b981" /> Volume Licensing</span>
                            <span><ShieldCheck  size={16} color="#10b981" /> Secure 256-bit Checkout</span>
                        </div>

                        <button onClick={() => { handleQuoteClick('quote_button'); requireLogin(() => setShowModal(true)); }} className="pd-inquiry-btn pd-inquiry-btn--primary">
                            <Mail size={18} /> {quoteOnly ? 'REQUEST QUOTE' : 'GET BULK QUOTE'}
                        </button>
                        <p className="pd-quote-note">GST invoice &bull; Volume discounts &bull; Genuine licences</p>

                        <button
                            onClick={handleAddToCart}
                            className={`pd-cart-btn ${justAdded ? 'pd-cart-btn--added' : ''} ${inCart ? 'pd-cart-btn--in-cart' : ''}`}
                        >
                            {justAdded ? <><Check size={18} /> Added to Cart!</> : inCart ? <><ShoppingCart size={18} /> Add More ({cartCount} in cart)</> : <><ShoppingCart size={18} /> ADD TO CART</>}
                        </button>

                        <div className="pd-logistics">
                            <div className="pd-logistic-item">
                                <strong>PAYMENT:</strong>
                                <div className="logistic-icons">
                                    <span><Smartphone size={14} aria-hidden="true" /> UPI</span>
                                    <span><CreditCard size={14} aria-hidden="true" /> Cards</span>
                                    <span><Building2 size={14} aria-hidden="true" /> Net Banking</span>
                                    <span><WalletCards size={14} aria-hidden="true" /> Razorpay</span>
                                </div>
                            </div>
                            <div className="pd-logistic-item">
                                <strong>DELIVERY:</strong>
                                <div className="logistic-icons">{isAdobeProduct ? 'E-licence delivered electronically by Adobe after your order is confirmed' : isDocusignProduct ? 'Online account provisioned by DocuSign after your order is confirmed' : '⚡ Instant Email (License Key + Download Link)'}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {variants.length > 1 && (
                    <section className="pd-extra-section" aria-labelledby="pd-variants-heading">
                        <h2 id="pd-variants-heading">
                            Other Licensing Levels &amp; Editions ({variants.length})
                        </h2>
                        <p className="pd-extra-note">
                            Compare all available licensing levels, subscription terms, and SKUs for <strong>{product.family}</strong>.
                        </p>
                        <div className="pd-variants-grid">
                            {variants.map((variant) => {
                                const isCurrent = variant.id === product.id;
                                const label = getVariantLabel(variant);
                                return (
                                    <Link
                                        key={variant.id}
                                        to={`/products/${productSlug(variant)}`}
                                        className={`pd-variant-card ${isCurrent ? 'pd-variant-card--active' : ''}`}
                                        aria-current={isCurrent ? 'page' : undefined}
                                        title={variant.name}
                                    >
                                        <span className="pd-variant-label">{label}</span>
                                        <span className="pd-variant-meta">
                                            {variant.term && <span className="pd-variant-term">{variant.term}</span>}
                                            <strong className="pd-variant-price">
                                                {isQuoteOnly(variant)
                                                    ? 'Price on Request'
                                                    : `₹${Number(variant.price).toLocaleString('en-IN')}`}
                                            </strong>
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    </section>
                )}

                <div className="pd-bottom-section">
                    <div className="pd-tabs-header">
                        <button className={`pd-tab-btn ${activeTab === 'description' ? 'active' : ''}`} onClick={() => setActiveTab('description')}>Description</button>
                        <button className={`pd-tab-btn ${activeTab === 'additional'  ? 'active' : ''}`} onClick={() => setActiveTab('additional')}>Additional Information</button>
                        <button className={`pd-tab-btn ${activeTab === 'warranty'    ? 'active' : ''}`} onClick={() => setActiveTab('warranty')}>Warranty</button>
                    </div>
                    <div className="pd-tab-content">
                        {activeTab === 'description' && (
                            <div className="tab-pane">
                                <div className="pd-overview">
                                    <h2>About {product.name}</h2>
                                    <p>{extraContent.intro}</p>
                                </div>
                                <h2>Product Description</h2>
                                <p>{product.description || 'No detailed description available.'}</p>
                            </div>
                        )}
                        {activeTab === 'additional' && (
                            <div className="tab-pane">
                                <h2>Additional Information</h2>
                                {product.additionalInfo ? (
                                    <table className="pd-info-table">
                                        <tbody>
                                            {Object.entries(product.additionalInfo)
                                                .filter(([key]) => !['List Price', 'Purchase Price'].includes(key))
                                                .map(([key, value]) => (
                                                    <tr key={key}>
                                                        <td className="table-key">{key}</td>
                                                        <td className="table-value">{value}</td>
                                                    </tr>
                                                ))}
                                        </tbody>
                                    </table>
                                ) : <p>No additional info provided.</p>}
                            </div>
                        )}
                        {activeTab === 'warranty' && (
                            <div className="tab-pane">
                                <h2>Warranty</h2>
                                <p>{product.warranty || 'Please contact support for warranty details.'}</p>
                            </div>
                        )}
                    </div>
                </div>

                <section className="pd-extra-section" aria-labelledby="pd-delivery-heading">
                    <h2 id="pd-delivery-heading">Delivery &amp; licence details</h2>
                    <p className="pd-extra-note">{extraContent.deliveryNote}</p>
                    <dl className="pd-delivery-list">
                        {extraContent.delivery.map(([label, value]) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="pd-extra-section" aria-labelledby="pd-faq-heading">
                    <h2 id="pd-faq-heading">Frequently asked questions</h2>
                    <div className="pd-faq-list">
                        {extraContent.faqs.map((faq) => (
                            <details className="pd-faq-item" key={faq.q}>
                                <summary>{faq.q}</summary>
                                <p>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {relatedProducts.length > 0 && (
                    <section className="pd-extra-section" aria-labelledby="pd-related-heading">
                        <h2 id="pd-related-heading">Related products</h2>
                        <div className="pd-related-grid">
                            {relatedProducts.map((related) => (
                                <Link className="pd-related-card" to={`/products/${productSlug(related)}`} key={related.id} title={related.name}>
                                    <span className="pd-related-media">
                                        {related.term && <span className="pd-related-chip">{related.term}</span>}
                                        <img src={related.image} alt={related.name} loading="lazy" />
                                    </span>
                                    <span className="pd-related-body">
                                        <span className="pd-related-name">{related.name}</span>
                                        <span className="pd-related-price">
                                            {isQuoteOnly(related) ? (
                                                <strong className="pd-related-quote">Price on Request</strong>
                                            ) : (
                                                <>
                                                    <strong>₹{Number(related.price).toLocaleString('en-IN')}</strong>
                                                    <small>+ GST</small>
                                                </>
                                            )}
                                        </span>
                                        <span className="pd-related-cta">View product <ArrowRight size={15} /></span>
                                    </span>
                                </Link>
                            ))}
                        </div>
                        <Link className="pd-related-all" to={`/category/${category.slug}`}>
                            View all in {category.title} <ArrowRight size={15} />
                        </Link>
                    </section>
                )}

                <nav className="pd-context-links" aria-label="Related NeuroStore pages">
                    <Link to={`/category/${category.slug}`}>Browse {category.title}</Link>
                    <Link to="/categories">All Categories</Link>
                    <Link to="/about">About NeuroStore</Link>
                </nav>
            </div>

            {cartDrawer}

            {showQuote && (
                <QuoteRequestModal
                    items={quoteProducts.map((p) => ({ name: p.name, qty: cartItems[p.id] }))}
                    onClose={() => setShowQuote(false)}
                    onSent={() => quoteProducts.forEach((p) => updateCartItemCount(0, p.id))}
                />
            )}

            {showModal && (
                <div className="pd-modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="pd-modal-box" onClick={(e) => e.stopPropagation()}>
                        <button className="pd-modal-close" onClick={() => setShowModal(false)}>✕</button>
                        <h2 className="pd-modal-title">Product Inquiry</h2>
                        <p className="pd-modal-subtitle">
                            You are inquiring about: <br /><strong>{product.name}</strong>
                        </p>
                        <form onSubmit={handleInquirySubmit} className="pd-modal-form">
                            <div className="pd-form-group">
                                <label>Full Name *</label>
                                <input type="text" name="name" required placeholder="John Doe" />
                            </div>
                            <div className="pd-form-group">
                                <label>Email Address *</label>
                                <input type="email" name="email" required placeholder="john@example.com" />
                            </div>
                            <div className="pd-form-group">
                                <label>Phone Number</label>
                                <input type="tel" name="phone" placeholder="+1 234 567 890" />
                            </div>
                            <div className="pd-form-group">
                                <label>Your Message *</label>
                                <textarea name="message" required rows="4" placeholder="What details do you need about this product?"></textarea>
                            </div>
                            <button type="submit" className="pd-modal-submit-btn" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending Request...' : 'Send Inquiry'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {showSuccess && (
                <div className="pd-modal-overlay" onClick={() => setShowSuccess(false)}>
                    <div className="pd-modal-box pd-success-box" onClick={(e) => e.stopPropagation()}>
                        <button className="pd-modal-close" onClick={() => setShowSuccess(false)}>✕</button>
                        <div className="pd-success-icon">✓</div>
                        <h2 className="pd-modal-title">Inquiry Sent!</h2>
                        <p className="pd-modal-subtitle">
                            We've received your request regarding <strong>{product.name}</strong>.
                            Our sales team will email you shortly.
                        </p>
                        <button className="pd-modal-submit-btn" onClick={() => setShowSuccess(false)}>Close</button>
                    </div>
                </div>
            )}

        </div>
        </>
    );
};

export default ProductDetails;
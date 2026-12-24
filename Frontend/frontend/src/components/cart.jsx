import React, { useContext, useState } from 'react';
import { ShopContext } from './context/ShopContext';
import QuoteRequestModal from './QuoteRequestModal';
import useLoginGate from './useLoginGate';
import { isQuoteOnly } from '../pricing';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import './cart.css';

// ── Cart works for guests — no login check needed ──
const Cart = () => {
    const {
        cartItems,
        products,
        addToCart,
        removeFromCart,
        updateCartItemCount,
        getTotalCartAmount
    } = useContext(ShopContext);

    const totalAmount = getTotalCartAmount();
    const navigate    = useNavigate();
    const { requireLogin } = useLoginGate();
    const [showQuote, setShowQuote] = useState(false);

    const cartProducts   = products.filter((p) => cartItems[p.id] > 0);
    const quoteProducts  = cartProducts.filter(isQuoteOnly);
    const hasPricedItems = cartProducts.some((p) => !isQuoteOnly(p));

    // GA4 Begin Checkout Tracking
const handleProceedToCheckout = () => {
    const checkoutItems = cartProducts
        .filter((product) => !isQuoteOnly(product))
        .map((product) => {
            const price = Number(product.price);
            const quantity = Number(cartItems[product.id] || 0);

            return {
                item_id: String(product.id),
                item_name: product.name,
                price: price,
                quantity: quantity
            };
        })
        .filter((item) =>
            Number.isFinite(item.price) &&
            item.price >= 0 &&
            item.quantity > 0
        );

    if (checkoutItems.length > 0) {
        const checkoutValue = checkoutItems.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        window.dataLayer = window.dataLayer || [];

        window.dataLayer.push({
            ecommerce: null
        });

        window.dataLayer.push({
            event: "begin_checkout",
            ecommerce: {
                currency: "INR",
                value: checkoutValue,
                items: checkoutItems
            }
        });

        console.log("GA4 Begin Checkout Event:", {
            value: checkoutValue,
            items: checkoutItems
        });
    }

    navigate("/checkout");
};

    return (
        <div className="cart-page-wrapper">
            <div className="cart-container">
                <h1 className="cart-page-title">Shopping Cart</h1>

                {cartProducts.length > 0 ? (
                    <div className="cart-layout-grid">

                        {/* ── LEFT: CART ITEMS LIST ── */}
                        <div className="cart-main-content">
                            <div className="cart-table-labels">
                                <span className="label-prod">Item Details</span>
                                <span className="label-qty">Quantity</span>
                                <span className="label-price">Subtotal</span>
                            </div>

                            <div className="cart-items-list">
                                {products.map((product) => {
                                    if (cartItems[product.id] > 0) {
                                        return (
                                            <div className="cart-grid-row" key={product.id}>

                                                {/* Product Info */}
                                                <div className="item-info-box">
                                                    <img src={product.image} alt={product.name} />
                                                    <div className="item-text">
                                                        <h3>{product.name}</h3>
                                                        <p>{product.category}</p>
                                                        <button
                                                            onClick={() => updateCartItemCount(0, product.id)}
                                                            className="remove-btn"
                                                        >
                                                            <Trash2 size={14} /> Remove
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Quantity Controls */}
                                                <div className="item-qty-box">
                                                    <div className="qty-pill">
                                                        <button onClick={() => removeFromCart(product.id)}>
                                                            <Minus size={16} color="white" strokeWidth={3} />
                                                        </button>
                                                        <span>{cartItems[product.id]}</span>
                                                        <button onClick={() => addToCart(product.id)}>
                                                            <Plus size={16} color="white" strokeWidth={3} />
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Item Subtotal */}
                                                <div className="item-total-box">
                                                    {isQuoteOnly(product)
                                                        ? 'Price on Request'
                                                        : `₹${(product.price * cartItems[product.id]).toLocaleString()}`}
                                                </div>

                                            </div>
                                        );
                                    }
                                    return null;
                                })}
                            </div>
                        </div>

                        {/* ── RIGHT: ORDER SUMMARY ── */}
                        <div className="cart-sidebar">
                            <div className="summary-card-neuro">
                                <h2>Summary</h2>

                                {hasPricedItems && (
                                    <>
                                        <div className="sum-row">
                                            <span>Subtotal</span>
                                            <span>₹{totalAmount.toLocaleString()}</span>
                                        </div>
                                        <div className="sum-row">
                                            <span>Shipping</span>
                                            <span style={{ color: '#10b981', fontWeight: '600' }}>Free</span>
                                        </div>
                                        <div className="sum-row">
                                            <span>Tax (18%)</span>
                                            <span>₹{(totalAmount * 0.18).toLocaleString()}</span>
                                        </div>

                                        <div className="sum-divider"></div>

                                        <div className="sum-total">
                                            <span>Total</span>
                                            <span>₹{(totalAmount * 1.18).toLocaleString()}</span>
                                        </div>
                                    </>
                                )}

                                {quoteProducts.length > 0 && (
                                    <button
                                        className="checkout-btn-neuro"
                                        onClick={() => requireLogin(() => setShowQuote(true))}
                                    >
                                        Request Quote ({quoteProducts.length} item{quoteProducts.length > 1 ? 's' : ''}) <ArrowRight size={18} />
                                    </button>
                                )}

                               {hasPricedItems && (
    <button
        className="checkout-btn-neuro"
        onClick={handleProceedToCheckout}
    >
        Proceed to Checkout <ArrowRight size={18} />
    </button>
)}

                                <div className="secure-tag">
                                    <ShieldCheck size={14} /> 256-bit SSL Secure
                                </div>
                            </div>
                        </div>

                    </div>
                ) : (
                    /* ── EMPTY CART STATE ── */
                    <div className="empty-state-neuro">
                        <ShoppingBag size={64} color="#ccc" style={{ marginBottom: '20px' }} />
                        <h2>Your cart is empty</h2>
                        <button onClick={() => navigate("/products")}>Start Shopping</button>
                    </div>
                )}

            </div>

            {showQuote && (
                <QuoteRequestModal
                    items={quoteProducts.map((p) => ({ name: p.name, qty: cartItems[p.id] }))}
                    onClose={() => setShowQuote(false)}
                    onSent={() => quoteProducts.forEach((p) => updateCartItemCount(0, p.id))}
                />
            )}
        </div>
    );
};

export default Cart;
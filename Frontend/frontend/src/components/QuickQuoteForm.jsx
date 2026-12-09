import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { trackLead } from '../adsTracking';
import './QuickQuoteForm.css';

// Short quote/inquiry form used on the home and category pages.
// `source` identifies the page in GA4 (lead_source); `product` pre-fills the product interest.
const QuickQuoteForm = ({ source, product = '', id, title = 'Get a Quote', subtitle }) => {
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        setStatus('sending');
        const productInterest = form.product.value.trim() || 'General quote';
        try {
            const response = await fetch('https://neurostore.in/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name.value,
                    email: form.email.value,
                    phone: form.phone.value || 'Not Provided',
                    product: `[Quick Quote - ${source}] ${productInterest}`,
                    message: form.message.value || `Please share a quote for: ${productInterest}`,
                }),
            });
            const data = await response.json().catch(() => ({}));
            if (response.ok && (data.status === undefined || data.status === 'success')) {
                trackLead(`quick_quote_${source}`, { item_name: productInterest });
                setStatus('sent');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    const headingId = `${id || 'qq'}-title`;

    return (
        <section className="qq-section" id={id} aria-labelledby={headingId}>
            <div className="qq-box">
                <div className="qq-intro">
                    <h2 id={headingId}>{title}</h2>
                    <p>{subtitle || 'Tell us what you need and our sales team will email you a quote with GST invoice and volume pricing.'}</p>
                    <a className="qq-call" href="tel:+919384813818" onClick={() => trackLead(`quick_quote_${source}_call`)}>
                        <Phone size={16} /> Or call +91 93848 13818
                    </a>
                </div>

                {status === 'sent' ? (
                    <div className="qq-success" role="status">
                        <strong>Thank you! Your quote request has been sent.</strong>
                        <span>Our team will email you shortly.</span>
                    </div>
                ) : (
                    <form className="qq-form" onSubmit={handleSubmit}>
                        <input type="text" name="name" placeholder="Full name *" aria-label="Full name" required />
                        <input type="email" name="email" placeholder="Work email *" aria-label="Email" required />
                        <input type="tel" name="phone" placeholder="Phone (optional)" aria-label="Phone" />
                        <input type="text" name="product" defaultValue={product} placeholder="Product / licence needed" aria-label="Product interest" />
                        <textarea name="message" rows="3" placeholder="Quantity, users or any requirement (optional)" aria-label="Message" />
                        <button type="submit" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending...' : 'Request Quote'}
                        </button>
                        {status === 'error' && (
                            <p className="qq-error" role="alert">Could not send. Please try again or call +91 93848 13818.</p>
                        )}
                    </form>
                )}
            </div>
        </section>
    );
};

export default QuickQuoteForm;

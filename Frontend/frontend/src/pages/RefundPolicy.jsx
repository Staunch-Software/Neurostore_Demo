import React from 'react';
import SEO from '../components/SEO';
import QuickLinksSection from '../components/QuickLinksSection';
import { Link, useLocation } from 'react-router-dom';
import '../components/policy-pages.css';

// Dedicated refund & cancellation URL (Google Merchant Center, Razorpay and buyers look for it).
// The same terms also appear on /shipping-policy; keep the two in sync.
const RefundPolicy = () => {
  const location = useLocation();

  return (
    <>
      <SEO
        title="Refund and Cancellation Policy | NeuroStore"
        description="NeuroStore refund and cancellation policy: cancel within 7 days of ordering, report issues within 7 days of delivery, refunds processed within 15 days of approval to the original payment method."
        ogType="website"
      />
    <div className="policy-page">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul className="sidebar-nav">
          <li>
            <Link to="/terms-and-conditions" className={location.pathname === '/terms-and-conditions' ? 'active' : ''}>
              Terms and Conditions
            </Link>
          </li>
          <li>
            <Link to="/privacy-policy" className={location.pathname === '/privacy-policy' ? 'active' : ''}>
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link to="/disclaimer" className={location.pathname === '/disclaimer' ? 'active' : ''}>
              Disclaimer
            </Link>
          </li>
          <li>
            <Link to="/shipping-policy" className={location.pathname === '/shipping-policy' ? 'active' : ''}>
              Shipping Policies
            </Link>
          </li>
          <li>
            <Link to="/refund-policy" className={location.pathname === '/refund-policy' ? 'active' : ''}>
              Refund &amp; Cancellation
            </Link>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-header">
          <h1>Refund and Cancellation Policy - Staunch Technologies</h1>
        </div>

        <div className="last-updated">
          Last updated on: 26th August 2025
        </div>

        <div className="content-body">

          {/* Refund & Cancellation Section */}
          <div className="policy-section" id="refund">
            <h2 className="section-title">Refund and Cancellation Policy</h2>

            <div className="highlight">
              <strong>Policy Scope:</strong> Applies to all products/services purchased through our Platform<br />
              <strong>Processing Time:</strong> Refunds processed within 15 days of approval
            </div>

            <h2>Cancellation Policy</h2>
            <ol>
              <li>Cancellations will only be considered if the request is made <strong>within 7 days</strong> of placing the order.</li>
              <li>In case you feel that the product received is not as shown on the site or as per your expectations, you must bring it to the notice of our customer service <strong>within 7 days</strong> of receiving the product.</li>
              <li>In case of complaints regarding the products that come with a warranty from the manufacturers, please refer the issue to them.</li>
            </ol>

            <h2>Refund Processing</h2>
            <p>In case of any refunds approved by <strong>Staunch Technologies Private Limited</strong>, it will take <strong>15 days</strong> for the refund to be processed to you.</p>

            <h2>Important Notes</h2>
            <ul>
              <li>All refund and cancellation requests must be made through our official customer service channels</li>
              <li>Original proof of purchase must be provided for all refund requests</li>
              <li>Refunds will be processed through the same payment method used for the original purchase</li>
              <li>Service charges or processing fees may be deducted from the refund amount as applicable</li>
            </ul>
          </div>

          <p>
            For delivery timelines and shipping terms, see our <Link to="/shipping-policy">Shipping Policy</Link>.
            To request a cancellation or refund, <Link to="/contact">contact us</Link>.
          </p>

          <QuickLinksSection
            variant="embedded"
            kicker="Explore NeuroStore"
            title="Quick Links"
            subtitle="Jump to our product catalog, support, or other store policies."
          />

        </div>
      </main>
    </div>
    </>
  );
};

export default RefundPolicy;

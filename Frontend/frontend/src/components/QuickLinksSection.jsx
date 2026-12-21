import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    ArrowRight,
    Compass,
    FileText,
    Home,
    Info,
    Layers,
    Package,
    Phone,
    Shield,
    ShieldAlert,
    Tag,
    Truck,
} from 'lucide-react';
import './QuickLinksSection.css';

const DEFAULT_LINKS = [
    {
        to: '/',
        label: 'Home',
        description: 'Back to the NeuroStore storefront',
        icon: Home,
        group: 'Storefront',
    },
    {
        to: '/products',
        label: 'All Products',
        description: 'Browse software, AI systems & hardware',
        icon: Package,
        group: 'Storefront',
    },
    {
        to: '/categories',
        label: 'Categories',
        description: 'Compare licenses & editions side by side',
        icon: Layers,
        group: 'Storefront',
    },
    {
        to: '/brands',
        label: 'Brands',
        description: 'Explore authorized OEM partners',
        icon: Tag,
        group: 'Storefront',
    },
    {
        to: '/about',
        label: 'About Us',
        description: 'Staunch Technologies heritage & credentials',
        icon: Info,
        group: 'Company',
    },
    {
        to: '/contact',
        label: 'Contact Us',
        description: 'Talk to a specialist or request a quote',
        icon: Phone,
        group: 'Company',
    },
    {
        to: '/terms-and-conditions',
        label: 'Terms & Conditions',
        description: 'Website usage and licensing terms',
        icon: FileText,
        group: 'Policies',
    },
    {
        to: '/privacy-policy',
        label: 'Privacy Policy',
        description: 'How we protect your personal data',
        icon: Shield,
        group: 'Policies',
    },
    {
        to: '/shipping-policy',
        label: 'Shipping Policy',
        description: 'Delivery timelines and shipping terms',
        icon: Truck,
        group: 'Policies',
    },
    {
        to: '/refund-policy',
        label: 'Refund & Cancellation Policy',
        description: 'Cancellations within 7 days, refunds within 15 days',
        icon: Shield,
        group: 'Policies',
    },
    {
        to: '/disclaimer',
        label: 'Disclaimer',
        description: 'Technical accuracy & liability notice',
        icon: ShieldAlert,
        group: 'Policies',
    },
];

const QuickLinksSection = ({
    variant = 'section',
    kicker = 'Explore NeuroStore',
    title = 'Quick Links',
    subtitle = 'Navigate directly to our catalog, company credentials, support, and store policies.',
    extraLinks = [],
}) => {
    const { pathname } = useLocation();

    const allLinks = [...extraLinks, ...DEFAULT_LINKS].filter(
        (item, index, arr) =>
            item.to !== pathname &&
            arr.findIndex((other) => other.to === item.to) === index
    );

    const content = (
        <div className={`ql-card ql-card--${variant}`}>
            <div className="ql-header">
                <div className="ql-header-text">
                    <span className="ql-kicker">
                        <Compass size={14} aria-hidden="true" />
                        {kicker}
                    </span>
                    <h2 className="ql-title">{title}</h2>
                    {subtitle && <p className="ql-subtitle">{subtitle}</p>}
                </div>
            </div>

            <div className="ql-grid">
                {allLinks.map((item) => {
                    const Icon = item.icon || ArrowRight;
                    return (
                        <Link key={item.to} to={item.to} className="ql-item">
                            <span className="ql-item-icon" aria-hidden="true">
                                <Icon size={18} />
                            </span>
                            <span className="ql-item-body">
                                <span className="ql-item-label">{item.label}</span>
                                {item.description && (
                                    <span className="ql-item-desc">{item.description}</span>
                                )}
                            </span>
                            <ArrowRight size={16} className="ql-item-arrow" aria-hidden="true" />
                        </Link>
                    );
                })}
            </div>
        </div>
    );

    if (variant === 'embedded') {
        return <section className="ql-embedded" aria-label={title}>{content}</section>;
    }

    return (
        <section className="ql-section" aria-label={title}>
            <div className="ql-container">{content}</div>
        </section>
    );
};

export default QuickLinksSection;

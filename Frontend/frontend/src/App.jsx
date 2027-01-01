import React, { useContext, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ShopContextProvider, ShopContext } from './components/context/ShopContext';

import Navbar from './components/nav';
import Footer from './components/footer';
import ScrollToTop from './components/scrolltotop';
import Home from './pages/home';
import ProductDetails from './pages/ProductDetails';
import { CategoryPage, CategoriesIndex } from './pages/Categories';
import FloatingReachUs from './components/floatingreachus';

// Everything below is code-split: each page loads its own JS chunk only when visited,
// so the first page load (and Core Web Vitals) is not slowed by admin, checkout or Firebase code.
const Products = lazy(() => import('./pages/products'));
const About = lazy(() => import('./pages/about'));
const Brands = lazy(() => import('./components/Brandcomponents'));
const GuidesIndex = lazy(() => import('./pages/Guides').then((m) => ({ default: m.GuidesIndex })));
const GuidePage = lazy(() => import('./pages/Guides').then((m) => ({ default: m.GuidePage })));
const BlogIndex = lazy(() => import('./pages/Blog').then((m) => ({ default: m.BlogIndex })));
const BlogPostPage = lazy(() => import('./pages/Blog').then((m) => ({ default: m.BlogPostPage })));
const PriceList = lazy(() => import('./pages/PriceList'));
const LicenceCalculator = lazy(() => import('./pages/LicenceCalculator'));
const Author = lazy(() => import('./pages/Author'));
const Wishlist = lazy(() => import('./components/wishlist'));
const Cart = lazy(() => import('./components/cart'));
const Contact = lazy(() => import('./components/contact'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const ShippingPolicy = lazy(() => import('./pages/ShippingPolicy'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const CustomerAuth = lazy(() => import('./pages/CustomerAuth'));
const Profile = lazy(() => import('./pages/Profile'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Payment = lazy(() => import('./pages/Payment'));
const OrderSuccess = lazy(() => import('./pages/Ordersuccess'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

const PageFallback = () => <div style={{ minHeight: '60vh' }} aria-busy="true" />;

// ── Protected Route — only for pages that truly require login (e.g. Profile) ──
const ProtectedRoute = ({ children }) => {
  const { user } = useContext(ShopContext);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
};

// Admin routes render without Navbar/Footer
const AdminRoute = ({ children }) => (
  <div style={{ margin: 0, padding: 0, background: '#090d16', minHeight: '100vh' }}>{children}</div>
);

function App() {
  return (
    <div className="App">
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
      <Routes>
        {/* Admin — standalone layout, no Navbar/Footer */}
        <Route path="/admin" element={<AdminRoute><AdminLogin /></AdminRoute>} />
        <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

        {/* All customer routes wrapped in ShopContextProvider */}
        <Route path="/*" element={
          <ShopContextProvider>
            <Navbar />
            <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:productName" element={<ProductDetails />} />
              <Route path="/about" element={<About />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/categories" element={<CategoriesIndex />} />
              <Route path="/category/:categorySlug" element={<CategoryPage />} />
              <Route path="/guides" element={<GuidesIndex />} />
              <Route path="/guides/:guideSlug" element={<GuidePage />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:postSlug" element={<BlogPostPage />} />
              <Route path="/microsoft-licence-price-list-india" element={<PriceList />} />
              <Route path="/tools/core-licence-calculator" element={<LicenceCalculator />} />
              <Route path="/author/:authorSlug" element={<Author />} />

              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/cart" element={<Cart />} />

              <Route path="/contact" element={<Contact />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/login" element={<CustomerAuth />} />

              {/* Profile - open access */}
              <Route path="/profile" element={<Profile />} />

              {/* Checkout & Payment — login required */}
              <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
              <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />

              <Route path="/order-success" element={<OrderSuccess />} />

              {/* Any other URL: real "not found" page (noindex; nginx serves it with HTTP 404) */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
            <Footer />
            <FloatingReachUs />
          </ShopContextProvider>
        } />
      </Routes>
      </Suspense>
    </div>



  );
}

export default App;
import React from 'react';
import { Link } from 'react-router-dom';
import "../pages/footer.css";

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-content">
            {/* Company Info Section */}
            <div className="footer-column company-info">
              <h3 className="footer-title">Neurostore</h3>
              <p className="company-description">
                Empowering Businesses with AI Innovation
              </p>
              <Link to="/about" className="read-more">
                read more →
              </Link>
            </div>

            {/* Quick Links Section */}
            <div className="footer-column quick-links">
              <h3 className="footer-title">Quick Links</h3>
              <ul>
                <li>
                  <Link to="/"> Home</Link>
                </li>
                <li>
                  <Link to="/about"> About Us</Link>
                </li>
                <li>
                  <Link to="/contact"> Contact</Link>
                </li>
                <li>
                  <Link to="/guides"> Buying Guides</Link>
                </li>
                <li>
                  <Link to="/blog"> Blog</Link>
                </li>
              </ul>
            </div>

          {/* Products Section */}
            <div className="footer-column quick-links">
              <h3 className="footer-title">Products</h3>
              <ul>
                <li><Link to="/products?brand=Microsoft">Microsoft</Link></li>
                <li><Link to="/products?brand=Acronis">Acronis</Link></li>
                <li><Link to="/products?brand=Adobe">Adobe</Link></li>
                <li><Link to="/products?brand=DocuSign">DocuSign</Link></li>
                <li><Link to="/products?brand=AI%20PC">AI PC</Link></li>
                <li><Link to="/categories">All Categories</Link></li>
              </ul>
            </div>

            {/* Contact Info Section */}
            <div className="footer-column contact-info">
              <h3 className="footer-title">Contact Us</h3>
              <ul>
                <li>
                  <i className="fas fa-envelope"></i>
                  <div>
                    <span className="label">Email:</span>
                    <a href="mailto:info@staunchtec.com">info@staunchtec.com</a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-phone"></i>
                  <div>
                    <span className="label">Phone:</span>
                    <a href="tel:+919384813818">+91 93848 13818</a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <span className="label">Address:</span>
                    <span>
                      Staunch Technologies Pvt Ltd<br />
                      No.18 (Old No. 166-A),<br />
                      2nd Floor, STANDARD HOUSE,<br />
                      Mount Road, Little Mount,<br />
                      Chennai-600015.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Media Section */}
            <div className="footer-column social-media">
              <h3 className="footer-title">Follow Us</h3>
              <div className="social-icons">
                <a href="https://www.facebook.com/Staunchtec/" className="social-icon facebook" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://www.linkedin.com/company/staunchtechnologies/" className="social-icon linkedin" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <div className="footer-bottom-copyright">
            <p>&copy; Neurostore All Rights Reserved.</p>
          </div>
          <div className="footer-bottom-links">
            <Link to="/terms-and-conditions">Terms and<br />Conditions</Link>
            <span className="separator">|</span>
            <Link to="/privacy-policy">Privacy<br />Policy</Link>
            <span className="separator">|</span>
            <Link to="/disclaimer">Disclaimer</Link>
            <span className="separator">|</span>
            <Link to="/shipping-policy">Shipping<br />Policies</Link>
            <span className="separator">|</span>
            <Link to="/refund-policy">Refund<br />Policy</Link>
          </div>
          <div className="footer-bottom-motto">
            <p><i>Delivering Innovative Solutions</i></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
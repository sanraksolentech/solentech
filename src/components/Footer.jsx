import React from 'react';
import logo from '../assets/logo.jpg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info Section */}
          <div className="footer-section company-info">
            <div className="logo">
        
            <h4>SANRAK SOLENTECH PVT LTD</h4>
            </div>
            <img 
        src={logo} 
        alt="SBST Building Logo"
        style={{
          width: '200px',
          height: 'auto',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'block',
          margin: '0 auto'
        }}
      />
            
          </div>
          
          
          {/* Contact Section */}
          <div className="footer-section contact">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <div className="icon">📞</div>
              <div>
                <p>+91 9381335325</p>
                <p>+91 7989078023</p>
                
                <p>Timings: Mon-Fri 9AM-5PM</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="icon">✉️</div>
              <div>
                <a href="mailto:sanraksolentech@gmail.com">sanraksolentech@gmail.com</a>
                <p>Response within 24 hours</p>
              </div>
            </div>
          </div>
          
          {/* Quick Links Section */}
          <div className="footer-section quick-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/practical">Practical Training</a></li>
              <li><a href="/placements">Placements</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          
          {/* Social Media Section */}
          <div className="footer-section social">
            <h4>Connect With Us</h4>
            <div className="social-links">
              <a href="https://instagram.com/electrocareersolutions" target="_blank" rel="noopener noreferrer" className="social-link instagram">
                <div className="icon">📷</div>
                <span>Instagram</span>
              </a>
              <a href="https://www.google.com/maps/place/17%C2%B037'53.7%22N+78%C2%B029'06.0%22E/@17.6315738,78.4824134,17z/data=!3m1!4b1!4m4!3m3!8m2!3d17.6315738!4d78.4849883?hl=en&entry=ttu&g_ep=EgoyMDI1MDkyNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                <div className="icon"></div>
                <span>Maps</span>
              </a>
              <a href="https://www.youtube.com/@electrocarrersolutions/videos" target="_blank" rel="noopener noreferrer" className="social-link twitter">
                <div className="icon">🐦</div>
                <span>Youtube</span>
              </a>
              <a href="https://facebook.com/electrocareersolutions" target="_blank" rel="noopener noreferrer" className="social-link facebook">
                <div className="icon">📘</div>
                <span>WhatsApp</span>
              </a>
            </div>
            <div className="newsletter">
              <h4>Newsletter</h4>
              <p>Subscribe to get updates</p>
              <form className="newsletter-form">
                <input type="email" placeholder="Your email" />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="copyright">
            <p>© {new Date().getFullYear()} SANRAK SOLENTECH PVT.LTD. All rights reserved.</p>
          </div>
          <div className="footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/careers">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
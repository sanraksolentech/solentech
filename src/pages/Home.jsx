import React from 'react';
import images from '../assets/images';
import { Link } from 'react-router-dom';
import installationImg from '../assets/installationImg.jpeg'

export default function Home() {
  return (
    <section className="home container">
      {/* Hero Section */}
      <div className="hero">
        <img src={images.hero} alt="training" className="hero-img" />
        <div className="hero-text">
          <h1>Train. Practice. Get Placed — 100% Placement Assistance</h1>
          <p>SANRAK SOLENTECH provides classroom theory, hands-on lab work and on-field real-time training to prepare you for industry roles with certificates on completion.</p>
          
        </div>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="card">
          <h3>Theoretical Classes</h3>
          <p>Structured curriculum covering electrical fundamentals, power systems, controls and instrumentation.</p>
          <div className="card-details">
            <h4>What You'll Learn:</h4>
            <ul>
              <li>Electrical circuit analysis and design principles</li>
              <li>Power generation, transmission and distribution systems</li>
              
              <li>Electrical safety standards and regulations</li>
            </ul>
          </div>
        </div>
        
        <div className="card">
          <h3>Practical On-Field Training</h3>
          <p>Real-time exposure at partner sites: installations, troubleshooting and maintenance tasks under mentors.</p>
          <div className="card-details">
            <h4>Hands-On Experience:</h4>
            <ul>
              <li>Equipment installation and commissioning</li>
              <li>System troubleshooting and diagnostics</li>
              <li>Preventive maintenance procedures</li>
              <li>Safety protocols implementation</li>
            </ul>
          </div>
        </div>
        
        <div className="card">
          <h3>Certification & Placement</h3>
          <p>Certificate on course completion and placement assistance with mock interviews and resume support.</p>
          <div className="card-details">
            <h4>Placement Support:</h4>
            <ul>
              <li>Resume building and optimization</li>
              <li>Mock interviews with industry experts</li>
              <li>Job placement assistance with partner companies</li>
              <li>Career counseling and guidance</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Solar Installation & O&M Section */}
      <div className="solar-section">
        <div className="section-header">
          <h2>Solar Installation & O&M Services</h2>
          <p>Comprehensive solar energy solutions from installation to ongoing maintenance</p>
        </div>
        
        <div className="solar-content">
          <div className="solar-text">
            <h3>Professional Solar Installation</h3>
            <p>Our expert team provides end-to-end solar installation services for residential, commercial, and industrial clients. We handle everything from site assessment and system design to installation and commissioning.</p>
            
            <h4>Our Installation Process:</h4>
            <ul>
              <li>Site evaluation and feasibility study</li>
              <li>Custom system design and engineering</li>
              <li>Permitting and regulatory compliance</li>
              <li>Professional installation and commissioning</li>
              <li>System testing and performance verification</li>
            </ul>
            
            <h3>Solar Operations & Maintenance</h3>
            <p>Maximize the performance and lifespan of your solar investment with our comprehensive O&M services. We ensure your system operates at peak efficiency through regular monitoring and maintenance.</p>
            
            <h4>O&M Services Include:</h4>
            <ul>
              <li>Regular performance monitoring and analysis</li>
              <li>Preventive maintenance and cleaning</li>
              <li>System troubleshooting and repair</li>
              <li>Performance optimization and upgrades</li>
              <li>24/7 emergency support services</li>
            </ul>
            
            <Link to="/solar-services" className="btn primary-btn">Explore Solar Services</Link>
          </div>
          
          <div className="solar-image">
            <img src={installationImg} alt="Solar Installation" />
            <div className="solar-benefits">
              <div className="benefit-item">
                <i className="fas fa-solar-panel"></i>
                <span>25+ Years System Lifespan</span>
              </div>
              <div className="benefit-item">
                <i className="fas fa-chart-line"></i>
                <span>Up to 30% Energy Savings</span>
              </div>
              <div className="benefit-item">
                <i className="fas fa-leaf"></i>
                <span>100% Clean Energy</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <div className="stat-label">Placement Rate</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Students Trained</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Industry Partners</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Solar Installations</div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="testimonials-section">
        <h2>Success Stories</h2>
        <div className="testimonials-container">
          <div className="testimonial">
            <p>"The solar installation training was exceptional. I now run my own solar installation business thanks to the skills I gained at SANRAK SOLENTECH."</p>
            <div className="testimonial-author">
              <span className="author-name">Ranjith Kumar</span>
              <span className="author-role">Solar Entrepreneur</span>
            </div>
          </div>
          <div className="testimonial">
            <p>"The O&M certification helped me land a job at a leading solar company. The practical training was exactly what the industry needs."</p>
            <div className="testimonial-author">
              <span className="author-name">Shiva Goud</span>
              <span className="author-role">Solar O&M Manager</span>
            </div>
          </div>
          <div className="testimonial">
            <p>"From theory to hands-on practice, this program covers everything you need to succeed in the electrical and solar industry."</p>
            <div className="testimonial-author">
              <span className="author-name">Ganesh</span>
              <span className="author-role">Electrical Engineer</span>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="cta-section">
        <h2>Ready to Advance Your Career in Solar Energy?</h2>
        <p>Join our specialized solar training programs and become part of the growing renewable energy sector.</p>
        <div className="cta-buttons">
          <Link to="/apply" className="btn primary-btn">Apply Now</Link>
          <Link to="/solar-services" className="btn secondary-btn">Solar Programs</Link>
        </div>
      </div>
    </section>
  );
}
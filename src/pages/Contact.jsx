import React, { useState } from 'react';
import './Contact.css'; // We'll create this CSS file

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    subject: ''
  });
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json && json.message ? json.message : 'Failed to send');
      setStatus('sent');
      setForm({ name: '', email: '', phone: '', message: '', subject: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  return (
    <section className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Contact Us</h1>
            <p>Have questions about our training programs or services? We're here to help!</p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="contact-grid">
          {/* Contact Form Card */}
          <div className="contact-card form-card">
            <div className="card-header">
              <h2>Send us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  id="name"
                  name="name" 
                  value={form.name} 
                  onChange={handleChange} 
                  required 
                  placeholder="Your full name"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    id="email"
                    name="email" 
                    value={form.email} 
                    onChange={handleChange} 
                    type="email" 
                    required 
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    id="phone"
                    name="phone" 
                    value={form.phone} 
                    onChange={handleChange} 
                   
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  id="subject"
                  name="subject" 
                  value={form.subject} 
                  onChange={handleChange} 
                  placeholder="How can we help you?"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message"
                  name="message" 
                  value={form.message} 
                  onChange={handleChange} 
                  required 
                  rows="5"
                  placeholder="Tell us more about your inquiry..."
                ></textarea>
              </div>
              
              <button type="submit" className="btn-submit">
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              
              {status === 'sent' && (
                <div className="alert success">
                  <i className="fas fa-check-circle"></i>
                  <p>Message sent successfully! We'll contact you soon.</p>
                </div>
              )}
              
              {status === 'error' && (
                <div className="alert error">
                  <i className="fas fa-exclamation-circle"></i>
                  <p>Something went wrong. Please try again later.</p>
                </div>
              )}
            </form>
          </div>

          {/* Contact Information Card */}
          <div className="contact-card info-card">
            <div className="card-header">
              <h2>Get in Touch</h2>
              <p>Reach out to us using any of the methods below.</p>
            </div>
            
            <div className="contact-info">
              <div className="info-item">
                <div className="info-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="info-text">
                  <h3>Our Location</h3>
                  <p>SANRAK SOLENTECH PVTLTD<br />
                  13-120/1,Ravendra Nagar colony, Medchal<br />
                  Hyderabad, Telangana, India</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="info-text">
                  <h3>Email Us</h3>
                  <p>sanraksolentech@gmail.com</p>
                  
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div className="info-text">
                  <h3>Call Us</h3>
                  <p>+91-9381335325</p>
                  <p>+91-7989078023</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="info-text">
                  <h3>Office Hours</h3>
                  <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <h3>Follow Us</h3>
              <div className="social-icons">
                <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
          </div>
        </div>

        
        {/* FAQ Section */}
        <div className="faq-section">
          <div className="faq-card">
            <div className="card-header">
              <h2>Frequently Asked Questions</h2>
              <p>Find answers to common questions about our services.</p>
            </div>
            
            <div className="faq-list">
              <div className="faq-item">
                <h3>What courses do you offer?</h3>
                <p>We offer a variety of courses including Solar Technician Training, Electrical Engineering Program, Industrial Automation, and more. Check our Courses page for complete details.</p>
              </div>
              
              <div className="faq-item">
                <h3>How long does the training take?</h3>
                <p>Our training programs range from 45 days to 6 months, depending on the course. The 45 Days Training & 100% Placement program is our most popular option.</p>
              </div>
              
              <div className="faq-item">
                <h3>Do you provide placement assistance?</h3>
                <p>Yes, we provide 100% placement assistance for all our training programs. We have tie-ups with leading companies in the electrical and solar industries.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
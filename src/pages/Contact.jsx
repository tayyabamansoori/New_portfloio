import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

// ⚠️ IMPORTANT: Replace with YOUR WhatsApp number in international format
// Example: '923003061176' for Pakistan (+92 300 3061176)
// NO spaces, NO '+' sign, NO leading zeros after country code
const WHATSAPP_NUMBER = '923703067176'; // ← CHANGE THIS TO YOUR NUMBER

const contactItems = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M2 7l10 7 10-7"/>
      </svg>
    ),
    label: 'Email',
    value: 'tayyabarehanmansoori0099@gmail.com',
    href: 'mailto:tayyabarehanmansoori0099@gmail.com',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006.29 6.29l1.42-1.42a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: 'Phone / WhatsApp',
    value: '(+92) 370-3067176',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/tayyabamansoori',
    href: 'https://github.com/tayyabamansoori',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    label: 'LinkedIn',
    value: 'linkedin.com/in/tayyabarehan',
    href: 'https://www.linkedin.com/in/tayyaba-rehan/',
  },
];

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/tayyabamansoori' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/tayyaba-rehan/' },

];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Build a professional WhatsApp message
    const whatsappMessage = `*New message from Portfolio Contact Form*%0A%0A👤 *Name:* ${formData.name}%0A📧 *Email:* ${formData.email}%0A💬 *Message:*%0A${formData.message}%0A%0A_— Sent from tayyabarehan.vercel.app_`;

    // Create the WhatsApp URL
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    // Reset form and state
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <div className="page-wrapper">
      <span className="section-label">// get.in.touch</span>
      <h1 className="page-title">Let's Connect</h1>
      <hr className="page-divider" />

      <div className="contact-grid">
        {/* Left Column - Contact Info & Social */}
        <div className="contact-info-col fade-up">
          <div className="glass-card contact-card-enhanced">
            <h3 className="card-heading">Reach out directly</h3>
            <p className="card-subtext">
              Have a project in mind? Let's create something extraordinary together.
            </p>

            <div className="contact-list-enhanced">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="contact-item-enhanced"
                >
                  <div className="contact-icon-enhanced">{item.icon}</div>
                  <div className="contact-details">
                    <span className="contact-label-enhanced">{item.label}</span>
                    <span className="contact-value-enhanced">{item.value}</span>
                  </div>
                  <div className="contact-arrow">→</div>
                </a>
              ))}
            </div>

            <div className="social-section">
              <h4 className="social-heading">Follow me</h4>
              <div className="social-links">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link-item"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form (WhatsApp Integration) */}
        <div className="contact-form-col fade-up delay-1">
          <div className="glass-card contact-form-card">
            <h3 className="card-heading">Send a message</h3>
            <p className="form-note">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.389.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.101-.177.209-.076.404.101.195.449.74.964 1.201.662.591 1.221.774 1.394.865.173.092.274.077.376-.043.101-.121.433-.506.549-.68.116-.173.231-.145.389-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.828zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm.032 22c-2.255 0-4.422-.734-6.149-2.004L1.6 21.6l1.604-4.283C1.734 16.422 1 14.255 1 12 1 5.925 5.925 1 12 1s11 4.925 11 11-4.925 11-11 11z"/>
              </svg>
              This form opens WhatsApp – you'll confirm the message before sending.
            </p>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows="5"
                  required
                />
              </div>
              <button
                type="submit"
                className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="spinner"></span>
                ) : (
                  <>
                    Send via WhatsApp
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.389.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.101-.177.209-.076.404.101.195.449.74.964 1.201.662.591 1.221.774 1.394.865.173.092.274.077.376-.043.101-.121.433-.506.549-.68.116-.173.231-.145.389-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.828zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Availability Badge */}
      <div className="availability-badge fade-up delay-2">
        <span className="pulse-dot"></span>
        Currently available for freelance & full‑time opportunities
      </div>

      <Link to="/" className="back-btn">← Back to Home</Link>
      <footer className="footer">© 2025 Tayyaba Rehan · All rights reserved</footer>
    </div>
  );
}
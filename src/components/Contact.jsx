import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-container glass">
          <div className="contact-info">
            <div className="info-item">
              <h3>Phone</h3>
              <p>+94 77 961 4032</p>
            </div>
            <div className="info-item">
              <h3>Email</h3>
              <p>thushyanthini0507@gmail.com</p>
            </div>
            <div className="info-item">
              <h3>Location</h3>
              <p>Sri Lanka, Vavuniya</p>
            </div>
            <div className="info-item">
              <h3>Links</h3>
              <div className="social-links">
                <a href="https://linkedin.com/in/thushyanthini-rajakulasingam" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://github.com/Thusnyanthimi0507" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </div>
          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Thushyanthini Rajakulasingam. All rights reserved.</p>
      </footer>
    </section>
  );
};

export default Contact;

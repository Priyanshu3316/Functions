import React, { useState } from 'react';
import contactBg from '../assets/contact-bg.jpg';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [showAlert, setShowAlert] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowAlert(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <section 
      className="min-vh-100 d-flex align-items-center position-relative"
      style={{
        backgroundImage: `url(${contactBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(10px)'
      }}></div>
      
      <div className="container position-relative">
        {showAlert && (
          <div className="alert alert-success alert-dismissible fade show mb-4">
            Message sent successfully! Thank you for reaching out.
            <button type="button" className="btn-close" onClick={() => setShowAlert(false)}></button>
          </div>
        )}
        
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bold text-white mb-3">Get In Touch</h2>
          <p className="lead text-light">Ready to work together? Let's create something amazing.</p>
        </div>

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="p-4 rounded-4 mb-4" style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(15px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <h3 className="h4 text-white mb-4">Contact Info</h3>
              <div className="mb-3">
                <a href="mailto:hello@example.com" className="text-decoration-none text-white d-flex align-items-center">
                  <span className="me-3">📧</span>
                  <div>
                    <small className="text-light d-block">Email</small>
                    hello@example.com
                  </div>
                </a>
              </div>
              <div className="mb-3">
                <a href="tel:+15551234567" className="text-decoration-none text-white d-flex align-items-center">
                  <span className="me-3">📞</span>
                  <div>
                    <small className="text-light d-block">Phone</small>
                    +1 (555) 123-4567
                  </div>
                </a>
              </div>
              <div className="mb-4">
                <div className="text-white d-flex align-items-center">
                  <span className="me-3">📍</span>
                  <div>
                    <small className="text-light d-block">Location</small>
                    San Francisco, CA
                  </div>
                </div>
              </div>
              <div>
                <h5 className="text-white mb-3">Follow Me</h5>
                <div className="d-flex gap-3">
                  <a href="https://github.com" className="text-white text-decoration-none">
                    <div className="p-2 rounded" style={{ background: 'rgba(52,211,153,0.3)' }}>GitHub</div>
                  </a>
                  <a href="https://linkedin.com" className="text-white text-decoration-none">
                    <div className="p-2 rounded" style={{ background: 'rgba(52,211,153,0.3)' }}>LinkedIn</div>
                  </a>
                  <a href="https://twitter.com" className="text-white text-decoration-none">
                    <div className="p-2 rounded" style={{ background: 'rgba(52,211,153,0.3)' }}>Twitter</div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <form onSubmit={handleSubmit} className="p-4 rounded-4" style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(15px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <h3 className="h4 text-white mb-4">Send Message</h3>
              
              <div className="mb-3">
                <label className="form-label text-white">Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: 'white'
                  }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label text-white">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: 'white'
                  }}
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-white">Message</label>
                <textarea
                  name="message"
                  className="form-control"
                  rows="5"
                  placeholder="Your message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: 'white',
                    resize: 'none'
                  }}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-lg w-100 text-white fw-bold"
                style={{
                  background: 'linear-gradient(45deg, #34d399, #10b981)',
                  border: 'none'
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
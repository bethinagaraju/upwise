

import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import './ContactForm.css';

interface FormState {
  name: string;
  email: string;
  mobile: string;
  message: string;
  authorize: boolean;
}

type SendMailResponse = {
  success: boolean;
  message: string;
};

const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    mobile: '',
    message: '',
    authorize: false,
  });

  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    const checked = isCheckbox ? (e.target as HTMLInputElement).checked : false;

    setForm((prev) => ({
      ...prev,
      [name]: isCheckbox ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.authorize) {
      alert('Please authorize contact permission.');
      return;
    }

    if (isSending) return;

    setIsSending(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.mobile,
        message: form.message,
      };

      const res = await fetch('https://upwise-smtp-api.netlify.app/.netlify/functions/sendMail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as SendMailResponse;

      if (data?.success) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);
        setForm({
          name: '',
          email: '',
          mobile: '',
          message: '',
          authorize: false,
        });
      } else {
        alert(data?.message || 'Failed to send email. Please try again.');
      }
    } catch (error) {
      console.error('Send mail error:', error);
      alert('Failed to send email. Please check your connection and try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact">
      <div className="contact-section">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>

        <div className="contact-container">
          {/* Left Info */}
          <div className="contact-info">
            <h1 className="info-title">Partner with us to unlock your team's potential.</h1>
            <p className="info-desc">
              Looking to supercharge your team's skills? We offer customized corporate training programs.
              Fill out the form, and our team will get back to you within 24 hours to discuss your training needs.
            </p>
          </div>

          {/* Form */}
          <div className="contact-form-wrapper">
            <form className="glass-form" onSubmit={handleSubmit} autoComplete="off">
              <div className="form-group">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                />
              </div>

              <div className="form-group">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Work Email"
                />
              </div>

              <div className="form-group">
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  required
                  value={form.mobile}
                  onChange={handleChange}
                  placeholder="Mobile Number"
                />
              </div>

              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Your Message"
                />
              </div>

              <div className="form-check">
                <input
                  id="authorize"
                  name="authorize"
                  type="checkbox"
                  checked={form.authorize}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="authorize" className="checkbox-label" style={{ color: 'black' }}>
                  I authorize Upwise to contact me <span className="required">*</span>
                </label>
              </div>

              <button type="submit" disabled={isSending} className="submit-btn" style={isSending ? { opacity: 0.7, cursor: 'not-allowed' } : {}}>
                {isSending ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <svg className="animate-spin" style={{ height: '20px', width: '20px', color: 'white' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Alert Popup */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}>
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-sm text-center relative"
            style={{ animation: 'modalIn 0.3s ease-out forwards', backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', padding: '2rem', width: '90%', maxWidth: '24rem', textAlign: 'center' }}
          >
            <div className="flex justify-center mb-4" style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center" style={{ width: '4rem', height: '4rem', borderRadius: '9999px', backgroundColor: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle className="text-emerald-500" size={36} color="#10b981" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1f2937', marginBottom: '0.5rem' }}>Request Submitted!</h3>
            <p className="text-gray-500 text-sm mb-6" style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              Our team will reach out to you within 24 hours.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-[#f07b51] text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-[#e66a3f] transition cursor-pointer"
              style={{ backgroundColor: '#f07b51', color: 'white', padding: '0.625rem 2rem', borderRadius: '0.5rem', fontWeight: 600, border: 'none', cursor: 'pointer' }}
            >
              OK
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes modalIn {
          0% { opacity: 0; transform: scale(0.92) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default ContactForm;

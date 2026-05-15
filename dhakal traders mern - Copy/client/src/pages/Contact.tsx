import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useLanguage } from '../LanguageContext';

const Contact = () => {
  const { lang } = useLanguage();
  const t = (ne: string, en: string) => lang === 'en' ? en : ne;

  const [formData, setFormData] = useState({ name: '', phone: '', subject: '', message: '' });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.name) return setError(t('नाम आवश्यक छ', 'Name is required'));
    if (!formData.subject) return setError(t('विषय आवश्यक छ', 'Subject is required'));
    if (!formData.message) return setError(t('सन्देश आवश्यक छ', 'Message is required'));
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSuccess(true);
        setError('');
        setFormData({ name: '', phone: '', subject: '', message: '' });
      } else {
        setError(t('केही समस्या भयो', 'Something went wrong'));
      }
    } catch {
      setError(t('केही समस्या भयो', 'Something went wrong'));
    }
    setSubmitting(false);
  };

  return (
    <section id="contact">
      <div className="contact-wrap">
        <div className="reveal">
          <span className="section-label">{t('सम्पर्क गर्नुहोस्', 'Get In Touch')}</span>
          <h2 className="section-title">{t('सम्पर्क', 'Contact Us')}</h2>
          <div className="section-line" />
        </div>

        <div className="contact-grid">
          {/* LEFT — Contact info cards */}
          <div className="contact-info reveal-left">
            <div className="contact-info-card">
              <div className="contact-info-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>👤</div>
              <div>
                <div className="contact-info-label">{t('प्रोप्राइटर', 'Proprietor')}</div>
                <div className="contact-info-value">{t('प्रो. दिपक शर्मा', 'Dipak Sharma')}</div>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>📞</div>
              <div>
                <div className="contact-info-label">{t('फोन', 'Phone')}</div>
                <div className="contact-info-value">
                  <a href="tel:+9779857823400">{t('९८५७८२३४००', '9857823400')}</a>
                  <br />
                  <a href="tel:+9779844966734">{t('९८४४९६६७३४', '9844966734')}</a>
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon" style={{ background: '#fef3c7', color: '#d97706' }}>📍</div>
              <div>
                <div className="contact-info-label">{t('ठेगाना', 'Address')}</div>
                <div className="contact-info-value">
                  {t('बागचौर–९, सल्यान, नेपाल', 'Bagchaur–9, Salyan, Nepal')}
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon" style={{ background: '#dbeafe', color: '#2563eb' }}>📋</div>
              <div>
                <div className="contact-info-label">{t('दर्ता', 'Registration')}</div>
                <div className="contact-info-value">
                  {t('बि.सं. २०६२/०८/२३', '2062/08/23 B.S.')}
                  <br />
                  {t('कोष तथा लेखा नियन्त्रक, सल्यान', 'Treasury & Accounts Controller, Salyan')}
                </div>
              </div>
            </div>

            <a
              href="https://www.facebook.com/profile.php?id=61563117696366"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-fb-btn"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              {t('फेसबुकमा भेट्नुहोस्', 'Find us on Facebook')}
            </a>
          </div>

          {/* RIGHT — Form */}
          <div className="contact-form-wrap reveal-right">
            {success ? (
              <div className="contact-success">
                <div className="contact-success-icon">✅</div>
                <div className="contact-success-title">{t('सन्देश पठाइयो!', 'Message Sent!')}</div>
                <div className="contact-success-desc">
                  {t('हामी चाँडै सम्पर्क गर्नेछौं।', "We'll get back to you shortly.")}
                </div>
                <button className="contact-success-back" onClick={() => setSuccess(false)}>
                  {t('फर्कनुहोस्', 'Go Back')}
                </button>
              </div>
            ) : (
              <div className="contact-form">
                <input
                  className="cf-input"
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('तपाईंको नाम', 'Your Name')}
                />
                <input
                  className="cf-input"
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t('फोन नम्बर', 'Phone Number')}
                />
                <select className="cf-input" id="subject" value={formData.subject} onChange={handleChange}>
                  <option value="">{t('विषय छान्नुहोस्', 'Select Subject')}</option>
                  <option value="timur">🌿 {t('टिमुर व्यापार', 'Timur Trade')}</option>
                  <option value="herbs">🌱 {t('जडीबुटी', 'Herbs')}</option>
                  <option value="daily">🛒 {t('दैनिक सामान', 'Daily Goods')}</option>
                  <option value="wholesale">📦 {t('थोक अर्डर', 'Wholesale Order')}</option>
                  <option value="inquiry">❓ {t('सामान्य जानकारी', 'General Inquiry')}</option>
                </select>
                <textarea
                  className="cf-input cf-textarea"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t('सन्देश लेख्नुहोस्...', 'Write your message...')}
                />
                {error && <div className="cf-error">{error}</div>}
                <button className="cf-submit" onClick={handleSubmit} disabled={submitting}>
                  {submitting ? t('पठाउँदै...', 'Sending...') : t('सन्देश पठाउनुहोस् →', 'Send Message →')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
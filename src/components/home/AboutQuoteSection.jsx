import {
  ArrowRight,
  BadgeCheck,
  CircleCheck,
  Leaf,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import CountryCodePhoneInput from '../common/CountryCodePhoneInput.jsx';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { createWhatsAppUrl } from '../../data/asupData.js';

const collageImages = [
  'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1499195333224-3ce974eecb47?auto=format&fit=crop&w=700&q=80',
];

/* Validate 10-digit mobile: +91 must start with 6–9, others strictly 10 digits */
function validatePhone(dialCode, digits) {
  if (dialCode === '+91') {
    return /^[6-9]\d{9}$/.test(digits);
  }
  return /^\d{10}$/.test(digits);
}

export default function AboutQuoteSection() {
  const { siteData } = useSiteData();
  const { productCategories, settings } = siteData;
  const [submitted, setSubmitted] = useState(false);
  const [confirmationUrl, setConfirmationUrl] = useState('');
  const [phone, setPhone] = useState({ dialCode: '+91', phone: '' });
  const [phoneError, setPhoneError] = useState('');

  function updatePhone(nextPhone) {
    setPhone(nextPhone);
    setSubmitted(false);
    setConfirmationUrl('');
    // Clear error as soon as the number becomes valid
    if (validatePhone(nextPhone.dialCode, nextPhone.phone)) {
      setPhoneError('');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanPhone = phone.phone.replace(/\D/g, '');
    if (!validatePhone(phone.dialCode, cleanPhone)) {
      setPhoneError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setPhoneError('');

    const formData = new FormData(event.currentTarget);
    const name     = formData.get('name')?.trim() ?? '';
    const business = formData.get('business')?.trim() ?? '';
    const city     = formData.get('city')?.trim() ?? '';
    const category = formData.get('category')?.trim() ?? '';
    const message  = formData.get('message')?.trim() ?? '';

    const messageLines = [
      'Hello ASUP Surat, I would like to submit an inquiry:',
      name     && `• Name: ${name}`,
      business && `• Business / Shop: ${business}`,
      `• Mobile: ${phone.dialCode} ${cleanPhone}`,
      city     && `• City: ${city}`,
      category && `• Product Category: ${category}`,
      message  && `• Requirement / Message: ${message}`,
    ].filter(Boolean);

    const whatsappUrl = createWhatsAppUrl(
      messageLines.join('\n'),
      settings.whatsappNumber,
    );

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setConfirmationUrl(whatsappUrl);
    setSubmitted(true);
  }

  return (
    <section className="about-quote section-pad" id="quote">
      <div className="about-quote__inner container">
        <div className="about-story gsap-from-left">
          <div className="hex-collage" aria-label="ASUP tableware product photography">
            <div className="hex-collage__image hex-collage__image--one">
              <img src={collageImages[0]} alt="Natural-fibre plates ready for serving" loading="lazy" />
            </div>
            <div className="hex-collage__image hex-collage__image--two">
              <img src={collageImages[1]} alt="Indian food and wooden cutlery" loading="lazy" />
            </div>
            <div className="hex-collage__image hex-collage__image--three">
              <img src={collageImages[2]} alt="Colourful confectionery and sticks" loading="lazy" />
            </div>
            <span className="hex-collage__stamp">
              <Leaf size={17} /> From Surat
              <br />
              with purpose
            </span>
          </div>
          <p className="eyebrow"><span className="eyebrow__line" /> Who we are</p>
          <h2>Built in Surat to replace banned single-use plastics.</h2>
          <p className="about-story__copy">
            From a cup of chai at the counter to meal service for a wedding, the
            right disposable ware should simply do its job. ASUP brings
            practical, plastic-ban-compliant options together for businesses and
            homes.
          </p>
          <ul className="check-list">
            <li><CircleCheck size={19} /> 100% plastic-ban compliant</li>
            <li><CircleCheck size={19} /> Zero soggy disasters</li>
            <li><CircleCheck size={19} /> Direct supply from manufacturer</li>
          </ul>
        </div>

        <div className="quote-form-card gsap-from-right">
          <div className="quote-form-card__top">
            <span className="quote-form-card__icon"><BadgeCheck size={20} /></span>
            <span className="quote-form-card__note">Usually takes less than a minute</span>
          </div>
          <p className="eyebrow">Let's get specific</p>
          <h2>Send a bulk product enquiry</h2>
          <p className="quote-form-card__intro">
            Tell us what you need. We'll help you find the right size, material
            and order quantity.
          </p>

          <form
            id="bulk-quote-form"
            className="quote-form"
            onSubmit={handleSubmit}
            onChange={() => {
              setSubmitted(false);
              setConfirmationUrl('');
            }}
          >
            <div className="quote-form__grid">
              <label>
                Name
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </label>
              <label className="quote-form-business">
                <div>
                  Business / Shop name
                  <span className="quote-form-business-note">(Optional)</span>
                </div>
                <input
                  name="business"
                  type="text"
                  placeholder="Business or brand"
                  autoComplete="organization"
                />
              </label>
              <div className="quote-form__full">
                <CountryCodePhoneInput
                  id="bulk-quote-phone"
                  name="phone"
                  label="Phone / WhatsApp"
                  value={phone}
                  onChange={updatePhone}
                  phoneError={phoneError}
                />
              </div>
              <label>
                City
                <input
                  name="city"
                  type="text"
                  placeholder="Delivery city"
                  autoComplete="address-level2"
                  required
                />
              </label>
              <label className="quote-form__full">
                Product category
                <select name="category" defaultValue="" required>
                  <option value="" disabled>Select a category</option>
                  {productCategories.map(({ name }) => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
              </label>
              <label className="quote-form__full">
                Message / quantity
                <textarea
                  name="message"
                  rows="3"
                  placeholder="Share the quantity, sizes or any details you have"
                  required
                />
              </label>
            </div>
            <button className="button button--primary quote-form__submit" type="submit">
              Submit bulk inquiry <ArrowRight size={16} />
            </button>
            {submitted && (
              <p className="form-feedback" role="status">
                <ShieldCheck size={17} />
                <span>
                  Your bulk enquiry is ready. If WhatsApp did not open,{' '}
                  <a href={confirmationUrl} target="_blank" rel="noopener noreferrer">
                    continue to WhatsApp
                  </a>
                  .
                </span>
              </p>
            )}
            <p className="quote-form__privacy">
              <Sparkles size={13} /> Your details are used only to respond to this enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

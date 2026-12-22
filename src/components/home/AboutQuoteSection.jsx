import {
  ArrowRight,
  BadgeCheck,
  CircleCheck,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import CountryCodePhoneInput from "../common/CountryCodePhoneInput.jsx";
import { useSiteData } from "../../context/SiteDataContext.jsx";
import {
  createWhatsAppUrl,
  CenterImg,
  leftCelebrate,
  DustBinAwareness,
} from "../../data/asupData.js";
import { validateMobileNumber } from "../../utils/validation.js";

const collageImages = [CenterImg, leftCelebrate, DustBinAwareness];

export default function AboutQuoteSection() {
  const { siteData } = useSiteData();
  const { productCategories, settings } = siteData;
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmationUrl, setConfirmationUrl] = useState("");
  const [phone, setPhone] = useState({ dialCode: "+91", phone: "" });
  const [phoneError, setPhoneError] = useState("");
  const [logoFile, setLogoFile] = useState(null);
  const [fileError, setFileError] = useState("");

  function updatePhone(nextPhone) {
    setPhone(nextPhone);
    setSubmitted(false);
    setConfirmationUrl("");
    // Clear error as soon as the number becomes valid
    if (validateMobileNumber(nextPhone.dialCode, nextPhone.phone)) {
      setPhoneError("");
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    setSubmitted(false);
    setConfirmationUrl("");

    if (!file) {
      setLogoFile(null);
      setFileError("");
      return;
    }

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "application/pdf",
    ];
    if (!allowedTypes.includes(file.type)) {
      setFileError("Please upload PNG, JPG, WEBP, or PDF only.");
      setLogoFile(null);
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFileError("File size must be under 5 MB.");
      setLogoFile(null);
      event.target.value = "";
      return;
    }

    setFileError("");
    setLogoFile(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanPhone = validateMobileNumber(phone.dialCode, phone.phone);
    if (!cleanPhone) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneError("");

    if (fileError) return;

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.trim() ?? "";
    const business = formData.get("business")?.trim() ?? "";
    const city = formData.get("city")?.trim() ?? "";
    const category = formData.get("category")?.trim() ?? "";
    const message = formData.get("message")?.trim() ?? "";

    setSubmitting(true);
    let uploadedFileUrl = "";
    let fileFallbackNote = "";

    if (logoFile) {
      try {
        const uploadData = new FormData();
        uploadData.append("file", logoFile);

        const response = await fetch("/upload.php", {
          method: "POST",
          body: uploadData,
        });

        const result = await response.json();
        if (result.success && result.url) {
          uploadedFileUrl = result.url;
        } else {
          fileFallbackNote = `${logoFile.name} (I will share it in this chat)`;
        }
      } catch {
        // Fallback for local dev or non-PHP environments
        fileFallbackNote = `${logoFile.name} (I will share it in this chat)`;
      }
    }

    setSubmitting(false);

    const messageLines = [
      "Hello ASUP Surat, I would like to submit an inquiry:",
      name && `• Name: ${name}`,
      business && `• Business / Shop: ${business}`,
      `• Mobile: ${phone.dialCode} ${cleanPhone}`,
      city && `• City: ${city}`,
      category && `• Product Category: ${category}`,
      message && `• Requirement / Message: ${message}`,
      uploadedFileUrl && `• Logo / File: ${uploadedFileUrl}`,
      !uploadedFileUrl && fileFallbackNote && `• Attached File: ${fileFallbackNote}`,
    ].filter(Boolean);

    const whatsappUrl = createWhatsAppUrl(
      messageLines.join("\n"),
      settings.whatsappNumber,
    );

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setConfirmationUrl(whatsappUrl);
    setSubmitted(true);
  }

  return (
    <section className="about-quote section-pad" id="quote">
      <div className="about-quote__inner container">
        <div className="about-story gsap-from-left">
          <div
            className="hex-collage"
            aria-label="ASUP tableware product photography"
          >
            <div className="hex-collage__image hex-collage__image--one">
              <img
                src={collageImages[0]}
                alt="ASUP team and eco-friendly tableware showcase"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="hex-collage__image hex-collage__image--two">
              <img
                src={collageImages[1]}
                alt="ASUP sustainability celebration event"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="hex-collage__image hex-collage__image--three">
              <img
                src={collageImages[2]}
                alt="Dustbin awareness and waste management initiative"
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="hex-collage__stamp">
              <Leaf size={17} /> From Surat
              <br />
              with purpose
            </span>
          </div>
          <p className="eyebrow">
            <span className="eyebrow__line" /> Who we are
          </p>
          <h2>Built in Surat to replace banned single-use plastics.</h2>
          <p className="about-story__copy">
            From a beverage Stirrer at the coffee counter to smooth wooden
            cutlery for a wedding, the right disposable essentials should simply
            do their job. ASUP brings practical, plastic-ban-compliant options
            together for businesses and homes.
          </p>
          <ul className="check-list">
            <li>
              <CircleCheck size={19} /> 100% plastic-ban compliant
            </li>
            <li>
              <CircleCheck size={19} /> Zero soggy disasters
            </li>
            <li>
              <CircleCheck size={19} /> Direct supply from manufacturer
            </li>
          </ul>
        </div>

        <div className="quote-form-card gsap-from-right">
          <div className="quote-form-card__top">
            <span className="quote-form-card__icon">
              <BadgeCheck size={20} />
            </span>
            <span className="quote-form-card__note">
              Usually takes less than a minute
            </span>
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
              setConfirmationUrl("");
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
                Product Interest
                <select name="category" defaultValue="" required>
                  <option value="" disabled>
                    Select a product
                  </option>
                  {productCategories.map(({ name }) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="quote-form__full">
                <div>
                  Upload Logo / Reference File{" "}
                  <span className="quote-form-business-note">(Optional)</span>
                </div>
                <input
                  name="logo"
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp,.pdf"
                  onChange={handleFileChange}
                />
                {fileError && (
                  <span style={{ color: "#c0392b", fontSize: "0.78rem" }}>
                    {fileError}
                  </span>
                )}
                {logoFile && (
                  <span style={{ color: "#176f45", fontSize: "0.78rem" }}>
                    Selected: {logoFile.name}
                  </span>
                )}
              </label>
              <label className="quote-form__full">
                Your Message
                <textarea
                  name="message"
                  rows="3"
                  placeholder="Share the quantity, sizes or any details you have"
                  required
                />
              </label>
            </div>
            <button
              className="button button--primary quote-form__submit"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Uploading file..." : "Submit bulk inquiry"}{" "}
              <ArrowRight size={16} />
            </button>
            {submitted && (
              <p className="form-feedback" role="status">
                <ShieldCheck size={17} />
                <span>
                  Your bulk enquiry is ready. If WhatsApp did not open,{" "}
                  <a
                    href={confirmationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    continue to WhatsApp
                  </a>
                  .
                </span>
              </p>
            )}
            <p className="quote-form__privacy">
              <Sparkles size={13} /> Your details are used only to respond to
              this enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
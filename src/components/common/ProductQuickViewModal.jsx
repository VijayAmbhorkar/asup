import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Recycle,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import CountryCodePhoneInput from "./CountryCodePhoneInput.jsx";
import {
  ADMIN_WHATSAPP,
  BOTTLE_EXCHANGE_OPTIONS,
  createWhatsAppUrl,
  resolveImageUrl,
} from "../../data/asupData.js";
import { validateMobileNumber } from "../../utils/validation.js";
import "../../styles/product-modal.css";
import "swiper/css";
import "swiper/css/effect-fade";

export default function ProductQuickViewModal({ product, onClose, isClosing }) {
  const isOpen = Boolean(product);
  const closeButtonRef = useRef(null);
  const fileInputRef = useRef(null);
  const swiperRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [activeSlide, setActiveSlide] = useState(0);
  const [viewMode, setViewMode] = useState("details");
  const [errors, setErrors] = useState({});
  const [logoFile, setLogoFile] = useState(null);
  const [logoForm, setLogoForm] = useState({
    size: "",
    company: "",
    contact: { dialCode: "+91", phone: "" },
    address: "",
  });
  const [exchangeForm, setExchangeForm] = useState({
    optionId: BOTTLE_EXCHANGE_OPTIONS[0]?.id || "",
    size: "",
    name: "",
    contact: { dialCode: "+91", phone: "" },
    address: "",
  });

  // Lock page scroll without horizontal layout jump when modal opens
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousFocus = document.activeElement;
    const prevClientWidth = document.documentElement.clientWidth;
    const fixedHeader = document.querySelector(".asup-header");
    const prevHeaderWidth = fixedHeader
      ? fixedHeader.getBoundingClientRect().width
      : 0;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;
    const prevHeaderPaddingRight = fixedHeader
      ? fixedHeader.style.paddingRight
      : "";

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.classList.add("body--modal-open");

    // Only compensate if locking overflow actually collapsed a scrollbar gutter
    const bodyWidthShift =
      document.documentElement.clientWidth - prevClientWidth;
    if (bodyWidthShift > 0) {
      const computedBodyPaddingRight =
        Number.parseFloat(window.getComputedStyle(document.body).paddingRight) ||
        0;
      document.body.style.paddingRight = `${computedBodyPaddingRight + bodyWidthShift}px`;
    }

    if (fixedHeader) {
      const headerWidthShift =
        fixedHeader.getBoundingClientRect().width - prevHeaderWidth;
      if (headerWidthShift > 0) {
        const computedHeaderPaddingRight =
          Number.parseFloat(window.getComputedStyle(fixedHeader).paddingRight) ||
          0;
        fixedHeader.style.paddingRight = `${computedHeaderPaddingRight + headerWidthShift}px`;
      }
    }

    window.lenis?.stop?.();
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onCloseRef.current?.();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("body--modal-open");
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      if (fixedHeader) {
        fixedHeader.style.paddingRight = prevHeaderPaddingRight;
      }
      window.lenis?.start?.();
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveSlide(0);
    setViewMode("details");
    setErrors({});
    setLogoFile(null);
    setLogoForm({
      size: "",
      company: "",
      contact: { dialCode: "+91", phone: "" },
      address: "",
    });
    setExchangeForm({
      optionId: BOTTLE_EXCHANGE_OPTIONS[0]?.id || "",
      size: "",
      name: "",
      contact: { dialCode: "+91", phone: "" },
      address: "",
    });
  }, [product?.id]);

  // Dynamic size options per product, falling back cleanly by splitting sizesAvailable
  const sizeOptions = useMemo(() => {
    if (Array.isArray(product?.sizeOptions) && product.sizeOptions.length) {
      return product.sizeOptions;
    }
    if (
      Array.isArray(product?.availableSizes) &&
      product.availableSizes.length
    ) {
      return product.availableSizes;
    }
    if (
      typeof product?.sizesAvailable === "string" &&
      product.sizesAvailable.trim()
    ) {
      return product.sizesAvailable
        .split(",")
        .map((size) => size.trim())
        .filter(Boolean);
    }
    return [];
  }, [product]);

  if (!product) return null;

  const gallery = (
    product.gallery?.length
      ? product.gallery
      : [product.image, product.image, product.image]
  ).slice(0, 3);
  const isBottleExchange = product.modalType === "bottle-exchange";
  const badge = isBottleExchange
    ? "Empty Bottle Exchange Offer"
    : product.categoryLabel;

  const buildDirectInquiry = () =>
    `Hello ASUP Surat, I am interested in ${product.name}. ` +
    `Please share availability, specifications and bulk order details.`;

  const openWhatsApp = (message) => {
    window.open(
      createWhatsAppUrl(message, ADMIN_WHATSAPP),
      "_blank",
      "noopener,noreferrer",
    );
  };

  const validateMobile = ({ dialCode, phone }) =>
    validateMobileNumber(dialCode, phone);

  const submitLogoForm = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (sizeOptions.length > 0 && !logoForm.size.trim()) {
      nextErrors.size = "Please select an available size.";
    }
    if (!logoForm.company.trim()) {
      nextErrors.company = "Company or brand name is required.";
    }
    const contact = validateMobile(logoForm.contact);
    if (!contact) {
      nextErrors.contact = "Please enter a valid 10-digit mobile number.";
    }
    if (!logoForm.address.trim()) {
      nextErrors.address = "City or delivery address is required.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const lines = [
      "Hello ASUP Surat, I want a custom logo printing quote.",
      "",
      `• Product: ${product.name}`,
      logoForm.size ? `• Selected Size: ${logoForm.size}` : null,
      `• Company / Brand: ${logoForm.company.trim()}`,
      `• Contact Number: ${logoForm.contact.dialCode} ${contact}`,
      `• City / Delivery Address: ${logoForm.address.trim()}`,
      logoFile
        ? `• Logo File Selected: ${logoFile.name} (I will attach it in this WhatsApp chat)`
        : null,
    ].filter(Boolean);
    openWhatsApp(lines.join("\n"));
  };

  const submitBottleExchangeForm = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (sizeOptions.length > 0 && !exchangeForm.size.trim()) {
      nextErrors.size = "Please select an available size.";
    }
    const contact = validateMobile(exchangeForm.contact);
    if (!exchangeForm.name.trim()) {
      nextErrors.name = "Full name is required.";
    }
    if (!contact) {
      nextErrors.contact = "Please enter a valid 10-digit mobile number.";
    }
    if (!exchangeForm.address.trim()) {
      nextErrors.address = "Delivery or pickup address is required.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const option =
      BOTTLE_EXCHANGE_OPTIONS.find(
        (item) => item.id === exchangeForm.optionId,
      ) || BOTTLE_EXCHANGE_OPTIONS[0];
    const optionLabel = `${option.label} — ₹${option.price} / Flag`;
    const lines = [
      option.id === "direct-buy"
        ? "Hello ASUP Surat, I want to place a flag order."
        : "Hello ASUP Surat, I want to place a bottle exchange.",
      "",
      `• Product: ${product.name}`,
      exchangeForm.size ? `• Selected Size: ${exchangeForm.size}` : null,
      `• Selected Option: ${optionLabel}`,
      `• Full Name: ${exchangeForm.name.trim()}`,
      `• Contact Number: ${exchangeForm.contact.dialCode} ${contact}`,
      `• Delivery / Pickup Address: ${exchangeForm.address.trim()}`,
    ].filter(Boolean);
    openWhatsApp(lines.join("\n"));
  };

  return (
    <div
      className={`product-modal product-modal-backdrop${isClosing ? " product-modal--closing" : ""}`}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="product-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        data-lenis-prevent
      >
        <button
          ref={closeButtonRef}
          className="product-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={19} />
        </button>

        <div className="product-modal__gallery">
          <div className="product-modal__main-image">
            <span className="product-modal__badge">{badge}</span>
            <Swiper
              className="product-modal__main-swiper"
              // modules={[Autoplay, EffectFade]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              loop
              speed={700}
              // autoplay={{
              //   delay: 3500,
              //   disableOnInteraction: false,
              //   pauseOnMouseEnter: true,
              // }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
            >
              {gallery.map((image, index) => (
                <SwiperSlide key={`${image}-${index}`}>
                  <img
                    src={resolveImageUrl(image, 1100)}
                    alt={`${product.imageAlt} - view ${index + 1}`}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            {isBottleExchange && (
              <span className="product-modal__category">
                {product.categoryLabel}
              </span>
            )}
          </div>
          <div
            className="product-modal__thumbnails"
            aria-label="Product image gallery"
          >
            {gallery.map((image, index) => (
              <button
                key={`thumb-${image}-${index}`}
                type="button"
                className={
                  index === activeSlide ? "product-modal__thumb--active" : ""
                }
                onClick={() => {
                  setActiveSlide(index);
                  swiperRef.current?.slideToLoop(index);
                }}
                aria-label={`Show product image ${index + 1}`}
                aria-pressed={index === activeSlide}
              >
                <img src={resolveImageUrl(image, 280)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-modal__content">
          {viewMode === "details" ? (
            <div className="product-modal__details">
              <p className="product-modal__eyebrow">
                <span /> Product Details
              </p>
              <h2 id="product-modal-title">{product.name}</h2>
              <p className="product-modal__description">
                {product.shortSummary}
              </p>

              <div className="product-modal__specifications">
                <div>
                  <span className="product-modal__label">Material</span>
                  <p>{product.material}</p>
                </div>
                <div>
                  <span className="product-modal__label">Available Sizes</span>
                  <p>{product.sizesAvailable}</p>
                </div>
                <div>
                  <span className="product-modal__label">Ideal For</span>
                  <p>{product.idealFor}</p>
                </div>
              </div>

              {isBottleExchange && (
                <div className="product-modal__offer">
                  <strong>
                    <Recycle size={17} /> Bottle Exchange Offer Available
                  </strong>
                  <p>
                    Trade empty plastic bottles (5 × 1L, 10 × 500ml, or 20 ×
                    250ml) to get this flag for ₹150 instead of ₹200.
                  </p>
                </div>
              )}

              {/* <p className="product-modal__compliance">
                <ShieldCheck size={17} />
                Confirm current product-specific plastic-ban and material
                documentation before ordering.
              </p> */}
              <button
                type="button"
                className="product-modal__primary"
                onClick={() => setViewMode("actionForm")}
              >
                {isBottleExchange
                  ? "Exchange Bottles / Buy Flag"
                  : "Customize with Logo / Inquire"}
                <ArrowUpRight size={17} />
              </button>
              <button
                type="button"
                className="product-modal__text-link"
                onClick={() => openWhatsApp(buildDirectInquiry())}
              >
                Chat directly on WhatsApp
              </button>
            </div>
          ) : isBottleExchange ? (
            <form
              className="product-modal__form"
              onSubmit={submitBottleExchangeForm}
              noValidate
            >
              <button
                type="button"
                className="product-modal__back"
                onClick={() => {
                  setErrors({});
                  setViewMode("details");
                }}
              >
                <ArrowLeft size={15} /> Back to Details
              </button>
              <h3>Exchange Empty Plastic Bottles</h3>
              <p className="product-modal__form-subtitle">
                Trade empty plastic bottles to get flags for ₹150, or buy
                directly without exchange for ₹200.
              </p>
              <fieldset className="product-modal__options">
                <legend>Choose Your Option</legend>
                {BOTTLE_EXCHANGE_OPTIONS.map((option) => (
                  <label
                    key={option.id}
                    className={`product-modal__option${exchangeForm.optionId === option.id ? " product-modal__option--selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="bottle-option"
                      value={option.id}
                      checked={exchangeForm.optionId === option.id}
                      onChange={(event) =>
                        setExchangeForm((current) => ({
                          ...current,
                          optionId: event.target.value,
                        }))
                      }
                    />
                    <span>
                      <strong>
                        {option.label} — ₹{option.price} / Flag
                      </strong>
                      <small>{option.description}</small>
                    </span>
                  </label>
                ))}
              </fieldset>
              <label className="product-modal__field">
                Select Size
                <select
                  value={exchangeForm.size}
                  onChange={(event) => {
                    const size = event.target.value;
                    setExchangeForm((current) => ({ ...current, size }));
                    if (size) {
                      setErrors((current) => ({ ...current, size: undefined }));
                    }
                  }}
                  aria-invalid={errors.size ? "true" : undefined}
                >
                  <option value="">Select available size</option>
                  {sizeOptions.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                {errors.size && (
                  <small className="product-modal__error">{errors.size}</small>
                )}
              </label>
              <div className="product-modal__field-row">
                <label>
                  Full Name
                  <input
                    value={exchangeForm.name}
                    onChange={(event) =>
                      setExchangeForm((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="e.g. Rahul Sharma"
                  />
                  {errors.name && (
                    <small className="product-modal__error">
                      {errors.name}
                    </small>
                  )}
                </label>
                <label>
                  Contact Number
                  <CountryCodePhoneInput
                    id="exchange-contact-phone"
                    name="exchangeContact"
                    label=""
                    value={exchangeForm.contact}
                    onChange={(contact) =>
                      setExchangeForm((current) => ({ ...current, contact }))
                    }
                    phoneError={errors.contact}
                  />
                </label>
              </div>
              <label className="product-modal__field">
                Delivery / Pickup Address
                <input
                  value={exchangeForm.address}
                  onChange={(event) =>
                    setExchangeForm((current) => ({
                      ...current,
                      address: event.target.value,
                    }))
                  }
                  placeholder="e.g. Surat, Gujarat"
                />
                {errors.address && (
                  <small className="product-modal__error">
                    {errors.address}
                  </small>
                )}
              </label>
              <button type="submit" className="product-modal__primary">
                Submit &amp; Continue on WhatsApp <ArrowUpRight size={17} />
              </button>
              <button
                type="button"
                className="product-modal__text-link"
                onClick={() => openWhatsApp(buildDirectInquiry())}
              >
                Skip details &amp; Chat directly on WhatsApp
              </button>
            </form>
          ) : (
            <form
              className="product-modal__form"
              onSubmit={submitLogoForm}
              noValidate
            >
              <button
                type="button"
                className="product-modal__back"
                onClick={() => {
                  setErrors({});
                  setViewMode("details");
                }}
              >
                <ArrowLeft size={15} /> Back to Details
              </button>
              <h3>Get Custom Logo Printing</h3>
              <p className="product-modal__form-subtitle">
                Share your brand details for a quick WhatsApp quote
              </p>
              <label className="product-modal__field">
                Select Size
                <select
                  value={logoForm.size}
                  onChange={(event) => {
                    const size = event.target.value;
                    setLogoForm((current) => ({ ...current, size }));
                    if (size) {
                      setErrors((current) => ({ ...current, size: undefined }));
                    }
                  }}
                  aria-invalid={errors.size ? "true" : undefined}
                >
                  <option value="">Select available size</option>
                  {sizeOptions.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                {errors.size && (
                  <small className="product-modal__error">{errors.size}</small>
                )}
              </label>
              <label className="product-modal__field">
                Company / Brand Name
                <input
                  value={logoForm.company}
                  onChange={(event) =>
                    setLogoForm((current) => ({
                      ...current,
                      company: event.target.value,
                    }))
                  }
                  placeholder="e.g. Burger House"
                />
                {errors.company && (
                  <small className="product-modal__error">
                    {errors.company}
                  </small>
                )}
              </label>
              <label className="product-modal__field">
                Contact Number
                <CountryCodePhoneInput
                  id="logo-contact-phone"
                  name="logoContact"
                  label=""
                  value={logoForm.contact}
                  onChange={(contact) =>
                    setLogoForm((current) => ({ ...current, contact }))
                  }
                  phoneError={errors.contact}
                />
              </label>
              <label className="product-modal__field">
                City / Delivery Address
                <input
                  value={logoForm.address}
                  onChange={(event) =>
                    setLogoForm((current) => ({
                      ...current,
                      address: event.target.value,
                    }))
                  }
                  placeholder="e.g. Surat, Gujarat"
                />
                {errors.address && (
                  <small className="product-modal__error">
                    {errors.address}
                  </small>
                )}
              </label>
              <input
                ref={fileInputRef}
                className="product-modal__file-input"
                type="file"
                accept=".png,.jpg,.jpeg,.pdf,.svg,.webp"
                onChange={(event) =>
                  setLogoFile(event.target.files?.[0] || null)
                }
              />
              <button
                type="button"
                className="product-modal__upload"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={26} />
                <span>
                  {logoFile ? (
                    <>
                      <strong>{logoFile.name}</strong>
                      <small>Selected — remove below if needed</small>
                    </>
                  ) : (
                    <>
                      <strong>
                        Click to upload logo (PNG, JPG, PDF, SVG, WebP)
                      </strong>
                      <small>Optional — Attach any file size</small>
                    </>
                  )}
                </span>
                {logoFile && (
                  <span
                    role="button"
                    tabIndex={0}
                    className="product-modal__file-remove"
                    onClick={(event) => {
                      event.stopPropagation();
                      setLogoFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setLogoFile(null);
                        if (fileInputRef.current)
                          fileInputRef.current.value = "";
                      }
                    }}
                    aria-label="Remove selected logo"
                  >
                    <X size={15} />
                  </span>
                )}
              </button>
              <button type="submit" className="product-modal__primary">
                Submit &amp; Continue on WhatsApp <ArrowUpRight size={17} />
              </button>
              <button
                type="button"
                className="product-modal__text-link"
                onClick={() => openWhatsApp(buildDirectInquiry())}
              >
                Skip details &amp; Chat directly on WhatsApp
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

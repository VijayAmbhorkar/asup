import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import '../../styles/phone-input.css';

const countries = [
  { name: 'Afghanistan', dialCode: '+93' },
  { name: 'Albania', dialCode: '+355' },
  { name: 'Algeria', dialCode: '+213' },
  { name: 'Andorra', dialCode: '+376' },
  { name: 'Angola', dialCode: '+244' },
  { name: 'Antigua and Barbuda', dialCode: '+1-268' },
  { name: 'Argentina', dialCode: '+54' },
  { name: 'Armenia', dialCode: '+374' },
  { name: 'Australia', dialCode: '+61' },
  { name: 'Austria', dialCode: '+43' },
  { name: 'Azerbaijan', dialCode: '+994' },
  { name: 'Bahrain', dialCode: '+973' },
  { name: 'Bangladesh', dialCode: '+880' },
  { name: 'Barbados', dialCode: '+1-246' },
  { name: 'Belgium', dialCode: '+32' },
  { name: 'Bhutan', dialCode: '+975' },
  { name: 'Brazil', dialCode: '+55' },
  { name: 'Brunei', dialCode: '+673' },
  { name: 'Cambodia', dialCode: '+855' },
  { name: 'Canada', dialCode: '+1' },
  { name: 'Chile', dialCode: '+56' },
  { name: 'China', dialCode: '+86' },
  { name: 'Colombia', dialCode: '+57' },
  { name: 'Denmark', dialCode: '+45' },
  { name: 'Egypt', dialCode: '+20' },
  { name: 'Finland', dialCode: '+358' },
  { name: 'France', dialCode: '+33' },
  { name: 'Germany', dialCode: '+49' },
  { name: 'Ghana', dialCode: '+233' },
  { name: 'Greece', dialCode: '+30' },
  { name: 'Hong Kong', dialCode: '+852' },
  { name: 'India', dialCode: '+91' },
  { name: 'Indonesia', dialCode: '+62' },
  { name: 'Iran', dialCode: '+98' },
  { name: 'Iraq', dialCode: '+964' },
  { name: 'Ireland', dialCode: '+353' },
  { name: 'Israel', dialCode: '+972' },
  { name: 'Italy', dialCode: '+39' },
  { name: 'Japan', dialCode: '+81' },
  { name: 'Jordan', dialCode: '+962' },
  { name: 'Kenya', dialCode: '+254' },
  { name: 'Kuwait', dialCode: '+965' },
  { name: 'Malaysia', dialCode: '+60' },
  { name: 'Maldives', dialCode: '+960' },
  { name: 'Mauritius', dialCode: '+230' },
  { name: 'Mexico', dialCode: '+52' },
  { name: 'Nepal', dialCode: '+977' },
  { name: 'Netherlands', dialCode: '+31' },
  { name: 'New Zealand', dialCode: '+64' },
  { name: 'Nigeria', dialCode: '+234' },
  { name: 'Norway', dialCode: '+47' },
  { name: 'Oman', dialCode: '+968' },
  { name: 'Pakistan', dialCode: '+92' },
  { name: 'Philippines', dialCode: '+63' },
  { name: 'Poland', dialCode: '+48' },
  { name: 'Portugal', dialCode: '+351' },
  { name: 'Qatar', dialCode: '+974' },
  { name: 'Romania', dialCode: '+40' },
  { name: 'Russia', dialCode: '+7' },
  { name: 'Saudi Arabia', dialCode: '+966' },
  { name: 'Singapore', dialCode: '+65' },
  { name: 'South Africa', dialCode: '+27' },
  { name: 'South Korea', dialCode: '+82' },
  { name: 'Spain', dialCode: '+34' },
  { name: 'Sri Lanka', dialCode: '+94' },
  { name: 'Sweden', dialCode: '+46' },
  { name: 'Switzerland', dialCode: '+41' },
  { name: 'Taiwan', dialCode: '+886' },
  { name: 'Thailand', dialCode: '+66' },
  { name: 'Turkey', dialCode: '+90' },
  { name: 'Ukraine', dialCode: '+380' },
  { name: 'United Arab Emirates', dialCode: '+971' },
  { name: 'United Kingdom', dialCode: '+44' },
  { name: 'United States', dialCode: '+1' },
  { name: 'Vietnam', dialCode: '+84' },
];

export default function CountryCodePhoneInput({
  id,
  name = 'phone',
  label = 'Phone / WhatsApp',
  value,
  onChange,
  required = true,
  phoneError,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null);
  const searchRef = useRef(null);
  const toggleRef = useRef(null);
  const inputId = id || `${name}-number`;
  const errorId = `${inputId}-error`;
  const dialCode = value?.dialCode || '+91';
  const phone = value?.phone || '';

  const matchingCountries = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return countries;
    const digitQuery = query.replace(/\D/g, '');
    return countries.filter(({ name: countryName, dialCode: countryCode }) => (
      countryName.toLowerCase().includes(query)
      || countryCode.toLowerCase().includes(query)
      || (digitQuery && countryCode.replace(/\D/g, '').includes(digitQuery))
    ));
  }, [search]);

  useEffect(() => {
    if (!isOpen) return undefined;
    searchRef.current?.focus();
    const closeOnOutsideClick = (event) => {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  function chooseCountry(country) {
    onChange({ dialCode: country.dialCode, phone });
    setSearch('');
    setIsOpen(false);
    toggleRef.current?.focus();
  }

  function updatePhone(event) {
    // Strip non-digits, cap at 10 digits
    const digits = event.target.value.replace(/\D/g, '').slice(0, 10);
    onChange({ dialCode, phone: digits });
  }

  return (
    <div className="country-phone-input" ref={containerRef}>
      {label && <label className="country-phone-input__label" htmlFor={inputId}>{label}</label>}
      <div className="country-phone-input__control">
        <button
          className="country-phone-input__toggle"
          type="button"
          aria-label={`Country code ${dialCode}`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => {
            setSearch('');
            setIsOpen((open) => !open);
          }}
          ref={toggleRef}
        >
          <span>{dialCode}</span><ChevronDown size={16} aria-hidden="true" />
        </button>
        <input
          className={`country-phone-input__number${phoneError ? ' country-phone-input__number--error' : ''}`}
          id={inputId}
          name={name}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="10-digit mobile number"
          value={phone}
          onChange={updatePhone}
          maxLength={10}
          pattern="[0-9]{10}"
          title="Enter a valid 10-digit mobile number."
          required={required}
          aria-describedby={phoneError ? errorId : undefined}
          aria-invalid={phoneError ? 'true' : undefined}
        />
        <input type="hidden" name={`${name}CountryCode`} value={dialCode} />
      </div>

      {phoneError && (
        <p id={errorId} className="country-phone-input__error" role="alert">
          {phoneError}
        </p>
      )}

      {isOpen && (
        <div className="country-phone-input__dropdown">
          <label className="country-phone-input__search">
            <Search size={16} aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search country or code..."
              aria-label="Search country or calling code"
              autoComplete="off"
            />
          </label>
          <ul className="country-phone-input__list" role="listbox" aria-label="Country calling codes">
            {matchingCountries.map((country) => (
              <li key={`${country.name}-${country.dialCode}`} role="presentation">
                <button
                  type="button"
                  className="country-phone-input__option"
                  role="option"
                  aria-selected={country.dialCode === dialCode}
                  onClick={() => chooseCountry(country)}
                >
                  <span>{country.name}</span><span>{country.dialCode}</span>
                </button>
              </li>
            ))}
            {!matchingCountries.length && (
              <li className="country-phone-input__empty">No countries match your search.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

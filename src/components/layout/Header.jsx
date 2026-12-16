import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import {
  ADMIN_WHATSAPP,
  BROCHURE_DOWNLOAD_NAME,
  BROCHURE_PDF_URL,
  createWhatsAppUrl,
} from '../../data/asupData.js';
import Logo from '../../assets/brand/asup-logo.png';

const BULK_ENQUIRY_URL = createWhatsAppUrl(
  'Hello ASUP Surat, I am interested in a Bulk Enquiry for eco-friendly single-use plastic alternatives. Please share your wholesale catalogue and details.',
  ADMIN_WHATSAPP,
);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { siteData } = useSiteData();
  const { navigation } = siteData;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="asup-header site-header">
      <div className="asup-header__pill nav-shell">
        <Link className="brand" to="/" aria-label="ASUP home" onClick={closeMenu}>
          <img src={Logo} alt="ASUP - Alternative To Single Use Plastic" className="brand-icon" />
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          {/* Download Brochure — real PDF download */}
          {/* <a
            className="button button--outline button--brochure"
            href={BROCHURE_PDF_URL}
            download={BROCHURE_DOWNLOAD_NAME}
          >
            <ArrowDownToLine size={15} aria-hidden="true" />
            <span>Download Brochure</span>
          </a> */}

          {/* Bulk Enquiry — direct WhatsApp */}
          <a
            className="button button--primary button--nav-quote"
            href={BULK_ENQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Bulk Enquiry <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <div
        className={`mobile-drawer${menuOpen ? ' mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `mobile-drawer__link${isActive ? ' mobile-drawer__link--active' : ''}`
              }
              onClick={closeMenu}
            >
              {item.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </NavLink>
          ))}

          {/* Download Brochure — real PDF download */}
          <a
            className="button button--outline mobile-drawer__brochure"
            href={BROCHURE_PDF_URL}
            download={BROCHURE_DOWNLOAD_NAME}
            onClick={closeMenu}
          >
            <ArrowDownToLine size={16} aria-hidden="true" /> Download Brochure
          </a>

          {/* Bulk Enquiry — direct WhatsApp */}
          <a
            className="button button--primary mobile-drawer__quote"
            href={BULK_ENQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Send a Bulk Enquiry
          </a>

          <a
            className="mobile-drawer__whatsapp"
            href={createWhatsAppUrl(
              'Hello ASUP Surat, please share your product catalogue, availability and bulk carton details.',
              ADMIN_WHATSAPP,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask about products on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

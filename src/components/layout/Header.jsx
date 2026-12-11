import { useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useSiteData } from "../../context/SiteDataContext.jsx";
import { createWhatsAppUrl } from "../../data/asupData.js";
import Logo from "../../assets/brand/asup-logo.png";

function downloadCatalogue(productCategories) {
  const lines = [
    "ASUP | Product Catalogue",
    "Eco-friendly tableware and food sticks supplied from Surat, Gujarat.",
    "",
    ...productCategories.map(
      ({ name, description }) => `${name}: ${description}`,
    ),
    "",
    "For product availability and business enquiries, visit the Contact page on the ASUP website.",
  ];
  const file = new Blob([lines.join("\n")], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "asup-product-catalogue.txt";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { siteData } = useSiteData();
  const { navigation, productCategories, settings } = siteData;
  const mobileWhatsAppUrl = createWhatsAppUrl(
    "Hello ASUP Surat, please share your product catalogue, availability and bulk carton details.",
    settings.whatsappNumber,
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="asup-header site-header">
      <div className="asup-header__pill nav-shell">
        <Link
          className="brand"
          to="/"
          aria-label="ASUP home"
          onClick={closeMenu}
        >
          <img src={Logo} alt="ASUP - Alternative To Single Use Plastic" className="brand-icon" />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nav-link${isActive ? " nav-link--active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="button button--outline button--brochure"
            type="button"
            onClick={() => downloadCatalogue(productCategories)}
          >
            <ArrowDownToLine size={15} /> <span>Download Brochure</span>
          </button>
          <Link
            className="button button--primary button--nav-quote"
            to="/#quote"
          >
            Bulk Enquiry <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <div
        className={`mobile-drawer${menuOpen ? " mobile-drawer--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `mobile-drawer__link${isActive ? " mobile-drawer__link--active" : ""}`
              }
              onClick={closeMenu}
            >
              {item.label}
              <ArrowUpRight size={16} />
            </NavLink>
          ))}
          <button
            className="button button--outline mobile-drawer__brochure"
            type="button"
            onClick={() => {
              downloadCatalogue(productCategories);
              closeMenu();
            }}
          >
            <ArrowDownToLine size={16} /> Download Product List
          </button>
          <Link
            className="button button--primary mobile-drawer__quote"
            to="/#quote"
            onClick={closeMenu}
          >
            Send a Bulk Enquiry
          </Link>
          <a
            className="mobile-drawer__whatsapp"
            href={mobileWhatsAppUrl}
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

import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { slugifyCategory, unsplashImage } from '../../data/asupData.js';

const TABS = [
  { id: 'all', label: 'All Products' },
  { id: 'tableware-trays', label: 'Tableware & Trays' },
  { id: 'cups-straws', label: 'Cups & Straws' },
  { id: 'cutlery', label: 'Cutlery' },
  { id: 'sticks-flags', label: 'Sticks & Flags' },
];

const GROUP_BY_TAB = {
  'tableware-trays': 'Tableware & Trays',
  'cups-straws': 'Cups & Straws',
  cutlery: 'Cutlery',
  'sticks-flags': 'Sticks & Flags',
};

export default function ProductCategoriesSection() {
  const [activeTab, setActiveTab] = useState('all');
  const { siteData } = useSiteData();
  const products = siteData.productCategories;
  const visibleProducts = activeTab === 'all'
    ? products
    : products.filter((product) => product.group === GROUP_BY_TAB[activeTab]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, [activeTab]);

  return (
    <section className="products-section section-pad" id="products">
      <div className="container">
        <div className="section-heading section-heading--row gsap-fade-up">
          <div>
            <p className="eyebrow"><span className="eyebrow__line" /> The everyday essentials</p>
            <h2>Our core product categories</h2>
            <p className="section-heading__copy">A considered range for serving, sipping, sharing and everything in between.</p>
          </div>
          <Link className="text-link gsap-from-right" to="/products">Browse full catalogue <ArrowUpRight size={16} /></Link>
        </div>

        <div className="product-filters" role="tablist" aria-label="Filter product categories">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              id={`product-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-controls="product-grid"
              aria-selected={activeTab === tab.id}
              className={`product-filter${activeTab === tab.id ? ' product-filter--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="product-grid" id="product-grid" role="tabpanel" aria-labelledby={`product-tab-${activeTab}`}>
          {visibleProducts.map((product) => (
            <article className="product-card product-card--enter gsap-fade-up" key={`${activeTab}-${product.id}`}>
              <Link
                className="product-card__link-wrap"
                to={`/products?category=${slugifyCategory(product.name)}`}
                aria-label={`See ${product.name} products`}
              >
                <span className="product-card__image">
                  <img src={unsplashImage(product.image, 640)} alt={product.imageAlt} loading="lazy" />
                  <span className="product-card__number">{String(product.id).padStart(2, '0')}</span>
                  <span className="product-card__arrow"><ArrowUpRight size={17} /></span>
                </span>
                <div className="product-card__body">
                  <span className="product-card__group">{product.group}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <span className="product-card__link">See Products <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

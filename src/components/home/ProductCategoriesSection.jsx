import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteData } from "../../context/SiteDataContext.jsx";
import {
  getCategoryLinkForProductCategory,
  PRODUCT_GROUPS,
  resolveImageUrl,
} from "../../data/asupData.js";

export default function ProductCategoriesSection() {
  const [activeTab, setActiveTab] = useState("Cutlery");
  const { siteData } = useSiteData();
  const products = siteData.productCategories;
  const visibleProducts = products.filter(
    (product) => product.group === activeTab,
  );

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, [activeTab]);

  return (
    <section className="products-section section-pad" id="products">
      <div className="container">
        <div className="section-heading section-heading--row gsap-fade-up">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__line" /> The everyday essentials
            </p>
            <h2>Our core product categories</h2>
            <p className="section-heading__copy">
              A considered range for serving, sipping, sharing and everything in
              between.
            </p>
          </div>
          {/* <Link className="text-link gsap-from-right" to="/categories/cutlery">Browse our categories <ArrowUpRight size={16} /></Link> */}
        </div>

        <div
          className="product-filters"
          role="tablist"
          aria-label="Filter product categories"
        >
          {PRODUCT_GROUPS.map((tab, index) => (
            <button
              key={tab}
              id={`product-tab-${index}`}
              type="button"
              role="tab"
              aria-controls="product-grid"
              aria-selected={activeTab === tab}
              className={`product-filter${activeTab === tab ? " product-filter--active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div
          className="product-grid"
          id="product-grid"
          role="tabpanel"
          aria-labelledby={`product-tab-${PRODUCT_GROUPS.indexOf(activeTab)}`}
        >
          {visibleProducts.map((product) => {
            const targetLink = getCategoryLinkForProductCategory(product.slug);
            return (
              <article
                className="product-card product-card--enter gsap-fade-up"
                key={`${activeTab}-${product.id}`}
              >
                <Link
                  className="product-card__link-wrap"
                  to={targetLink.to}
                  state={targetLink.state}
                  aria-label={`See ${product.name} products`}
                >
                  <span className="product-card__image">
                    <img
                      src={resolveImageUrl(product.image, 640)}
                      alt={product.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="product-card__number">
                      {String(product.id).padStart(2, "0")}
                    </span>
                    <span className="product-card__arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </span>
                  <div className="product-card__body">
                    <span className="product-card__group">{product.group}</span>
                    <h3>{product.name}</h3>
                    {product.subtitle && (
                      <span className="product-card__subtitle">
                        {product.subtitle}
                      </span>
                    )}
                    <p>{product.description}</p>
                    <span className="product-card__link">
                      See Products <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

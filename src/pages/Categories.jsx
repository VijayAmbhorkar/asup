import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Navigate, Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Breadcrumb from '../components/common/Breadcrumb.jsx';
import { useLenis } from '../components/common/LenisWrapper.jsx';
import { useSiteData } from '../context/SiteDataContext.jsx';
import useGsapScroll from '../hooks/useGsapScroll.js';
import {
  CATEGORY_COLLECTIONS,
  createProductInquiryUrl,
  createWhatsAppUrl,
  PRODUCTS_CATALOG,
  unsplashImage,
} from '../data/asupData.js';
import '../styles/categories.css';

const INITIAL_ITEMS = 6;
const ITEMS_PER_LOAD = 6;

function ProductQuickViewModal({ product, onClose, isClosing }) {
  const closeButtonRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!product) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const hasStableScrollbarGutter =
      window.CSS?.supports('scrollbar-gutter: stable') &&
      getComputedStyle(document.documentElement).scrollbarGutter.includes('stable');

    if (!hasStableScrollbarGutter) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('body--modal-open');
    lenis?.stop();
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('body--modal-open');
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      lenis?.start();
      previousFocus?.focus?.();
    };
  }, [Boolean(product), lenis, onClose]);

  if (!product) return null;

  return (
    <div
      className={`product-modal${isClosing ? ' product-modal--closing' : ''}`}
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
          className="product-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          ref={closeButtonRef}
        >
          <X size={20} />
        </button>
        <div className="product-modal__image">
          <img src={unsplashImage(product.image, 1100)} alt={product.imageAlt} loading="lazy" />
          <span className="product-modal__category">{product.categoryLabel}</span>
        </div>
        <div className="product-modal__content">
          <p className="eyebrow"><span className="eyebrow__line" /> Product details</p>
          <h2 id="product-modal-title">{product.name}</h2>
          <p className="product-modal__description">{product.shortSummary}</p>

          <div className="product-modal__specifications">
            <div>
              <span className="product-modal__label">Material</span>
              <p>{product.material}</p>
            </div>
            <div>
              <span className="product-modal__label">Available sizes</span>
              <p>{product.sizesAvailable}</p>
            </div>
            <div>
              <span className="product-modal__label">Ideal for</span>
              <p>{product.idealFor}</p>
            </div>
          </div>

          <p className="product-modal__compliance"><ShieldCheck size={18} /> {product.compliance}</p>
          <a
            className="button button--primary product-modal__inquiry"
            href={createProductInquiryUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Inquire on WhatsApp <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}

export default function Categories() {
  const { categorySlug } = useParams();
  const requestedCollection = CATEGORY_COLLECTIONS[categorySlug];
  const activeCollection = requestedCollection || CATEGORY_COLLECTIONS.cutlery;
  const pageRef = useRef(null);
  const activeCategoryButtonRef = useRef(null);
  const loadMoreRef = useRef(null);
  const latestLoadMore = useRef(null);
  const loadingRef = useRef(false);
  const timerRef = useRef(null);
  const modalCloseTimerRef = useRef(null);
  const closingModalRef = useRef(false);
  const previousSeoRef = useRef(null);
  const lenis = useLenis();
  const { siteData } = useSiteData();
  const { settings } = siteData;
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSubFilter = searchParams.get('sub') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_ITEMS);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isClosingModal, setIsClosingModal] = useState(false);

  useGsapScroll(pageRef);

  const collectionProducts = useMemo(
    () => PRODUCTS_CATALOG.filter((product) => product.parentCategorySlug === categorySlug),
    [categorySlug],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return collectionProducts.filter((product) => {
      const matchesSubFilter =
        activeSubFilter === 'all' || product.subCategorySlug === activeSubFilter;
      const matchesQuery =
        !query ||
        [
          product.name,
          product.categoryLabel,
          product.shortSummary,
          product.material,
          product.sizesAvailable,
        ].join(' ').toLowerCase().includes(query);
      return matchesSubFilter && matchesQuery;
    });
  }, [activeSubFilter, collectionProducts, searchQuery]);

  const filtersWithCounts = useMemo(
    () => activeCollection.subFilters.map((filter) => {
      const query = searchQuery.trim().toLowerCase();
      const count = collectionProducts.filter((product) => {
        const matchesSubFilter =
          filter.slug === 'all' || product.subCategorySlug === filter.slug;
        const matchesQuery =
          !query ||
          [
            product.name,
            product.categoryLabel,
            product.shortSummary,
            product.material,
            product.sizesAvailable,
          ].join(' ').toLowerCase().includes(query);
        return matchesSubFilter && matchesQuery;
      }).length;
      return { ...filter, count };
    }),
    [activeCollection.subFilters, collectionProducts, searchQuery],
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const progress = filteredProducts.length
    ? Math.min((visibleProducts.length / filteredProducts.length) * 100, 100)
    : 0;
  const hasActiveFilters = Boolean(activeSubFilter !== 'all' || searchQuery.trim());

  const openProductModal = useCallback((product) => {
    if (modalCloseTimerRef.current) window.clearTimeout(modalCloseTimerRef.current);
    closingModalRef.current = false;
    setIsClosingModal(false);
    setSelectedProduct(product);
  }, []);

  const closeProductModal = useCallback(() => {
    if (!selectedProduct || closingModalRef.current) return;
    closingModalRef.current = true;
    setIsClosingModal(true);
    modalCloseTimerRef.current = window.setTimeout(() => {
      setSelectedProduct(null);
      setIsClosingModal(false);
      closingModalRef.current = false;
      modalCloseTimerRef.current = null;
    }, 280);
  }, [selectedProduct]);

  useEffect(() => () => {
    if (modalCloseTimerRef.current) window.clearTimeout(modalCloseTimerRef.current);
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    const validFilter = activeCollection.subFilters.some(
      (filter) => filter.slug === activeSubFilter,
    );
    if (validFilter) return;

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('sub');
    setSearchParams(nextParams, { replace: true, preventScrollReset: true });
  }, [activeCollection.subFilters, activeSubFilter, searchParams, setSearchParams]);

  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    loadingRef.current = false;
    setIsLoadingMore(false);
    setVisibleCount(INITIAL_ITEMS);
  }, [categorySlug, activeSubFilter, searchQuery]);

  useEffect(() => {
    const descriptionMeta = document.querySelector('meta[name="description"]');
    previousSeoRef.current = {
      title: document.title,
      description: descriptionMeta?.getAttribute('content') ?? null,
    };
    return () => {
      if (!previousSeoRef.current) return;
      document.title = previousSeoRef.current.title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && previousSeoRef.current.description !== null) {
        meta.setAttribute('content', previousSeoRef.current.description);
      }
    };
  }, []);

  useEffect(() => {
    const activeFilter = activeCollection.subFilters.find(
      (filter) => filter.slug === activeSubFilter,
    );
    document.title = `${activeCollection.heroTitle} | ASUP Surat, India`;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute(
        'content',
        activeFilter && activeFilter.slug !== 'all'
          ? `Browse ${activeFilter.label.toLowerCase()} from ASUP Surat. Explore product details and contact our team directly on WhatsApp for bulk enquiries.`
          : activeCollection.heroSubtitle,
      );
    }
  }, [activeCollection, activeSubFilter]);

  useLayoutEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(refreshFrame);
  }, [activeSubFilter, categorySlug, lenis]);

  useEffect(() => {
    activeCategoryButtonRef.current?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: 'smooth',
    });
  }, [activeSubFilter]);

  const loadMore = useCallback(() => {
    if (loadingRef.current || visibleCount >= filteredProducts.length) return;

    loadingRef.current = true;
    setIsLoadingMore(true);
    const resultCount = filteredProducts.length;
    timerRef.current = window.setTimeout(() => {
      setVisibleCount((currentCount) => Math.min(currentCount + ITEMS_PER_LOAD, resultCount));
      loadingRef.current = false;
      setIsLoadingMore(false);
      timerRef.current = null;
    }, 450);
  }, [filteredProducts.length, visibleCount]);

  latestLoadMore.current = loadMore;

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) latestLoadMore.current?.();
    }, { rootMargin: '0px 0px 120px 0px' });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [filteredProducts.length]);

  function chooseSubFilter(subFilterSlug) {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    loadingRef.current = false;
    setIsLoadingMore(false);
    setVisibleCount(INITIAL_ITEMS);
    setIsFilterOpen(false);

    const nextParams = new URLSearchParams(searchParams);
    if (subFilterSlug && subFilterSlug !== 'all') nextParams.set('sub', subFilterSlug);
    else nextParams.delete('sub');
    setSearchParams(nextParams, { preventScrollReset: true });
  }

  function updateSearch(event) {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    loadingRef.current = false;
    setIsLoadingMore(false);
    setVisibleCount(INITIAL_ITEMS);
    setSearchQuery(event.target.value);
  }

  function resetFilters() {
    setSearchQuery('');
    chooseSubFilter('all');
  }

  if (!requestedCollection) return <Navigate to="/categories/cutlery" replace />;

  const activeSubFilterLabel =
    activeCollection.subFilters.find((filter) => filter.slug === activeSubFilter)?.label;
  const bulkWhatsAppUrl = createWhatsAppUrl(
    `Hello ASUP Surat, please share your ${activeCollection.navLabel.toLowerCase()} catalogue, availability and bulk carton details.`,
    settings.whatsappNumber,
  );

  return (
    <div className="categories-page" ref={pageRef}>
      <section
        className="categories-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(15, 41, 68, 0.88) 0%, rgba(15, 41, 68, 0.62) 60%, rgba(15, 41, 68, 0.45) 100%), url("${unsplashImage(activeCollection.heroImage, 2200)}")`,
        }}
      >
        <div className="container categories-hero__content gsap-hero-enter">
          <p className="eyebrow"><span className="eyebrow__line" /> ASUP product catalogue</p>
          <h1>{activeCollection.heroTitle}</h1>
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Categories', to: '/categories/cutlery' },
              { label: activeCollection.navLabel, to: `/categories/${activeCollection.slug}` },
              ...(activeSubFilter !== 'all' && activeSubFilterLabel
                ? [{ label: activeSubFilterLabel }]
                : []),
            ]}
          />
          <p className="categories-hero__subtitle">{activeCollection.heroSubtitle}</p>
        </div>
      </section>

      <section className="categories-workspace container" aria-label={`${activeCollection.navLabel} catalogue`}>
        <button
          className="categories-mobile-filter-toggle"
          type="button"
          aria-expanded={isFilterOpen}
          aria-controls="categories-sidebar"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
        >
          <SlidersHorizontal size={17} /> Filters <ChevronDown size={16} />
        </button>

        <aside
          className={`categories-sidebar${isFilterOpen ? ' categories-sidebar--open' : ''}`}
          id="categories-sidebar"
          aria-label={`${activeCollection.navLabel} catalogue filters`}
          data-lenis-prevent
        >
          <div className="categories-sidebar__heading">
            <div><p className="eyebrow">Find your product</p><h2>Filters</h2></div>
            <button
              type="button"
              className="categories-sidebar__close"
              aria-label="Close filters"
              onClick={() => setIsFilterOpen(false)}
            >
              <X size={19} />
            </button>
          </div>

          <label className="categories-search">
            <span>Search products</span>
            <span className="categories-search__field">
              <input
                type="search"
                value={searchQuery}
                onChange={updateSearch}
                placeholder={`Search inside ${activeCollection.navLabel}...`}
              />
              <Search size={17} aria-hidden="true" />
            </span>
          </label>

          <div className="categories-category-filter">
            <h3>{activeCollection.navLabel}</h3>
            <nav aria-label={`Filter ${activeCollection.navLabel}`}>
              {filtersWithCounts.map((filter) => {
                const isActive = filter.slug === activeSubFilter;
                return (
                  <button
                    ref={isActive ? activeCategoryButtonRef : null}
                    className={`categories-category-filter__item${isActive ? ' categories-category-filter__item--active' : ''}`}
                    type="button"
                    key={filter.slug}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => chooseSubFilter(filter.slug)}
                  >
                    <span>{filter.label}</span>
                    <span className="categories-category-filter__count">{filter.count}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="categories-help-card">
            <span className="categories-help-card__icon"><MessageCircle size={19} /></span>
            <h3>Need custom sizes or bulk cartons?</h3>
            <p>Tell us what you serve and where it needs to go.</p>
            <a href={bulkWhatsAppUrl} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp <ArrowUpRight size={15} />
            </a>
          </div>
        </aside>

        {isFilterOpen && (
          <button
            className="categories-filter-backdrop"
            type="button"
            aria-label="Close filters"
            onClick={() => setIsFilterOpen(false)}
          />
        )}

        <div className="categories-main">
          <div className="categories-toolbar">
            <div>
              <p className="eyebrow">Browse ASUP range</p>
              <h2>{activeSubFilterLabel || activeCollection.navLabel}</h2>
              <p className="categories-toolbar__count">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                {searchQuery.trim() ? ' found' : ' in this collection'}
              </p>
            </div>
            {hasActiveFilters && (
              <button className="categories-reset" type="button" onClick={resetFilters}>
                <X size={14} /> Reset filter
              </button>
            )}
          </div>

          {visibleProducts.length ? (
            <div className="categories-grid">
              {visibleProducts.map((product) => (
                <article className="catalogue-card" key={product.id}>
                  <button
                    className="catalogue-card__image"
                    type="button"
                    onClick={() => openProductModal(product)}
                    aria-label={`View ${product.name}`}
                  >
                    <img src={unsplashImage(product.image, 720)} alt={product.imageAlt} loading="lazy" />
                    <span className="catalogue-card__view-indicator"><ArrowUpRight size={16} /></span>
                  </button>
                  <div className="catalogue-card__content">
                    <span className="catalogue-card__category">{product.categoryLabel}</span>
                    <h3>{product.name}</h3>
                    <p>{product.shortSummary}</p>
                    <div className="catalogue-card__actions">
                      <button
                        className="catalogue-card__button catalogue-card__button--view"
                        type="button"
                        onClick={() => openProductModal(product)}
                      >
                        View Product <ArrowRight size={14} />
                      </button>
                      <a
                        className="catalogue-card__button catalogue-card__button--inquiry"
                        href={createProductInquiryUrl(product, settings.whatsappNumber)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Inquiry <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="categories-empty-state">
              <Search size={25} />
              <h3>No matching products</h3>
              <p>
                {activeSubFilter === 'plastic-flags'
                  ? 'Plastic flags are not part of ASUP’s eco-friendly catalogue.'
                  : 'Try a different search or choose another category.'}
              </p>
              {activeSubFilter === 'plastic-flags' && (
                <Link className="button button--outline" to="/categories/flags?sub=wooden-food-flags">
                  Explore Eco Paper &amp; Wooden Flags
                </Link>
              )}
              <button className="button button--outline" type="button" onClick={resetFilters}>
                Reset search
              </button>
            </div>
          )}

          {filteredProducts.length > 0 && (
            <div className="categories-load-more">
              <p className="categories-load-more__text">
                You&apos;ve viewed {visibleProducts.length} of {filteredProducts.length} products
              </p>
              <div
                className="categories-load-more__track"
                role="progressbar"
                aria-label="Catalogue loading progress"
                aria-valuemin="0"
                aria-valuemax={filteredProducts.length}
                aria-valuenow={visibleProducts.length}
              >
                <span style={{ width: `${progress}%` }} />
              </div>
              {visibleProducts.length < filteredProducts.length ? (
                <button
                  className="categories-load-more__button"
                  type="button"
                  onClick={() => latestLoadMore.current?.()}
                  disabled={isLoadingMore}
                >
                  {isLoadingMore
                    ? <span className="categories-spinner" aria-hidden="true" />
                    : <ChevronDown size={16} />}
                  {isLoadingMore ? 'Loading products' : 'Load more products'}
                </button>
              ) : (
                <p className="categories-load-more__complete">
                  <Check size={15} /> All {filteredProducts.length} products displayed
                </p>
              )}
              <div className="categories-load-more__sentinel" ref={loadMoreRef} aria-hidden="true" />
            </div>
          )}
        </div>
      </section>

      <section className="categories-bottom-cta" aria-labelledby="categories-cta-title">
        <div className="container categories-bottom-cta__inner">
          <div className="gsap-from-left">
            <p className="eyebrow"><span className="eyebrow__line" /> Business and custom orders</p>
            <h2 id="categories-cta-title">Looking for bulk orders or customised products?</h2>
          </div>
          <div className="categories-bottom-cta__actions gsap-from-right">
            <Link className="button button--outline" to="/contact">
              Request Sample Kit <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <ProductQuickViewModal
        product={selectedProduct}
        onClose={closeProductModal}
        isClosing={isClosingModal}
      />
    </div>
  );
}

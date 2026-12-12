import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Leaf,
  MessageCircle,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb.jsx';
import { useSiteData } from '../context/SiteDataContext.jsx';
import { useLenis } from '../components/common/LenisWrapper.jsx';
import {
  createProductInquiryUrl,
  createWhatsAppUrl,
  slugifyCategory,
  unsplashImage,
} from '../data/asupData.js';
import useGsapScroll from '../hooks/useGsapScroll.js';
import '../styles/products.css';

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
      <section className="product-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" data-lenis-prevent>
        <button className="product-modal__close" type="button" onClick={onClose} aria-label="Close product details" ref={closeButtonRef}>
          <X size={20} />
        </button>
        <div className="product-modal__image">
          <img src={unsplashImage(product.image, 1100)} alt={product.imageAlt} loading="lazy" />
          <span className="product-modal__category">{product.category}</span>
        </div>
        <div className="product-modal__content">
          <p className="eyebrow"><span className="eyebrow__line" /> Product details</p>
          <h2 id="product-modal-title">{product.name}</h2>
          <p className="product-modal__description">{product.description}</p>

          <div className="product-modal__specifications">
            <div>
              <span className="product-modal__label">Material</span>
              <p>{product.material}</p>
            </div>
            <div>
              <span className="product-modal__label">Available sizes</span>
              <p>{product.availableSizes.join(' · ')}</p>
            </div>
            <div>
              <span className="product-modal__label">Pack options</span>
              <p>{product.packOptions.join(' · ')}</p>
            </div>
            <div>
              <span className="product-modal__label">Heat &amp; liquid use</span>
              <p>{product.durability}</p>
            </div>
          </div>

          <p className="product-modal__compliance"><ShieldCheck size={18} /> CPCB plastic-ban compliant range. Request current, product-specific documents before ordering.</p>
          <a
            className="button button--primary product-modal__inquiry"
            href={createWhatsAppUrl(`Hello ASUP Surat, I want to inquire about ${product.name} (${product.category}). Please share bulk/retail details.`, '916355540109')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Inquire on WhatsApp →
          </a>
        </div>
      </section>
    </div>
  );
}

export default function Products() {
  const pageRef = useRef(null);
  const { siteData } = useSiteData();
  const { productCatalog, productCategories, settings, pageCopy } = siteData;
  const [searchParams, setSearchParams] = useSearchParams();
  const queryCategory = (searchParams.get('category') || '').toLowerCase();
  const activeCategory = productCategories.find((category) => slugifyCategory(category.name) === queryCategory) || null;
  const activeCategoryName = activeCategory?.name || 'All Products';
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_ITEMS);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isClosingModal, setIsClosingModal] = useState(false);
  const closingModalRef = useRef(false);
  const loadMoreRef = useRef(null);
  const latestLoadMore = useRef(null);
  const loadingRef = useRef(false);
  const timerRef = useRef(null);
  const modalCloseTimerRef = useRef(null);
  const previousSeoRef = useRef(null);

  useGsapScroll(pageRef);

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
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return productCatalog.filter((product) => {
      const matchesCategory = !activeCategory || product.categorySlug === slugifyCategory(activeCategory.name);
      const matchesQuery = !query || [
        product.name,
        product.category,
        product.description,
        product.material,
        product.availableSizes.join(' '),
      ].join(' ').toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, productCatalog, searchQuery]);

  const categoriesWithCounts = useMemo(() => [
    { name: 'All Products', slug: '', count: productCatalog.length },
    ...productCategories.map((category) => ({
      name: category.name,
      slug: slugifyCategory(category.name),
      count: productCatalog.filter((product) => product.categorySlug === slugifyCategory(category.name)).length,
    })),
  ], [productCatalog, productCategories]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const progress = filteredProducts.length
    ? Math.min((visibleProducts.length / filteredProducts.length) * 100, 100)
    : 0;
  const hasActiveFilters = Boolean(activeCategory || searchQuery.trim());

  useEffect(() => {
    const descriptionMeta = document.querySelector('meta[name="description"]');
    previousSeoRef.current = {
      title: document.title,
      description: descriptionMeta?.getAttribute('content') ?? null,
    };
  }, []);

  useEffect(() => {
    const categoryDescription = activeCategory
      ? `Browse ${activeCategory.name.toLowerCase()} from ASUP Surat. Check practical product details and contact our team directly on WhatsApp for bulk or retail enquiries.`
      : pageCopy.products.description;

    document.title = activeCategory
      ? `${activeCategory.name} | ${pageCopy.products.title}`
      : pageCopy.products.title;

    let descriptionMeta = document.querySelector('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.setAttribute('name', 'description');
      document.head.appendChild(descriptionMeta);
    }
    descriptionMeta.setAttribute('content', categoryDescription);
  }, [activeCategory, pageCopy.products.description, pageCopy.products.title]);

  useEffect(() => () => {
    if (previousSeoRef.current) {
      document.title = previousSeoRef.current.title;
      const descriptionMeta = document.querySelector('meta[name="description"]');
      if (descriptionMeta && previousSeoRef.current.description !== null) {
        descriptionMeta.setAttribute('content', previousSeoRef.current.description);
      }
    }
  }, []);

  useEffect(() => {
    if (!queryCategory) return;
    const categoryExists = productCategories.some((category) => slugifyCategory(category.name) === queryCategory);
    if (!categoryExists) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('category');
      setSearchParams(nextParams, { replace: true, preventScrollReset: true });
    }
  }, [queryCategory, searchParams, setSearchParams]);

  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    loadingRef.current = false;
    setIsLoadingMore(false);
    setVisibleCount(INITIAL_ITEMS);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [queryCategory, searchQuery]);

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

  function chooseCategory(categorySlug) {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    loadingRef.current = false;
    setIsLoadingMore(false);
    setVisibleCount(INITIAL_ITEMS);
    setIsFilterOpen(false);

    const nextParams = new URLSearchParams(searchParams);
    if (categorySlug) nextParams.set('category', categorySlug);
    else nextParams.delete('category');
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
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    loadingRef.current = false;
    setIsLoadingMore(false);
    setVisibleCount(INITIAL_ITEMS);
    setSearchQuery('');
    chooseCategory('');
  }

  const bulkWhatsAppUrl = createWhatsAppUrl(
    'Hello ASUP Surat, please share your product catalogue, availability and bulk carton details.',
    settings.whatsappNumber,
  );

  return (
    <div className="products-page" ref={pageRef}>
      <section className="products-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: activeCategoryName }]} />
          <div className="products-hero__content gsap-fade-up">
            <p className="eyebrow"><span className="eyebrow__line" /> ASUP product catalogue</p>
            <h1>{activeCategory ? activeCategory.name : 'CPCB-Compliant Tableware, Cutlery & Food Sticks'}</h1>
            <p>Sturdy single-use plastic alternatives manufactured and supplied from Surat, Gujarat across India. Select any product below to inspect specs or send a direct WhatsApp inquiry.</p>
          </div>
          <div className="products-hero__mark" aria-hidden="true"><Leaf size={104} strokeWidth={0.8} /></div>
        </div>
      </section>

      <section className="products-workspace container">
        <button className="products-mobile-filter-toggle" type="button" aria-expanded={isFilterOpen} aria-controls="products-sidebar" onClick={() => setIsFilterOpen(!isFilterOpen)}>
          <SlidersHorizontal size={17} /> Filters <ChevronDown size={16} />
        </button>

        <aside className={`products-sidebar${isFilterOpen ? ' products-sidebar--open' : ''}`} id="products-sidebar" aria-label="Product catalogue filters" data-lenis-prevent>
          <div className="products-sidebar__heading">
            <div><p className="eyebrow">Find your product</p><h2>Filters</h2></div>
            <button type="button" className="products-sidebar__close" aria-label="Close filters" onClick={() => setIsFilterOpen(false)}><X size={19} /></button>
          </div>

          <label className="products-search">
            <span>Search products</span>
            <span className="products-search__field">
              <input type="search" value={searchQuery} onChange={updateSearch} placeholder="Search plates, cups, sticks..." />
              <Search size={17} aria-hidden="true" />
            </span>
          </label>

          <div className="products-category-filter">
            <h3>Categories</h3>
            <nav aria-label="Filter by product category">
              {categoriesWithCounts.map((category) => {
                const isActive = category.slug === (activeCategory ? slugifyCategory(activeCategory.name) : '');
                return (
                  <button
                    className={`products-category-filter__item${isActive ? ' products-category-filter__item--active' : ''}`}
                    type="button"
                    key={category.slug || 'all'}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => chooseCategory(category.slug)}
                  >
                    <span>{category.name}</span><span className="products-category-filter__count">{category.count}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="products-help-card">
            <span className="products-help-card__icon"><MessageCircle size={19} /></span>
            <h3>Need custom sizes or bulk cartons?</h3>
            <p>Tell us what you serve and where it needs to go.</p>
            <a href={bulkWhatsAppUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={15} /></a>
          </div>
        </aside>

        {isFilterOpen && <button className="products-filter-backdrop" type="button" aria-label="Close filters" onClick={() => setIsFilterOpen(false)} />}

        <div className="products-main">
          <div className="products-toolbar">
            <div>
              <p className="eyebrow">Browse ASUP range</p>
              <h2>{activeCategoryName}</h2>
              <p className="products-toolbar__count">{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}{searchQuery.trim() ? ' found' : ' in this collection'}</p>
            </div>
            {hasActiveFilters && <button className="products-reset" type="button" onClick={resetFilters}><X size={14} /> Reset filter</button>}
          </div>

          {visibleProducts.length ? (
            <div className="products-grid">
              {visibleProducts.map((product) => (
                <article className="catalogue-card" key={product.id}>
                  <button className="catalogue-card__image" type="button" onClick={() => openProductModal(product)} aria-label={`View ${product.name}`}>
                    <img src={unsplashImage(product.image, 720)} alt={product.imageAlt} loading="lazy" />
                    <span className="catalogue-card__view-indicator"><ArrowUpRight size={16} /></span>
                  </button>
                  <div className="catalogue-card__content">
                    <span className="catalogue-card__category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="catalogue-card__actions">
                      <button className="catalogue-card__button catalogue-card__button--view" type="button" onClick={() => openProductModal(product)}>View Product <ArrowRight size={14} /></button>
                      <a className="catalogue-card__button catalogue-card__button--inquiry" href={createProductInquiryUrl(product, settings.whatsappNumber)} target="_blank" rel="noopener noreferrer">Inquiry <ArrowUpRight size={14} /></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="products-empty-state">
              <Search size={25} />
              <h3>No matching products</h3>
              <p>Try a different search or choose another category.</p>
              <button className="button button--outline" type="button" onClick={resetFilters}>Reset search</button>
            </div>
          )}

          {filteredProducts.length > 0 && (
            <div className="products-load-more">
              <p className="products-load-more__text">You&apos;ve viewed {visibleProducts.length} of {filteredProducts.length} products</p>
              <div className="products-load-more__track" role="progressbar" aria-label="Catalogue loading progress" aria-valuemin="0" aria-valuemax={filteredProducts.length} aria-valuenow={visibleProducts.length}>
                <span style={{ width: `${progress}%` }} />
              </div>
              {visibleProducts.length < filteredProducts.length ? (
                <button className="products-load-more__button" type="button" onClick={() => latestLoadMore.current?.()} disabled={isLoadingMore}>
                  {isLoadingMore ? <span className="products-spinner" aria-hidden="true" /> : <ChevronDown size={16} />}
                  {isLoadingMore ? 'Loading products' : 'Load more products'}
                </button>
              ) : (
                <p className="products-load-more__complete"><Check size={15} /> All {filteredProducts.length} products displayed</p>
              )}
              <div className="products-load-more__sentinel" ref={loadMoreRef} aria-hidden="true" />
            </div>
          )}
        </div>
      </section>

      <section className="products-bottom-cta">
        <div className="container products-bottom-cta__inner">
          <div className="gsap-from-left">
            <p className="eyebrow"><span className="eyebrow__line" /> Business and custom orders</p>
            <h2>Looking for Bulk Cartons or Custom-Printed Flags &amp; Cups?</h2>
            <p>Direct dispatch from our Surat, Gujarat warehouse to cafes, caterers, ice-cream brands, and distributors across India.</p>
          </div>
          <div className="products-bottom-cta__actions gsap-from-right">
            <a className="button button--primary" href={bulkWhatsAppUrl} target="_blank" rel="noopener noreferrer">WhatsApp Bulk Team <ArrowUpRight size={16} /></a>
            <Link className="button button--outline" to="/contact">Request Sample Kit <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <ProductQuickViewModal product={selectedProduct} onClose={closeProductModal} isClosing={isClosingModal} />
    </div>
  );
}

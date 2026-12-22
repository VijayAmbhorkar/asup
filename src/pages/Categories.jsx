import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Navigate, useLocation, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Breadcrumb from "../components/common/Breadcrumb.jsx";
import { useLenis } from "../components/common/LenisWrapper.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import useGsapScroll from "../hooks/useGsapScroll.js";
import usePageSeo from "../hooks/usePageSeo.js";
import ProductQuickViewModal from "../components/common/ProductQuickViewModal.jsx";
import CategoryVideoSection from "../components/common/CategoryVideoSection.jsx";
import AboutVideoTestimonials from "../components/about/AboutVideoTestimonials.jsx";
import {
  CATEGORY_COLLECTIONS,
  createWhatsAppUrl,
  getCategoryVideoTestimonials,
  PRODUCTS_CATALOG,
  unsplashImage,
} from "../data/asupData.js";
import "../styles/categories.css";

const INITIAL_ITEMS = 6;
const ITEMS_PER_LOAD = 6;

export default function Categories() {
  const { categorySlug } = useParams();
  const location = useLocation();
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
  const lenis = useLenis();
  const { siteData } = useSiteData();
  const { settings } = siteData;
  const initialLocationFilter = location.state?.initialSubFilter;
  const [activeSubFilter, setActiveSubFilter] = useState(
    activeCollection.subFilters.some(
      (filter) => filter.slug === initialLocationFilter,
    )
      ? initialLocationFilter
      : "all",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_ITEMS);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isClosingModal, setIsClosingModal] = useState(false);

  useGsapScroll(pageRef);

  const collectionProducts = useMemo(
    () =>
      PRODUCTS_CATALOG.filter(
        (product) => product.parentCategorySlug === categorySlug,
      ),
    [categorySlug],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return collectionProducts.filter((product) => {
      const matchesSubFilter =
        activeSubFilter === "all" ||
        product.subCategorySlug === activeSubFilter;
      const matchesQuery =
        !query ||
        [
          product.name,
          product.categoryLabel,
          product.shortSummary,
          product.material,
          product.sizesAvailable,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesSubFilter && matchesQuery;
    });
  }, [activeSubFilter, collectionProducts, searchQuery]);

  const filtersWithCounts = useMemo(
    () =>
      activeCollection.subFilters.map((filter) => {
        const query = searchQuery.trim().toLowerCase();
        const count = collectionProducts.filter((product) => {
          const matchesSubFilter =
            filter.slug === "all" || product.subCategorySlug === filter.slug;
          const matchesQuery =
            !query ||
            [
              product.name,
              product.categoryLabel,
              product.shortSummary,
              product.material,
              product.sizesAvailable,
            ]
              .join(" ")
              .toLowerCase()
              .includes(query);
          return matchesSubFilter && matchesQuery;
        }).length;
        return { ...filter, count };
      }),
    [activeCollection.subFilters, collectionProducts, searchQuery],
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const categoryVideoTestimonials = useMemo(
    () => getCategoryVideoTestimonials(categorySlug, activeSubFilter),
    [categorySlug, activeSubFilter],
  );
  const progress = filteredProducts.length
    ? Math.min((visibleProducts.length / filteredProducts.length) * 100, 100)
    : 0;
  const hasActiveFilters = Boolean(
    activeSubFilter !== "all" || searchQuery.trim(),
  );

  const openProductModal = useCallback((product) => {
    if (modalCloseTimerRef.current)
      window.clearTimeout(modalCloseTimerRef.current);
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

  useEffect(
    () => () => {
      if (modalCloseTimerRef.current)
        window.clearTimeout(modalCloseTimerRef.current);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  useEffect(() => {
    const requestedFilter = location.state?.initialSubFilter;
    const validFilter = activeCollection.subFilters.some(
      (filter) => filter.slug === requestedFilter,
    );
    setActiveSubFilter(validFilter ? requestedFilter : "all");
  }, [categorySlug, location.state, activeCollection.subFilters]);

  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    loadingRef.current = false;
    setIsLoadingMore(false);
    setVisibleCount(INITIAL_ITEMS);
  }, [categorySlug, activeSubFilter, searchQuery]);

  const activeFilterMeta = activeCollection.subFilters.find(
    (filter) => filter.slug === activeSubFilter,
  );
  const seoDescription =
    activeFilterMeta && activeFilterMeta.slug !== "all"
      ? `Browse ${activeFilterMeta.label.toLowerCase()} from ASUP Surat. Explore product details and contact our team directly on WhatsApp for bulk enquiries.`
      : activeCollection.heroSubtitle;

  usePageSeo({
    title: `${activeCollection.heroTitle} | ASUP Surat, India`,
    description: seoDescription,
    canonicalPath: `/categories/${activeCollection.slug}`,
  });

  useLayoutEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const refreshFrame = window.requestAnimationFrame(() =>
      ScrollTrigger.refresh(),
    );
    return () => window.cancelAnimationFrame(refreshFrame);
  }, [activeSubFilter, categorySlug, lenis]);

  useEffect(() => {
    activeCategoryButtonRef.current?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "smooth",
    });
  }, [activeSubFilter]);

  const loadMore = useCallback(() => {
    if (loadingRef.current || visibleCount >= filteredProducts.length) return;

    loadingRef.current = true;
    setIsLoadingMore(true);
    const resultCount = filteredProducts.length;
    timerRef.current = window.setTimeout(() => {
      setVisibleCount((currentCount) =>
        Math.min(currentCount + ITEMS_PER_LOAD, resultCount),
      );
      loadingRef.current = false;
      setIsLoadingMore(false);
      timerRef.current = null;
    }, 450);
  }, [filteredProducts.length, visibleCount]);

  latestLoadMore.current = loadMore;

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting))
          latestLoadMore.current?.();
      },
      { rootMargin: "0px 0px 120px 0px" },
    );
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

    setActiveSubFilter(subFilterSlug || "all");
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
    setSearchQuery("");
    chooseSubFilter("all");
  }

  if (!requestedCollection)
    return <Navigate to="/categories/cutlery" replace />;

  const activeSubFilterLabel = activeCollection.subFilters.find(
    (filter) => filter.slug === activeSubFilter,
  )?.label;
  const bulkWhatsAppUrl = createWhatsAppUrl(
    `Hello ASUP Surat, please share your ${activeCollection.navLabel.toLowerCase()} catalogue, availability and bulk carton details.`,
    settings.whatsappNumber,
  );

  return (
    <div className="categories-page" ref={pageRef}>
      <section
        className="categories-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgb(15 41 68 / 45%) 0%, rgba(15, 41, 68, 0.62) 60%, rgba(15, 41, 68, 0.45) 100%), url("${unsplashImage(activeCollection.heroImage, 2200)}")`,
        }}
      >
        <div className="container categories-hero__content gsap-hero-enter">
          <p className="eyebrow">
            <span className="eyebrow__line" /> {activeCollection.heroEyebrow}
          </p>
          <h1>{activeCollection.heroTitle}</h1>
          {/* <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Categories', to: '/categories/cutlery' },
              { label: activeCollection.navLabel, to: `/categories/${activeCollection.slug}` },
              ...(activeSubFilter !== 'all' && activeSubFilterLabel
                ? [{ label: activeSubFilterLabel }]
                : []),
            ]}
          /> */}
          <p className="categories-hero__subtitle">
            {activeCollection.heroSubtitle}
          </p>
        </div>
      </section>

      <section
        className="categories-workspace container"
        aria-label={`${activeCollection.navLabel} catalogue`}
      >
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
          className={`categories-sidebar${isFilterOpen ? " categories-sidebar--open" : ""}`}
          id="categories-sidebar"
          aria-label={`${activeCollection.navLabel} catalogue filters`}
          data-lenis-prevent
        >
          <div className="categories-sidebar__heading">
            <div>
              <p className="eyebrow">Find your product</p>
              <h2>Filters</h2>
            </div>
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
                    className={`categories-category-filter__item${isActive ? " categories-category-filter__item--active" : ""}`}
                    type="button"
                    key={filter.slug}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => chooseSubFilter(filter.slug)}
                  >
                    <span>{filter.label}</span>
                    <span className="categories-category-filter__count">
                      {filter.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="categories-help-card">
            <span className="categories-help-card__icon">
              <MessageCircle size={19} />
            </span>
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
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
                {searchQuery.trim() ? " found" : " in this collection"}
              </p>
            </div>
            {hasActiveFilters && (
              <button
                className="categories-reset"
                type="button"
                onClick={resetFilters}
              >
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
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="catalogue-card__view-indicator">
                      <ArrowUpRight size={16} />
                    </span>
                  </button>
                  <div className="catalogue-card__content">
                    <span className="catalogue-card__category">
                      {product.categoryLabel}
                    </span>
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
                      {/* <a
                        className="catalogue-card__button catalogue-card__button--inquiry"
                        href={createProductInquiryUrl(product, settings.whatsappNumber)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Inquiry <ArrowUpRight size={14} />
                      </a> */}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="categories-empty-state">
              <Search size={25} />
              <h3>No matching products</h3>
              <p>Try a different search or choose another category.</p>
              <button
                className="button button--outline"
                type="button"
                onClick={resetFilters}
              >
                Reset search
              </button>
            </div>
          )}

          {filteredProducts.length > 0 && (
            <div className="categories-load-more">
              <p className="categories-load-more__text">
                You&apos;ve viewed {visibleProducts.length} of{" "}
                {filteredProducts.length} products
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
                  {isLoadingMore ? (
                    <span className="categories-spinner" aria-hidden="true" />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                  {isLoadingMore ? "Loading products" : "Load more products"}
                </button>
              ) : (
                <p className="categories-load-more__complete">
                  <Check size={15} /> All {filteredProducts.length} products
                  displayed
                </p>
              )}
              <div
                className="categories-load-more__sentinel"
                ref={loadMoreRef}
                aria-hidden="true"
              />
            </div>
          )}
        </div>
      </section>

      <CategoryVideoSection categorySlug={activeCollection.slug} />

      <AboutVideoTestimonials
        items={categoryVideoTestimonials}
        sliderKey={`${categorySlug}-${activeSubFilter}`}
        title="Testimonials"
      />

      {/* <section className="categories-bottom-cta" aria-labelledby="categories-cta-title">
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
      </section> */}

      <ProductQuickViewModal
        product={selectedProduct}
        onClose={closeProductModal}
        isClosing={isClosingModal}
      />
    </div>
  );
}

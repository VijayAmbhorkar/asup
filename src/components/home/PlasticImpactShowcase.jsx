import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLASTIC_IMPACT_ITEMS, unsplashImage } from '../../data/asupData.js';
import '../../styles/plastic-impact.css';

const shapeArtwork = {
  spoon: '<ellipse cx="160" cy="72" rx="26" ry="38"/><path d="M151 102h18l8 100h-34z"/>',
  plate: '<ellipse cx="160" cy="122" rx="104" ry="58"/><ellipse cx="160" cy="122" rx="77" ry="38" fill="none"/>',
  cup: '<path d="M104 67h104l-12 130h-80z"/><path d="M208 84h17a24 24 0 0 1 0 48h-21"/>',
  straw: '<path d="M117 195 183 50h34l-74 145z"/><path d="M178 62h35"/>',
  glass: '<path d="M112 55h96l-12 145h-72z"/><path d="M119 94h82"/>',
  cutlery: '<path d="M91 46v54m-12-54v35m24-35v35m-12 19v102"/><path d="M180 46c-18 25-18 53 0 70v71m0-141v141"/>',
  tray: '<rect x="52" y="58" width="216" height="132" rx="18"/><rect x="69" y="75" width="93" height="98" rx="12" fill="none"/><rect x="174" y="75" width="77" height="42" rx="10" fill="none"/><rect x="174" y="130" width="77" height="43" rx="10" fill="none"/>',
  sticks: '<circle cx="112" cy="77" r="31"/><path d="M112 108v91"/><circle cx="205" cy="72" r="24"/><path d="M205 96v103"/><path d="M160 71v128"/>',
};

function createIllustration(shape) {
  const drawing = shapeArtwork[shape] || shapeArtwork.spoon;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><defs><linearGradient id="plastic" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#dbe4ec"/></linearGradient><filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#0f2944" flood-opacity=".15"/></filter></defs><rect width="320" height="240" rx="24" fill="#FAF8F4"/><ellipse cx="160" cy="210" rx="92" ry="12" fill="#0f2944" opacity=".08"/><g fill="url(#plastic)" fill-rule="evenodd" stroke="#aab8c6" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" filter="url(#shadow)">${drawing}</g></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function ItemSelectorCard({ item, selected, onSelect }) {
  return (
    <button
      className={`impact-card impact-item${selected ? ' impact-item--active' : ''}`}
      type="button"
      aria-pressed={selected}
      aria-label={`Show impacts of ${item.name} and its ASUP alternative`}
      onClick={onSelect}
    >
      <img
        className="impact-item__image"
        src={createIllustration(item.shape)}
        alt={`Illustration of ${item.name.toLowerCase()}`}
        loading="lazy"
      />
      <span className="impact-item__copy">
        <span className="impact-item__category">{item.category}</span>
        <span className="impact-item__title">{item.name}</span>
      </span>
    </button>
  );
}

function ImpactWorkflow({ item }) {
  return (
    <div className="impact-workflow">
      <article className="impact-workflow__plastic impact-step">
        <div className="impact-workflow__plastic-image">
          <img
            src={createIllustration(item.shape)}
            alt={`Illustration of ${item.name.toLowerCase()} for single-use dining`}
          />
          <span className="impact-workflow__warning">Banned Single-Use Plastic</span>
        </div>
        <h3>{item.name}</h3>
      </article>

      <div className="impact-connector impact-connector--first" aria-hidden="true">
        <svg viewBox="0 0 24 42" focusable="false">
          <path d="M12 2v34m-8-8 8 8 8-8" />
        </svg>
      </div>

      <article className="impact-effects impact-step">
        <div className="impact-effects__heading">
          <span className="impact-effects__marker" aria-hidden="true">!</span>
          <h3>Why it matters</h3>
        </div>
        <ul>
          {item.effects.map((effect) => <li key={effect}>{effect}</li>)}
        </ul>
      </article>

      <div className="impact-connector impact-connector--second" aria-hidden="true">
        <svg viewBox="0 0 24 42" focusable="false">
          <path d="M12 2v34m-8-8 8 8 8-8" />
        </svg>
      </div>

      <article className="impact-solution impact-step">
        <div className="impact-solution__image">
          <img
            src={unsplashImage(item.alternativeImage, 900)}
            alt={item.alternativeImageAlt}
            loading="lazy"
          />
        </div>
        <div className="impact-solution__copy">
          <span className="impact-solution__badge">ASUP CPCB-Compliant Alternative</span>
          <h3>{item.productName}</h3>
          <p>{item.benefit}</p>
          <Link className="button button--primary impact-solution__link" to={`/products?category=${item.productSlug}`}>
            Explore Alternative <ArrowRight size={16} />
          </Link>
        </div>
      </article>
    </div>
  );
}

export default function PlasticImpactShowcase() {
  const [selectedId, setSelectedId] = useState(PLASTIC_IMPACT_ITEMS[0].id);
  const selectedItem = PLASTIC_IMPACT_ITEMS.find((item) => item.id === selectedId) || PLASTIC_IMPACT_ITEMS[0];
  const leftItems = PLASTIC_IMPACT_ITEMS.filter((item) => item.side === 'left');
  const rightItems = PLASTIC_IMPACT_ITEMS.filter((item) => item.side === 'right');

  return (
    <section className="impact-showcase plastic-impact-section section-pad" aria-labelledby="impact-title">
      <div className="container">
        <header className="impact-showcase__header gsap-fade-up">
          <p className="eyebrow"><span className="eyebrow__line" /> WHY THE SWITCH MATTERS</p>
          <h2 id="impact-title">Single-Use Plastic Harm vs. ASUP Eco Alternatives</h2>
          <p>Click any everyday single-use plastic item on the left or right to see how it damages health and soil—and how ASUP replaces it cleanly.</p>
        </header>

        <div className="impact-stage gsap-fade-up">
          <svg className="impact-stage__topography" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-50 150C120 10 260 290 430 140S760 40 900 180s300 130 590-10" />
            <path d="M-70 240C110 80 300 390 470 230s270-100 430 50 320 170 620 0" />
            <path d="M-80 390C130 210 260 530 470 380s310-170 480 0 300 210 590 30" />
            <path d="M-40 560C140 380 300 700 520 520s300-160 450 20 300 200 550 30" />
            <path d="M-60 740C150 560 300 850 520 690s300-150 460 20 310 150 560 0" />
            <path d="M90 930C250 770 360 970 580 820s330-110 470 20 260 130 420 10" />
          </svg>

          <div className="impact-mobile-strip" aria-label="Choose a plastic item to compare">
            {PLASTIC_IMPACT_ITEMS.map((item) => (
              <ItemSelectorCard
                key={item.id}
                item={item}
                selected={item.id === selectedId}
                onSelect={() => setSelectedId(item.id)}
              />
            ))}
          </div>

          <div className="impact-cards impact-cards--left" aria-label="Plastic items">
            {leftItems.map((item) => (
              <ItemSelectorCard
                key={item.id}
                item={item}
                selected={item.id === selectedId}
                onSelect={() => setSelectedId(item.id)}
              />
            ))}
          </div>

          <ImpactWorkflow key={selectedItem.id} item={selectedItem} />

          <div className="impact-cards impact-cards--right" aria-label="Plastic items">
            {rightItems.map((item) => (
              <ItemSelectorCard
                key={item.id}
                item={item}
                selected={item.id === selectedId}
                onSelect={() => setSelectedId(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

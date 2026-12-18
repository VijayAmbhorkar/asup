import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLASTIC_IMPACT_ITEMS, unsplashImage } from '../../data/asupData.js';
import '../../styles/plastic-impact.css';

// Supports both temporary Unsplash IDs and future local image paths (/images/... or imported assets)
function resolveImage(imgSource, width = 600) {
  if (!imgSource) return '';
  if (imgSource.startsWith('http') || imgSource.startsWith('/') || imgSource.startsWith('data:')) {
    return imgSource;
  }
  return unsplashImage(imgSource, width);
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
        src={resolveImage(item.plasticImage, 300)}
        alt={item.plasticImageAlt || item.name}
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
            src={resolveImage(item.plasticImage, 900)}
            alt={item.plasticImageAlt || item.name}
          />
          <span className="impact-workflow__warning">{item.bannedCate || 'Banned Single-Use Plastic'}</span>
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
          {item.effects.map((effect) => (
            <li key={effect}>{effect}</li>
          ))}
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
            src={resolveImage(item.alternativeImage, 900)}
            alt={item.alternativeImageAlt}
            loading="lazy"
          />
        </div>
        <div className="impact-solution__copy">
          <span className="impact-solution__badge">ASUP CPCB-Compliant Alternative</span>
          <h3>{item.productName}</h3>
          <p>{item.benefit}</p>
          <Link
            className="button button--primary impact-solution__link"
            to={item.targetPath}
            state={item.targetSubFilter ? { initialSubFilter: item.targetSubFilter } : undefined}
          >
            Explore Alternative <ArrowRight size={16} />
          </Link>
        </div>
      </article>
    </div>
  );
}

export default function PlasticImpactShowcase() {
  const [selectedId, setSelectedId] = useState(PLASTIC_IMPACT_ITEMS[0].id);
  const selectedItem =
    PLASTIC_IMPACT_ITEMS.find((item) => item.id === selectedId) || PLASTIC_IMPACT_ITEMS[0];
  const leftItems = PLASTIC_IMPACT_ITEMS.filter((item) => item.side === 'left');
  const rightItems = PLASTIC_IMPACT_ITEMS.filter((item) => item.side === 'right');

  return (
    <section className="impact-showcase plastic-impact-section section-pad" aria-labelledby="impact-title">
      <div className="container">
        <header className="impact-showcase__header gsap-fade-up">
          <p className="eyebrow">
            <span className="eyebrow__line" /> WHY THE SWITCH MATTERS
          </p>
          <h2 id="impact-title">Single-Use Plastic Harm vs. ASUP Eco Alternatives</h2>
          <p>
            Click any everyday single-use plastic item on the left or right to see how it damages
            health and soil—and how ASUP replaces it cleanly.
          </p>
        </header>

        <div className="impact-stage gsap-fade-up">
          <svg
            className="impact-stage__topography"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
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
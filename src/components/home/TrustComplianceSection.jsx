import {
  ArrowUpRight,
  BadgeCheck,
  Leaf,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { complianceBadges } from "../../data/asupData.js";

const trustFeatures = [
  {
    title: "Zero Soggy Disasters",
    text: "Ask for a sample to see how each option performs with your menu.",
    icon: "leaf",
  },
  {
    title: "100% CPCB Compliant",
    text: "Product details and supporting documents are available on request.",
    icon: "badge",
  },
  {
    title: "Surat Supply Support",
    text: "Talk with our team about product selection, availability and delivery.",
    icon: "message",
  },
  {
    title: "Fast Pan-India Dispatch",
    text: "Dispatch timelines are confirmed against stock and delivery location.",
    icon: "truck",
  },
  {
    title: "Smooth, Splinter-Free",
    text: "Request samples to check the finish and fit for your brand.",
    icon: "package",
  },
];

const iconMap = {
  leaf: Leaf,
  badge: ShieldCheck,
  message: MessageCircle,
  truck: Truck,
  package: PackageCheck,
};

export default function TrustComplianceSection() {
  return (
    <section className="trust-section section-pad">
      <div className="container">
        <div className="section-heading section-heading--center gsap-fade-up">
          <p className="eyebrow">
            <span className="eyebrow__line" /> The ASUP difference
          </p>
          <h2>Why Indian food businesses trust ASUP</h2>
          <p className="section-heading__copy">
            No guesswork. Just useful products, clear information and a team
            based in the trade.
          </p>
        </div>
        <div className="trust-grid">
          {trustFeatures.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <article className="trust-card gsap-fade-up" key={feature.title}>
                <span className="trust-card__index">0{index + 1}</span>
                <span className="trust-card__icon">
                  <Icon size={21} strokeWidth={1.8} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            );
          })}
        </div>
        {/* <div className="compliance-block reveal">
          <div className="compliance-block__heading">
            <div><p className="eyebrow">Documentation matters</p><h3>Compliance &amp; quality information</h3></div>
            <Link to="/#quote" aria-label="Ask about product documents"><ArrowUpRight size={17} /></Link>
          </div>
          <div className="compliance-badges">
            {complianceBadges.map((badge) => (
              <div className="compliance-badge" key={badge}><span><BadgeCheck size={17} /></span>{badge}</div>
            ))}
          </div>
          <p className="compliance-block__note"><Sparkles size={14} /> Request current product-specific certificates and test documents with your quote.</p>
        </div> */}
      </div>
    </section>
  );
}

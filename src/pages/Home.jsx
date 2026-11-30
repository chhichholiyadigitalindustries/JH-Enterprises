import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeIndianRupee,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  Layers,
} from 'lucide-react';
import heroAccessoriesImg from '../assets/images/hero-accessories.jpg';
import wholesaleBannerImg from '../assets/images/wholesale-banner.jpg';
import promoEditorialImg from '../assets/images/promo-editorial.jpg';
import { useStoreData } from '../context/StoreDataContext';
import Button from '../components/common/Button';
import CategoryCard from '../components/common/CategoryCard';
import ProductCard from '../components/common/ProductCard';
import QuickViewModal from '../components/common/QuickViewModal';
import SectionHeading from '../components/common/SectionHeading';
import ProductImage from '../components/common/ProductImage';
import './Home.css';

const trustPillars = [
  {
    icon: BadgeIndianRupee,
    title: 'Wholesale-Focused Pricing',
    description:
      'Transparent tier-ready product listings structured for mobile retail counters and regional resellers.',
  },
  {
    icon: Layers,
    title: 'Wide Product Selection',
    description:
      'Curated catalog spanning fast chargers, braided cables, audio gear, covers, and display protection.',
  },
  {
    icon: ClipboardCheck,
    title: 'Business-Friendly Ordering',
    description:
      'Clear minimum order indicators and streamlined bulk enquiry workflows tailored for store owners.',
  },
  {
    icon: Headphones,
    title: 'Reliable Customer Support',
    description:
      'Dedicated assistance for product selection, assortment planning, and bulk enquiry coordination.',
  },
];

const revealVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Home() {
  const { categories, featuredProducts, bestsellerProducts, settings } = useStoreData();
  const promo = settings.promoBanner || {};
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [email, setEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState({ status: 'idle', message: '' });

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterState({
        status: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }
    setNewsletterState({
      status: 'success',
      message: `Subscribed ${trimmed} (Frontend Demo — no email is sent).`,
    });
    setEmail('');
  };

  return (
    <>
      {/* C. Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
          >
            <motion.div variants={revealVariants}>
              <span className="hero-eyebrow">
                <span className="hero-eyebrow__dot" aria-hidden="true" />
                JH ENTERPRISES • Wholesale &amp; Retail Demo
              </span>
            </motion.div>

            <motion.h1 variants={revealVariants} className="hero-title">
              Everything Your Mobile Accessory Business Needs.
            </motion.h1>

            <motion.p variants={revealVariants} className="hero-subtitle">
              Discover quality mobile accessories, everyday essentials and
              wholesale-ready products — all in one place.
            </motion.p>

            <motion.div variants={revealVariants} className="hero-actions">
              <Button to="/shop" variant="primary" size="lg">
                Explore Products
                <ArrowRight size={17} />
              </Button>
              <Button to="/wholesale" variant="outline" size="lg">
                Wholesale Enquiry
              </Button>
            </motion.div>

            <motion.div variants={revealVariants} className="hero-highlights">
              <div>
                <span className="hero-highlight__label">Catalogue</span>
                <span className="hero-highlight__value">8 Core Categories</span>
              </div>
              <div>
                <span className="hero-highlight__label">Format</span>
                <span className="hero-highlight__value">Retail &amp; Bulk MOQ</span>
              </div>
              <div>
                <span className="hero-highlight__label">Focus</span>
                <span className="hero-highlight__value">Everyday Tech Gear</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
          >
            <div className="hero-visual__frame">
              <ProductImage
                src={heroAccessoriesImg}
                alt="Curated mobile accessories collection including magnetic phone case, wireless earbuds, GaN charger, braided USB-C cable, and slim power bank"
                className="hero-visual__img"
                loading="eager"
              />
              <div className="hero-visual__pill hero-visual__pill--top">
                <span className="hero-visual__pill-dot" aria-hidden="true" />
                GaN Power • Audio • Protection
              </div>
              <div className="hero-visual__pill hero-visual__pill--bottom">
                Wholesale-Ready Assortment
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* D. Shop by Category */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Browse By Department"
            title="Shop by Category"
            subtitle="Explore core mobile accessory lines built for daily consumer demand and retail shelf turnover."
            actionLabel="All Categories"
            actionTo="/shop"
          />

          <motion.div
            className="grid-categories"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.04 } },
            }}
          >
            {categories.map((category) => (
              <motion.div key={category.id} variants={revealVariants}>
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* E. Featured Products */}
      <section className="section section-surface">
        <div className="container">
          <SectionHeading
            eyebrow="Featured Demo Catalogue"
            title="Featured Products"
            subtitle="Eight flagship demo accessories across charging, audio, protection, and desk utility."
            actionLabel="View Full Shop"
            actionTo="/shop"
          />

          <div className="grid-products">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* F. Wholesale Banner */}
      <section className="section">
        <div className="container">
          <motion.div
            className="wholesale-banner"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="wholesale-banner__content">
              <span className="wholesale-banner__eyebrow">B2B &amp; Dealer Desk</span>
              <h2 className="wholesale-banner__title">
                Built for Retailers. Ready for Bulk.
              </h2>
              <p className="wholesale-banner__desc">
                Explore bulk purchasing opportunities and discover products for your
                business. Review sample MOQ tiers and submit a direct wholesale
                enquiry.
              </p>
              <Button to="/wholesale" variant="primary" size="lg">
                Explore Wholesale
                <ArrowRight size={17} />
              </Button>
              <div className="wholesale-banner__meta">
                <span>MOQ-Based Catalog Structure</span>
                <span>•</span>
                <span>Retail-Ready Packaging Showcase</span>
                <span>•</span>
                <span>Pan-India Business Enquiries</span>
              </div>
            </div>

            <div className="wholesale-banner__media">
              <ProductImage
                src={wholesaleBannerImg}
                alt="Wholesale mobile accessory retail packaging and bulk inventory display"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* G. Best Sellers */}
      <section className="section section-surface">
        <div className="container">
          <SectionHeading
            eyebrow="Popular Demo Picks"
            title="Best Sellers"
            subtitle="High-demand essentials curated for fast-moving accessory shelves and everyday carry."
            actionLabel="Shop Best Sellers"
            actionTo="/shop?sort=bestsellers"
          />

          <div className="grid-products">
            {bestsellerProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* H. Why JH Enterprises */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The JH Standard"
            title="Why JH Enterprises"
            subtitle="Structured for retail partners and individual buyers looking for dependable everyday mobile hardware."
            align="center"
          />

          <div className="trust-grid">
            {trustPillars.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="trust-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="trust-card__icon">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="trust-card__title">{item.title}</h3>
                  <p className="trust-card__desc">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. Promotional Editorial Banner */}
      <section className="section-sm">
        <div className="container">
          <div className="promo-editorial">
            <div className="promo-editorial__media">
              <ProductImage
                src={promoEditorialImg}
                alt="65W GaN fast charger with braided USB-C cable and magnetic power bank"
              />
            </div>

            <div className="promo-editorial__content">
              <span className="promo-editorial__eyebrow">
                {promo.eyebrow || 'Charging Architecture'}
              </span>
              <h2 className="promo-editorial__title">
                {promo.title || 'Compact GaN Power Meets Precision Cable Craft'}
              </h2>
              <p className="promo-editorial__desc">
                {promo.description ||
                  'Upgrade your power accessories shelf with compact 65W dual-port GaN chargers, 100W braided E-Marker cables, and slim aluminum magnetic power banks.'}
              </p>

              <div className="promo-editorial__specs">
                <div>
                  <span className="promo-editorial__spec-label">Power Series</span>
                  <span className="promo-editorial__spec-value">20W to 65W PD</span>
                </div>
                <div>
                  <span className="promo-editorial__spec-label">Cable Lineup</span>
                  <span className="promo-editorial__spec-value">Up to 100W Braided</span>
                </div>
              </div>

              <div>
                <Button to="/shop?category=chargers-adapters" variant="navy" size="md">
                  {promo.ctaText || 'Shop Power & Charging'}
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* J. Newsletter UI Demo */}
      <section className="section">
        <div className="container">
          <div className="newsletter-box">
            <div className="newsletter-box__copy">
              <h2 className="newsletter-box__title">Stay Updated With New Arrivals</h2>
              <p className="newsletter-box__desc">
                Receive demo notifications for upcoming accessory drops, seasonal
                catalog updates, and bulk assortment additions.
              </p>
            </div>

            <div className="newsletter-box__form-wrap">
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  className="newsletter-form__input"
                  placeholder="Enter your business or personal email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button type="submit" variant="primary" size="md">
                  Subscribe
                </Button>
              </form>

              {newsletterState.status === 'success' && (
                <p className="newsletter-status" role="status">
                  <CheckCircle2 size={15} />
                  {newsletterState.message}
                </p>
              )}
              {newsletterState.status === 'error' && (
                <p className="newsletter-status newsletter-status--error" role="alert">
                  {newsletterState.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}

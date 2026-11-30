import coverMagsafeImg from '../assets/images/prod-cover-magsafe.jpg';
import gan65wImg from '../assets/images/prod-gan-65w.jpg';
import cableUsbcImg from '../assets/images/prod-cable-usbc.jpg';
import earbudsAncImg from '../assets/images/prod-earbuds-anc.jpg';
import powerbank10kImg from '../assets/images/prod-powerbank-10k.jpg';
import glassPrivacyImg from '../assets/images/prod-glass-privacy.svg';
import holderDeskImg from '../assets/images/prod-holder-desk.svg';
import wirelessDockImg from '../assets/images/prod-wireless-dock.svg';

export const categories = [
  {
    id: 'cat-mobile-covers',
    slug: 'mobile-covers',
    name: 'Mobile Covers',
    shortLabel: 'Protection',
    description: 'Shockproof matte, magnetic, and anti-yellowing hybrid cases.',
    image: coverMagsafeImg,
    productCountLabel: 'Cases & Bumpers',
  },
  {
    id: 'cat-chargers-adapters',
    slug: 'chargers-adapters',
    name: 'Chargers & Adapters',
    shortLabel: 'Fast Power',
    description: 'GaN wall adapters, PD fast chargers, and alloy car chargers.',
    image: gan65wImg,
    productCountLabel: 'GaN & PD Adapters',
  },
  {
    id: 'cat-cables',
    slug: 'cables',
    name: 'Cables',
    shortLabel: 'Connectivity',
    description: 'High-wattage braided USB-C and reinforced charging cables.',
    image: cableUsbcImg,
    productCountLabel: '100W & Braided',
  },
  {
    id: 'cat-earphones-audio',
    slug: 'earphones-audio',
    name: 'Earphones & Audio',
    shortLabel: 'Audio Gear',
    description: 'True wireless ANC earbuds and magnetic Bluetooth neckbands.',
    image: earbudsAncImg,
    productCountLabel: 'TWS & Neckbands',
  },
  {
    id: 'cat-power-banks',
    slug: 'power-banks',
    name: 'Power Banks',
    shortLabel: 'Portable Power',
    description: 'Slim magnetic and high-capacity digital display power banks.',
    image: powerbank10kImg,
    productCountLabel: '10K – 20K mAh',
  },
  {
    id: 'cat-tempered-glass',
    slug: 'tempered-glass',
    name: 'Tempered Glass',
    shortLabel: 'Screen Armor',
    description: '9H edge-to-edge clarity and satin anti-glare protectors.',
    image: glassPrivacyImg,
    productCountLabel: '9H Edge-to-Edge',
  },
  {
    id: 'cat-mobile-holders',
    slug: 'mobile-holders',
    name: 'Mobile Holders',
    shortLabel: 'Mounts & Stands',
    description: 'Precision CNC desk stands and ergonomic viewing mounts.',
    image: holderDeskImg,
    productCountLabel: 'Desk & Car Mounts',
  },
  {
    id: 'cat-smart-accessories',
    slug: 'smart-accessories',
    name: 'Smart Accessories',
    shortLabel: 'Smart Ecosystem',
    description: 'Multi-device wireless charging docks and daily tech essentials.',
    image: wirelessDockImg,
    productCountLabel: 'Wireless Docks',
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((cat) => cat.slug === slug) || null;
}

import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './SectionHeading.css';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo,
  align = 'left',
}) {
  return (
    <div
      className={`section-heading ${
        align === 'center' ? 'section-heading--center' : ''
      }`.trim()}
    >
      <div className="section-heading__copy">
        {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
        <h2 className="section-heading__title">{title}</h2>
        {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      </div>

      {actionLabel && actionTo && (
        <Link to={actionTo} className="jh-btn jh-btn--outline jh-btn--sm section-heading__action">
          {actionLabel}
          <ArrowRight size={15} strokeWidth={2} />
        </Link>
      )}
    </div>
  );
}

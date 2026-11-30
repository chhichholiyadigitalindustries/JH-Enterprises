import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProductImage from './ProductImage';
import './CategoryCard.css';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?category=${category.slug}`}
      className="category-card"
    >
      <div className="category-card__media">
        <ProductImage src={category.image} alt={category.name} />
        <span className="category-card__tag">{category.shortLabel}</span>
      </div>
      <div className="category-card__body">
        <div>
          <h3 className="category-card__title">{category.name}</h3>
          <p className="category-card__meta">{category.productCountLabel}</p>
        </div>
        <span className="category-card__arrow" aria-hidden="true">
          <ArrowUpRight size={16} strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}

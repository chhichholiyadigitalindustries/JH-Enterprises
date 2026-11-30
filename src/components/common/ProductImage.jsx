import { useState } from 'react';
import { Package } from 'lucide-react';

export default function ProductImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`product-image-fallback ${className}`.trim()}
        role="img"
        aria-label={alt || 'Product image unavailable'}
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          backgroundColor: '#F2F4F7',
          color: '#667085',
          padding: '16px',
          textAlign: 'center',
        }}
      >
        <Package size={28} strokeWidth={1.5} />
        <span style={{ fontSize: '12px', fontWeight: 500 }}>
          {alt || 'JH Enterprises'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setHasError(true)}
    />
  );
}

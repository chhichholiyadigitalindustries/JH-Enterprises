import './Badge.css';

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span className={`jh-badge jh-badge--${variant} ${className}`.trim()}>
      {children}
    </span>
  );
}

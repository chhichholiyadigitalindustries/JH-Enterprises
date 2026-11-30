import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Heart, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './ToastNotification.css';

export default function ToastNotification() {
  const { toast, dismissToast } = useCart();

  return (
    <div className="toast-container" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="toast-pill"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {toast.type === 'wishlist' ? (
              <Heart size={16} className="toast-pill__icon" />
            ) : (
              <CheckCircle2 size={16} className="toast-pill__icon" />
            )}
            <span>{toast.message}</span>
            {toast.type === 'cart' && (
              <Link to="/cart" className="toast-pill__action" onClick={dismissToast}>
                View Cart
              </Link>
            )}
            <button
              type="button"
              className="toast-pill__close"
              onClick={dismissToast}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

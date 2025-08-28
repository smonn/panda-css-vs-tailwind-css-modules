import { ButtonProps } from '@/app/(shared)/types/components';
import { cn } from '@/app/(shared)/utils/className';
import styles from './Button.module.css';

export default function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  children,
  onClick,
  type = 'button',
}: ButtonProps) {
  const className = cn(
    styles.button,
    styles[variant],
    styles[size],
    disabled && styles.disabled,
    loading && styles.loading,
  );

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <span className={styles.loadingSpinner}>Loading...</span>
      ) : (
        children
      )}
    </button>
  );
}
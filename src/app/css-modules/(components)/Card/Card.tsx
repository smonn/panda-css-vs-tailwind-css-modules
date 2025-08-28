import { CardProps } from '@/app/(shared)/types/components';
import { cn } from '@/app/(shared)/utils/className';
import styles from './Card.module.css';

export default function Card({
  title,
  children,
  actions,
  variant = 'default',
}: CardProps) {
  const className = cn(
    styles.card,
    styles[variant],
  );

  return (
    <div className={className}>
      {title && (
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          {actions && (
            <div className={styles.actions}>
              {actions}
            </div>
          )}
        </div>
      )}
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}
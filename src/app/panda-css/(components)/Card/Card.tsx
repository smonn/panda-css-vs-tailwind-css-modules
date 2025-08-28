import { CardProps } from '@/app/(shared)/types/components';
import { css, cva } from '@/styled-system/css';

const card = cva({
  base: {
    borderRadius: 'lg',
    border: '1px solid',
    bg: 'card.bg',
    shadow: 'sm',
  },
  variants: {
    variant: {
      default: {
        borderColor: 'card.border',
      },
      outlined: {
        borderWidth: '2px',
        borderColor: 'card.border.outlined',
        shadow: 'none',
      },
      elevated: {
        shadow: 'lg',
        borderColor: 'card.border.elevated',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const header = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  p: '6',
  pb: '4',
});

const titleStyle = css({
  fontSize: 'lg',
  lineHeight: '7', // 1.75rem, matches Tailwind text-lg line height
  fontWeight: 'semibold',
  color: 'card.title',
});

const actions = css({
  display: 'flex',
  alignItems: 'center',
  gap: '2',
});

const content = css({
  px: '6',
  pb: '6',
});

export default function Card({
  title,
  children,
  actions: actionElements,
  variant = 'default',
}: CardProps) {
  return (
    <div className={card({ variant })}>
      {title && (
        <div className={header}>
          <h3 className={titleStyle}>{title}</h3>
          {actionElements && (
            <div className={actions}>
              {actionElements}
            </div>
          )}
        </div>
      )}
      <div className={content}>
        {children}
      </div>
    </div>
  );
}

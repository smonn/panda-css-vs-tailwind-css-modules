import { ButtonProps } from '@/app/(shared)/types/components';
import { css, cva } from '@/styled-system/css';

const button = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'md',
    fontWeight: 'medium',
    transition: 'colors',
    cursor: 'pointer',
    border: 'none',
    _focusVisible: {
      outline: 'none',
      ring: '2px',
      ringColor: 'blue.500',
    },
    _disabled: {
      pointerEvents: 'none',
      opacity: 0.5,
    },
  },
  variants: {
    variant: {
      primary: {
        bg: 'blue.600',
        color: 'white',
        _hover: { bg: 'blue.700' },
      },
      secondary: {
        bg: 'gray.100',
        color: 'gray.900',
        border: '1px solid',
        borderColor: 'gray.300',
        _hover: { bg: 'gray.200' },
      },
      destructive: {
        bg: 'red.600',
        color: 'white',
        _hover: { bg: 'red.700' },
      },
    },
    size: {
      sm: {
        h: '8',
        px: '3',
        fontSize: 'sm',
      },
      md: {
        h: '10',
        px: '4',
        fontSize: 'sm',
      },
      lg: {
        h: '12',
        px: '6',
        fontSize: 'base',
      },
    },
    loading: {
      true: {
        cursor: 'wait',
      },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export default function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  children,
  onClick,
  type = 'button',
}: ButtonProps) {
  return (
    <button
      type={type}
      className={button({ variant, size, loading })}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <span className={css({ animation: 'spin' })}>Loading...</span>
      ) : (
        children
      )}
    </button>
  );
}

import { ButtonHTMLAttributes, FC, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
};

export const Button: FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...rest }) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 dark:focus-visible:ring-offset-zinc-950';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-primary-500 text-white shadow-soft hover:bg-primary-600 active:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-500 dark:active:bg-primary-600',
    ghost:
      'border border-stone-300/80 bg-stone-100/80 text-stone-700 hover:border-stone-400 hover:bg-stone-200/80 dark:border-zinc-600/80 dark:bg-zinc-800/60 dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:bg-zinc-700/80'
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
};
